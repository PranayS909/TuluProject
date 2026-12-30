/* ===================================================================
   AUDIO MAP — which recording goes with which Tulu word.
   Used by study.html, dictionary.html, story.html and the unit pages.

   The recordings in audio/ are named after the English meaning
   (e.g. family-members/husband.m4a), so each Tulu term is listed here
   with its file. Keys must match the term exactly as written in the
   word lists (vocab-data.js / unit*.js). Where the two lists spell a
   word differently, both spellings are listed.

   To add a recording: put the file in audio/<folder>/ and add a line.
   Words with no line here show a muted speaker instead of erroring.
=================================================================== */

const AUDIO_FILES = {
  /* ---------- greetings ---------- */
  'Namaskara':          'Greetings/Hello.m4a',
  'Swagatha':           'Greetings/Welcome.m4a',
  'Ulai bale':          'greetings/come-in-politley.m4a',
  'Ulai bola':          'greetings/come-in-casual.m4a',
  'Ulai bala':          'greetings/come-in-casual.m4a',
  'Kullule':            'greetings/please-sit-down.m4a',
  'Cha aanda?':         'greetings/did-you-have-tea-or-coffee.m4a',
  'Bale':               'greetings/come-welcome.m4a',
  'Bannaga':            'greetings/welcome-upon-arrival.m4a',
  'Yencha undu?':       'greetings/how-is-it-going.m4a',
  'Kushi aand thikaad': 'greetings/glad-to-meet-you.m4a',
  'Yedde ponna?':       'greetings/is-everything-going-well.m4a',
  'Ullara?':            'greetings/are-you-there.m4a',
  'Saavu':              'greetings/greetings-bowing-to-you.m4a',

  /* recorded for unit 1 (also used by the study page and dictionary) */
  'Yencha ullar?':          'unit1/how-are-you.m4a',
  'Yaan usar ulle':         'unit1/i-am-fine.m4a',
  'Erena pudar enchina?':   'unit1/what-is-your-name.m4a',
  'Yenna pudar…':           'unit1/my-name-is.m4a',
  'Solmelu':                'unit1/thank-you.m4a',
  'Barpe':                  'unit1/goodbye.m4a',
  'vanas aanda?':           'unit1/did-you-have-food.m4a',

  /* ---------- numbers ---------- */
  'onji':'numbers/onji.m4a', 'raDD':'numbers/radd.m4a', 'mUji':'numbers/muji.m4a',
  'nAl':'numbers/nal.m4a', 'ain':'numbers/ain.m4a', 'Aji':'numbers/aji.m4a',
  'El':'numbers/el.m4a', 'enma':'numbers/enma.m4a', 'orumba':'numbers/orumba.m4a',
  'patt':'numbers/oatt.m4a', 'pattonji':'numbers/pattonji.m4a', 'padiraDD':'numbers/padiradd.m4a',
  'padimUji':'numbers/padimuji.m4a', 'padinAl':'numbers/padinal.m4a', 'padinain':'numbers/padinain.m4a',
  'padinAji':'numbers/padinaji.m4a', 'padinel':'numbers/padinel.m4a', 'padinenma':'numbers/padinenma.m4a',
  'padinorumba':'numbers/padinorumba.m4a', 'irva':'numbers/irva.m4a',
  'muppa':'numbers/muppa.m4a', 'nalpa':'numbers/nalpa.m4a', 'aiva':'numbers/aiva.m4a',
  'ajipa':'numbers/ajipa.m4a', 'elpa':'numbers/elpa.m4a', 'enpa':'numbers/enpa.m4a',
  'sonpa':'numbers/sonpa.m4a', 'nUdu':'numbers/nudu.m4a',

  /* ---------- family ---------- */
  'appae (amma)':          'family-members/mom.m4a',
  'amme (ayye / poppa)':   'family-members/dad.m4a',
  'mage':                  'family-members/son.m4a',
  'magal':                 'family-members/daughter.m4a',
  'bAlae':                 'family-members/child.m4a',
  'bAlelu / jOkulu':       'family-members/children.m4a',
  'palaye (aNNe)':         'family-members/elder-brother.m4a',
  'paldi / pali (akka)':   'family-members/elder-sister.m4a',
  'megye':                 'family-members/younger-brother.m4a',
  'megdi / tangaDi':       'family-members/yonger-sister.m4a',
  'ajje':                  'family-members/grandpa.m4a',
  'ajji (abba)':           'family-members/grandma.m4a',
  'pulli':                 'family-members/grandchild.m4a',
  'talli':                 'family-members/great-grand-child-or-great-great-grand-child.m4a',
  'kaNDane / kaNDani':     'family-members/husband.m4a',
  'boDedi':                'family-members/wife.m4a',
  'mAmu / mAme':           'family-members/father-in-law.m4a',
  'mAmi':                  'family-members/mother-in-law.m4a',
  'marmaye':               'family-members/son-in-law.m4a',
  'marmal':                'family-members/daughter-in-law.m4a',
  'tammala / tammale':     'family-members/maternal-uncle.m4a',
  'bhAve':                 'family-members/elder-brother-in-law.m4a',
  'nanike / maitine':      'family-members/younger-brother-in-law.m4a',
  'attai / atyae':         'family-members/sister-in-law-brothers-wife.m4a',
  'maitidi':               'family-members/sister-in-law-husbands-sister.m4a',
  'arvatte':               'family-members/nephew.m4a',
  'kuTuma':                'family-members/family.m4a',
  'kuTumbadalli':          'family-members/relatives.m4a',
  'sisTer':                'family-members/friends.m4a',
  'dOsti':                 'unit1/friend.m4a',

  /* ---------- market: grains & staples ---------- */
  'Ari':   'grains-and-staples/Raw rice.m4a',
  'Nuji':  'grains-and-staples/Broken rice pieces.m4a',
  'Artha': 'grains-and-staples/Flour.m4a',
  'Bele':  'grains-and-staples/Lentils.m4a',
  'Enme':  'grains-and-staples/Sesame oil.m4a',
  'Neer':  'grains-and-staples/Water.m4a',
  'Pela':  'grains-and-staples/Milk.m4a',
  'Nenpu': 'grains-and-staples/Ghee.m4a',

  /* ---------- market: coastal seafood ---------- */
  'Bangude':        'coastal-seafood/mackarel-fish.m4a',
  'Anjal / Surmai': 'coastal-seafood/kingfish.m4a',
  'Boothai':        'coastal-seafood/sardines.m4a',
  'Meen':           'coastal-seafood/fish.m4a',
  'Yetti':          'coastal-seafood/prawns.m4a',
  'Denji':          'coastal-seafood/crab.m4a',
  'Noonji':         'coastal-seafood/squid.m4a',
  'Muru':           'coastal-seafood/reef-cod.m4a',

  /* ---------- market: spices & aromatics ---------- */
  'Munchi':         'spices-and-aromatics/chili.m4a',
  'Paji Munchi':    'spices-and-aromatics/green-chili.m4a',
  'Kanja Munchi':   'spices-and-aromatics/dried-red-chili.m4a',
  'Ulli / Nirulli': 'spices-and-aromatics/onion.m4a',
  'Bollulli':       'spices-and-aromatics/garlic.m4a',
  'Inji':           'spices-and-aromatics/ginger.m4a',
  'Uppu':           'spices-and-aromatics/salt.m4a',
  'Churki':         'spices-and-aromatics/black-pepper.m4a',
  'Thore':          'spices-and-aromatics/cumin.m4a',
  'Sarsu':          'spices-and-aromatics/mustard-seeds.m4a',

  /* ---------- market: vegetables & fruits ---------- */
  'Thev':              'vegetables-and-fruits/taro-leaves.m4a',
  'Pelakaayi':         'vegetables-and-fruits/jackfruit.m4a',
  'Kanchala':          'vegetables-and-fruits/bitter-gourd.m4a',
  'Padpe':             'vegetables-and-fruits/amaranth-leaves.m4a',
  'Kumbala':           'vegetables-and-fruits/pumpkin.m4a',
  'Bende':             'vegetables-and-fruits/okra.m4a',
  'Parangi Pelakaayi': 'vegetables-and-fruits/papaya-or-pineapple.m4a',
  'Gua':               'vegetables-and-fruits/guava.m4a',
  'Booruda':           'vegetables-and-fruits/watermelon.m4a',
  'Baajil':            'vegetables-and-fruits/beaten-rice-poha.m4a',

  /* ---------- unit 2: greetings & register ---------- */
  'Namaskara! Bale.':   'unit2/hello-welcome.m4a',
  'Encha ullar?':       'unit2/how-are-you-formal.m4a',
  'encha ulla?':        'unit2/how-are-you-informal.m4a',
  'pudar enchine?':     'unit2/whats-your-name-formal.m4a',

  /* ---------- unit 2: market words, sentences, questions ---------- */
  'maNoli':                     'unit2/ivy-gourd.m4a',
  'touthe':                     'unit2/cucumber.m4a',
  'koththambari':               'unit2/coriander.m4a',
  'moolangi':                   'unit2/radish.m4a',
  'yAn pOpae':                  'unit2/i-go.m4a',
  'Aye pOpe':                   'unit2/he-goes.m4a',
  'mOlu pOpal':                 'unit2/she-goes.m4a',
  'yAn sAleg pOpae':            'unit2/i-go-to-school.m4a',
  'enkulu dinola pEpar Oduva':  'unit2/we-read-the-newspaper-daily.m4a',
  'nekk Eth?':                  'unit2/how-much-is-this.m4a',
  'vaNas aanDa?':               'unit2/had-your-lunch.m4a',
  'att / ata':                  'unit2/no-statement.m4a',
  'ijji / ijja':                'unit2/no-existence.m4a',
  'undu dAde?':                 'unit2/what-is-this.m4a',
  'Ir dUra pOvondullar?':       'unit2/where-are-you-going.m4a',
  'gaNTae EtAND?':              'unit2/what-time-is-it.m4a',

  /* ---------- unit 3: proverbs ---------- */
  'Dudde doddappa':                               'proverbs/money-is-everything-in-the-real-world.m4a',
  'Haasige ittinathu kaaru pudpavodu.':           'proverbs/live-within-your-means.m4a',
  'Idi murkundala munku mitthe!':                 'proverbs/though-beaten-he-still-argues.m4a',
  'Jana marla jaatre marla?':                     'proverbs/people-behave-unreasonably-when-they-are-in-a-large-crowd.m4a',
  'Mara puttinalpane, naramani poyinalpane':      'proverbs/a-tree-stays-where-it-was-grown.m4a',

  /* ---------- unit 4: rituals ---------- */
  'daiva':        'unit4/deity.m4a',
  'bhoota':       'unit4/spirit-deity.m4a',
  'sthana':       'unit4/shrine.m4a',
  'paddana':      'unit4/oral-folk-epic.m4a',
  'naga kallu':   'unit4/serpent-stone.m4a',
  'naga bana':    'unit4/sacred-serpent-stone.m4a',
  'nagamandala':  'unit4/serpent-worship-ritual.m4a',

  /* ---------- unit 4: festivals & food ---------- */
  'Bisu Parba':   'unit4/tulu-new-year.m4a',
  'bisu kanni':   'unit4/auspicious-new-year-arrangement.m4a',
  'Aati':         'unit4/monsoon-month-in-the-tulu-calendar.m4a',
  'Aati Kalenja': 'unit4/traditional-anti-spirit-dance.m4a',
  'pili':         'unit4/tiger.m4a',
  'nalike':       'unit4/dance.m4a',
  'taase':        'unit4/percussion-drum.m4a',
  'kori':         'unit4/chicken.m4a',
  'rotti':        'unit4/rice-flatbread.m4a',

  /* ---------- unit 4: Yakshagana stage ---------- */
  'mela':         'unit4/yakshagana-troupe.m4a',
  'himmela':      'unit4/background-musicians.m4a',
  'mummela':      'unit4/foreground-dancers.m4a',
  'Bhagavata':    'unit4/lead-singer.m4a',
  'chende':       'unit4/cylindrical-percussion-drum.m4a',
  'maddale':      'unit4/horizontal-hand-drum.m4a',
  'prasanga':     'unit4/yakshagana-story.m4a',

  /* ---------- unit 5: directions & places ---------- */
  'edoru':          'unit5/ahead.m4a',
  'pira':           'unit5/behind.m4a',
  'tenta':          'unit5/left.m4a',
  'balatha':        'unit5/right.m4a',
  'kadal':          'unit5/sea.m4a',
  'ooru':           'unit5/village.m4a',
  'angadi':         'unit5/shop.m4a',
  'maarga':          'unit5/road.m4a',
  'Kudlag pova':    'unit5/lets-go-to-mangaluru.m4a',
  'edoru nilpisi':  'unit5/stop-up-ahead.m4a',

  /* ---------- unit 5: days, times, weather ---------- */
  'Aitara':   'unit5/sunday.m4a',
  'Somara':   'unit5/monday.m4a',
  'Angare':   'unit5/tuesday.m4a',
  'Budara':   'unit5/wednesday.m4a',
  'Gurvara':  'unit5/thursday.m4a',
  'Sukrara':  'unit5/friday.m4a',
  'Sanyara':  'unit5/saturday.m4a',
  'kandele':  'unit5/morning.m4a',
  'madhyana': 'unit5/afternoon.m4a',
  'bayya':    'unit5/evening.m4a',
  'raatri':   'unit5/night.m4a',
  'barsa':    'unit5/rain.m4a',
  'bisilu':   'unit5/sunlight.m4a',
  'chali':    'unit5/cold.m4a',

  /* ---------- unit 5: eating out & slang ---------- */
  'Neer Dosa':               'unit5/neer-dosa.m4a',
  'Kori Rotti':              'unit5/kori-roti.m4a',
  'Bangude Pulimunchi':      'unit5/bangude-pulimunchi.m4a',
  'Urpel Ari':               'unit5/urpel-ari.m4a',
  'Onji glass neer korle':   'unit5/give-a-glass-of-water-please.m4a',
  'Vanas bhaari laikeyundu': 'unit5/the-food-is-very-tasty.m4a',
  'Maare':                   'unit5/dude.m4a',
  'Khanditha':               'unit5/definitely.m4a',
  'Bombaat':                 'unit5/awesome.m4a',
  'Gottunda?':               'unit5/do-you-know.m4a',
  'Andaa?':                  'unit5/is-it.m4a',
  'Chindi':                  'unit5/superb.m4a',
};

/* Shorter spellings also find a recording: "appae" and "amma" both
   find "appae (amma)", and "munchi" finds "Munchi". Built from the
   keys above (split on "/" and brackets, case-insensitive). */
const AUDIO_ALIASES = {};
Object.entries(AUDIO_FILES).forEach(([term, file]) => {
  [term, ...term.split(/[\/()]/)].forEach(part => {
    const key = part.trim().toLowerCase();
    if (key && !(key in AUDIO_ALIASES)) AUDIO_ALIASES[key] = file;
  });
});

// URL for a term's recording, or null if it hasn't been recorded yet.
// encodeURI handles the file names that contain spaces.
function audioSrc(term){
  if (!term) return null;
  const key = term.trim().toLowerCase();
  // "Neer?" (a one-word offer in a conversation) falls back to the "Neer" clip.
  const file = AUDIO_FILES[term] || AUDIO_ALIASES[key] || AUDIO_ALIASES[key.replace(/[?!.]+$/, '')];
  return file ? encodeURI(`audio/${file}`) : null;
}

// Playback speed for every clip: 1 (normal) or 0.75 (slow), chosen by
// the learner and remembered on this device.
function audioRate(){
  try { return Number(localStorage.getItem('tuluAudioRate')) || 1; } catch (e){ return 1; }
}
function setAudioRate(rate){
  try { localStorage.setItem('tuluAudioRate', String(rate)); } catch (e){ /* private mode */ }
}
// Every recording on the site is created through this, so the speed applies everywhere.
function newClip(src){
  const clip = new Audio(src);
  clip.playbackRate = audioRate();
  clip.preservesPitch = true;
  return clip;
}

// Play a term's recording. Calls onMissing if there isn't one (or it
// fails to play). Starting a new clip stops the previous one.
let currentClip = null;
function playTerm(term, onMissing){
  const src = audioSrc(term);
  if (!src){ if (onMissing) onMissing(); return null; }
  if (currentClip) currentClip.pause();
  currentClip = newClip(src);
  currentClip.play().catch(() => { if (onMissing) onMissing(); });
  return currentClip;
}

// The "quoted" Tulu word shown in a quiz prompt, if it has a recording.
// Safe to play before answering: the word is already on screen.
function quizPromptTerm(q){
  const quoted = (q.prompt.match(/"([^"]+)"/) || [])[1];
  return audioSrc(quoted) ? quoted : null;
}

// The Tulu word to play once a quiz question is answered: the answer
// if that's Tulu, otherwise the word in the prompt.
function quizAudioTerm(q){
  return audioSrc(q.answer) ? q.answer : quizPromptTerm(q);
}

// Marks a word chip that has a recording, so CSS can show a 🔊.
function markAudioChip(chip, term){
  chip.classList.toggle('has-audio', !!audioSrc(term));
}
