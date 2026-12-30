/* ===================================================================
   UNIT 10: CULTURE AND CELEBRATIONS (was Unit 4, "Culture deep-dive";
   internal key still unit-4) — content only (games live in unit-engine.js).
   Follows course-draft.md: ritual words, festivals and food, the
   Yakshagana stage, wishes for special days (new), a Paddana clip, and
   a final review across the whole course.
   Every word and meaning here comes from the site's own culture pages
   (Bhoota Kola, Nagaradhane, Festivals, Everyday Cuisine, Pili Nalike,
   Yakshagana), so it matches what those pages teach. The two wishes
   (with a `kn` spelling) are new from tulu-english-words.md and have
   no recording yet.
=================================================================== */

const RITUAL_WORDS = [
  { tulu:'daiva', en:'a local deity or ancestral spirit' },
  { tulu:'bhoota', en:'spirit (another word for daiva)' },
  { tulu:'sthana', en:'the shrine where a Kola is held' },
  { tulu:'paddana', en:'a sung oral epic' },
  { tulu:'naga kallu', en:'naga stones' },
  { tulu:'naga bana', en:'a sacred grove of naga stones' },
  { tulu:'nagamandala', en:'the multi-day serpent ceremony' },
];

const FESTIVAL_WORDS = [
  { tulu:'Bisu Parba', en:'the Tulu New Year (mid-April)' },
  { tulu:'bisu kanni', en:'the lucky "first sight" on New Year morning' },
  { tulu:'Aati', en:'the monsoon month' },
  { tulu:'Aati Kalenja', en:'a folk performer who visits homes in Aati' },
  { tulu:'pili', en:'tiger' },
  { tulu:'nalike', en:'dance' },
  { tulu:'taase', en:'the drums played for Pili Nalike' },
];

const FOOD_WORDS = [
  { tulu:'neer', en:'water (as in neer dosa)' },
  { tulu:'kori', en:'chicken curry' },
  { tulu:'rotti', en:'thin, crisp rice wafers' },
];

const STAGE_WORDS = [
  { tulu:'mela', en:'a Yakshagana troupe' },
  { tulu:'himmela', en:'the musicians, seated behind' },
  { tulu:'mummela', en:'the actors, dancing in front' },
  { tulu:'Bhagavata', en:'the lead singer who narrates' },
  { tulu:'chende', en:'a loud, high cylindrical drum' },
  { tulu:'maddale', en:'a barrel drum' },
  { tulu:'prasanga', en:'a traditional Yakshagana play' },
];

/* ---------------------------------------------------------------
   LESSON 10.4 — WISHES FOR SPECIAL DAYS (new)
--------------------------------------------------------------- */
const WISHES = [
  { tulu:'puTTu parbada eDDeppulu', kn:'ಪುಟ್ಟು ಪರ್ಬದ ಎಡ್ಡೆಪ್ಪುಲು', en:'Happy birthday' },
  { tulu:'madmeda dinatta eDDeppulu', kn:'ಮದ್ಮೆದ ದಿನತ್ತ ಎಡ್ಡೆಪ್ಪುಲು', en:'Happy wedding anniversary' },
];
const WISHES_NOTE = '<em>parba</em> means festival, as in <em>Bisu Parba</em>, so a birthday is a “birth festival”. Both wishes end in <em>eDDeppulu</em>, like good morning and good night in Unit 9. And a housewarming, <em>illokkel</em> (Unit 6), is another special day you will be invited to.';

const OCCASION_PAIRS = [
  { tulu:'puTTu parbada eDDeppulu', kn:'ಪುಟ್ಟು ಪರ್ಬದ ಎಡ್ಡೆಪ್ಪುಲು', en:'a friend’s birthday' },
  { tulu:'madmeda dinatta eDDeppulu', kn:'ಮದ್ಮೆದ ದಿನತ್ತ ಎಡ್ಡೆಪ್ಪುಲು', en:'your grandparents’ anniversary' },
  { tulu:'pulyakaanDeda eDDeppulu', kn:'ಪುಲ್ಯಕಾಂಡೆದ ಎಡ್ಡೆಪ್ಪುಲು', en:'breakfast time' },
  { tulu:'raatreda eDDeppulu / tirl dirl', kn:'ರಾತ್ರೆದ ಎಡ್ಡೆಪ್ಪುಲು / ತಿರ್ಲ್ ದಿರ್ಲ್', en:'bedtime' },
];

// A friend's birthday, built from phrases taught across the course.
const BIRTHDAY_DIALOGUE = [
  { who:'them', tulu:'Namaskara! Bale.', en:'Hello! Welcome.' },
  { who:'you', goal:'It is your friend’s birthday. Wish them.', options:[
    { tulu:'puTTu parbada eDDeppulu', en:'Happy birthday', correct:true },
    { tulu:'raatreda eDDeppulu / tirl dirl', en:'Good night' },
    { tulu:'madmeda dinatta eDDeppulu', en:'Happy wedding anniversary' },
  ]},
  { who:'them', tulu:'Solmelu', en:'Thank you' },
  { who:'them', tulu:'Kullule', en:'Please sit down' },
  { who:'them', tulu:'Neer?', en:'Water?' },
  { who:'you', goal:'You are thirsty. Say you want some.', options:[
    { tulu:'bohDu', en:'Want', correct:true },
    { tulu:'boDchi', en:'Don’t want' },
  ]},
  { who:'you', goal:'Tell them the food is very tasty.', options:[
    { tulu:'Vanas bhaari laikeyundu', en:'The food is very tasty', correct:true },
    { tulu:'nekk Eth?', en:'How much is this?' },
  ]},
  { who:'you', goal:'Time to go home. Say goodbye.', options:[
    { tulu:'Barpe', en:'Goodbye', correct:true },
    { tulu:'Ulai bale', en:'Come in' },
  ]},
];

/* ---------------------------------------------------------------
   FINAL CHECKPOINT
--------------------------------------------------------------- */
const QUIZ = [
  { prompt:'Where is a Bhoota Kola performed?', answer:'At a sthana', choices:['At a sthana', 'In a naga bana', 'On a Kambala track', 'At a mela'] },
  { prompt:'What does "pili" mean?', answer:'tiger', choices:['tiger', 'dance', 'drum', 'serpent'] },
  { prompt:'What is Bisu Parba?', answer:'The Tulu New Year', choices:['The Tulu New Year', 'The monsoon month', 'A serpent ceremony', 'A Yakshagana play'] },
  { prompt:'Which of these is a drum?', answer:'chende', choices:['chende', 'mummela', 'sthana', 'bisu kanni'] },
  { prompt:'What is a Paddana?', answer:'A sung oral epic', choices:['A sung oral epic', 'A sacred grove', 'A troupe of actors', 'A rice wafer'] },
  { prompt:'In Kori Rotti, what is the "rotti"?', answer:'Thin, crisp rice wafers', choices:['Thin, crisp rice wafers', 'Chicken curry', 'Water', 'A drum'] },
  { prompt:'Who sits in the himmela?', answer:'The musicians', choices:['The musicians', 'The actors', 'The spirits', 'The racers'] },
  { prompt:'How do you say "happy birthday"?', answer:'puTTu parbada eDDeppulu', choices:['puTTu parbada eDDeppulu', 'madmeda dinatta eDDeppulu', 'pulyakaanDeda eDDeppulu', 'Bisu Parba'] },
];

// End-of-course review: one or two questions from each of the ten units.
const COURSE_REVIEW = [
  { prompt:'Unit 1: How do you say "thank you"?', answer:'Solmelu', choices:['Solmelu', 'Barpe', 'Kullule', 'Swagatha'] },
  { prompt:'Unit 1: What is "ain" in English?', answer:'five', choices:['five', 'four', 'nine', 'two'] },
  { prompt:'Unit 2: Which "our" includes the person you are talking to?', answer:'namma', choices:['namma', 'enkalna', 'enna', 'ninna'] },
  { prompt:'Unit 3: Which word asks "why"?', answer:'daaye', choices:['daaye', 'ehr', 'olpa', 'daada'] },
  { prompt:'Unit 4: What does "kaNN" mean?', answer:'eye', choices:['eye', 'ear', 'nose', 'hand'] },
  { prompt:'Unit 4: What colour is "manjolu"?', answer:'yellow', choices:['yellow', 'red', 'green', 'white'] },
  { prompt:'Unit 5: The seller says "nUdu". How much is it?', answer:'₹100', choices:['₹100', '₹10', '₹1000', '₹90'] },
  { prompt:'Unit 6: Which word is cooked rice?', answer:'nuppu', choices:['nuppu', 'Ari', 'raagi', 'Nuji'] },
  { prompt:'Unit 7: "toope" means "I will see". What does "toote" mean?', answer:'I saw', choices:['I saw', 'I am seeing', 'See!', 'I will see'] },
  { prompt:'Unit 8: Which of these is written in Kannada script?', answer:'ಇಲ್ಲ್', choices:['ಇಲ್ಲ್', 'ill', 'illaD', 'house'] },
  { prompt:'Unit 9: Which day comes after "Somara"?', answer:'Angare', choices:['Angare', 'Aitara', 'Budara', 'Sukrara'] },
  { prompt:'Unit 10: What is Bisu Parba?', answer:'The Tulu New Year', choices:['The Tulu New Year', 'The monsoon month', 'A drum', 'A birthday'] },
];

/* ---------------------------------------------------------------
   UNIT CONFIG — run by unit-engine.js
--------------------------------------------------------------- */
window.UNIT = {
  key:'unit-4',
  version:2, // the wishes lesson and course review were added, so saved step positions changed
  title:'Unit 10',
  next:{ href:'index.html#course', label:'Back to the course' },
  steps:[
    // 10.1 Ritual words
    { type:'learn', title:'Ritual words', desc:'Words from <a class="text-link" href="bhoota-kola.html">Bhoota Kola</a>, <a class="text-link" href="paddana-tradition.html">the Paddana tradition</a> and <a class="text-link" href="nagaradhane.html">Nagaradhane</a>.', items:RITUAL_WORDS },
    { type:'match', title:'Match the ritual words', desc:'Tap a word, then its meaning.', pairs:RITUAL_WORDS },
    // 10.2 Festivals and food
    { type:'learn', title:'Festivals & food', desc:'Words from <a class="text-link" href="festivals.html">Festivals</a>, <a class="text-link" href="pili-nalike.html">Pili Nalike</a> and <a class="text-link" href="everyday-cuisine.html">Everyday Cuisine</a>.', items:[...FESTIVAL_WORDS, ...FOOD_WORDS],
      note:'You have met some of these already: <em>Aati</em> is the monsoon month from Unit 9, <em>nalike</em> (dance) is related to <em>nalpu</em> from Unit 7, and <em>Kori Rotti</em> was on the menu at the mess in Unit 6.' },
    { type:'drag', title:'Festivals & food', desc:'Drag each word onto its meaning.', pairs:[...FESTIVAL_WORDS, ...FOOD_WORDS] },
    // 10.3 On the Yakshagana stage
    { type:'learn', title:'On the Yakshagana stage', desc:'Who\'s who at an all-night <a class="text-link" href="yakshagana.html">Yakshagana</a>.', items:STAGE_WORDS },
    { type:'match', title:'Match the stage words', desc:'Tap a word, then its meaning.', pairs:STAGE_WORDS },
    // 10.4 Wishes for special days
    { type:'learn', title:'Wishes for special days', desc:'Tap a card to see what each wish means.', items:WISHES, note:WISHES_NOTE },
    { type:'match', title:'Which wish when?', desc:'Tap a wish, then the occasion it is for.', pairs:OCCASION_PAIRS },
    { type:'dialogue', title:'A friend’s birthday', desc:'You visit a friend on their birthday. Choose what to say at each turn.', speaker:'Friend', lines:BIRTHDAY_DIALOGUE },
    // Bonus: Paddana listening
    { type:'video', kind:'Bonus', title:'Listen to a Paddana',
      desc:'A paddana is a sung oral epic, carried by hereditary singers and performed during Bhoota Kola. Listen to a short part of one, sung in Tulu.',
      youtube:'feEYnT3n5Rk', start:103, end:130,
      videoTitle:'Tulu Pardana: Divakara parava', credit:'Vandana Rai Karkala',
      note:'Notice how each line is sung on a long, steady rhythm. Read more on the <a class="text-link" href="paddana-tradition.html">Paddana tradition</a> page.' },
    // Final checkpoint
    { type:'sort', title:'Where does it belong?', desc:'Tap a word, then tap its group.',
      bins:[
        { key:'ritual', label:'Rituals & worship' },
        { key:'festival', label:'Festivals & food' },
        { key:'stage', label:'Yakshagana stage' },
      ],
      items:[
        { tulu:'daiva', en:'deity or spirit', bin:'ritual' },
        { tulu:'sthana', en:'shrine', bin:'ritual' },
        { tulu:'naga kallu', en:'naga stones', bin:'ritual' },
        { tulu:'Bisu Parba', en:'Tulu New Year', bin:'festival' },
        { tulu:'Aati', en:'monsoon month', bin:'festival' },
        { tulu:'kori', en:'chicken curry', bin:'festival' },
        { tulu:'chende', en:'drum', bin:'stage' },
        { tulu:'mela', en:'troupe', bin:'stage' },
        { tulu:'prasanga', en:'play', bin:'stage' },
      ] },
    { type:'quiz', title:'Culture quiz', desc:'How much do you remember?', questions:QUIZ },
    { type:'quiz', title:'Course review', desc:'One last round, with a question from every unit of the course.', questions:COURSE_REVIEW },
  ],
};
