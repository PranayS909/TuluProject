/* ===================================================================
   UNIT 6: HOME AND KITCHEN — content only. The games themselves live
   in unit-engine.js; recordings are mapped in audio-map.js.
   Follows course-draft.md: the house, grains and pulses, the spice
   box, cooking, and eating at a Tuluva mess (moved here from Unit 9).

   Words with a `kn` spelling are new from tulu-english-words.md
   (Tulunada Mahathme) and have no recording yet. The draft's
   house-photo game is waiting on a photo of a traditional house; until
   then the house words use drag and sorting games.
=================================================================== */

/* ---------------------------------------------------------------
   LESSON 6.1 — THE HOUSE (new)
--------------------------------------------------------------- */
const LEARN_OUTSIDE = [
  { term:'ill', kn:'ಇಲ್ಲ್', def:'House' },
  { term:'illokkel', kn:'ಇಲ್ಲೊಕ್ಕೆಲ್', def:'Housewarming' },
  { term:'paagara', kn:'ಪಾಗರ', def:'Compound wall' },
  { term:'jaal', kn:'ಜಾಲ್', def:'Courtyard' },
  { term:'jagali', kn:'ಜಗಲಿ', def:'Veranda' },
  { term:'muTTu / muTTukal', kn:'ಮುಟ್ಟು / ಮುಟ್ಟುಕಲ್', def:'Stairs' },
  { term:'maaD', kn:'ಮಾಡ್', def:'Roof' },
  { term:'ohDu / ohDil', kn:'ಓಡು / ಓಡಿಲ್', def:'Roof tile' },
  { term:'pakkaas', kn:'ಪಕ್ಕಾಸ್', def:'Rafter' },
];
const OUTSIDE_NOTE = 'A traditional Tulu Nadu <em>guttu</em> house has a tiled roof (<em>ohDu</em> on <em>pakkaas</em>), a <em>jagali</em> to sit on in the evening, and a <em>jaal</em> where rice is dried in the sun.';

const LEARN_INSIDE = [
  { term:'taDya', kn:'ತಡ್ಯ', def:'Threshold' },
  { term:'baakil / kaDi', kn:'ಬಾಕಿಲ್ / ಕಡಿ', def:'Door' },
  { term:'daaranda', kn:'ದಾರಂದ', def:'Door frame' },
  { term:'chilka', kn:'ಚಿಲ್ಕ', def:'Latch' },
  { term:'tarkohlu', kn:'ತರ್ಕೋಲು', def:'Key' },
  { term:'kanDi', kn:'ಕಂಡಿ', def:'Window' },
  { term:'ade', kn:'ಅದೆ', def:'Room' },
  { term:'chaavaDi', kn:'ಚಾವಡಿ', def:'Hall' },
  { term:'aDpil', kn:'ಅಡ್ಪಿಲ್', def:'Kitchen' },
  { term:'nela', kn:'ನೆಲ', def:'Floor' },
  { term:'aTTa', kn:'ಅಟ್ಟ', def:'Attic' },
];
const INSIDE_NOTE = 'The <em>chaavaDi</em> is the big hall of a <em>guttu</em> house, where the family meets and guests are received.';

const HOUSE_DRAG = [
  { tulu:'ill', kn:'ಇಲ್ಲ್', en:'house' },
  { tulu:'baakil / kaDi', kn:'ಬಾಕಿಲ್ / ಕಡಿ', en:'door' },
  { tulu:'kanDi', kn:'ಕಂಡಿ', en:'window' },
  { tulu:'maaD', kn:'ಮಾಡ್', en:'roof' },
  { tulu:'jagali', kn:'ಜಗಲಿ', en:'veranda' },
  { tulu:'jaal', kn:'ಜಾಲ್', en:'courtyard' },
  { tulu:'tarkohlu', kn:'ತರ್ಕೋಲು', en:'key' },
  { tulu:'aDpil', kn:'ಅಡ್ಪಿಲ್', en:'kitchen' },
];

const IN_OR_OUT = [
  { tulu:'paagara', kn:'ಪಾಗರ', en:'Compound wall', bin:'out' },
  { tulu:'jaal', kn:'ಜಾಲ್', en:'Courtyard', bin:'out' },
  { tulu:'maaD', kn:'ಮಾಡ್', en:'Roof', bin:'out' },
  { tulu:'muTTu / muTTukal', kn:'ಮುಟ್ಟು / ಮುಟ್ಟುಕಲ್', en:'Stairs', bin:'out' },
  { tulu:'ade', kn:'ಅದೆ', en:'Room', bin:'in' },
  { tulu:'chaavaDi', kn:'ಚಾವಡಿ', en:'Hall', bin:'in' },
  { tulu:'aDpil', kn:'ಅಡ್ಪಿಲ್', en:'Kitchen', bin:'in' },
  { tulu:'aTTa', kn:'ಅಟ್ಟ', en:'Attic', bin:'in' },
];

/* ---------------------------------------------------------------
   LESSON 6.2 — GRAINS AND PULSES (new)
--------------------------------------------------------------- */
const LEARN_GRAINS = [
  { term:'nuppu', kn:'ನುಪ್ಪು', def:'Cooked rice' },
  { term:'raagi', kn:'ರಾಗಿ', def:'Ragi (finger millet)' },
  { term:'gohdi', kn:'ಗೋದಿ', def:'Wheat' },
  { term:'saag', kn:'ಸಾಗ್', def:'Sago' },
  { term:'urdu', kn:'ಉರ್ದು', def:'Urad dal (black gram)' },
  { term:'padengi', kn:'ಪದೆಂಗಿ', def:'Green gram' },
  { term:'togari', kn:'ತೊಗರಿ', def:'Toor dal' },
  { term:'kuDu', kn:'ಕುಡು', def:'Horse gram' },
  { term:'abare', kn:'ಅಬರೆ', def:'Field beans' },
];
const GRAINS_NOTE = 'English says “rice” for both, but Tulu does not: <em>Ari</em> (Unit 5) is the raw grain from the shop, and <em>nuppu</em> is the cooked rice on your plate.';

const GRAIN_PAIRS = [
  { tulu:'nuppu', kn:'ನುಪ್ಪು', en:'cooked rice' },
  { tulu:'raagi', kn:'ರಾಗಿ', en:'finger millet' },
  { tulu:'gohdi', kn:'ಗೋದಿ', en:'wheat' },
  { tulu:'urdu', kn:'ಉರ್ದು', en:'black gram' },
  { tulu:'padengi', kn:'ಪದೆಂಗಿ', en:'green gram' },
  { tulu:'togari', kn:'ತೊಗರಿ', en:'toor dal' },
];

const RICE_QUIZ = [
  { prompt:'You are buying a sack of rice at the shop. What do you ask for?', answer:'Ari', choices:['Ari','nuppu','raagi','Artha'] },
  { prompt:'Lunch is served and there is rice on your plate. What is it called?', answer:'nuppu', choices:['nuppu','Ari','Nuji','Baajil'] },
  { prompt:'Your grandmother washes rice before cooking it. Which word is that rice?', answer:'Ari', choices:['Ari','nuppu','gohdi','saag'] },
  { prompt:'What does "kuDu" mean?', answer:'Horse gram', choices:['Horse gram','Field beans','Wheat','Sago'] },
];

/* ---------------------------------------------------------------
   LESSON 6.3 — THE SPICE BOX (live, then new)
--------------------------------------------------------------- */
const LEARN_SPICES = [
  { term:'Uppu', def:'Salt' },
  { term:'Churki', def:'Black pepper' },
  { term:'Thore', def:'Cumin' },
  { term:'Sarsu', def:'Mustard seeds' },
  { term:'Enme', def:'Sesame or cooking oil' },
  { term:'manjal / manjol', kn:'ಮಂಜಲ್ / ಮಂಜೊಲ್', def:'Turmeric' },
  { term:'mette', kn:'ಮೆತ್ತೆ', def:'Fenugreek' },
  { term:'daasemi', kn:'ದಾಸೆಮಿ', def:'Mustard' },
  { term:'sambara', kn:'ಸಂಬರ', def:'Coriander' },
  { term:'ing', kn:'ಇಂಗ್', def:'Asafoetida' },
  { term:'edmeh', kn:'ಎದ್ಮೇ', def:'Sesame' },
  { term:'beeja', kn:'ಬೀಜ', def:'Cashew' },
];
const SPICES_NOTE = 'Remember <em>manjolu</em> (yellow) from Unit 4? Turmeric, <em>manjol</em>, is nearly the same word, and it is the spice that turns food yellow.';

// "Also heard": second words from the word list. Still to be checked by a Tulu speaker.
const ALSO_HEARD_PAIRS = [
  { tulu:'eDdemunchi', kn:'ಎಡ್ದೆಮುಂಚಿ', en:'Churki (black pepper)' },
  { tulu:'jeerge / jeerdera', kn:'ಜೀರ್ಗೆ / ಜೀರ್ದೆರ', en:'Thore (cumin)' },
  { tulu:'sambara', kn:'ಸಂಬರ', en:'koththambari (coriander)' },
  { tulu:'daasemi', kn:'ದಾಸೆಮಿ', en:'Sarsu (mustard)' },
];

/* ---------------------------------------------------------------
   LESSON 6.4 — COOKING (new)
--------------------------------------------------------------- */
const LEARN_COOKING = [
  { term:'dikkel', kn:'ದಿಕ್ಕೆಲ್', def:'Stove' },
  { term:'kanak', kn:'ಕನಕ್', def:'Firewood' },
  { term:'kajipu', kn:'ಕಜಿಪು', def:'Curry' },
];
const COOKING_NOTE = 'In older kitchens the <em>dikkel</em> is a wood-fired stove, fed with <em>kanak</em>. The rice (<em>nuppu</em>) and the curry (<em>kajipu</em>) cook side by side on it.';

const COOK_OR_FOOD = [
  { tulu:'dikkel', kn:'ದಿಕ್ಕೆಲ್', en:'Stove', bin:'cook' },
  { tulu:'kanak', kn:'ಕನಕ್', en:'Firewood', bin:'cook' },
  { tulu:'nuppu', kn:'ನುಪ್ಪು', en:'Cooked rice', bin:'food' },
  { tulu:'kajipu', kn:'ಕಜಿಪು', en:'Curry', bin:'food' },
  { tulu:'Baajil', en:'Beaten rice', bin:'food' },
];

/* ---------------------------------------------------------------
   LESSON 6.5 — AT A TULUVA MESS (live, moved from Unit 9)
--------------------------------------------------------------- */
const EATING_OUT = [
  { tulu:'Neer Dosa', en:'thin, lacy rice crêpes' },
  { tulu:'Kori Rotti', en:'chicken curry with crisp rice wafers' },
  { tulu:'Bangude Pulimunchi', en:'mackerel in a sour, spicy masala' },
  { tulu:'Urpel Ari', en:'boiled (parboiled) rice' },
  { tulu:'Onji glass neer korle', en:'Please give me a glass of water' },
  { tulu:'Vanas bhaari laikeyundu', en:'The food is very tasty' },
];

const DISH_PAIRS = [
  { tulu:'Neer Dosa', en:'lacy rice crêpes' },
  { tulu:'Kori Rotti', en:'chicken curry with rice wafers' },
  { tulu:'Bangude Pulimunchi', en:'mackerel in spicy masala' },
  { tulu:'Urpel Ari', en:'boiled rice' },
];

const MESS_DIALOGUE = [
  { who:'them', tulu:'Ulai bale', en:'Come in' },
  { who:'them', tulu:'Kullule', en:'Please sit down' },
  { who:'you', goal:'Ask for a glass of water.', options:[
    { tulu:'Onji glass neer korle', en:'Please give me a glass of water', correct:true },
    { tulu:'Vanas bhaari laikeyundu', en:'The food is very tasty' },
    { tulu:'nekk Eth?', en:'How much is this?' },
  ]},
  { who:'you', goal:'Order the dish with crisp rice wafers.', options:[
    { tulu:'Kori Rotti', en:'Chicken curry with rice wafers', correct:true },
    { tulu:'Neer Dosa', en:'Lacy rice crêpes' },
    { tulu:'Bangude Pulimunchi', en:'Mackerel in sour, spicy masala' },
  ]},
  { who:'you', goal:'Tell them the food was delicious.', options:[
    { tulu:'Vanas bhaari laikeyundu', en:'The food is very tasty', correct:true },
    { tulu:'Onji glass neer korle', en:'Please give me a glass of water' },
  ]},
  { who:'you', goal:'Thank them and say goodbye.', options:[
    { tulu:'Solmelu', en:'Thank you', correct:true },
    { tulu:'Ullara?', en:'Are you there?' },
  ]},
  { who:'them', tulu:'Barpe', en:'Goodbye' },
];

/* ---------------------------------------------------------------
   CHECKPOINT
--------------------------------------------------------------- */
const WHERE_ITEMS = [
  { tulu:'kanDi', kn:'ಕಂಡಿ', en:'Window', bin:'house' },
  { tulu:'maaD', kn:'ಮಾಡ್', en:'Roof', bin:'house' },
  { tulu:'jagali', kn:'ಜಗಲಿ', en:'Veranda', bin:'house' },
  { tulu:'baakil / kaDi', kn:'ಬಾಕಿಲ್ / ಕಡಿ', en:'Door', bin:'house' },
  { tulu:'dikkel', kn:'ದಿಕ್ಕೆಲ್', en:'Stove', bin:'kitchen' },
  { tulu:'kanak', kn:'ಕನಕ್', en:'Firewood', bin:'kitchen' },
  { tulu:'nuppu', kn:'ನುಪ್ಪು', en:'Cooked rice', bin:'kitchen' },
  { tulu:'Uppu', en:'Salt', bin:'spice' },
  { tulu:'Churki', en:'Black pepper', bin:'spice' },
  { tulu:'manjal / manjol', kn:'ಮಂಜಲ್ / ಮಂಜೊಲ್', en:'Turmeric', bin:'spice' },
  { tulu:'ing', kn:'ಇಂಗ್', en:'Asafoetida', bin:'spice' },
];

const QUIZ_QUESTIONS = [
  { prompt:'What does "ill" mean?', answer:'House', choices:['House','Room','Roof','Door'] },
  { prompt:'Which word means "kitchen"?', answer:'aDpil', choices:['aDpil','ade','chaavaDi','aTTa'] },
  { prompt:'What is an "illokkel"?', answer:'A housewarming', choices:['A housewarming','A compound wall','A key','A veranda'] },
  { prompt:'Which word means "window"?', answer:'kanDi', choices:['kanDi','baakil / kaDi','taDya','chilka'] },
  { prompt:'What is "nuppu"?', answer:'Cooked rice', choices:['Cooked rice','Raw rice','Wheat','Curry'] },
  { prompt:'Which spice is "manjal"?', answer:'Turmeric', choices:['Turmeric','Cumin','Fenugreek','Pepper'] },
  { prompt:'What does "Uppu" mean?', answer:'Salt', choices:['Salt','Sugar','Oil','Ghee'] },
  { prompt:'What is "kajipu"?', answer:'Curry', choices:['Curry','Stove','Firewood','Cooked rice'] },
  { prompt:'At a mess, how do you ask for a glass of water?', answer:'Onji glass neer korle', choices:['Onji glass neer korle','Vanas bhaari laikeyundu','nekk Eth?','Kullule'] },
  { prompt:'How do you say the food is very tasty?', answer:'Vanas bhaari laikeyundu', choices:['Vanas bhaari laikeyundu','Onji glass neer korle','vaNas aanDa?','Solmelu'] },
];

/* ---------------------------------------------------------------
   UNIT CONFIG — run by unit-engine.js
--------------------------------------------------------------- */
const asCards = (list) => list.map(x => ({ tulu:x.term, kn:x.kn, en:x.def }));

window.UNIT = {
  key:'unit-home', // new in the 10-unit course
  title:'Unit 6',
  next:{ href:'unit8.html', label:'Go to Unit 8: Reading Tulu' },
  steps:[
    // 6.1 The house
    { type:'learn', title:'Outside the house', desc:'Tap a card to see what each word means.', items:asCards(LEARN_OUTSIDE), note:OUTSIDE_NOTE },
    { type:'learn', title:'Inside the house', desc:'Tap a card to see what each word means.', items:asCards(LEARN_INSIDE), note:INSIDE_NOTE },
    { type:'drag', title:'Around the house', desc:'Drag each Tulu word onto the part of the house it names.', pairs:HOUSE_DRAG },
    { type:'sort', title:'Inside or outside?', desc:'Tap a word, then tap where it belongs.',
      bins:[ { key:'out', label:'Outside', hint:'Walls, roof and yard' }, { key:'in', label:'Inside', hint:'The rooms' } ],
      items:IN_OR_OUT },
    // 6.2 Grains and pulses
    { type:'learn', title:'Grains and pulses', desc:'Tap a card to see what each word means.', items:asCards(LEARN_GRAINS), note:GRAINS_NOTE },
    { type:'match', title:'Match the grains', desc:'Tap a Tulu word on the left, then its English meaning on the right.', pairs:GRAIN_PAIRS },
    { type:'quiz', title:'Raw rice or cooked rice?', desc:'Tulu has two words where English has one.', questions:RICE_QUIZ },
    // 6.3 The spice box
    { type:'learn', title:'The spice box', desc:'Tap a card to hear it spoken and see what it means.', items:asCards(LEARN_SPICES), note:SPICES_NOTE },
    { type:'listen', title:'Which spice?', desc:'Play each clip without looking, then pick the spice you heard.', items:asCards(LEARN_SPICES), rounds:5 },
    { type:'match', title:'Also heard', desc:'Some spices have a second Tulu word, depending on where you are. Match each one to the word you learned.', pairs:ALSO_HEARD_PAIRS },
    // 6.4 Cooking
    { type:'learn', title:'Cooking', desc:'Tap a card to see what each word means.', items:asCards(LEARN_COOKING), note:COOKING_NOTE },
    { type:'sort', title:'Cooking thing or food?', desc:'Tap a word, then tap the group it belongs in.',
      bins:[ { key:'cook', label:'For cooking', hint:'What you cook with' }, { key:'food', label:'Food', hint:'What you eat' } ],
      items:COOK_OR_FOOD },
    // 6.5 At a Tuluva mess
    { type:'learn', title:'At a Tuluva mess', desc:'Coastal dishes and the phrases to order them.', items:EATING_OUT },
    { type:'match', title:'Match the dishes', desc:'Tap a dish, then what it is.', pairs:DISH_PAIRS },
    { type:'dialogue', title:'Ordering lunch', desc:'Choose what to say at each turn.', speaker:'Waiter', lines:MESS_DIALOGUE },
    // Checkpoint
    { type:'sort', title:'Where does it belong?', desc:'Tap a word, then tap where you would find it.',
      bins:[ { key:'house', label:'The house', hint:'Doors, windows, roof' }, { key:'kitchen', label:'The kitchen', hint:'Cooking and food' }, { key:'spice', label:'The spice box', hint:'Spices and salt' } ],
      items:WHERE_ITEMS },
    { type:'quiz', title:'Checkpoint quiz', desc:'A short round mixing the house, the kitchen and the mess.', questions:QUIZ_QUESTIONS },
  ],
};
