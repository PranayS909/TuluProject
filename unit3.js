/* ===================================================================
   UNIT 3: ASKING QUESTIONS — content only. The games themselves live
   in unit-engine.js; recordings are mapped in audio-map.js.
   Follows course-draft.md: question words, this / that / here /
   there, everyday questions (from the old Unit 2), and want / don't
   want.

   Words marked `kn` are new from tulu-english-words.md (Tulunada
   Mahathme). They have no recording yet, so their cards show a muted
   speaker until one is added to audio-map.js.
=================================================================== */

/* ---------------------------------------------------------------
   LESSON 3.1 — QUESTION WORDS (all new)
--------------------------------------------------------------- */
const LEARN_QUESTION_WORDS = [
  { term:'ehr', kn:'ಏರ್', def:'Who' },
  { term:'ehreg', kn:'ಏರೆಗ್', def:'To whom' },
  { term:'daada', kn:'ದಾದ', def:'What' },
  { term:'ov', kn:'ಒವ್', def:'Which' },
  { term:'olpa', kn:'ಒಲ್ಪ', def:'Where' },
  { term:'ehpa / edaga', kn:'ಏಪ / ಎದಗ', def:'When' },
  { term:'encha', kn:'ಎಂಚ', def:'How' },
  { term:'oyT', kn:'ಒಯ್ಟ್', def:'In what' },
  { term:'daaye', kn:'ದಾಯೆ', def:'Why' },
];
const QUESTION_WORDS_NOTE = 'You already know one: <em>encha</em> (how) is the start of “Encha ullar?”, how are you?';

const QUESTION_WORD_PAIRS = [
  { tulu:'ehr', kn:'ಏರ್', en:'who' },
  { tulu:'daada', kn:'ದಾದ', en:'what' },
  { tulu:'ov', kn:'ಒವ್', en:'which' },
  { tulu:'olpa', kn:'ಒಲ್ಪ', en:'where' },
  { tulu:'ehpa / edaga', kn:'ಏಪ / ಎದಗ', en:'when' },
  { tulu:'encha', kn:'ಎಂಚ', en:'how' },
  { tulu:'daaye', kn:'ದಾಯೆ', en:'why' },
];

// No recordings yet for these, so this round is read, not heard.
const QUESTION_WORD_QUIZ = [
  { prompt:'You want to know where the shop is. Which word do you start with?', answer:'olpa', choices:['olpa','ehr','daaye','ehpa / edaga'] },
  { prompt:'You want to know who is at the door. Which word do you need?', answer:'ehr', choices:['ehr','daada','ov','encha'] },
  { prompt:'You want to know why the bus is late. Which word do you need?', answer:'daaye', choices:['daaye','olpa','ehreg','encha'] },
  { prompt:'You want to know when the festival starts. Which word do you need?', answer:'ehpa / edaga', choices:['ehpa / edaga','ehr','daada','ov'] },
  { prompt:'You want to know which mango is ripe. Which word do you need?', answer:'ov', choices:['ov','daaye','olpa','ehr'] },
  { prompt:'What does "ehreg" mean?', answer:'To whom', choices:['To whom','Who','Where','In what'] },
];

/* ---------------------------------------------------------------
   LESSON 3.2 — THIS, THAT, HERE AND THERE (all new)
--------------------------------------------------------------- */
const LEARN_POINTING = [
  { term:'indu', kn:'ಇಂದು', def:'This' },
  { term:'av', kn:'ಅವ್', def:'That' },
  { term:'mulpa', kn:'ಮುಲ್ಪ', def:'Here' },
  { term:'alpa', kn:'ಅಲ್ಪ', def:'There' },
];
const POINTING_NOTE = 'Spot the pattern with <em>olpa</em> (where): <em>mulpa</em> is here, <em>alpa</em> is there, <em>olpa</em> asks where.';

const NEAR_FAR_ITEMS = [
  { tulu:'indu', kn:'ಇಂದು', en:'This', bin:'near' },
  { tulu:'mulpa', kn:'ಮುಲ್ಪ', en:'Here', bin:'near' },
  { tulu:'av', kn:'ಅವ್', en:'That', bin:'far' },
  { tulu:'alpa', kn:'ಅಲ್ಪ', en:'There', bin:'far' },
];

/* ---------------------------------------------------------------
   LESSON 3.3 — EVERYDAY QUESTIONS (live, from the old Unit 2)
--------------------------------------------------------------- */
const LEARN_EVERYDAY_QUESTIONS = [
  { term:'undu dAde?', def:'What is this?' },
  { term:'nekk Eth?', def:'How much is this?' },
  { term:'gaNTae EtAND?', def:'What time is it?' },
  { term:'Ir dUra pOvondullar?', def:'Where are you going? (polite)' },
  { term:'vaNas aanDa?', def:'Did you have food?' },
  { term:'Cha aanda?', def:'Did you have tea or coffee?' },
  { term:'Ullara?', def:'Are you there?' },
  { term:'encha ulla?', def:'How are you? (casual)' },
];

const PHRASE_PAIRS = [
  { tulu:'undu dAde?', en:'what is this?' },
  { tulu:'nekk Eth?', en:'how much is this?' },
  { tulu:'gaNTae EtAND?', en:'what time is it?' },
  { tulu:'vaNas aanDa?', en:'did you have food?' },
  { tulu:'Cha aanda?', en:'did you have tea or coffee?' },
];

const QUESTION_PAIRS = [
  { tulu:'att / ata', en:'no / isn’t it (statement)' },
  { tulu:'ijji / ijja', en:'no / isn’t it (existence)' },
  { tulu:'Ir dUra pOvondullar?', en:'where are you going? (polite)' },
  { tulu:'Ullara?', en:'are you there?' },
  { tulu:'encha ulla?', en:'how are you? (casual)' },
];

// A short visit to a shop, built only from phrases taught in Units 1–3.
const SHOP_DIALOGUE = [
  { who:'them', tulu:'Namaskara! Bale.', en:'Hello! Welcome.' },
  { who:'you', goal:'Greet the shopkeeper back.', options:[
    { tulu:'Namaskara', en:'Hello', correct:true },
    { tulu:'Barpe', en:'Goodbye' },
  ]},
  { who:'them', tulu:'Yencha ullar?', en:'How are you?' },
  { who:'you', goal:'Say you are fine.', options:[
    { tulu:'Yaan usar ulle', en:'I am fine', correct:true },
    { tulu:'Swagatha', en:'Welcome' },
    { tulu:'undu dAde?', en:'What is this?' },
  ]},
  { who:'you', goal:'Point at something you don’t recognise and ask what it is.', options:[
    { tulu:'undu dAde?', en:'What is this?', correct:true },
    { tulu:'gaNTae EtAND?', en:'What time is it?' },
    { tulu:'Kullule', en:'Please sit down' },
  ]},
  { who:'you', goal:'Now ask how much it is.', options:[
    { tulu:'nekk Eth?', en:'How much is this?', correct:true },
    { tulu:'Ullara?', en:'Are you there?' },
    { tulu:'Cha aanda?', en:'Did you have tea or coffee?' },
  ]},
  { who:'them', tulu:'vaNas aanDa?', en:'Did you have food?' },
  { who:'you', goal:'Thank them as you leave.', options:[
    { tulu:'Solmelu', en:'Thank you', correct:true },
    { tulu:'Ullara?', en:'Are you there?' },
  ]},
];

/* ---------------------------------------------------------------
   LESSON 3.4 — WANT AND DON'T WANT (new)
--------------------------------------------------------------- */
const LEARN_WANT = [
  { term:'bohDu', kn:'ಬೋಡು', def:'Want' },
  { term:'boDchi', kn:'ಬೊಡ್ಚಿ', def:'Don’t want' },
];
const WANT_NOTE = 'Short answers are enough at the table: someone offers you something, and you say <em>bohDu</em> or <em>boDchi</em>. Fuller sentences come later, once a Tulu speaker has checked them.';

// A host offers food and drink; each offer is a single word from earlier.
const OFFER_DIALOGUE = [
  { who:'them', tulu:'Ulai bale', en:'Come in' },
  { who:'them', tulu:'Neer?', en:'Water?' },
  { who:'you', goal:'You are thirsty. Say you want it.', options:[
    { tulu:'bohDu', en:'Want', correct:true },
    { tulu:'boDchi', en:'Don’t want' },
  ]},
  { who:'them', tulu:'Meen?', en:'Fish?' },
  { who:'you', goal:'You don’t eat fish. Say you don’t want it.', options:[
    { tulu:'boDchi', en:'Don’t want', correct:true },
    { tulu:'bohDu', en:'Want' },
  ]},
  { who:'them', tulu:'Pela?', en:'Milk?' },
  { who:'you', goal:'Say you want some.', options:[
    { tulu:'bohDu', en:'Want', correct:true },
    { tulu:'boDchi', en:'Don’t want' },
  ]},
  { who:'you', goal:'Thank your host.', options:[
    { tulu:'Solmelu', en:'Thank you', correct:true },
    { tulu:'Barpe', en:'Goodbye' },
  ]},
];

/* ---------------------------------------------------------------
   CHECKPOINT — QUESTION AND ANSWER
   Hear (or read) a question, pick a sensible reply. Built on the quiz
   game: the quoted question plays its recording when it has one.
--------------------------------------------------------------- */
const QA_QUESTIONS = [
  { prompt:'Someone asks "Yencha ullar?". What is a good reply?', answer:'Yaan usar ulle', choices:['Yaan usar ulle','undu dAde?','Barpe','nekk Eth?'] },
  { prompt:'Someone asks "vaNas aanDa?". What are they asking?', answer:'Did you have food?', choices:['Did you have food?','What time is it?','Where are you going?','How much is this?'] },
  { prompt:'You want to know the price of the mangoes. What do you ask?', answer:'nekk Eth?', choices:['nekk Eth?','undu dAde?','gaNTae EtAND?','Ullara?'] },
  { prompt:'You knock on a door. What do you call out?', answer:'Ullara?', choices:['Ullara?','Kullule','Swagatha','gaNTae EtAND?'] },
  { prompt:'Someone asks "gaNTae EtAND?". What do they want to know?', answer:'The time', choices:['The time','Your name','The price','Where you are going'] },
  { prompt:'Someone offers you water and you are thirsty. What do you say?', answer:'bohDu', choices:['bohDu','boDchi','daaye','alpa'] },
  { prompt:'Which word asks "where"?', answer:'olpa', choices:['olpa','mulpa','alpa','ov'] },
  { prompt:'What does "mulpa" mean?', answer:'Here', choices:['Here','There','Where','This'] },
  { prompt:'An elder asks "Ir dUra pOvondullar?". What are they asking?', answer:'Where are you going?', choices:['Where are you going?','How are you?','Did you have food?','Are you there?'] },
  { prompt:'What does "daaye" mean?', answer:'Why', choices:['Why','Who','What','When'] },
];

/* ---------------------------------------------------------------
   UNIT CONFIG — run by unit-engine.js
--------------------------------------------------------------- */
const asCards = (list) => list.map(x => ({ tulu:x.term, kn:x.kn, en:x.def }));

window.UNIT = {
  key:'unit-questions', // new in the 10-unit course; old Unit 3 (unit-3) is now Unit 8
  title:'Unit 3',
  next:{ href:'unit4.html', label:'Go to Unit 4' },
  steps:[
    // 3.1 Question words
    { type:'learn', title:'Question words', desc:'Tap a card to see what each word means.', items:asCards(LEARN_QUESTION_WORDS), note:QUESTION_WORDS_NOTE },
    { type:'match', title:'Match the question words', desc:'Tap a Tulu word on the left, then its English meaning on the right.', pairs:QUESTION_WORD_PAIRS },
    { type:'quiz', title:'Which word do you need?', desc:'Read each situation and pick the question word.', questions:QUESTION_WORD_QUIZ },
    // 3.2 This, that, here and there
    { type:'learn', title:'This, that, here and there', desc:'Tap a card to see what each word means.', items:asCards(LEARN_POINTING), note:POINTING_NOTE },
    { type:'sort', title:'Near or far?', desc:'Tap a word, then tap the group it belongs in.',
      bins:[ { key:'near', label:'Near', hint:'Close to you' }, { key:'far', label:'Far', hint:'Over there' } ],
      items:NEAR_FAR_ITEMS },
    // 3.3 Everyday questions
    { type:'learn', title:'Everyday questions', desc:'Tap a card to hear it spoken and see what it means.', items:asCards(LEARN_EVERYDAY_QUESTIONS) },
    { type:'match', title:'Everyday phrases', desc:'Tap a Tulu phrase, then tap what it means.', pairs:PHRASE_PAIRS },
    { type:'drag', title:'Questions & answers', desc:'Drag each Tulu word or phrase onto what it means.', pairs:QUESTION_PAIRS },
    { type:'dialogue', title:'At the shop', desc:'Choose what to say at each turn. Tap a wrong answer to see what it means.', speaker:'Shopkeeper', lines:SHOP_DIALOGUE },
    // 3.4 Want and don't want
    { type:'learn', title:'Want and don’t want', desc:'Tap a card to see what each word means.', items:asCards(LEARN_WANT), note:WANT_NOTE },
    { type:'dialogue', title:'At a friend’s house', desc:'Your friend’s mother offers you food and drink. Choose what to say at each turn.', speaker:'Host', lines:OFFER_DIALOGUE },
    // Checkpoint
    { type:'quiz', title:'Checkpoint: question and answer', desc:'Hear or read each question, then pick a sensible answer.', questions:QA_QUESTIONS },
  ],
};
