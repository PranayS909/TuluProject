/* ===================================================================
   UNIT 5: AT THE MARKET — content only. The games themselves live in
   unit-engine.js; recordings are mapped in audio-map.js.
   Follows course-draft.md: staples, fish, vegetables, fruit, then
   prices and big numbers.

   Words with a `kn` spelling are new from tulu-english-words.md
   (Tulunada Mahathme) and have no recording yet, so their cards show a
   muted speaker. The rest are the live market words from vocab-data.js.
   The draft's fish-photo game is waiting on photos; until then the fish
   are dragged onto their English names.
=================================================================== */

/* ---------------------------------------------------------------
   LESSON 5.1 — STAPLES (live)
--------------------------------------------------------------- */
const LEARN_STAPLES = [
  { term:'Ari', def:'Raw rice' },
  { term:'Urpel Ari', def:'Boiled (parboiled) rice' },
  { term:'Nuji', def:'Broken rice' },
  { term:'Artha', def:'Flour' },
  { term:'Baajil', def:'Beaten rice (poha)' },
  { term:'Bele', def:'Lentils' },
  { term:'Enme', def:'Cooking oil' },
  { term:'Nenpu', def:'Ghee' },
  { term:'Neer', def:'Water' },
  { term:'Pela', def:'Milk' },
];
const STAPLES_NOTE = 'Rice is the heart of the coastal kitchen, so it has several words. <em>Ari</em> is the raw grain you buy, <em>Urpel Ari</em> is the parboiled rice most homes on the coast cook, and <em>Nuji</em> is the broken bits.';

const STAPLE_PAIRS = [
  { tulu:'Ari', en:'raw rice' },
  { tulu:'Artha', en:'flour' },
  { tulu:'Bele', en:'lentils' },
  { tulu:'Enme', en:'cooking oil' },
  { tulu:'Nenpu', en:'ghee' },
  { tulu:'Pela', en:'milk' },
];

/* ---------------------------------------------------------------
   LESSON 5.2 — FISH AND SEAFOOD (live)
--------------------------------------------------------------- */
const LEARN_FISH = [
  { term:'Meen', def:'Fish' },
  { term:'Bangude', def:'Mackerel' },
  { term:'Anjal / Surmai', def:'Kingfish' },
  { term:'Boothai', def:'Sardines' },
  { term:'Muru', def:'Reef cod' },
  { term:'Yetti', def:'Prawns' },
  { term:'Denji', def:'Crab' },
  { term:'Noonji', def:'Squid' },
];
const FISH_NOTE = 'Seafood is the pride of the Mangaluru market, and stall keepers notice when you name the fish properly. <em>Bangude</em> (mackerel) is the everyday fish; <em>Anjal</em> (kingfish) is the one for special days.';

const FISH_DRAG = [
  { tulu:'Bangude', en:'mackerel' },
  { tulu:'Anjal / Surmai', en:'kingfish' },
  { tulu:'Boothai', en:'sardines' },
  { tulu:'Yetti', en:'prawns' },
  { tulu:'Denji', en:'crab' },
  { tulu:'Noonji', en:'squid' },
];

/* ---------------------------------------------------------------
   LESSON 5.3 — VEGETABLES (live, then new)
--------------------------------------------------------------- */
const LEARN_VEG_LIVE = [
  { term:'Ulli / Nirulli', def:'Onion' },
  { term:'Bollulli', def:'Garlic' },
  { term:'Inji', def:'Ginger' },
  { term:'Munchi', def:'Chilli' },
  { term:'Paji Munchi', def:'Green chilli' },
  { term:'Kanja Munchi', def:'Dried red chilli' },
  { term:'Kanchala', def:'Bitter gourd' },
  { term:'Kumbala', def:'Pumpkin' },
  { term:'Bende', def:'Okra' },
  { term:'maNoli', def:'Ivy gourd' },
  { term:'touthe', def:'Cucumber' },
  { term:'moolangi', def:'Radish' },
  { term:'koththambari', def:'Coriander' },
  { term:'Thev', def:'Taro leaves' },
  { term:'Padpe', def:'Amaranth leaves' },
];
const VEG_LIVE_NOTE = 'Spot the pattern in the chillies: <em>Paji</em> (green) <em>Munchi</em> and <em>Kanja</em> (dried) <em>Munchi</em>.';

const LEARN_VEG_NEW = [
  { term:'kajipu naTTikaay', kn:'ಕಜಿಪು ನಟ್ಟಿಕಾಯ್', def:'Vegetable' },
  { term:'baTaaTe', kn:'ಬಟಾಟೆ', def:'Potato' },
  { term:'kereng', kn:'ಕೆರೆಂಗ್', def:'Sweet potato' },
  { term:'badane', kn:'ಬದನೆ', def:'Brinjal' },
  { term:'lattane / lattanDe', kn:'ಲತ್ತನೆ / ಲತ್ತಂಡೆ', def:'Long beans' },
  { term:'irekohs', kn:'ಇರೆಕೋಸ್', def:'Cabbage' },
  { term:'tekkare', kn:'ತೆಕ್ಕರೆ', def:'Mangalore cucumber' },
  { term:'ture', kn:'ತುರೆ', def:'Bottle gourd' },
  { term:'karkumbuDa', kn:'ಕರ್ಕುಂಬುಡ', def:'Ash gourd' },
  { term:'peere', kn:'ಪೀರೆ', def:'Ridge gourd' },
  { term:'laambu', kn:'ಲಾಂಬು', def:'Mushroom' },
  { term:'taaraayi', kn:'ತಾರಾಯಿ', def:'Coconut' },
  { term:'behvare toppu', kn:'ಬೇವರೆ ತೊಪ್ಪು', def:'Neem leaves' },
];
const VEG_NEW_NOTE = '<em>kajipu naTTikaay</em> (vegetable) starts with <em>kajipu</em>, curry. You will meet that word in the kitchen in Unit 6.';

const VEG_PAIRS = [
  { tulu:'Ulli / Nirulli', en:'onion' },
  { tulu:'Bollulli', en:'garlic' },
  { tulu:'baTaaTe', kn:'ಬಟಾಟೆ', en:'potato' },
  { tulu:'badane', kn:'ಬದನೆ', en:'brinjal' },
  { tulu:'Kanchala', en:'bitter gourd' },
  { tulu:'taaraayi', kn:'ತಾರಾಯಿ', en:'coconut' },
  { tulu:'irekohs', kn:'ಇರೆಕೋಸ್', en:'cabbage' },
];

/* ---------------------------------------------------------------
   LESSON 5.4 — FRUIT (live, then new)
--------------------------------------------------------------- */
const LEARN_FRUIT = [
  { term:'aalaphala', kn:'ಆಲಫಲ', def:'Fruits' },
  { term:'Pelakaayi', def:'Jackfruit' },
  { term:'Gua', def:'Guava' },
  { term:'Booruda', def:'Watermelon' },
  { term:'Parangi Pelakaayi', def:'Papaya or pineapple, depending on the area' },
  { term:'kukku', kn:'ಕುಕ್ಕು', def:'Mango' },
  { term:'parnd', kn:'ಪಂರ್ದ್', def:'Banana' },
  { term:'kaay', kn:'ಕಾಯ್', def:'Raw banana' },
  { term:'ganD kaayi', kn:'ಗಂಡ್ ಕಾಯಿ', def:'Papaya' },
  { term:'naarangaay', kn:'ನಾರಂಗಾಯ್', def:'Lemon' },
  { term:'draakshe', kn:'ದ್ರಾಕ್ಷೆ', def:'Grapes' },
  { term:'chikku', kn:'ಚಿಕ್ಕು', def:'Chikoo (sapodilla)' },
  { term:'musumbi', kn:'ಮುಸುಂಬಿ', def:'Sweet lime' },
  { term:'gajilaparnd', kn:'ಗಜಿಲಪಂರ್ದ್', def:'Dates' },
  { term:'nellikaay', kn:'ನೆಲ್ಲಿಕಾಯ್', def:'Gooseberry' },
  { term:'nehrol', kn:'ನೇರೊಲ್', def:'Jamun (java plum)' },
  { term:'eerohl', kn:'ಈರೋಲ್', def:'Palm fruit' },
];
const FRUIT_NOTE = 'You already met two of these in the Unit 1 tongue twister: <em>Pela kai</em> (jackfruit) and <em>kukku kai</em> (raw mango). And <em>parnd</em> (banana) is the end of <em>gajilaparnd</em> (dates).';

const VEG_OR_FRUIT = [
  { tulu:'Bende', en:'Okra', bin:'veg' },
  { tulu:'Kumbala', en:'Pumpkin', bin:'veg' },
  { tulu:'baTaaTe', kn:'ಬಟಾಟೆ', en:'Potato', bin:'veg' },
  { tulu:'badane', kn:'ಬದನೆ', en:'Brinjal', bin:'veg' },
  { tulu:'peere', kn:'ಪೀರೆ', en:'Ridge gourd', bin:'veg' },
  { tulu:'Gua', en:'Guava', bin:'fruit' },
  { tulu:'Booruda', en:'Watermelon', bin:'fruit' },
  { tulu:'kukku', kn:'ಕುಕ್ಕು', en:'Mango', bin:'fruit' },
  { tulu:'parnd', kn:'ಪಂರ್ದ್', en:'Banana', bin:'fruit' },
  { tulu:'chikku', kn:'ಚಿಕ್ಕು', en:'Chikoo', bin:'fruit' },
];

// "Also heard": second words from the word list. Still to be checked by a Tulu speaker.
const ALSO_HEARD_QUIZ = [
  { prompt:'At one stall you hear "gujje" for jackfruit. Which word does the course use?', answer:'Pelakaayi', choices:['Pelakaayi','Gua','Booruda','Kumbala'] },
  { prompt:'Someone calls a guava "perangaay". What is the course word?', answer:'Gua', choices:['Gua','Pelakaayi','Booruda','Inji'] },
  { prompt:'"bacchangaayi" is another word for which fruit?', answer:'Booruda', choices:['Booruda','Gua','Kumbala','Pelakaayi'] },
  { prompt:'"kembuDe" is another word for which vegetable?', answer:'Kumbala', choices:['Kumbala','Kanchala','Bende','Inji'] },
  { prompt:'"shunThi" is another word for which one?', answer:'Inji', choices:['Inji','Bollulli','Munchi','Ulli / Nirulli'] },
];

/* ---------------------------------------------------------------
   LESSON 5.5 — PRICES AND BIG NUMBERS
--------------------------------------------------------------- */
const LEARN_TENS = [
  { term:'irva', def:'20' },
  { term:'muppa', def:'30' },
  { term:'nalpa', def:'40' },
  { term:'aiva', def:'50' },
  { term:'ajipa', def:'60' },
  { term:'elpa', def:'70' },
  { term:'enpa', def:'80' },
  { term:'sonpa', def:'90' },
  { term:'nUdu', def:'100' },
];
const LEARN_HUNDREDS = [
  { term:'irnoodu', kn:'ಇರ್ನೂದು', def:'200' },
  { term:'munnoodu', kn:'ಮುನ್ನೂದು', def:'300' },
  { term:'naalnoodu', kn:'ನಾಲ್ನೂದು', def:'400' },
  { term:'ainoodu', kn:'ಐನೂದು', def:'500' },
  { term:'aajinoodu', kn:'ಆಜಿನೂದು', def:'600' },
  { term:'ehlnoodu', kn:'ಏಲ್ನೂದು', def:'700' },
  { term:'eDmanoodu', kn:'ಎಡ್ಮನೂದು', def:'800' },
  { term:'orumbanoodu', kn:'ಒರುಂಬನೂದು', def:'900' },
  { term:'saara', kn:'ಸಾರ', def:'1000' },
];
const HUNDREDS_NOTE = 'The hundreds are the numbers 2 to 9 joined to <em>noodu</em> (hundred, spelled <em>nUdu</em> above): <em>ir-noodu</em> is two hundred, <em>ai-noodu</em> five hundred. A thousand has its own word, <em>saara</em>.';

const TENS_PRICES = LEARN_TENS.map(x => ({ tulu:x.term, en:'₹' + x.def }));
const HUNDREDS_PRICES = LEARN_HUNDREDS.map(x => ({ tulu:x.term, kn:x.kn, en:'₹' + x.def }));

// Extends the "At the shop" script from Unit 3 with a price and a counter-offer.
const HAGGLE_DIALOGUE = [
  { who:'them', tulu:'Namaskara! Bale.', en:'Hello! Welcome.' },
  { who:'you', goal:'Greet the fish seller.', options:[
    { tulu:'Namaskara', en:'Hello', correct:true },
    { tulu:'Barpe', en:'Goodbye' },
  ]},
  { who:'you', goal:'Point at the mackerel and ask how much it is.', options:[
    { tulu:'nekk Eth?', en:'How much is this?', correct:true },
    { tulu:'undu dAde?', en:'What is this?' },
    { tulu:'gaNTae EtAND?', en:'What time is it?' },
  ]},
  { who:'them', tulu:'nUdu', en:'A hundred (₹100)' },
  { who:'you', goal:'That is too much. Offer seventy.', options:[
    { tulu:'elpa', en:'Seventy (₹70)', correct:true },
    { tulu:'sonpa', en:'Ninety (₹90)' },
    { tulu:'irnoodu', en:'Two hundred (₹200)' },
  ]},
  { who:'them', tulu:'enpa', en:'Eighty (₹80)' },
  { who:'you', goal:'Eighty is fair. Say you want it.', options:[
    { tulu:'bohDu', en:'Want', correct:true },
    { tulu:'boDchi', en:'Don’t want' },
  ]},
  { who:'you', goal:'Thank the seller.', options:[
    { tulu:'Solmelu', en:'Thank you', correct:true },
    { tulu:'Ullara?', en:'Are you there?' },
  ]},
];

/* ---------------------------------------------------------------
   CHECKPOINT
--------------------------------------------------------------- */
const MARKET_DRAG = [
  { tulu:'Ari', en:'rice' },
  { tulu:'Neer', en:'water' },
  { tulu:'Pela', en:'milk' },
  { tulu:'Meen', en:'fish' },
  { tulu:'Yetti', en:'prawns' },
  { tulu:'Ulli / Nirulli', en:'onion' },
  { tulu:'Bollulli', en:'garlic' },
  { tulu:'Munchi', en:'chilli' },
];

const QUIZ_QUESTIONS = [
  { prompt:'What does "Ari" mean at the market?', answer:'Raw rice', choices:['Raw rice','Cooked rice','Flour','Lentils'] },
  { prompt:'Which word means "ghee"?', answer:'Nenpu', choices:['Nenpu','Enme','Pela','Bele'] },
  { prompt:'What is "Bangude"?', answer:'Mackerel', choices:['Mackerel','Kingfish','Sardines','Crab'] },
  { prompt:'Which word means "prawns"?', answer:'Yetti', choices:['Yetti','Denji','Noonji','Muru'] },
  { prompt:'What is "Paji Munchi"?', answer:'Green chilli', choices:['Green chilli','Dried red chilli','Garlic','Ginger'] },
  { prompt:'Which word means "mango"?', answer:'kukku', choices:['kukku','parnd','chikku','Gua'] },
  { prompt:'What is "taaraayi"?', answer:'Coconut', choices:['Coconut','Cabbage','Potato','Mushroom'] },
  { prompt:'The seller says "aiva". How much is it?', answer:'₹50', choices:['₹50','₹500','₹5','₹15'] },
  { prompt:'The seller says "ainoodu". How much is it?', answer:'₹500', choices:['₹500','₹50','₹5000','₹200'] },
  { prompt:'How do you ask "How much is this?"', answer:'nekk Eth?', choices:['nekk Eth?','undu dAde?','gaNTae EtAND?','vaNas aanDa?'] },
];

/* ---------------------------------------------------------------
   UNIT CONFIG — run by unit-engine.js
--------------------------------------------------------------- */
const asCards = (list) => list.map(x => ({ tulu:x.term, kn:x.kn, en:x.def }));

window.UNIT = {
  key:'unit-market', // new in the 10-unit course; old Unit 5 (unit-5) is now Unit 9
  title:'Unit 5',
  also:{ href:'story-bisu.html', label:'Read: Anu’s Bisu Holiday' },
  next:{ href:'unit6.html', label:'Go to Unit 6' },
  steps:[
    // 5.1 Staples
    { type:'learn', title:'Staples', desc:'Tap a card to hear it spoken and see what it means.', items:asCards(LEARN_STAPLES), note:STAPLES_NOTE },
    { type:'match', title:'Match the staples', desc:'Tap a Tulu word on the left, then its English meaning on the right.', pairs:STAPLE_PAIRS },
    // 5.2 Fish and seafood
    { type:'learn', title:'Fish and seafood', desc:'Tap a card to hear it spoken and see what it means.', items:asCards(LEARN_FISH), note:FISH_NOTE },
    { type:'listen', title:'Which fish?', desc:'Play each clip without looking, then pick the fish you heard.', items:asCards(LEARN_FISH), rounds:6 },
    { type:'drag', title:'At the fish stall', desc:'Drag each Tulu name onto the seafood it names.', pairs:FISH_DRAG },
    // 5.3 Vegetables
    { type:'learn', title:'Vegetables', desc:'Tap a card to hear it spoken and see what it means.', items:asCards(LEARN_VEG_LIVE), note:VEG_LIVE_NOTE },
    { type:'learn', title:'More vegetables', desc:'Tap a card to see what each word means.', items:asCards(LEARN_VEG_NEW), note:VEG_NEW_NOTE },
    { type:'match', title:'Match the vegetables', desc:'Tap a Tulu word on the left, then its English meaning on the right.', pairs:VEG_PAIRS },
    { type:'listen', title:'Which vegetable?', desc:'Play each clip without looking, then pick the vegetable you heard.', items:asCards(LEARN_VEG_LIVE), rounds:6 },
    // 5.4 Fruit
    { type:'learn', title:'Fruit', desc:'Tap a card to hear it spoken and see what it means.', items:asCards(LEARN_FRUIT), note:FRUIT_NOTE },
    { type:'sort', title:'Vegetable or fruit?', desc:'Tap a word, then tap the basket it belongs in.',
      bins:[ { key:'veg', label:'Vegetables', hint:'For the curry' }, { key:'fruit', label:'Fruit', hint:'Eaten sweet' } ],
      items:VEG_OR_FRUIT },
    { type:'quiz', title:'Also heard', desc:'Some things have a second Tulu word, depending on where you are. Match each one to the word you learned.', questions:ALSO_HEARD_QUIZ },
    // 5.5 Prices and big numbers
    { type:'learn', title:'Tens', desc:'Tap a card to hear it spoken. You need these for prices.', items:asCards(LEARN_TENS) },
    { type:'price', title:'Price tags', desc:'Hear each price, then tap the tag that matches.', items:TENS_PRICES, rounds:6 },
    { type:'learn', title:'Hundreds and a thousand', desc:'Tap a card to see what each number is.', items:asCards(LEARN_HUNDREDS), note:HUNDREDS_NOTE },
    { type:'price', title:'Bigger prices', desc:'Read what the stall keeper says, then tap the tag that matches.', items:HUNDREDS_PRICES, rounds:6 },
    { type:'dialogue', title:'Haggling at the fish stall', desc:'Ask the price, make an offer and agree. Tap a wrong answer to see what it means.', speaker:'Fish seller', lines:HAGGLE_DIALOGUE },
    // Checkpoint
    { type:'drag', title:'At the market', desc:'Drag each Tulu word onto the item it names.', pairs:MARKET_DRAG },
    { type:'quiz', title:'Checkpoint quiz', desc:'A short round mixing everything from the market.', questions:QUIZ_QUESTIONS },
  ],
};
