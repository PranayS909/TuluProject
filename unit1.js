/* ===================================================================
   UNIT 1: FIRST WORDS — content only. The games themselves live in
   unit-engine.js; recordings are mapped in audio-map.js.
   Follows course-draft.md: greetings, yes / no and being polite,
   numbers 1–20, then the tongue-twister bonus. Family words are now
   in Unit 2.

   Words marked `kn` are new from tulu-english-words.md (Tulunada
   Mahathme). They have no recording yet, so their cards show a muted
   speaker until one is added to audio-map.js.
=================================================================== */

/* ---------------------------------------------------------------
   LESSON 1.1 — GREETINGS (term = Tulu, def = English)
--------------------------------------------------------------- */
const LEARN_GREETINGS = [
  { term:'Namaskara', def:'Hello / Greetings' },
  { term:'Swagatha', def:'Welcome' },
  { term:'Bale', def:'Come / Welcome' },
  { term:'Bannaga', def:'Welcome / Upon your arrival' },
  { term:'Saavu', def:'Greetings / Bowing to you' },
  { term:'eDDeppulu', kn:'ಎಡ್ಡೆಪ್ಪುಲು', def:'Greetings (used in wishes)' },
  { term:'Yencha ullar?', def:'How are you?' },
  { term:'Yaan usar ulle', def:'I am fine' },
  { term:'Yencha undu?', def:'How is it going?' },
  { term:'Yedde ponna?', def:'Is everything going well?' },
  { term:'Kushi aand thikaad', def:'Glad to meet you' },
  { term:'Solmelu', def:'Thank you' },
  { term:'Barpe', def:'Goodbye' },
];
const GREETINGS_NOTE = '<em>eDDeppulu</em> is the word inside Tulu wishes, such as “good morning” and “happy birthday”. You will meet those later in the course.';

const GREETINGS_MATCH_PAIRS = [
  { tulu:'Namaskara', en:'hello / greetings' },
  { tulu:'Yencha ullar?', en:'how are you?' },
  { tulu:'Yaan usar ulle', en:'I am fine' },
  { tulu:'Solmelu', en:'thank you' },
  { tulu:'Barpe', en:'goodbye' },
  { tulu:'Swagatha', en:'welcome' },
];

/* ---------------------------------------------------------------
   LESSON 1.2 — YES, NO AND BEING POLITE
--------------------------------------------------------------- */
const LEARN_POLITE = [
  { term:'and', kn:'ಅಂದ್', def:'Yes' },
  { term:'att / ata', def:'No / isn’t it (a statement)' },
  { term:'ijji / ijja', def:'No / isn’t it (something isn’t there)' },
  { term:'Ulai bale', def:'Come in (polite)' },
  { term:'Ulai bola', def:'Come in (casual)' },
  { term:'Bale', def:'Come (polite)' },
  { term:'bala', kn:'ಬಲ', def:'Come (casual)' },
  { term:'Kullule', def:'Please sit down' },
];
const POLITE_NOTE = 'Tulu has a polite way and a casual way to say many things. Use the polite form with elders and people you don’t know, and the casual form with friends and younger family.';

// Respectful vs everyday forms, all from the course's word lists.
const REGISTER_ITEMS = [
  { tulu:'Ulai bale', en:'Come in (polite)', bin:'formal' },
  { tulu:'Bale', en:'Come (polite)', bin:'formal' },
  { tulu:'Encha ullar?', en:'How are you? (polite)', bin:'formal' },
  { tulu:'Ir dUra pOvondullar?', en:'Where are you going? (polite)', bin:'formal' },
  { tulu:'Ulai bola', en:'Come in (casual)', bin:'casual' },
  { tulu:'bala', kn:'ಬಲ', en:'Come (casual)', bin:'casual' },
  { tulu:'encha ulla?', en:'How are you? (casual)', bin:'casual' },
];

// A guest arrives: the learner is the host. Only phrases from this unit.
const DOOR_DIALOGUE = [
  { who:'them', tulu:'Namaskara', en:'Hello' },
  { who:'you', goal:'Greet your guest back.', options:[
    { tulu:'Namaskara', en:'Hello', correct:true },
    { tulu:'Barpe', en:'Goodbye' },
  ]},
  { who:'you', goal:'Your guest is an elder. Invite them in politely.', options:[
    { tulu:'Ulai bale', en:'Come in (polite)', correct:true },
    { tulu:'Ulai bola', en:'Come in (casual): too casual for an elder' },
    { tulu:'Solmelu', en:'Thank you' },
  ]},
  { who:'you', goal:'Offer them a seat.', options:[
    { tulu:'Kullule', en:'Please sit down', correct:true },
    { tulu:'Barpe', en:'Goodbye' },
    { tulu:'Swagatha', en:'Welcome' },
  ]},
  { who:'them', tulu:'Solmelu', en:'Thank you' },
  { who:'you', goal:'Ask how they are.', options:[
    { tulu:'Yencha ullar?', en:'How are you?', correct:true },
    { tulu:'Yaan usar ulle', en:'I am fine' },
  ]},
  { who:'them', tulu:'Yaan usar ulle', en:'I am fine' },
];

/* ---------------------------------------------------------------
   LESSON 1.3 — NUMBERS 1 TO 20
--------------------------------------------------------------- */
const LEARN_NUMBERS = [
  { term:'onji', def:'1' }, { term:'raDD', def:'2' }, { term:'mUji', def:'3' },
  { term:'nAl', def:'4' }, { term:'ain', def:'5' }, { term:'Aji', def:'6' },
  { term:'El', def:'7' }, { term:'enma', def:'8' }, { term:'orumba', def:'9' },
  { term:'patt', def:'10' }, { term:'pattonji', def:'11' }, { term:'padiraDD', def:'12' },
  { term:'padimUji', def:'13' }, { term:'padinAl', def:'14' }, { term:'padinain', def:'15' },
  { term:'padinAji', def:'16' }, { term:'padinel', def:'17' }, { term:'padinenma', def:'18' },
  { term:'padinorumba', def:'19' }, { term:'irva', def:'20' },
];
const NUMBERS_NOTE = 'Also heard: some speakers say <em>eDma</em> for 8 and <em>padraaD</em> for 12. The tens keep going the same way: muppa (30), nalpa (40), aiva (50), ajipa (60), elpa (70), enpa (80), sonpa (90), nUdu (100). You will learn those at the market in Unit 5.';

const NUMBERS_DRAG_PAIRS = [1,2,3,4,5,6,7,8,9,10].map((n, i) => ({
  tulu: LEARN_NUMBERS[i].term, en:`${n}`, dots:n,
}));

/* ---------------------------------------------------------------
   CHECKPOINT QUIZ
--------------------------------------------------------------- */
const QUIZ_QUESTIONS = [
  { prompt:'What does "Namaskara" mean?', answer:'Hello / Greetings', choices:['Hello / Greetings','Goodbye','Thank you','Welcome'] },
  { prompt:'How do you say "how are you?" in Tulu?', answer:'Yencha ullar?', choices:['Yencha ullar?','Yaan usar ulle','Solmelu','Barpe'] },
  { prompt:'What does "Solmelu" mean?', answer:'Thank you', choices:['Thank you','Goodbye','Welcome','Please sit down'] },
  { prompt:'What does "Kushi aand thikaad" mean?', answer:'Glad to meet you', choices:['Glad to meet you','How is it going?','I am fine','Come in'] },
  { prompt:'Which word means "yes"?', answer:'and', choices:['and','att / ata','ijji / ijja','bala'] },
  { prompt:'An elder visits your home. How do you invite them in?', answer:'Ulai bale', choices:['Ulai bale','Ulai bola','Barpe','Yencha undu?'] },
  { prompt:'Which is the casual way to say "come"?', answer:'bala', choices:['bala','Bale','Kullule','Swagatha'] },
  { prompt:'What does "Kullule" mean?', answer:'Please sit down', choices:['Please sit down','Come in','Thank you','Welcome'] },
  { prompt:'What does "irva" mean?', answer:'20', choices:['20','12','2','10'] },
  { prompt:'What is "raDD" in numbers?', answer:'2', choices:['2','20','12','7'] },
  { prompt:'How do you say "5" in Tulu?', answer:'ain', choices:['ain','El','Aji','nAl'] },
  { prompt:'What does "padimUji" mean?', answer:'13', choices:['13','3','30','16'] },
];

/* ---------------------------------------------------------------
   BONUS — TONGUE TWISTERS. No recordings yet, so the "Say it with me"
   pacer just lights up each word for learners to chant along.
--------------------------------------------------------------- */
const TWISTERS = [
  { title:'The Grandmother Twist',
    tulu:'Ammana amma ajji, ajjina amma pijji', kn:'ಅಮ್ಮನ ಅಮ್ಮ ಅಜ್ಜಿ, ಅಜ್ಜಿನ ಅಮ್ಮ ಪಿಜ್ಜಿ',
    meaning:"Mother's mother is grandmother, grandmother's mother is great-grandmother.",
    tip:'Repeating the double consonants (mm, jj) quickly without tripping over the vowel shifts between amma, ajji and pijji.' },
  { title:'The Jackfruit & Mango Twist',
    tulu:'Pela kai paccadi, kukku kai uppad', kn:'ಪೆಲಕಾಯಿ ಪಚ್ಚಡಿ, ಕುಕ್ಕುಕಾಯಿ ಉಪ್ಪಡ್',
    meaning:'Jackfruit mash, raw mango pickle.',
    tip:'Alternating rapidly between the hard k sounds and crisp p sounds.' },
  { title:'The Little Bird Twist',
    tulu:'Kariya kuruvi kariya marata kodit kullundu', kn:'ಕರಿಯ ಕುರುವಿ ಕರಿಯ ಮರತ ಕೊಡಿಟ್ ಕುಲ್ಲುಂಡು',
    meaning:'A black sparrow is sitting on the tip of a black tree.',
    tip:'Managing the rolling r and the t and d sounds in quick succession.' },
  { title:'The Cat & Milk Twist',
    tulu:'Puchche per parnd, per puchche parnd', kn:'ಪುಚ್ಚೆ ಪೇರ್ ಪರ್ಂಡ್, ಪೇರ್ ಪುಚ್ಚೆ ಪರ್ಂಡ್',
    meaning:'The cat drank the milk, the milk drank the cat.',
    tip:'Swapping the word order halfway through, while keeping the double ch in puchche crisp.' },
];

const TWISTER_PAIRS = TWISTERS.map(t => ({ tulu:t.tulu, kn:t.kn, en:t.meaning }));

// Put the twister back together: the cat & milk one swaps its own words,
// so the order is the whole puzzle.
const TWISTER_BUILDS = [
  { en:'The cat drank the milk, the milk drank the cat.', words:['Puchche', 'per', 'parnd', 'per', 'puchche', 'parnd'] },
  { en:'A black sparrow is sitting on the tip of a black tree.', words:['Kariya', 'kuruvi', 'kariya', 'marata', 'kodit', 'kullundu'] },
];

/* ---------------------------------------------------------------
   UNIT CONFIG — run by unit-engine.js
--------------------------------------------------------------- */
const asCards = (list) => list.map(x => ({ tulu:x.term, kn:x.kn, en:x.def }));

window.UNIT = {
  key:'unit-1',
  version:2, // the 10-unit course rebuild; older saves start fresh
  title:'Unit 1',
  next:{ href:'unit2.html', label:'Go to Unit 2' },
  steps:[
    // 1.1 Greetings
    { type:'learn', title:'Greetings', desc:'Tap a card to hear it spoken and see what it means.', items:asCards(LEARN_GREETINGS), note:GREETINGS_NOTE },
    { type:'match', title:'Match the greetings', desc:'Tap a Tulu phrase on the left, then its English meaning on the right.', pairs:GREETINGS_MATCH_PAIRS },
    { type:'listen', title:'Listen and pick', desc:'Play each clip without looking, then pick the phrase you heard.', items:asCards(LEARN_GREETINGS), rounds:6 },
    // 1.2 Yes, no and being polite
    { type:'learn', title:'Yes, no and being polite', desc:'Tap a card to hear it spoken and see what it means.', items:asCards(LEARN_POLITE), note:POLITE_NOTE },
    { type:'sort', title:'Polite or casual?', desc:'Tap a phrase, then tap the group it belongs in.',
      bins:[ { key:'formal', label:'Polite', hint:'For elders and people you don\'t know' }, { key:'casual', label:'Casual', hint:'For friends and younger family' } ],
      items:REGISTER_ITEMS, note:'Notice that the polite forms often end in -r or -e: ullar, pOvondullar, bale.' },
    { type:'dialogue', title:'A guest at the door', desc:'An elder visits your home. Choose what to say at each turn. Tap a wrong answer to see what it means.', speaker:'Guest', lines:DOOR_DIALOGUE },
    // 1.3 Numbers 1 to 20
    { type:'learn', title:'Numbers', desc:'Tap a card to hear it spoken and see the number.', items:asCards(LEARN_NUMBERS), note:NUMBERS_NOTE },
    { type:'drag', title:'Count the dots', desc:'Drag each word onto the tile with the same number of dots. You can also tap a word, then tap a tile.', pairs:NUMBERS_DRAG_PAIRS },
    { type:'listen', title:'Which number?', desc:'Play each clip without looking, then pick the number you heard.', items:asCards(LEARN_NUMBERS), rounds:6 },
    // Bonus: tongue twisters
    { type:'twisters', title:'Tongue twisters', desc:'Four playful Tulu tongue twisters. Press "Say it with me" and chant each word as it lights up, slow, then faster, then fastest!', items:TWISTERS,
      note:'Tongue twisters change from village to village. If yours goes differently, <a class="text-link" href="contribute.html">tell us</a>.' },
    { type:'match', kind:'Bonus', title:'Match the twisters', desc:'Tap a tongue twister, then what it means.', pairs:TWISTER_PAIRS },
    { type:'build', kind:'Bonus', title:'Twist the order', desc:'Tap the words in the right order to rebuild each twister.', sentences:TWISTER_BUILDS },
    // Checkpoint
    { type:'quiz', title:'Checkpoint quiz', desc:'A short round mixing greetings, polite words and numbers.', questions:QUIZ_QUESTIONS },
  ],
};
