/* ===================================================================
   UNIT 7: ACTIONS AND TENSES — content only. The games themselves
   live in unit-engine.js; recordings are mapped in audio-map.js.
   Follows course-draft.md: important verbs, simple sentences (from the
   old Unit 2), past / now / future, and case endings.

   Words with a `kn` spelling are new from tulu-english-words.md and the
   Tulunada Mahathme grammar page. They have no recording yet. The
   grammar, especially the verb forms and endings, should be checked by
   a Tulu speaker before it is relied on.
=================================================================== */

/* ---------------------------------------------------------------
   LESSON 7.1 — IMPORTANT VERBS (new)
--------------------------------------------------------------- */
const LEARN_VERBS = [
  { term:'pohla', kn:'ಪೋಲ', def:'Go' },
  { term:'bala', kn:'ಬಲ', def:'Come' },
  { term:'kuldu', kn:'ಕುಲ್ದು', def:'Sit' },
  { term:'untudu', kn:'ಉಂತುದು', def:'Stand' },
  { term:'toola', kn:'ತೂಲ', def:'See / look' },
  { term:'malpu', kn:'ಮಲ್ಪು', def:'Do' },
  { term:'patt', kn:'ಪತ್ತ್', def:'Catch / hold' },
  { term:'buDu', kn:'ಬುಡು', def:'Leave' },
];
const VERBS_NOTE = 'Two you half know already: <em>bala</em> is the casual “come” you met beside <em>Bale</em> in Unit 1, and <em>kuldu</em> (sit) shares its root with <em>Kullule</em> (please sit down). And <em>patt</em> sounds just like <em>patt</em>, the number 10, so listen for which one is meant.';

const VERB_PAIRS = [
  { tulu:'pohla', kn:'ಪೋಲ', en:'go' },
  { tulu:'bala', kn:'ಬಲ', en:'come' },
  { tulu:'kuldu', kn:'ಕುಲ್ದು', en:'sit' },
  { tulu:'untudu', kn:'ಉಂತುದು', en:'stand' },
  { tulu:'toola', kn:'ತೂಲ', en:'see / look' },
  { tulu:'buDu', kn:'ಬುಡು', en:'leave' },
];

// The draft's "hear a command" game. No recordings yet, so the command is read.
const COMMAND_QUIZ = [
  { prompt:'Your teacher says "untudu". What do you do?', answer:'Stand up', choices:['Stand up','Sit down','Leave','Come here'] },
  { prompt:'Your grandmother says "bala". What do you do?', answer:'Come to her', choices:['Come to her','Go away','Look','Sit down'] },
  { prompt:'Your friend throws you a ball and shouts "patt!". What do you do?', answer:'Catch it', choices:['Catch it','Leave it','Look at it','Do it'] },
  { prompt:'Someone points at the sea and says "toola!". What do you do?', answer:'Look', choices:['Look','Run','Sit','Go'] },
  { prompt:'Your mother says "buDu" about the hot pan. What do you do?', answer:'Let go of it', choices:['Let go of it','Hold it','Bring it','Look at it'] },
  { prompt:'Which word means "do"?', answer:'malpu', choices:['malpu','pohla','kuldu','patt'] },
];

/* ---------------------------------------------------------------
   LESSON 7.2 — SIMPLE SENTENCES (live, from the old Unit 2)
--------------------------------------------------------------- */
const LEARN_SENTENCES = [
  { term:'yAn pOpae', def:'I go' },
  { term:'Aye pOpe', def:'He goes' },
  { term:'mOlu pOpal', def:'She goes' },
  { term:'yAn sAleg pOpae', def:'I go to school' },
  { term:'enkulu dinola pEpar Oduva', def:'We read the newspaper daily' },
];
const SENTENCES_NOTE = 'Tulu puts the verb last: “I school-to go”, not “I go to school”. And the verb changes with the person: <em>pOpae</em> (I go), <em>pOpe</em> (he goes), <em>pOpal</em> (she goes).';

const BUILD_SENTENCES = [
  { en:'I go to school', words:['yAn', 'sAleg', 'pOpae'], extra:['Aye'] },
  { en:'he goes', words:['Aye', 'pOpe'], extra:['pOpal'] },
  { en:'she goes', words:['mOlu', 'pOpal'], extra:['pOpe'] },
  { en:'we read the newspaper daily', words:['enkulu', 'dinola', 'pEpar', 'Oduva'], extra:['pOpae'] },
];

const WHO_PAIRS = [
  { tulu:'yAn pOpae', en:'I go' },
  { tulu:'Aye pOpe', en:'he goes' },
  { tulu:'mOlu pOpal', en:'she goes' },
];

/* ---------------------------------------------------------------
   LESSON 7.3 — PAST, PRESENT AND FUTURE (new)
   The pattern for "I": the person stays the same, the ending changes.
--------------------------------------------------------------- */
const TENSES = [
  { en:'See', forms:[
    { tulu:'toola', kn:'ತೂಲ', en:'See!' }, { tulu:'toote', kn:'ತೂತೆ', en:'I saw' },
    { tulu:'toovondulle', kn:'ತೂವೊಂದುಲ್ಲೆ', en:'I am seeing' }, { tulu:'toope', kn:'ತೂಪೆ', en:'I will see' } ] },
  { en:'Drink', forms:[
    { tulu:'par', kn:'ಪರ್', en:'Drink!' }, { tulu:'parte', kn:'ಪರ್ತೆ', en:'I drank' },
    { tulu:'parondulle', kn:'ಪರೊಂದುಲ್ಲೆ', en:'I am drinking' }, { tulu:'parpe', kn:'ಪರ್ಪೆ', en:'I will drink' } ] },
  { en:'Run', forms:[
    { tulu:'balpu', kn:'ಬಲ್ಪು', en:'Run!' }, { tulu:'balteh', kn:'ಬಲ್ತೇ', en:'I ran' },
    { tulu:'baltondulle', kn:'ಬಲ್ತೊಂದುಲ್ಲೆ', en:'I am running' }, { tulu:'balipuve', kn:'ಬಲಿಪುವೆ', en:'I will run' } ] },
  { en:'Give', forms:[
    { tulu:'koru', kn:'ಕೊರು', en:'Give!' }, { tulu:'korye', kn:'ಕೊರ್ಯೆ', en:'I gave' },
    { tulu:'korondulle', kn:'ಕೊರೊಂದುಲ್ಲೆ', en:'I am giving' }, { tulu:'korpe', kn:'ಕೊರ್ಪೆ', en:'I will give' } ] },
  { en:'Dance', forms:[
    { tulu:'nalpu', kn:'ನಲ್ಪು', en:'Dance!' }, { tulu:'nalte', kn:'ನಲ್ತೆ', en:'I danced' },
    { tulu:'naltondulle', kn:'ನಲ್ತೊಂದುಲ್ಲೆ', en:'I am dancing' }, { tulu:'nalpve', kn:'ನಲ್ಪ್ವೆ', en:'I will dance' } ] },
  { en:'Keep', forms:[
    { tulu:'deela', kn:'ದೀಲ', en:'Keep!' }, { tulu:'deeye', kn:'ದೀಯೆ', en:'I kept' },
    { tulu:'deevondulle', kn:'ದೀವೊಂದುಲ್ಲೆ', en:'I am keeping' }, { tulu:'deepe', kn:'ದೀಪೆ', en:'I will keep' } ] },
];

// Learn two verbs in full first; the rest come through the games.
const LEARN_TENSES = TENSES.slice(0, 2).flatMap(v => v.forms).map(f => ({ term:f.tulu, kn:f.kn, def:f.en }));
const TENSES_NOTE = 'Look at the endings. Every “now” form ends in <em>-ondulle</em>, and you met <em>ulle</em> in <em>Yaan usar ulle</em> (I am fine). Most “will” forms end in <em>-pe</em>. And <em>nalpu</em> (dance) is related to <em>nalike</em>, as in Pili Nalike, which you will meet in Unit 10.';

const BIN_OF = ['', 'past', 'now', 'future'];
const TENSE_SORT = TENSES.filter(v => ['See', 'Drink', 'Give', 'Keep'].includes(v.en))
  .flatMap(v => v.forms.slice(1).map((f, k) => ({ tulu:f.tulu, kn:f.kn, en:f.en, bin:BIN_OF[k + 1] })));

// Each row: the command is given; one or two of the other forms are blanks.
const BLANKS = [[2], [3], [1], [1, 3], [2, 3], [1, 2]];
const TENSE_TABLE = TENSES.map((v, r) => v.forms.map((f, c) => ({
  tulu:f.tulu, kn:f.kn, en:f.en, given: c === 0 || !BLANKS[r].includes(c),
})));

/* ---------------------------------------------------------------
   LESSON 7.4 — CASE ENDINGS (new)
--------------------------------------------------------------- */
const LEARN_ENDINGS = [
  { term:'-e', kn:'-ಎ', def:'The one doing it: raame (Rama, doing something)' },
  { term:'-n', kn:'-ನ್', def:'The one it is done to: raavaNan (Ravana, having something done to him)' },
  { term:'-rd', kn:'-ರ್ದ್', def:'From / by: raamard (by Rama)' },
  { term:'-g', kn:'-ಗ್', def:'To: raavaNag (to Ravana)' },
  { term:'-a', kn:'-ಅ', def:'Of / ’s: aayana (his)' },
  { term:'-D / -Da', kn:'-ಡ್ / -ಡ', def:'In / at: illaD (in the house)' },
];
const ENDINGS_NOTE = 'You have used these already without knowing. <em>sAleg</em> in “yAn sAleg pOpae” is <em>sAle</em> + <em>-g</em>, to school. <em>Kudlag pova</em> (Unit 9) is <em>Kudla</em> + <em>-g</em>, to Mangaluru. And <em>illaD</em> is <em>ill</em> (house, Unit 6) + <em>-D</em>, in the house. The examples with Rama and Ravana come from the grammar source.';

const BUILD_ENDINGS = [
  { en:'in the house (illaD)', words:['ill', '-D'], extra:['-g'] },
  { en:'to school (sAleg)', words:['sAle', '-g'], extra:['-D'] },
  { en:'to Mangaluru (Kudlag)', words:['Kudla', '-g'], extra:['-rd'] },
  { en:'by Rama (raamard)', words:['raama', '-rd'], extra:['-g'] },
  { en:'to Ravana (raavaNag)', words:['raavaNa', '-g'], extra:['-n'] },
];

const ENDING_QUIZ = [
  { prompt:'Which ending means "to"?', answer:'-g', choices:['-g','-D','-rd','-n'] },
  { prompt:'Which ending means "in" or "at"?', answer:'-D / -Da', choices:['-D / -Da','-g','-e','-a'] },
  { prompt:'Which ending means "from" or "by"?', answer:'-rd', choices:['-rd','-g','-n','-D / -Da'] },
  { prompt:'"sAleg" means "to school". What is the ending?', answer:'-g', choices:['-g','-e','-D / -Da','-rd'] },
  { prompt:'What does "illaD" mean?', answer:'In the house', choices:['In the house','To the house','From the house','The house'] },
];

/* ---------------------------------------------------------------
   CHECKPOINT
--------------------------------------------------------------- */
const QUIZ_QUESTIONS = [
  { prompt:'What does "kuldu" mean?', answer:'Sit', choices:['Sit','Stand','Go','Leave'] },
  { prompt:'Which word means "go"?', answer:'pohla', choices:['pohla','bala','buDu','malpu'] },
  { prompt:'"toote" means "I saw". What is "toope"?', answer:'I will see', choices:['I will see','I am seeing','See!','I saw'] },
  { prompt:'Which one means "I am drinking"?', answer:'parondulle', choices:['parondulle','parte','parpe','par'] },
  { prompt:'Every "now" form ends in…', answer:'-ondulle', choices:['-ondulle','-pe','-te','-g'] },
  { prompt:'What does "korye" mean?', answer:'I gave', choices:['I gave','I will give','Give!','I am giving'] },
  { prompt:'Where does the verb go in a Tulu sentence?', answer:'At the end', choices:['At the end','At the start','In the middle','Anywhere'] },
  { prompt:'Which ending means "to"?', answer:'-g', choices:['-g','-D / -Da','-rd','-a'] },
];

const FINAL_SENTENCES = [
  { en:'I go to school', words:['yAn', 'sAleg', 'pOpae'], extra:['pOpal', 'Aye'] },
  { en:'she goes', words:['mOlu', 'pOpal'], extra:['pOpe', 'yAn'] },
  { en:'we read the newspaper daily', words:['enkulu', 'dinola', 'pEpar', 'Oduva'], extra:['yAn', 'pOpe'] },
];

/* ---------------------------------------------------------------
   UNIT CONFIG — run by unit-engine.js
--------------------------------------------------------------- */
const asCards = (list) => list.map(x => ({ tulu:x.term, kn:x.kn, en:x.def }));

window.UNIT = {
  key:'unit-verbs', // new in the 10-unit course
  title:'Unit 7',
  next:{ href:'unit8.html', label:'Go to Unit 8' },
  steps:[
    // 7.1 Important verbs
    { type:'learn', title:'Important verbs', desc:'Tap a card to see what each word means. These are the forms you use to tell someone to do it.', items:asCards(LEARN_VERBS), note:VERBS_NOTE },
    { type:'match', title:'Match the verbs', desc:'Tap a Tulu word on the left, then its English meaning on the right.', pairs:VERB_PAIRS },
    { type:'quiz', title:'Do what you are told', desc:'Read each command and pick what you should do.', questions:COMMAND_QUIZ },
    // 7.2 Simple sentences
    { type:'learn', title:'Simple sentences', desc:'Tap a card to hear it spoken. Notice where the verb goes.', items:asCards(LEARN_SENTENCES), note:SENTENCES_NOTE },
    { type:'build', title:'Build the sentence', desc:'Tap the words in the right order. One extra word in each set is a decoy.', sentences:BUILD_SENTENCES },
    { type:'drag', title:'Who’s going?', desc:'Drag each Tulu sentence onto the meaning that matches.', pairs:WHO_PAIRS },
    // 7.3 Past, present and future
    { type:'learn', title:'Past, now and future', desc:'Two verbs in all four forms. Tap a card to see what it means.', items:LEARN_TENSES, note:TENSES_NOTE },
    { type:'sort', title:'Past, now or future?', desc:'Tap a verb form, then tap when it happens.',
      bins:[ { key:'past', label:'Past', hint:'I did it' }, { key:'now', label:'Now', hint:'I am doing it' }, { key:'future', label:'Future', hint:'I will do it' } ],
      items:TENSE_SORT },
    { type:'tree', layout:'table', title:'Tense table', desc:'Tap a word, then tap the gap it fills. Use the endings to work it out.',
      columns:['Command', 'Past', 'Now', 'Future'], rows:TENSE_TABLE, doneText:'Table complete!' },
    // 7.4 Case endings
    { type:'learn', title:'Case endings', desc:'Endings added to a word change its job in the sentence. Tap a card to see what each one means.', items:asCards(LEARN_ENDINGS), note:ENDINGS_NOTE },
    { type:'build', title:'Build the word', desc:'Put the word and its ending together. One ending in each set is a decoy.', sentences:BUILD_ENDINGS },
    { type:'quiz', title:'Which ending?', desc:'Pick the ending that does the job.', questions:ENDING_QUIZ },
    // Checkpoint
    { type:'quiz', title:'Checkpoint quiz', desc:'A short round mixing verbs, tenses and endings.', questions:QUIZ_QUESTIONS },
    { type:'build', title:'Final sentences', desc:'Build each sentence. This time there are two decoys.', sentences:FINAL_SENTENCES },
  ],
};
