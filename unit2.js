/* ===================================================================
   UNIT 2: ME, YOU AND MY FAMILY — content only. The games themselves
   live in unit-engine.js; recordings are mapped in audio-map.js.
   Follows course-draft.md: pronouns, names, close family, then the
   wider family with a family tree.

   (The old Unit 2 lessons move later in the course, per the draft:
   market words to Unit 5, questions to Unit 3, simple sentences to
   Unit 7. They are still on the study page and in the dictionary.)

   Words marked `kn` are new from tulu-english-words.md (Tulunada
   Mahathme). They have no recording yet, so their cards show a muted
   speaker until one is added to audio-map.js.
=================================================================== */

/* ---------------------------------------------------------------
   LESSON 2.1 — I, YOU, WE AND THEY (all new)
--------------------------------------------------------------- */
const LEARN_PRONOUNS = [
  { term:'yaan', kn:'ಯಾನ್', def:'I' },
  { term:'ee', kn:'ಈ', def:'You' },
  { term:'enna', kn:'ಎನ್ನ', def:'My' },
  { term:'ninna', kn:'ನಿನ್ನ', def:'Your' },
  { term:'nikalna', kn:'ನಿಕಲ್ನ', def:'Your (more than one person)' },
  { term:'namma', kn:'ನಮ್ಮ', def:'Our (including the listener)' },
  { term:'enkalna', kn:'ಎಂಕಲ್ನ', def:'Our (not including the listener)' },
  { term:'aaye', kn:'ಆಯೆ', def:'He' },
  { term:'aal', kn:'ಆಲ್', def:'She' },
  { term:'aar', kn:'ಆರ್', def:'He / she (respectful)' },
  { term:'mehr', kn:'ಮೇರ್', def:'He / she (respectful, nearby)' },
  { term:'akulu', kn:'ಅಕುಲು', def:'They' },
  { term:'mokulu', kn:'ಮೊಕುಲು', def:'They (nearby)' },
  { term:'akalna', kn:'ಅಕಲ್ನ', def:'Their' },
  { term:'mokalna', kn:'ಮೊಕಲ್ನ', def:'Their (nearby)' },
];
const PRONOUNS_NOTE = 'Tulu has two words for “our”. <em>namma</em> includes the person you are talking to; <em>enkalna</em> leaves them out. You already know <em>yaan</em> (I) from “Yaan usar ulle”, I am fine.';

const PRONOUN_MATCH_PAIRS = [
  { tulu:'yaan', kn:'ಯಾನ್', en:'I' },
  { tulu:'ee', kn:'ಈ', en:'you' },
  { tulu:'enna', kn:'ಎನ್ನ', en:'my' },
  { tulu:'ninna', kn:'ನಿನ್ನ', en:'your' },
  { tulu:'aaye', kn:'ಆಯೆ', en:'he' },
  { tulu:'aal', kn:'ಆಲ್', en:'she' },
  { tulu:'akulu', kn:'ಅಕುಲು', en:'they' },
];

// Which "our"? namma includes the listener, enkalna doesn't.
const OUR_QUESTIONS = [
  { prompt:'You tell your classmate about the school you both go to. "Our school" uses…', answer:'namma', choices:['namma','enkalna','ninna','enna'] },
  { prompt:'You tell a visitor about your family’s house. The visitor doesn’t live there. "Our house" uses…', answer:'enkalna', choices:['enkalna','namma','nikalna','akalna'] },
  { prompt:'You talk to your sister about the grandmother you share. "Our grandmother" uses…', answer:'namma', choices:['namma','enkalna','mokalna','ninna'] },
  { prompt:'You tell your teacher about your family’s dog. "Our dog" uses…', answer:'enkalna', choices:['enkalna','namma','enna','akalna'] },
];

const NEAR_ITEMS = [
  { tulu:'mehr', kn:'ಮೇರ್', en:'He / she (respectful, nearby)', bin:'near' },
  { tulu:'mokulu', kn:'ಮೊಕುಲು', en:'They (nearby)', bin:'near' },
  { tulu:'mokalna', kn:'ಮೊಕಲ್ನ', en:'Their (nearby)', bin:'near' },
  { tulu:'aar', kn:'ಆರ್', en:'He / she (respectful)', bin:'far' },
  { tulu:'akulu', kn:'ಅಕುಲು', en:'They', bin:'far' },
  { tulu:'akalna', kn:'ಅಕಲ್ನ', en:'Their', bin:'far' },
];

/* ---------------------------------------------------------------
   LESSON 2.2 — NAMES
--------------------------------------------------------------- */
const LEARN_NAMES = [
  { term:'Erena pudar enchina?', def:'What is your name? (polite)' },
  { term:'pudar enchine?', def:'What’s your name?' },
  { term:'Yenna pudar…', def:'My name is…' },
];
const NAMES_NOTE = 'Spot <em>enna</em> (my) inside “Yenna pudar”: it is “my name”, followed by your name.';

const MEET_DIALOGUE = [
  { who:'them', tulu:'Namaskara', en:'Hello' },
  { who:'you', goal:'Say hello back.', options:[
    { tulu:'Namaskara', en:'Hello', correct:true },
    { tulu:'Barpe', en:'Goodbye' },
  ]},
  { who:'them', tulu:'Erena pudar enchina?', en:'What is your name?' },
  { who:'you', goal:'Tell them your name.', options:[
    { tulu:'Yenna pudar…', en:'My name is…', correct:true },
    { tulu:'Erena pudar enchina?', en:'What is your name?' },
    { tulu:'Yencha ullar?', en:'How are you?' },
  ]},
  { who:'them', tulu:'Kushi aand thikaad', en:'Glad to meet you' },
  { who:'you', goal:'Thank them.', options:[
    { tulu:'Solmelu', en:'Thank you', correct:true },
    { tulu:'Ullara?', en:'Are you there?' },
  ]},
];

const NAME_BUILDS = [
  { en:'My name is Anu.', words:['Yenna', 'pudar', 'Anu'], extra:['Erena'] },
  { en:'What is your name? (polite)', words:['Erena', 'pudar', 'enchina?'], extra:['Yenna'] },
];

/* ---------------------------------------------------------------
   LESSON 2.3 — CLOSE FAMILY
--------------------------------------------------------------- */
const LEARN_CLOSE_FAMILY = [
  { term:'appae (amma)', def:'Mother / Mummy' },
  { term:'amme (ayye / poppa)', def:'Father / Daddy' },
  { term:'mage', def:'Son' },
  { term:'magal', def:'Daughter' },
  { term:'bAlae', def:'Child / kid / baby' },
  { term:'bAlelu / jOkulu', def:'Children' },
  { term:'palaye (aNNe)', def:'Elder brother' },
  { term:'paldi / pali (akka)', def:'Elder sister' },
  { term:'megye', def:'Younger brother' },
  { term:'megdi / tangaDi', def:'Younger sister' },
  { term:'ajje', def:'Grandfather' },
  { term:'ajji (abba)', def:'Grandmother' },
];

const FAMILY_DRAG_PAIRS = [
  { tulu:'appae (amma)', en:'mother' },
  { tulu:'amme (ayye / poppa)', en:'father' },
  { tulu:'mage', en:'son' },
  { tulu:'magal', en:'daughter' },
  { tulu:'palaye (aNNe)', en:'elder brother' },
  { tulu:'paldi / pali (akka)', en:'elder sister' },
  { tulu:'ajje', en:'grandfather' },
  { tulu:'ajji (abba)', en:'grandmother' },
];

/* ---------------------------------------------------------------
   LESSON 2.4 — THE WIDER FAMILY
--------------------------------------------------------------- */
const LEARN_WIDER_FAMILY = [
  { term:'pijje / pijji', def:'Great-grandfather / great-grandmother' },
  { term:'pulli', def:'Grandchild' },
  { term:'talli', def:'Great-grandchild' },
  { term:'kaNDane / kaNDani', def:'Husband' },
  { term:'boDedi', def:'Wife' },
  { term:'doDDappa / nehlyammer', kn:'ದೊಡ್ಡಪ್ಪ / ನೇಲ್ಯಮ್ಮೆರ್', def:'Father’s elder brother' },
  { term:'tiddi / chikka / elyammer', kn:'ತಿದ್ದಿ / ಚಿಕ್ಕ / ಎಲ್ಯಮ್ಮೆರ್', def:'Father’s younger brother' },
  { term:'doDDamma / nehlyappe', kn:'ದೊಡ್ಡಮ್ಮ / ನೇಲ್ಯಪ್ಪೆ', def:'Mother’s elder sister' },
  { term:'chikki / elyappe', kn:'ಚಿಕ್ಕಿ / ಎಲ್ಯಪ್ಪೆ', def:'Mother’s younger sister' },
  { term:'mAmu / mAme', def:'Father-in-law / paternal uncle' },
  { term:'mAmi', def:'Mother-in-law / paternal aunt' },
  { term:'tammala / tammale', def:'Maternal uncle' },
  { term:'marmaye', def:'Son-in-law / nephew' },
  { term:'marmal', def:'Daughter-in-law / niece' },
  { term:'arvatte', def:'Nephew' },
  { term:'bhAve', def:'Elder brother-in-law / sister’s husband' },
  { term:'nanike / maitine', def:'Younger brother-in-law' },
  { term:'attai / atyae', def:'Sister-in-law (brother’s wife)' },
  { term:'maitidi', def:'Sister-in-law (husband’s sister)' },
  { term:'kuTuma', def:'Family' },
  { term:'kuTumbadalli', def:'Relatives' },
  { term:'dOsti', def:'Friend / friendship' },
  { term:'sisTer', def:'Friends / well-wishers' },
];
const WIDER_NOTE = 'Tulu names each aunt and uncle by side and by age: your father’s elder brother and your father’s younger brother have different words.';

// The family tree, top row first. A node with `given` is already filled
// in as a clue; the learner places the rest. `you` marks the learner.
const FAMILY_TREE = [
  [ { tulu:'pijje / pijji', en:'Great-grandparents', given:true } ],
  [ { tulu:'ajje', en:'Grandfather' }, { tulu:'ajji (abba)', en:'Grandmother' } ],
  [ { tulu:'doDDappa / nehlyammer', kn:'ದೊಡ್ಡಪ್ಪ / ನೇಲ್ಯಮ್ಮೆರ್', en:'Father’s elder brother' },
    { tulu:'amme (ayye / poppa)', en:'Father' },
    { tulu:'appae (amma)', en:'Mother', given:true },
    { tulu:'chikki / elyappe', kn:'ಚಿಕ್ಕಿ / ಎಲ್ಯಪ್ಪೆ', en:'Mother’s younger sister' } ],
  [ { tulu:'palaye (aNNe)', en:'Elder brother' },
    { tulu:'paldi / pali (akka)', en:'Elder sister', given:true },
    { you:true, en:'You' },
    { tulu:'megye', en:'Younger brother' },
    { tulu:'megdi / tangaDi', en:'Younger sister' } ],
];

const SIDE_ITEMS = [
  { tulu:'doDDappa / nehlyammer', kn:'ದೊಡ್ಡಪ್ಪ / ನೇಲ್ಯಮ್ಮೆರ್', en:'Father’s elder brother', bin:'father' },
  { tulu:'tiddi / chikka / elyammer', kn:'ತಿದ್ದಿ / ಚಿಕ್ಕ / ಎಲ್ಯಮ್ಮೆರ್', en:'Father’s younger brother', bin:'father' },
  { tulu:'mAmu / mAme', en:'Paternal uncle', bin:'father' },
  { tulu:'mAmi', en:'Paternal aunt', bin:'father' },
  { tulu:'doDDamma / nehlyappe', kn:'ದೊಡ್ಡಮ್ಮ / ನೇಲ್ಯಪ್ಪೆ', en:'Mother’s elder sister', bin:'mother' },
  { tulu:'chikki / elyappe', kn:'ಚಿಕ್ಕಿ / ಎಲ್ಯಪ್ಪೆ', en:'Mother’s younger sister', bin:'mother' },
  { tulu:'tammala / tammale', en:'Maternal uncle', bin:'mother' },
];

/* ---------------------------------------------------------------
   CHECKPOINT QUIZ
--------------------------------------------------------------- */
const QUIZ_QUESTIONS = [
  { prompt:'What does "yaan" mean?', answer:'I', choices:['I','you','he','they'] },
  { prompt:'Which word means "she"?', answer:'aal', choices:['aal','aaye','aar','ee'] },
  { prompt:'Which "our" includes the person you are talking to?', answer:'namma', choices:['namma','enkalna','ninna','akalna'] },
  { prompt:'What does "mokulu" mean?', answer:'They (nearby)', choices:['They (nearby)','They','Their','We'] },
  { prompt:'How do you ask someone’s name politely?', answer:'Erena pudar enchina?', choices:['Erena pudar enchina?','Yenna pudar…','Yencha ullar?','Kushi aand thikaad'] },
  { prompt:'What does "appae" mean?', answer:'Mother', choices:['Mother','Father','Grandmother','Aunt'] },
  { prompt:'What does "ajje" mean?', answer:'Grandfather', choices:['Grandfather','Grandmother','Uncle','Father'] },
  { prompt:'Which word means "elder sister"?', answer:'paldi / pali (akka)', choices:['paldi / pali (akka)','megdi / tangaDi','magal','ajji (abba)'] },
  { prompt:'Which word means "younger brother"?', answer:'megye', choices:['megye','mage','palaye (aNNe)','marmaye'] },
  { prompt:'Who is "chikki"?', answer:'Mother’s younger sister', choices:['Mother’s younger sister','Mother’s elder sister','Father’s younger brother','Grandmother'] },
  { prompt:'What does "pulli" mean?', answer:'Grandchild', choices:['Grandchild','Great-grandchild','Nephew','Friend'] },
  { prompt:'What does "kuTuma" mean?', answer:'Family', choices:['Family','Relatives','Friend','Children'] },
];

/* ---------------------------------------------------------------
   UNIT CONFIG — run by unit-engine.js
--------------------------------------------------------------- */
const asCards = (list) => list.map(x => ({ tulu:x.term, kn:x.kn, en:x.def }));

window.UNIT = {
  key:'unit-2',
  version:2, // the 10-unit course rebuild; older saves start fresh
  title:'Unit 2',
  next:{ href:'unit3.html', label:'Go to Unit 3' },
  steps:[
    // 2.1 I, you, we and they
    { type:'learn', title:'I, you, we and they', desc:'Tap a card to see what each word means.', items:asCards(LEARN_PRONOUNS), note:PRONOUNS_NOTE },
    { type:'match', title:'Match the pronouns', desc:'Tap a Tulu word on the left, then its English meaning on the right.', pairs:PRONOUN_MATCH_PAIRS },
    { type:'quiz', title:'Which “our”?', desc:'Read each situation and pick the right word for “our”.', questions:OUR_QUESTIONS },
    { type:'sort', title:'Nearby or not?', desc:'Tap a word, then tap the group it belongs in.',
      bins:[ { key:'near', label:'Nearby', hint:'The person is right here' }, { key:'far', label:'Not nearby', hint:'The person is somewhere else' } ],
      items:NEAR_ITEMS, note:'The nearby forms start with m-: mehr, mokulu, mokalna.' },
    // 2.2 Names
    { type:'learn', title:'Names', desc:'Tap a card to hear it spoken and see what it means.', items:asCards(LEARN_NAMES), note:NAMES_NOTE },
    { type:'dialogue', title:'Meeting someone new', desc:'Choose what to say at each turn. Tap a wrong answer to see what it means.', speaker:'Neighbour', lines:MEET_DIALOGUE },
    { type:'build', title:'Build the sentence', desc:'Tap the words in the right order. One extra word in each set is a decoy.', sentences:NAME_BUILDS },
    // 2.3 Close family
    { type:'learn', title:'Close family', desc:'Tap a card to hear it spoken and see who it means.', items:asCards(LEARN_CLOSE_FAMILY) },
    { type:'drag', title:"Who's who?", desc:'Drag each Tulu word onto the family member it means.', pairs:FAMILY_DRAG_PAIRS },
    // 2.4 The wider family
    { type:'learn', title:'The wider family', desc:'Tap a card to hear it spoken and see who it means.', items:asCards(LEARN_WIDER_FAMILY), note:WIDER_NOTE },
    { type:'tree', title:'Family tree', desc:'Tap a word, then tap its empty box on the tree. You can also drag it.', rows:FAMILY_TREE },
    { type:'sort', title:'Mother’s side or father’s side?', desc:'Tap a relative, then tap the side of the family they belong to.',
      bins:[ { key:'father', label:'Father’s side' }, { key:'mother', label:'Mother’s side' } ],
      items:SIDE_ITEMS },
    // Checkpoint
    { type:'quiz', title:'Checkpoint quiz', desc:'A short round mixing pronouns, names and family words.', questions:QUIZ_QUESTIONS },
  ],
};
