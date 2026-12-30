/* ===================================================================
   UNIT 9: OUT AND ABOUT (was Unit 5; internal key still unit-5) —
   content only (games live in unit-engine.js).
   Follows course-draft.md: directions, taking an auto-rickshaw, days
   of the week, times of day and wishes, weather, and coastal slang.
   (The Tuluva mess lesson moved to Unit 6, Home and Kitchen.)

   DRAFT CONTENT: the live words came from a planning list and have NOT
   been checked by a Tulu speaker. Some may be regional, some may be
   Kannada rather than Tulu, and the remaining days of the week were
   filled in to complete the set. The two wishes (with a `kn` spelling)
   are new from tulu-english-words.md and have no recording yet.
=================================================================== */

/* ---------------------------------------------------------------
   LESSON 9.1 — DIRECTIONS AND PLACES (live)
--------------------------------------------------------------- */
const DIRECTIONS = [
  { tulu:'edoru', en:'forward / straight on' },
  { tulu:'pira', en:'back' },
  { tulu:'tenta', en:'left' },
  { tulu:'balatha', en:'right' },
  { tulu:'kadal', en:'sea / beach' },
  { tulu:'ooru', en:'town / village' },
  { tulu:'angadi', en:'shop' },
  { tulu:'maarga', en:'road' },
];
const DIRECTIONS_NOTE = 'Add the words from Unit 3 and you can point the way: <em>mulpa</em> (here), <em>alpa</em> (there), and <em>olpa?</em> (where?). And remember, <em>pira</em> is going back; your back itself is <em>beri</em> (Unit 4).';

/* ---------------------------------------------------------------
   LESSON 9.2 — TAKING AN AUTO-RICKSHAW (live)
--------------------------------------------------------------- */
const AUTO_PHRASES = [
  { tulu:'Ir dUra pOvondullar?', en:'Where are you going? (polite)' },
  { tulu:'Kudlag pova', en:'Let’s go to Mangaluru' },
  { tulu:'edoru nilpisi', en:'Stop up ahead' },
];
const AUTO_NOTE = '<em>Kudla</em> is the Tulu name for Mangaluru, and <em>Kudlag</em> is <em>Kudla</em> + <em>-g</em>, “to Mangaluru”: the “to” ending from Unit 7.';

const AUTO_DIALOGUE = [
  { who:'you', goal:'Greet the auto-rickshaw driver.', options:[
    { tulu:'Namaskara', en:'Hello', correct:true },
    { tulu:'Barpe', en:'Goodbye' },
  ]},
  { who:'them', tulu:'Ir dUra pOvondullar?', en:'Where are you going?' },
  { who:'you', goal:'Say you want to go to Mangaluru (Kudla).', options:[
    { tulu:'Kudlag pova', en:"Let's go to Mangaluru", correct:true },
    { tulu:'Kullule', en:'Please sit down' },
    { tulu:'edoru nilpisi', en:'Stop up ahead' },
  ]},
  { who:'you', goal:'Nearly there. Ask the driver to stop just ahead.', options:[
    { tulu:'edoru nilpisi', en:'Stop up ahead', correct:true },
    { tulu:'Ulai bale', en:'Come in' },
  ]},
  { who:'you', goal:'Thank the driver.', options:[
    { tulu:'Solmelu', en:'Thank you', correct:true },
    { tulu:'Swagatha', en:'Welcome' },
  ]},
];

/* ---------------------------------------------------------------
   LESSON 9.3 — DAYS OF THE WEEK (live)
--------------------------------------------------------------- */
const DAYS = [
  { tulu:'Aitara', en:'Sunday', bin:'days' },
  { tulu:'Somara', en:'Monday', bin:'days' },
  { tulu:'Angare', en:'Tuesday', bin:'days' },
  { tulu:'Budara', en:'Wednesday', bin:'days' },
  { tulu:'Gurvara', en:'Thursday', bin:'days' },
  { tulu:'Sukrara', en:'Friday', bin:'days' },
  { tulu:'Sanyara', en:'Saturday', bin:'days' },
];
const DAYS_NOTE = 'Every day ends in <em>-ara</em> or <em>-are</em>, so the start of the word is the part to learn.';

const DAY_QUIZ = [
  { prompt:'Which day comes after "Somara"?', answer:'Angare', choices:['Angare','Aitara','Budara','Sanyara'] },
  { prompt:'Which day comes after "Sukrara"?', answer:'Sanyara', choices:['Sanyara','Gurvara','Aitara','Somara'] },
  { prompt:'Which day comes before "Gurvara"?', answer:'Budara', choices:['Budara','Sukrara','Angare','Somara'] },
  { prompt:'There is no school today. Which day is it most likely to be?', answer:'Aitara', choices:['Aitara','Budara','Somara','Angare'] },
  { prompt:'Which day is "Friday"?', answer:'Sukrara', choices:['Sukrara','Sanyara','Somara','Gurvara'] },
];

/* ---------------------------------------------------------------
   LESSON 9.4 — TIMES OF DAY AND WISHES (live, then new)
--------------------------------------------------------------- */
const TIMES = [
  { tulu:'kandele', en:'morning', bin:'time' },
  { tulu:'madhyana', en:'afternoon', bin:'time' },
  { tulu:'bayya', en:'evening', bin:'time' },
  { tulu:'raatri', en:'night', bin:'time' },
];
const WISHES = [
  { tulu:'pulyakaanDeda eDDeppulu', kn:'ಪುಲ್ಯಕಾಂಡೆದ ಎಡ್ಡೆಪ್ಪುಲು', en:'Good morning' },
  { tulu:'raatreda eDDeppulu / tirl dirl', kn:'ರಾತ್ರೆದ ಎಡ್ಡೆಪ್ಪುಲು / ತಿರ್ಲ್ ದಿರ್ಲ್', en:'Good night' },
];
const TIMES_NOTE = 'Both wishes end in <em>eDDeppulu</em>, the word for greetings you met in Unit 1. And <em>raatreda</em> in “good night” comes from <em>raatri</em>, night.';

const WISH_QUIZ = [
  { prompt:'It is bedtime. What do you say to your family?', answer:'raatreda eDDeppulu / tirl dirl', choices:['raatreda eDDeppulu / tirl dirl','pulyakaanDeda eDDeppulu','Barpe','Solmelu'] },
  { prompt:'You meet your grandfather at breakfast. What do you say?', answer:'pulyakaanDeda eDDeppulu', choices:['pulyakaanDeda eDDeppulu','raatreda eDDeppulu / tirl dirl','Kullule','Ullara?'] },
  { prompt:'Which word means "evening"?', answer:'bayya', choices:['bayya','kandele','raatri','madhyana'] },
  { prompt:'What does "madhyana" mean?', answer:'Afternoon', choices:['Afternoon','Morning','Night','Evening'] },
];

/* ---------------------------------------------------------------
   LESSON 9.5 — WEATHER (live)
--------------------------------------------------------------- */
const WEATHER = [
  { tulu:'barsa', en:'rain', bin:'weather' },
  { tulu:'bisilu', en:'sunshine / heat', bin:'weather' },
  { tulu:'chali', en:'cold', bin:'weather' },
];
const WEATHER_NOTE = 'On the coast, <em>barsa</em> means the monsoon, which arrives in June. The monsoon month is <em>Aati</em>, which you will meet in Unit 10.';

/* ---------------------------------------------------------------
   BONUS — COASTAL SLANG (live)
--------------------------------------------------------------- */
const SLANG = [
  { tulu:'Maare', en:'friend / mate' },
  { tulu:'Khanditha', en:'definitely' },
  { tulu:'Bombaat', en:'awesome' },
  { tulu:'Gottunda?', en:'do you get it?' },
  { tulu:'Andaa?', en:'is that so?' },
  { tulu:'Chindi', en:'fantastic' },
];

/* ---------------------------------------------------------------
   CHECKPOINT
--------------------------------------------------------------- */
const QUIZ = [
  { prompt:'What does "edoru" mean?', answer:'forward / straight on', choices:['forward / straight on', 'back', 'left', 'road'] },
  { prompt:'Which word means "left"?', answer:'tenta', choices:['tenta', 'balatha', 'pira', 'edoru'] },
  { prompt:'How do you say "Monday"?', answer:'Somara', choices:['Somara', 'Aitara', 'Budara', 'Sanyara'] },
  { prompt:'What does "barsa" mean?', answer:'rain', choices:['rain', 'cold', 'night', 'sea'] },
  { prompt:'How do you ask the driver to stop up ahead?', answer:'edoru nilpisi', choices:['edoru nilpisi', 'Kudlag pova', 'tenta', 'maarga'] },
  { prompt:'What does "kadal" mean?', answer:'sea / beach', choices:['sea / beach', 'shop', 'town / village', 'road'] },
  { prompt:'What does "kandele" mean?', answer:'morning', choices:['morning', 'evening', 'afternoon', 'night'] },
  { prompt:'How do you say "good night"?', answer:'raatreda eDDeppulu / tirl dirl', choices:['raatreda eDDeppulu / tirl dirl', 'pulyakaanDeda eDDeppulu', 'bayya', 'Barpe'] },
];

/* ---------------------------------------------------------------
   UNIT CONFIG — run by unit-engine.js
--------------------------------------------------------------- */
window.UNIT = {
  key:'unit-5',
  version:3, // v2: mess lesson moved to Unit 6; v3: days, wishes and weather got their own steps
  title:'Unit 9',
  next:{ href:'unit10.html', label:'Go to Unit 10' },
  draft:true,
  steps:[
    // 9.1 Directions and places
    { type:'learn', title:'Directions & places', desc:'Getting around town. Tap a card to hear it spoken.', items:DIRECTIONS, note:DIRECTIONS_NOTE },
    { type:'match', title:'Match the directions', desc:'Tap a word, then its meaning.', pairs:DIRECTIONS },
    // 9.2 Taking an auto-rickshaw
    { type:'learn', title:'Taking an auto-rickshaw', desc:'Three phrases for the ride. Tap a card to hear it spoken.', items:AUTO_PHRASES, note:AUTO_NOTE },
    { type:'dialogue', title:'A ride to Mangaluru', desc:'Choose what to say at each turn.', speaker:'Driver', lines:AUTO_DIALOGUE },
    // 9.3 Days of the week
    { type:'learn', title:'Days of the week', desc:'Tap a card to hear it spoken.', items:DAYS, note:DAYS_NOTE },
    { type:'match', title:'Match the days', desc:'Tap a day, then its English name.', pairs:DAYS },
    { type:'quiz', title:'Which day?', desc:'Work out the order of the week.', questions:DAY_QUIZ },
    // 9.4 Times of day and wishes
    { type:'learn', title:'Times of day & wishes', desc:'Tap a card to hear it spoken and see what it means.', items:[...TIMES, ...WISHES], note:TIMES_NOTE },
    { type:'quiz', title:'What do you say?', desc:'Pick the right wish or time of day.', questions:WISH_QUIZ },
    // 9.5 Weather
    { type:'learn', title:'Weather', desc:'Tap a card to hear it spoken.', items:WEATHER, note:WEATHER_NOTE },
    { type:'listen', title:'Listen and pick', desc:'Play each clip without looking, then pick the word you heard.', items:[...TIMES, ...WEATHER, ...DAYS.slice(0, 3)], rounds:6 },
    { type:'sort', title:'Days, times or weather?', desc:'Tap a word, then tap its group.',
      bins:[ { key:'days', label:'Days of the week' }, { key:'time', label:'Times of day' }, { key:'weather', label:'Weather' } ],
      items:[...shuffle(DAYS).slice(0, 4), ...TIMES, ...WEATHER] },
    // Bonus: coastal slang
    { type:'learn', kind:'Bonus', title:'Coastal slang', desc:'Casual words you might hear among friends.', items:SLANG,
      note:'Slang changes fast and differs between towns, and some of these are shared with coastal Kannada. Check with a Tulu speaker before using them.' },
    { type:'match', kind:'Bonus', title:'Match the slang', desc:'Tap a word, then its meaning.', pairs:SLANG },
    // Checkpoint
    { type:'quiz', title:'Quick quiz', desc:'A short round mixing everything from this unit.', questions:QUIZ },
  ],
};
