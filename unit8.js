/* ===================================================================
   UNIT 8: READING TULU (was Unit 3; internal key still unit-3) — content only (games live in unit-engine.js).
   Most Tulu today is printed in the Kannada script, as are the signs
   and menus across Tulu Nadu, so this unit teaches reading it.

   Letters come from lipi-data.js (generated from the Unicode tables).
   The word lists below are DRAFT: they haven't yet been checked by a
   Tulu speaker. Fix anything wrong right here.
=================================================================== */

const KN_VOWELS = LIPI_VOWELS.map(v => ({ kn:v.kn, rom:v.rom }));
const KN_CONSONANTS = LIPI_CONSONANT_GROUPS.flatMap(g => g.items).map(c => ({ kn:c.kn, rom:c.rom }));

// Words from Units 1–2, now written in Kannada script.
// Words from Units 1 to 4, now in Kannada script.
const KNOWN_WORDS = [
  { kn:'ನಮಸ್ಕಾರ', rom:'namaskāra', en:'hello' },
  { kn:'ನೀರ್', rom:'nīr', en:'water' },
  { kn:'ತುಳು', rom:'tuḷu', en:'Tulu' },
  { kn:'ಒಂಜಿ', rom:'onji', en:'one' },
  { kn:'ರಡ್ಡ್', rom:'raḍḍ', en:'two' },
  { kn:'ಮೂಜಿ', rom:'mūji', en:'three' },
  { kn:'ನಾಲ್', rom:'nāl', en:'four' },
  { kn:'ಐನ್', rom:'ain', en:'five' },
  { kn:'ಅಜ್ಜಿ', rom:'ajji', en:'grandmother' },
  { kn:'ಮಗಳ್', rom:'magaḷ', en:'daughter' },
  { kn:'ಎನ್ನ', rom:'enna', en:'my' },
  { kn:'ನಮ್ಮ', rom:'namma', en:'our' },
  { kn:'ಏರ್', rom:'ēr', en:'who' },
  { kn:'ದಾದ', rom:'dāda', en:'what' },
  { kn:'ಒಲ್ಪ', rom:'olpa', en:'where' },
  { kn:'ಇಂದು', rom:'indu', en:'this' },
  { kn:'ಮುಲ್ಪ', rom:'mulpa', en:'here' },
  { kn:'ಬೋಡು', rom:'bōḍu', en:'want' },
  { kn:'ತರೆ', rom:'tare', en:'head' },
  { kn:'ಕಣ್ಣ್', rom:'kaṇṇ', en:'eye' },
  { kn:'ಕೆಬಿ', rom:'kebi', en:'ear' },
  { kn:'ಕೈ', rom:'kai', en:'hand' },
  { kn:'ಕಾರ್', rom:'kār', en:'leg' },
  { kn:'ಕೆಂಪು', rom:'kempu', en:'red' },
  { kn:'ಕಪ್ಪು', rom:'kappu', en:'black' },
  { kn:'ಪಚ್ಚೆ', rom:'pacce', en:'green' },
];
// Words from Units 5 to 7.
const KNOWN_WORDS_2 = [
  { kn:'ಮೀನ್', rom:'mīn', en:'fish' },
  { kn:'ಕುಕ್ಕು', rom:'kukku', en:'mango' },
  { kn:'ತಾರಾಯಿ', rom:'tārāyi', en:'coconut' },
  { kn:'ಬಟಾಟೆ', rom:'baṭāṭe', en:'potato' },
  { kn:'ಬದನೆ', rom:'badane', en:'brinjal' },
  { kn:'ಇಲ್ಲ್', rom:'ill', en:'house' },
  { kn:'ಅಡ್ಪಿಲ್', rom:'aḍpil', en:'kitchen' },
  { kn:'ಕಂಡಿ', rom:'kaṇḍi', en:'window' },
  { kn:'ಜಗಲಿ', rom:'jagali', en:'veranda' },
  { kn:'ಮಾಡ್', rom:'māḍ', en:'roof' },
  { kn:'ನುಪ್ಪು', rom:'nuppu', en:'cooked rice' },
  { kn:'ರಾಗಿ', rom:'rāgi', en:'ragi (finger millet)' },
  { kn:'ಕುಲ್ದು', rom:'kuldu', en:'sit' },
  { kn:'ಪೋಲ', rom:'pōla', en:'go' },
  { kn:'ತೂಲ', rom:'tūla', en:'see / look' },
  { kn:'ಕೊರು', rom:'koru', en:'give' },
];

// Signs you'll see around Mangaluru and Udupi. Signs are mostly in
// Kannada, so some of these are Kannada words rather than Tulu.
const SIGNBOARDS = [
  { kn:'ಹೋಟೆಲ್', rom:'hōṭel', en:'hotel / restaurant' },
  { kn:'ಬಸ್ ನಿಲ್ದಾಣ', rom:'bas nildāṇa', en:'bus stand' },
  { kn:'ಮೀನ್ ಊಟ', rom:'mīn ūṭa', en:'fish meal' },
  { kn:'ಅಂಗಡಿ', rom:'aṅgaḍi', en:'shop' },
  { kn:'ಮಂಗಳೂರು', rom:'maṅgaḷūru', en:'Mangaluru' },
  { kn:'ಕುಡ್ಲ', rom:'kuḍla', en:'Kudla (the Tulu name for Mangaluru)' },
  { kn:'ಉಡುಪಿ', rom:'uḍupi', en:'Udupi' },
  // Market signs: produce names from Unit 5, as chalked on a stall board.
  { kn:'ನಾರಂಗಾಯ್', rom:'nāraṅgāy', en:'lemons (market sign)' },
  { kn:'ಚಿಕ್ಕು', rom:'cikku', en:'chikoo (market sign)' },
  { kn:'ದ್ರಾಕ್ಷೆ', rom:'drākṣe', en:'grapes (market sign)' },
  { kn:'ಇರೆಕೋಸ್', rom:'irekōs', en:'cabbage (market sign)' },
];

// Five proverbs, drawn at random from a list of 30 supplied for the
// course (four with crude or adult themes were left out of the draw).
const PROVERBS = [
  { tulu:'Dudde doddappa',
    literal:'Money is the godfather.',
    meaning:'Money is everything in the real world.' },
  { tulu:'Haasige ittinathu kaaru pudpavodu.',
    literal:'Stretch your legs as much as the bed.',
    meaning:'Live within your means.' },
  { tulu:'Idi murkundala munku mitthe!',
    literal:'Though he drowned completely, his nose is still above the water.',
    meaning:'Though beaten, he still argues.' },
  { tulu:'Jana marla jaatre marla?',
    literal:'Are the people foolish, or is the crowd foolish?',
    meaning:'People behave unreasonably when they are in a large crowd.' },
  { tulu:'Mara puttinalpane, naramani poyinalpane',
    meaning:'A tree stays where it was grown, but a person can do well wherever they go.' },
];

// "What does this proverb mean?" — the other proverbs' meanings are the wrong answers.
function proverbQuestions(list){
  return list.map(p => ({
    prompt:`What does "${p.tulu}" mean?`,
    answer:p.meaning,
    choices:[p.meaning, ...list.filter(x => x !== p).map(x => x.meaning).slice(0, 3)],
  }));
}

// "Which letter makes this sound?" — built from the letter tables.
function letterQuestions(letters, count){
  return shuffle(letters).slice(0, count).map(answer => ({
    prompt:`Which letter makes the sound "${answer.rom}"?`,
    answer:answer.kn,
    choices:[answer.kn, ...shuffle(letters.filter(l => l !== answer)).slice(0, 3).map(l => l.kn)],
  }));
}

/* ---------------------------------------------------------------
   UNIT CONFIG — run by unit-engine.js
--------------------------------------------------------------- */
window.UNIT = {
  key:'unit-3',
  version:2, // a second reading round was added, so saved step positions changed
  title:'Unit 8',
  draft:true,
  hideScriptSwitch:true,
  next:{ href:'unit9.html', label:'Go to Unit 9' },
  steps:[
    { type:'alphabet', title:'Vowels · ಸ್ವರಗಳು', desc:'These stand on their own at the start of a word. Inside a word, each vowel becomes a small sign attached to a consonant.', letters:KN_VOWELS,
      note:'Tulu uses the same letters as Kannada. Some writers add marks for sounds Kannada doesn\'t have, but everyday print uses the standard alphabet. Curious about the older, Tigalari-based Tulu script? Try <a href="tulu-lipi.html">Learn Tulu Lipi</a>.' },
    { type:'letters', title:'Vowel sounds', desc:'Look at each letter and pick its sound.', letters:KN_VOWELS, rounds:8 },
    { type:'alphabet', title:'Consonants · ವ್ಯಂಜನಗಳು', desc:'Each consonant carries a built-in "a" sound, just like in Tulu Lipi.', letters:KN_CONSONANTS },
    { type:'letters', title:'Consonant sounds', desc:'Look at each letter and pick its sound.', letters:KN_CONSONANTS, rounds:10 },
    { type:'quiz', title:'Find the letter', desc:'Now the other way round: hear the sound in your head, then find the letter.', questions:letterQuestions([...KN_VOWELS, ...KN_CONSONANTS], 8) },
    { type:'read', title:'Words you already know', desc:'Words from Units 1 to 4, now in Kannada script. First pick how it sounds, then what it means.', items:KNOWN_WORDS },
    { type:'read', title:'More words you know', desc:'Words from Units 5 to 7: the market, the kitchen and the verbs.', items:KNOWN_WORDS_2 },
    { type:'read', title:'Reading signboards', desc:'Signs and menus across Tulu Nadu are mostly in Kannada script. Can you read these?', items:SIGNBOARDS,
      note:'Coming later in this unit: short reading passages, once a Tulu speaker has chosen and translated them.' },
    { type:'proverbs', kind:'Bonus', title:'Tulu proverbs', desc:'Five coastal sayings, with what they say word for word and what they really mean.', items:PROVERBS },
    { type:'quiz', kind:'Bonus', title:'What does it mean?', desc:'Match each proverb to its meaning.', questions:proverbQuestions(PROVERBS) },
  ],
};
