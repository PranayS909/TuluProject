/* ===================================================================
   UNIT 4: MY BODY AND COLOURS — content only. The games themselves
   live in unit-engine.js; recordings are mapped in audio-map.js.
   Follows course-draft.md: head and face, hands and fingers, the
   body, then colours.

   Every word here is new from tulu-english-words.md (Tulunada
   Mahathme), so none has a recording yet and the cards show a muted
   speaker. The draft's "tap the picture" game is waiting on photos of
   a face, a hand and a whole person; until then the body lessons use
   matching, drag and quiz games.

   Left out on purpose: the list's word for "breast" (ಮಿರೆ), as the
   course is for children. See course-draft.md, Lesson 4.3.
=================================================================== */

/* ---------------------------------------------------------------
   LESSON 4.1 — HEAD AND FACE
--------------------------------------------------------------- */
const LEARN_HEAD = [
  { term:'tare', kn:'ತರೆ', def:'Head' },
  { term:'kucchi / kujal', kn:'ಕುಚ್ಚಿ / ಕುಜಲ್', def:'Hair' },
  { term:'munDa', kn:'ಮುಂಡ', def:'Forehead' },
  { term:'kurbu', kn:'ಕುರ್ಬು', def:'Eyebrow' },
  { term:'kaNN', kn:'ಕಣ್ಣ್', def:'Eye' },
  { term:'kaNNarenke', kn:'ಕಣ್ಣರೆಂಕೆ', def:'Eyelid' },
  { term:'kebi', kn:'ಕೆಬಿ', def:'Ear' },
  { term:'moonku', kn:'ಮೂಂಕು', def:'Nose' },
  { term:'keppe', kn:'ಕೆಪ್ಪೆ', def:'Cheek' },
  { term:'bimma', kn:'ಬಿಮ್ಮ', def:'Lip' },
  { term:'kooli / paru', kn:'ಕೂಲಿ / ಪರು', def:'Tooth' },
  { term:'naalayi', kn:'ನಾಲಯಿ', def:'Tongue' },
  { term:'kekkil / kanTel', kn:'ಕೆಕ್ಕಿಲ್ / ಕಂಟೆಲ್', def:'Neck' },
  { term:'donDe', kn:'ದೊಂಡೆ', def:'Throat' },
];
const HEAD_NOTE = 'Notice <em>kaNN</em> (eye) inside <em>kaNNarenke</em> (eyelid).';

const HEAD_MATCH = [
  { tulu:'tare', kn:'ತರೆ', en:'head' },
  { tulu:'kaNN', kn:'ಕಣ್ಣ್', en:'eye' },
  { tulu:'kebi', kn:'ಕೆಬಿ', en:'ear' },
  { tulu:'moonku', kn:'ಮೂಂಕು', en:'nose' },
  { tulu:'bimma', kn:'ಬಿಮ್ಮ', en:'lip' },
  { tulu:'naalayi', kn:'ನಾಲಯಿ', en:'tongue' },
];

const HEAD_DRAG = [
  { tulu:'kucchi / kujal', kn:'ಕುಚ್ಚಿ / ಕುಜಲ್', en:'hair' },
  { tulu:'munDa', kn:'ಮುಂಡ', en:'forehead' },
  { tulu:'kurbu', kn:'ಕುರ್ಬು', en:'eyebrow' },
  { tulu:'keppe', kn:'ಕೆಪ್ಪೆ', en:'cheek' },
  { tulu:'kooli / paru', kn:'ಕೂಲಿ / ಪರು', en:'tooth' },
  { tulu:'kekkil / kanTel', kn:'ಕೆಕ್ಕಿಲ್ / ಕಂಟೆಲ್', en:'neck' },
];

/* ---------------------------------------------------------------
   LESSON 4.2 — HANDS AND FINGERS
--------------------------------------------------------------- */
const LEARN_HANDS = [
  { term:'kai', kn:'ಕೈ', def:'Hand' },
  { term:'raTTe', kn:'ರಟ್ಟೆ', def:'Arm' },
  { term:'angai', kn:'ಅಂಗೈ', def:'Palm' },
  { term:'birel', kn:'ಬಿರೆಲ್', def:'Finger' },
  { term:'kombabirel', kn:'ಕೊಂಬಬಿರೆಲ್', def:'Thumb' },
  { term:'naDpat birel', kn:'ನಡ್ಪತ್ ಬಿರೆಲ್', def:'Middle finger' },
  { term:'ungila birel', kn:'ಉಂಗಿಲ ಬಿರೆಲ್', def:'Ring finger' },
  { term:'kinnibirel', kn:'ಕಿನ್ನಿಬಿರೆಲ್', def:'Little finger' },
];
const HANDS_NOTE = 'Every finger ends in <em>birel</em> (finger), so once you know <em>birel</em> you can spot all of them.';

const FINGER_MATCH = [
  { tulu:'kombabirel', kn:'ಕೊಂಬಬಿರೆಲ್', en:'thumb' },
  { tulu:'naDpat birel', kn:'ನಡ್ಪತ್ ಬಿರೆಲ್', en:'middle finger' },
  { tulu:'ungila birel', kn:'ಉಂಗಿಲ ಬಿರೆಲ್', en:'ring finger' },
  { tulu:'kinnibirel', kn:'ಕಿನ್ನಿಬಿರೆಲ್', en:'little finger' },
  { tulu:'birel', kn:'ಬಿರೆಲ್', en:'finger' },
];

const HANDS_DRAG = [
  { tulu:'kai', kn:'ಕೈ', en:'hand' },
  { tulu:'raTTe', kn:'ರಟ್ಟೆ', en:'arm' },
  { tulu:'angai', kn:'ಅಂಗೈ', en:'palm' },
  { tulu:'birel', kn:'ಬಿರೆಲ್', en:'finger' },
];

/* ---------------------------------------------------------------
   LESSON 4.3 — THE BODY
--------------------------------------------------------------- */
const LEARN_BODY = [
  { term:'tigale', kn:'ತಿಗಲೆ', def:'Chest' },
  { term:'tigaledagooDu', kn:'ತಿಗಲೆದಗೂಡು', def:'Rib cage' },
  { term:'beri', kn:'ಬೆರಿ', def:'Back' },
  { term:'berimullu', kn:'ಬೆರಿಮುಲ್ಲು', def:'Spine' },
  { term:'naTTel', kn:'ನಟ್ಟೆಲ್', def:'Waist' },
  { term:'maTTel', kn:'ಮಟ್ಟೆಲ್', def:'Lap' },
  { term:'kaar', kn:'ಕಾರ್', def:'Leg' },
  { term:'tuDe', kn:'ತುಡೆ', def:'Thigh' },
  { term:'morampu', kn:'ಮೊರಂಪು', def:'Knee' },
  { term:'paada', kn:'ಪಾದ', def:'Foot' },
  { term:'elkoTe', kn:'ಎಲ್ಕೊಟೆ', def:'Skeleton' },
];
const BODY_NOTE = 'Word families again: <em>tigaledagooDu</em> (rib cage) is built on <em>tigale</em> (chest), and <em>berimullu</em> (spine) on <em>beri</em> (back). Careful: <em>beri</em> is your back, but going back is <em>pira</em>, which you will meet in Unit 9.';

const BODY_DRAG = [
  { tulu:'tigale', kn:'ತಿಗಲೆ', en:'chest' },
  { tulu:'beri', kn:'ಬೆರಿ', en:'back' },
  { tulu:'naTTel', kn:'ನಟ್ಟೆಲ್', en:'waist' },
  { tulu:'kaar', kn:'ಕಾರ್', en:'leg' },
  { tulu:'morampu', kn:'ಮೊರಂಪು', en:'knee' },
  { tulu:'paada', kn:'ಪಾದ', en:'foot' },
];

const HEAD_TO_TOE = [
  { tulu:'tare', kn:'ತರೆ', en:'Head', bin:'top' },
  { tulu:'kebi', kn:'ಕೆಬಿ', en:'Ear', bin:'top' },
  { tulu:'kekkil / kanTel', kn:'ಕೆಕ್ಕಿಲ್ / ಕಂಟೆಲ್', en:'Neck', bin:'top' },
  { tulu:'tigale', kn:'ತಿಗಲೆ', en:'Chest', bin:'middle' },
  { tulu:'naTTel', kn:'ನಟ್ಟೆಲ್', en:'Waist', bin:'middle' },
  { tulu:'kai', kn:'ಕೈ', en:'Hand', bin:'middle' },
  { tulu:'morampu', kn:'ಮೊರಂಪು', en:'Knee', bin:'bottom' },
  { tulu:'tuDe', kn:'ತುಡೆ', en:'Thigh', bin:'bottom' },
  { tulu:'paada', kn:'ಪಾದ', en:'Foot', bin:'bottom' },
];

const BACK_QUIZ = [
  { prompt:'Your back hurts after carrying a bag. Which word is "back" here?', answer:'beri', choices:['beri','pira','berimullu','tigale'] },
  { prompt:'The auto-rickshaw driver needs to reverse. Which word means "back" as a direction?', answer:'pira', choices:['pira','beri','edoru','kaar'] },
  { prompt:'What does "berimullu" mean?', answer:'Spine', choices:['Spine','Back','Rib cage','Waist'] },
  { prompt:'What does "maTTel" mean?', answer:'Lap', choices:['Lap','Waist','Thigh','Knee'] },
];

/* ---------------------------------------------------------------
   LESSON 4.4 — COLOURS
--------------------------------------------------------------- */
const LEARN_COLOURS = [
  { term:'boldu', kn:'ಬೊಲ್ದು', def:'White' },
  { term:'kappu', kn:'ಕಪ್ಪು', def:'Black' },
  { term:'kempu', kn:'ಕೆಂಪು', def:'Red' },
  { term:'manjolu', kn:'ಮಂಜೊಲು', def:'Yellow' },
  { term:'pacche', kn:'ಪಚ್ಚೆ', def:'Green' },
  { term:'neeli', kn:'ನೀಲಿ', def:'Blue' },
  { term:'gulaabi', kn:'ಗುಲಾಬಿ', def:'Pink' },
];
const COLOURS_NOTE = '<em>manjolu</em> (yellow) is nearly the same as <em>manjol</em> (turmeric). You will meet turmeric in the kitchen in Unit 6.';

const COLOUR_SWATCHES = [
  { tulu:'boldu', kn:'ಬೊಲ್ದು', en:'white', swatch:'#ffffff' },
  { tulu:'kappu', kn:'ಕಪ್ಪು', en:'black', swatch:'#1d1d1f' },
  { tulu:'kempu', kn:'ಕೆಂಪು', en:'red', swatch:'#c8102e' },
  { tulu:'manjolu', kn:'ಮಂಜೊಲು', en:'yellow', swatch:'#f2c200' },
  { tulu:'pacche', kn:'ಪಚ್ಚೆ', en:'green', swatch:'#2e8b3e' },
  { tulu:'neeli', kn:'ನೀಲಿ', en:'blue', swatch:'#1f5fbf' },
  { tulu:'gulaabi', kn:'ಗುಲಾಬಿ', en:'pink', swatch:'#f19ab5' },
];

const COLOUR_QUIZ = [
  { prompt:'What colour is a ripe banana?', answer:'manjolu', choices:['manjolu','pacche','kempu','neeli'] },
  { prompt:'What colour are banana leaves?', answer:'pacche', choices:['pacche','kappu','boldu','gulaabi'] },
  { prompt:'What colour is milk?', answer:'boldu', choices:['boldu','manjolu','neeli','kempu'] },
  { prompt:'What colour is the sea on a sunny day?', answer:'neeli', choices:['neeli','pacche','kappu','gulaabi'] },
  { prompt:'What colour is a dried chilli?', answer:'kempu', choices:['kempu','boldu','pacche','neeli'] },
  { prompt:'What colour is a crow?', answer:'kappu', choices:['kappu','boldu','manjolu','gulaabi'] },
];

/* ---------------------------------------------------------------
   CHECKPOINT QUIZ
--------------------------------------------------------------- */
const QUIZ_QUESTIONS = [
  { prompt:'What does "tare" mean?', answer:'Head', choices:['Head','Hair','Hand','Foot'] },
  { prompt:'Which word means "eye"?', answer:'kaNN', choices:['kaNN','kebi','moonku','bimma'] },
  { prompt:'What does "moonku" mean?', answer:'Nose', choices:['Nose','Ear','Cheek','Tongue'] },
  { prompt:'Which word means "hand"?', answer:'kai', choices:['kai','kaar','raTTe','angai'] },
  { prompt:'What does "kombabirel" mean?', answer:'Thumb', choices:['Thumb','Little finger','Palm','Arm'] },
  { prompt:'What does "kaar" mean?', answer:'Leg', choices:['Leg','Knee','Foot','Hand'] },
  { prompt:'What does "morampu" mean?', answer:'Knee', choices:['Knee','Thigh','Waist','Back'] },
  { prompt:'Which word is "back" (the body, not the direction)?', answer:'beri', choices:['beri','pira','tigale','paada'] },
  { prompt:'What colour is "pacche"?', answer:'Green', choices:['Green','Blue','Yellow','Pink'] },
  { prompt:'Which word means "red"?', answer:'kempu', choices:['kempu','kappu','gulaabi','manjolu'] },
  { prompt:'What colour is "neeli"?', answer:'Blue', choices:['Blue','Black','White','Green'] },
  { prompt:'Which word means "white"?', answer:'boldu', choices:['boldu','kappu','neeli','gulaabi'] },
];

/* ---------------------------------------------------------------
   UNIT CONFIG — run by unit-engine.js
--------------------------------------------------------------- */
const asCards = (list) => list.map(x => ({ tulu:x.term, kn:x.kn, en:x.def }));

window.UNIT = {
  key:'unit-body', // new in the 10-unit course; old Unit 4 (unit-4) is now Unit 10
  title:'Unit 4',
  next:{ href:'unit8.html', label:'Go to Unit 8: Reading Tulu' },
  steps:[
    // 4.1 Head and face
    { type:'learn', title:'Head and face', desc:'Tap a card to see what each word means.', items:asCards(LEARN_HEAD), note:HEAD_NOTE },
    { type:'match', title:'Match the face', desc:'Tap a Tulu word on the left, then its English meaning on the right.', pairs:HEAD_MATCH },
    { type:'drag', title:'More of the face', desc:'Drag each Tulu word onto the part it names.', pairs:HEAD_DRAG },
    // 4.2 Hands and fingers
    { type:'learn', title:'Hands and fingers', desc:'Tap a card to see what each word means.', items:asCards(LEARN_HANDS), note:HANDS_NOTE },
    { type:'match', title:'Match the fingers', desc:'Tap a Tulu word on the left, then its English meaning on the right.', pairs:FINGER_MATCH },
    { type:'drag', title:'Hand and arm', desc:'Drag each Tulu word onto the part it names.', pairs:HANDS_DRAG },
    // 4.3 The body
    { type:'learn', title:'The body', desc:'Tap a card to see what each word means.', items:asCards(LEARN_BODY), note:BODY_NOTE },
    { type:'drag', title:'Name the body', desc:'Drag each Tulu word onto the part it names.', pairs:BODY_DRAG },
    { type:'sort', title:'Head to toe', desc:'Tap a word, then tap where it is on the body.',
      bins:[ { key:'top', label:'Top', hint:'Head and neck' }, { key:'middle', label:'Middle', hint:'Chest, waist and arms' }, { key:'bottom', label:'Bottom', hint:'Legs and feet' } ],
      items:HEAD_TO_TOE },
    { type:'quiz', title:'Which “back”?', desc:'Tulu has one word for your back and another for going back.', questions:BACK_QUIZ },
    // 4.4 Colours
    { type:'learn', title:'Colours', desc:'Tap a card to see what each word means.', items:asCards(LEARN_COLOURS), note:COLOURS_NOTE },
    { type:'drag', title:'Match the colours', desc:'Drag each colour word onto its colour.', pairs:COLOUR_SWATCHES },
    { type:'quiz', title:'What colour is it?', desc:'Pick the Tulu colour for each thing.', questions:COLOUR_QUIZ },
    // Checkpoint
    { type:'quiz', title:'Checkpoint quiz', desc:'A short round mixing body parts and colours.', questions:QUIZ_QUESTIONS },
  ],
};
