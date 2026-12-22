/* ===================================================================
   STORY MODE — the browser's voice reads the story in English, and
   each Tulu word plays its native-speaker recording instead. Each
   level swaps more English words for Tulu (see story-data.js).
   Finishing a level's word check unlocks the next level.
=================================================================== */

const UNLOCK_KEY = 'tuluStoryUnlocked';
const LEVEL_KEY = 'tuluStoryLevel';
const MAX_LEVEL = STORY_LEVELS.length;
const short = (w) => w.en.split(' (')[0];

const STATE = {
  level: 1,
  unlocked: 1,
  showMeanings: true,
  // narrator
  queue: [], pos: 0, playing: false, gen: 0, clip: null, voice: null,
};

const ttsOK = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

document.addEventListener('DOMContentLoaded', () => {
  try {
    STATE.unlocked = Math.min(MAX_LEVEL, Number(localStorage.getItem(UNLOCK_KEY)) || 1);
    STATE.level = Math.min(STATE.unlocked, Number(localStorage.getItem(LEVEL_KEY)) || 1);
  } catch (e){ /* private mode: start at level 1 */ }

  if (ttsOK){
    pickVoice();
    speechSynthesis.addEventListener('voiceschanged', pickVoice);
  } else {
    document.getElementById('ttsNotice').hidden = false;
    document.getElementById('playBtn').disabled = true;
  }

  document.getElementById('playBtn').addEventListener('click', togglePlay);
  document.getElementById('restartBtn').addEventListener('click', () => { stopReading(); STATE.pos = 0; startReading(); });
  const slow = document.getElementById('slowAudio');
  slow.checked = audioRate() < 1;
  slow.addEventListener('change', () => setAudioRate(slow.checked ? 0.75 : 1));
  document.getElementById('showMeanings').addEventListener('change', (e) => {
    STATE.showMeanings = e.target.checked;
    document.body.classList.toggle('hide-meanings', !STATE.showMeanings);
  });

  renderLevelPills();
  setLevel(STATE.level);
});

/* ---------------------------------------------------------------
   VOICE — prefer an Indian English voice, then any English one
--------------------------------------------------------------- */
function pickVoice(){
  const voices = speechSynthesis.getVoices();
  STATE.voice = voices.find(v => /en-IN/i.test(v.lang))
    || voices.find(v => /^en-GB/i.test(v.lang))
    || voices.find(v => /^en/i.test(v.lang))
    || null;
}

/* ---------------------------------------------------------------
   LEVELS
--------------------------------------------------------------- */
function activeWords(level){ return STORY_WORDS.filter(w => w.level <= Math.min(level, 4)); }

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
  STATE.pos = 0;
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
  document.getElementById('storyCheck').hidden = true;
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
function segment(text, words){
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
    segs.push({ type:'tulu', word:h.word, shown });
    at = h.end;
  });
  if (at < text.length) segs.push({ type:'en', text:text.slice(at) });
  return segs;
}

function renderStory(){
  const box = document.getElementById('storyText');
  box.innerHTML = '';
  const words = activeWords(STATE.level);
  STATE.paragraphs = STORY_PARAGRAPHS.map((text, i) => {
    const p = document.createElement('p');
    p.className = 'story-p';
    p.dataset.i = i;
    const segs = segment(text, words);
    segs.forEach(s => {
      if (s.type === 'en'){ p.appendChild(document.createTextNode(s.text)); return; }
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tw';
      b.innerHTML = `<ruby>${s.shown}<rt>${short(s.word)}</rt></ruby>`;
      b.setAttribute('aria-label', `${s.shown}, meaning ${short(s.word)}. Play recording`);
      b.addEventListener('click', (e) => { e.stopPropagation(); hearWord(s.word, b); });
      s.el = b;
      p.appendChild(b);
    });
    // tap a paragraph to read from there
    p.addEventListener('click', () => { if (!ttsOK) return; stopReading(); STATE.pos = firstItemOf(i); startReading(); });
    box.appendChild(p);
    return { p, segs };
  });
  buildQueue();
}

// Narration queue: English in sentence-sized pieces (long utterances can
// get cut off), Tulu words as their recordings.
function buildQueue(){
  STATE.queue = [];
  STATE.paragraphs.forEach(({ p, segs }, pi) => {
    segs.forEach(s => {
      if (s.type === 'tulu'){ STATE.queue.push({ pi, p, type:'tulu', word:s.word, el:s.el }); return; }
      s.text.split(/(?<=[.!?”])\s+/).forEach(part => {
        if (part.replace(/[\s“”"’'—,.!?]/g, '')) STATE.queue.push({ pi, p, type:'en', text:part });
      });
    });
  });
}
function firstItemOf(pi){ return Math.max(0, STATE.queue.findIndex(q => q.pi === pi)); }

/* ---------------------------------------------------------------
   NARRATOR
--------------------------------------------------------------- */
function togglePlay(){
  if (STATE.playing) stopReading();
  else startReading();
}

function startReading(){
  if (!ttsOK) return;
  STATE.playing = true;
  updatePlayButton();
  step();
}

function stopReading(){
  STATE.playing = false;
  STATE.gen++;
  if (ttsOK) speechSynthesis.cancel();
  if (STATE.clip){ STATE.clip.pause(); STATE.clip = null; }
  document.querySelectorAll('.is-speaking').forEach(n => n.classList.remove('is-speaking'));
  updatePlayButton();
}

function step(){
  if (!STATE.playing) return;
  const gen = STATE.gen;
  const next = () => { if (gen !== STATE.gen) return; STATE.pos++; step(); };

  if (STATE.pos >= STATE.queue.length){ finishReading(); return; }
  const item = STATE.queue[STATE.pos];

  document.querySelectorAll('.story-p.is-reading').forEach(n => { if (n !== item.p) n.classList.remove('is-reading'); });
  if (!item.p.classList.contains('is-reading')){
    item.p.classList.add('is-reading');
    const r = item.p.getBoundingClientRect();
    if (r.top < 160 || r.bottom > window.innerHeight - 40) item.p.scrollIntoView({ behavior:'smooth', block:'center' });
  }
  document.getElementById('storyStatus').textContent = `Paragraph ${item.pi + 1} of ${STORY_PARAGRAPHS.length}`;

  if (item.type === 'en'){
    const u = new SpeechSynthesisUtterance(item.text);
    if (STATE.voice) u.voice = STATE.voice;
    u.lang = STATE.voice ? STATE.voice.lang : 'en-IN';
    u.rate = audioRate() < 1 ? 0.8 : 0.95;
    u.onend = next;
    u.onerror = next;
    speechSynthesis.speak(u);
    return;
  }

  // Tulu word: play the real recording, with a short pause either side
  // so it stands out from the narrator's voice.
  item.el.classList.add('is-speaking');
  const src = audioSrc(item.word.term);
  const done = () => { item.el.classList.remove('is-speaking'); setTimeout(next, 250); };
  if (!src){ done(); return; }
  setTimeout(() => {
    if (gen !== STATE.gen) return;
    const clip = STATE.clip = newClip(src);
    clip.addEventListener('ended', done);
    clip.addEventListener('error', done);
    clip.play().catch(done);
  }, 200);
}

function finishReading(){
  STATE.playing = false;
  STATE.pos = 0;
  document.querySelectorAll('.story-p.is-reading').forEach(n => n.classList.remove('is-reading'));
  document.getElementById('storyStatus').textContent = 'The end.';
  updatePlayButton();
  showCheck();
}

function updatePlayButton(){
  const btn = document.getElementById('playBtn');
  if (!ttsOK){ btn.textContent = 'Reading aloud unavailable'; return; }
  btn.innerHTML = STATE.playing
    ? '<span class="pause-icon" aria-hidden="true"></span>Pause'
    : `<span class="play" aria-hidden="true"></span>${STATE.pos > 0 ? 'Resume' : 'Read the story'}`;
}

// Tapping a word plays it on its own (pausing the narrator if needed).
function hearWord(word, el){
  if (STATE.playing) stopReading();
  const src = audioSrc(word.term);
  if (!src) return;
  if (STATE.clip) STATE.clip.pause();
  el.classList.add('is-speaking');
  const clip = STATE.clip = newClip(src);
  const clear = () => el.classList.remove('is-speaking');
  clip.addEventListener('ended', clear);
  clip.addEventListener('error', clear);
  clip.play().catch(clear);
  el.classList.add('is-revealed');
}

/* ---------------------------------------------------------------
   WORD CHECK — unlocks the next level
--------------------------------------------------------------- */
function showCheck(){
  const section = document.getElementById('storyCheck');
  const card = document.getElementById('checkCard');
  section.hidden = false;
  section.scrollIntoView({ behavior:'smooth', block:'start' });

  const words = STATE.level === 5 ? STORY_WORDS : STORY_WORDS.filter(w => w.level === STATE.level);
  const order = words.slice().sort(() => Math.random() - 0.5);
  let q = 0, score = 0;

  const render = () => {
    if (q >= order.length){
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
