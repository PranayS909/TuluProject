/* ===================================================================
   STORY MODE — shared by every story page (story.html,
   story-bisu.html, ...). Plays the story's recorded English narration
   (STORY_AUDIO in its timing file). At each English word that
   the current level swaps for Tulu, the narration pauses, the native
   Tulu recording plays, and the narration skips past the English word.
   Timings for those moments live in story-timing.js. Each level swaps
   more words (story-data.js); finishing a level's word check unlocks
   the next.
=================================================================== */

// Each story page loads its own data file. A story can set STORY_KEYS (where
// its progress is saved) and STORY_CUTS (trims for its recording); without
// them, Little Red Riding Hood's original settings are used.
const UNLOCK_KEY = typeof STORY_KEYS !== 'undefined' ? STORY_KEYS.unlock : 'tuluStoryUnlocked';
const ACTIVITY_KEY = typeof STORY_KEYS !== 'undefined' ? STORY_KEYS.activity : 'story-red'; // for the parents' report
const LEVEL_KEY = typeof STORY_KEYS !== 'undefined' ? STORY_KEYS.level : 'tuluStoryLevel';
const MAX_LEVEL = STORY_LEVELS.length;
// How much extra English to cut around each swapped word, in seconds.
const CUTS = typeof STORY_CUTS !== 'undefined' ? STORY_CUTS : { lead:0.09, tail:0.05 };
const LEAD = CUTS.lead;   // stop the narration this long before the English word starts
const TAIL = CUTS.tail;   // and resume this long after it ends
const GAP = 150;     // ms of quiet either side of a Tulu clip, so it stands out
const short = (w) => w.en.split(' (')[0];

const STATE = {
  level: 1,
  unlocked: 1,
  showMeanings: true,
  events: [],   // swap moments for this level, in playback order
  ev: 0,        // index of the next swap moment
  playing: false,
  gen: 0,       // bumps on every stop, so late callbacks are ignored
  clip: null,
  raf: 0,
};

const narr = new Audio(STORY_AUDIO);
narr.preload = 'auto';
narr.preservesPitch = true;

document.addEventListener('DOMContentLoaded', () => {
  try {
    STATE.unlocked = Math.min(MAX_LEVEL, Number(localStorage.getItem(UNLOCK_KEY)) || 1);
    STATE.level = Math.min(STATE.unlocked, Number(localStorage.getItem(LEVEL_KEY)) || 1);
  } catch (e){ /* private mode: start at level 1 */ }

  narr.addEventListener('ended', finishReading);
  narr.addEventListener('error', () => {
    stopReading();
    document.getElementById('audioNotice').hidden = false;
    document.getElementById('playBtn').disabled = true;
  });

  document.getElementById('playBtn').addEventListener('click', togglePlay);
  document.getElementById('restartBtn').addEventListener('click', () => { seekTo(0); startReading(); });
  const slow = document.getElementById('slowAudio');
  slow.checked = audioRate() < 1;
  slow.addEventListener('change', () => { setAudioRate(slow.checked ? 0.75 : 1); narr.playbackRate = audioRate(); });
  document.getElementById('showMeanings').addEventListener('change', (e) => {
    STATE.showMeanings = e.target.checked;
    document.body.classList.toggle('hide-meanings', !STATE.showMeanings);
  });

  renderLevelPills();
  setLevel(STATE.level);
});

/* ---------------------------------------------------------------
   LEVELS
--------------------------------------------------------------- */
function activeWords(level){ return STORY_WORDS.filter(w => w.level <= Math.min(level, MAX_LEVEL - 1)); }

function renderLevelPills(){
  const wrap = document.getElementById('levelPills');
  wrap.innerHTML = '';
  STORY_LEVELS.forEach(l => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'level-pill';
    const locked = l.level > STATE.unlocked;
    b.disabled = locked;
    b.innerHTML = `<span class="level-num">${l.level}</span><span class="level-name">${l.title}</span>${locked ? '<span class="level-lock">Locked</span>' : ''}`;
    b.classList.toggle('is-active', l.level === STATE.level);
    b.setAttribute('aria-pressed', String(l.level === STATE.level));
    b.addEventListener('click', () => setLevel(l.level));
    wrap.appendChild(b);
  });
}

function setLevel(level){
  stopReading();
  STATE.level = level;
  try { localStorage.setItem(LEVEL_KEY, String(level)); } catch (e){ /* ignore */ }
  const info = STORY_LEVELS[level - 1];

  // Level 5 hides meanings by default; the learner can turn them back on.
  STATE.showMeanings = !info.hideMeanings;
  document.getElementById('showMeanings').checked = STATE.showMeanings;
  document.body.classList.toggle('hide-meanings', !STATE.showMeanings);

  document.getElementById('levelTitle').textContent = `Level ${level}: ${info.title}`;
  document.getElementById('levelDesc').textContent = info.desc;

  // Level 5 introduces nothing new: it shows every word as one list.
  const finalLevel = level === MAX_LEVEL;
  fillWordList('newWords', finalLevel ? STORY_WORDS : STORY_WORDS.filter(w => w.level === level),
    finalLevel ? 'All the words' : 'New in this level');
  fillWordList('oldWords', finalLevel ? [] : STORY_WORDS.filter(w => w.level < level), 'From earlier levels');

  renderLevelPills();
  renderStory();
  seekTo(0);
  document.getElementById('storyCheck').hidden = true;
  document.getElementById('storyStatus').textContent = '';
  updatePlayButton();
}

function fillWordList(id, words, label){
  const box = document.getElementById(id);
  box.innerHTML = '';
  box.hidden = !words.length;
  if (!words.length) return;
  box.appendChild(Object.assign(document.createElement('p'), { className:'word-list-label', textContent:label }));
  const list = document.createElement('div');
  list.className = 'word-list';
  words.forEach(w => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'word-chip';
    b.innerHTML = `<span class="play" aria-hidden="true"></span><span class="word-chip-tulu">${w.tulu}</span><span class="word-chip-en">${short(w)}</span>`;
    b.setAttribute('aria-label', `${w.tulu}, ${short(w)}. Play recording`);
    b.addEventListener('click', () => hearWord(w, b));
    list.appendChild(b);
  });
  box.appendChild(list);
}

/* ---------------------------------------------------------------
   STORY TEXT — split each paragraph into English text and Tulu words
--------------------------------------------------------------- */
function segment(text, pi, words){
  const hits = [];
  words.forEach(w => {
    for (const m of text.matchAll(new RegExp(w.match.source, w.match.flags.includes('g') ? w.match.flags : w.match.flags + 'g'))){
      hits.push({ start:m.index, end:m.index + m[0].length, word:w, orig:m[0] });
    }
  });
  hits.sort((a, b) => a.start - b.start);
  const segs = [];
  let at = 0;
  hits.forEach(h => {
    if (h.start < at) return; // overlapping match
    if (h.start > at) segs.push({ type:'en', text:text.slice(at, h.start) });
    // keep a capital letter if the English word started a sentence
    const shown = /^[A-Z]/.test(h.orig) ? h.word.tulu.charAt(0).toUpperCase() + h.word.tulu.slice(1) : h.word.tulu;
    segs.push({ type:'tulu', word:h.word, shown, timing:(STORY_TIMING.words || {})[`${pi}:${h.start}`] || spanTiming(pi, h.start, h.end) });
    at = h.end;
  });
  if (at < text.length) segs.push({ type:'en', text:text.slice(at) });
  return segs;
}

// For stories timed word by word (STORY_TIMING.spans: per paragraph, a list
// of [firstChar, endChar, start, end] for every spoken word): the swap runs
// from the start of its first word to the end of its last.
function spanTiming(pi, from, to){
  const spans = STORY_TIMING.spans && STORY_TIMING.spans[pi];
  if (!spans) return undefined;
  const first = spans.find(s => s[0] >= from && s[0] < to);
  const inside = spans.filter(s => s[0] >= from && s[0] < to);
  if (!first) return undefined;
  return [first[2], inside[inside.length - 1][3]];
}

function renderStory(){
  const box = document.getElementById('storyText');
  box.innerHTML = '';
  const words = activeWords(STATE.level);
  STATE.events = [];
  STATE.paragraphEls = STORY_PARAGRAPHS.map((text, pi) => {
    const p = document.createElement('p');
    p.className = 'story-p';
    segment(text, pi, words).forEach(s => {
      if (s.type === 'en'){ p.appendChild(document.createTextNode(s.text)); return; }
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tw';
      b.innerHTML = `<ruby>${s.shown}<rt>${short(s.word)}</rt></ruby>`;
      b.setAttribute('aria-label', `${s.shown}, meaning ${short(s.word)}. Play recording`);
      b.addEventListener('click', (e) => { e.stopPropagation(); hearWord(s.word, b); });
      p.appendChild(b);
      if (s.timing) STATE.events.push({ start:s.timing[0], end:s.timing[1], word:s.word, el:b });
    });
    // tap a paragraph to read from there
    p.addEventListener('click', () => { seekTo(STORY_TIMING.paragraphs[pi]); startReading(); });
    box.appendChild(p);
    return p;
  });
  STATE.events.sort((a, b) => a.start - b.start);
}

/* ---------------------------------------------------------------
   NARRATOR
--------------------------------------------------------------- */
function togglePlay(){
  if (STATE.playing) stopReading();
  else startReading();
}

function seekTo(t){
  narr.currentTime = t;
  STATE.ev = STATE.events.findIndex(e => e.end + TAIL > t + 0.01);
  if (STATE.ev === -1) STATE.ev = STATE.events.length;
}

function startReading(){
  stopReading();
  STATE.playing = true;
  narr.playbackRate = audioRate();
  narr.play().catch(() => { STATE.playing = false; updatePlayButton(); });
  updatePlayButton();
  watch();
}

function stopReading(){
  STATE.playing = false;
  STATE.gen++;
  narr.pause();
  cancelAnimationFrame(STATE.raf);
  if (STATE.clip){ STATE.clip.pause(); STATE.clip = null; }
  document.querySelectorAll('.is-speaking').forEach(n => n.classList.remove('is-speaking'));
  updatePlayButton();
}

// Runs every frame while the story plays: follows the narration with the
// paragraph highlight, and swaps in the Tulu recording at each word.
function watch(){
  if (!STATE.playing) return;
  const t = narr.currentTime;
  highlightParagraph(t);

  const ev = STATE.events[STATE.ev];
  if (ev && t >= ev.start - LEAD){
    playSwap(ev);
    return;
  }
  STATE.raf = requestAnimationFrame(watch);
}

function playSwap(ev){
  const gen = STATE.gen;
  narr.pause();
  ev.el.classList.add('is-speaking');
  const resume = () => {
    if (gen !== STATE.gen) return;
    ev.el.classList.remove('is-speaking');
    STATE.clip = null;
    setTimeout(() => {
      if (gen !== STATE.gen) return;
      STATE.ev++;
      narr.currentTime = ev.end + TAIL;
      narr.play().catch(() => {});
      watch();
    }, GAP);
  };
  const src = audioSrc(ev.word.term);
  if (!src){ resume(); return; }
  setTimeout(() => {
    if (gen !== STATE.gen) return;
    const clip = STATE.clip = newClip(src);
    clip.addEventListener('ended', resume);
    clip.addEventListener('error', resume);
    clip.play().catch(resume);
  }, GAP);
}

function highlightParagraph(t){
  let pi = 0;
  STORY_TIMING.paragraphs.forEach((start, i) => { if (t >= start - 0.05) pi = i; });
  const p = STATE.paragraphEls[pi];
  if (p.classList.contains('is-reading')) return;
  STATE.paragraphEls.forEach(n => n.classList.remove('is-reading'));
  p.classList.add('is-reading');
  const r = p.getBoundingClientRect();
  if (r.top < 160 || r.bottom > window.innerHeight - 40) p.scrollIntoView({ behavior:'smooth', block:'center' });
  document.getElementById('storyStatus').textContent = `Paragraph ${pi + 1} of ${STORY_PARAGRAPHS.length}`;
}

function finishReading(){
  stopReading();
  seekTo(0);
  STATE.paragraphEls.forEach(n => n.classList.remove('is-reading'));
  document.getElementById('storyStatus').textContent = 'The end.';
  updatePlayButton();
  showCheck();
}

function updatePlayButton(){
  const btn = document.getElementById('playBtn');
  btn.innerHTML = STATE.playing
    ? '<span class="pause-icon" aria-hidden="true"></span>Pause'
    : `<span class="play" aria-hidden="true"></span>${narr.currentTime > 0.5 ? 'Resume' : 'Play the story'}`;
}

// Tapping a word plays it on its own (pausing the narration if needed).
function hearWord(word, el){
  if (STATE.playing) stopReading();
  const src = audioSrc(word.term);
  if (!src) return;
  if (STATE.clip) STATE.clip.pause();
  el.classList.add('is-speaking', 'is-revealed');
  const clip = STATE.clip = newClip(src);
  const clear = () => el.classList.remove('is-speaking');
  clip.addEventListener('ended', clear);
  clip.addEventListener('error', clear);
  clip.play().catch(clear);
}

/* ---------------------------------------------------------------
   WORD CHECK — unlocks the next level
--------------------------------------------------------------- */
function showCheck(){
  const section = document.getElementById('storyCheck');
  const card = document.getElementById('checkCard');
  section.hidden = false;
  section.scrollIntoView({ behavior:'smooth', block:'start' });

  const words = STATE.level === MAX_LEVEL ? STORY_WORDS : STORY_WORDS.filter(w => w.level === STATE.level);
  const order = words.slice().sort(() => Math.random() - 0.5);
  let q = 0, score = 0;

  const render = () => {
    if (q >= order.length){
      if (typeof TuluProgress !== 'undefined') TuluProgress.recordPractice(ACTIVITY_KEY);
      const nextLevel = STATE.level + 1;
      if (nextLevel <= MAX_LEVEL && nextLevel > STATE.unlocked){
        STATE.unlocked = nextLevel;
        try { localStorage.setItem(UNLOCK_KEY, String(nextLevel)); } catch (e){ /* ignore */ }
        renderLevelPills();
      }
      card.innerHTML = `
        <p class="quiz-final">You got ${score} of ${order.length} right.</p>
        <div class="u1-done-actions">
          <button type="button" class="btn btn-lg" data-act="again">Read this level again</button>
          ${nextLevel <= MAX_LEVEL
            ? `<button type="button" class="btn btn-dark btn-lg" data-act="next">Go to level ${nextLevel} <span class="arr-dot" aria-hidden="true">→</span></button>`
            : '<a href="index.html#course" class="btn btn-dark btn-lg">Back to the course</a>'}
        </div>`;
      card.querySelector('[data-act="again"]').addEventListener('click', () => { setLevel(STATE.level); window.scrollTo({ top:0, behavior:'smooth' }); });
      const nextBtn = card.querySelector('[data-act="next"]');
      if (nextBtn) nextBtn.addEventListener('click', () => { setLevel(nextLevel); window.scrollTo({ top:0, behavior:'smooth' }); });
      return;
    }
    const w = order[q];
    const others = STORY_WORDS.filter(x => x !== w).sort(() => Math.random() - 0.5).slice(0, 3);
    const choices = [w, ...others].sort(() => Math.random() - 0.5);
    card.innerHTML = `
      <p class="quiz-progress">Word ${q + 1} of ${order.length}</p>
      <p class="quiz-question">What does “${w.tulu}” mean?</p>
      <button type="button" class="quiz-hear"><span class="play" aria-hidden="true"></span>Hear it</button>
      <div class="quiz-choices"></div>
      <p class="quiz-feedback" aria-live="polite"></p>`;
    card.querySelector('.quiz-hear').addEventListener('click', (e) => hearWord(w, e.currentTarget));
    const wrap = card.querySelector('.quiz-choices');
    choices.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-choice';
      b.textContent = short(c);
      b.addEventListener('click', () => {
        wrap.querySelectorAll('.quiz-choice').forEach(x => { x.disabled = true; });
        const fb = card.querySelector('.quiz-feedback');
        if (c === w){ score++; b.classList.add('is-correct'); fb.textContent = 'Correct!'; fb.className = 'quiz-feedback is-correct'; }
        else {
          b.classList.add('is-wrong');
          wrap.querySelectorAll('.quiz-choice').forEach(x => { if (x.textContent === short(w)) x.classList.add('is-correct'); });
          fb.textContent = `It means “${short(w)}”.`;
          fb.className = 'quiz-feedback is-wrong';
        }
        setTimeout(() => { q++; render(); }, 1300);
      });
      wrap.appendChild(b);
    });
  };
  render();
}
