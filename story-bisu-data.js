/* ===================================================================
   STORY 2: ANU'S BISU HOLIDAY — the story text and the Tulu words and
   sentences that replace English ones, level by level. Used by
   story-bisu.html with story.js (the same player as story.html).

   Every Tulu word and sentence here is already in the course and has a
   native-speaker recording (see audio-map.js), so all of it can be
   heard. To add one: record it, add it to audio-map.js, then add an
   entry to STORY_WORDS below. Timings are worked out word by word in
   story-bisu-timing.js, so a new entry needs no new timing as long as
   it matches English words already in the story.
=================================================================== */

const STORY_TITLE = 'Anu’s Bisu Holiday';

// Progress is saved separately from Little Red Riding Hood.
const STORY_KEYS = { unlock:'tuluBisuStoryUnlocked', level:'tuluBisuStoryLevel', activity:'story-bisu' };

// Each entry swaps every match of `match` for the Tulu, from `level` on.
// `term` is the key in audio-map.js; `tulu` is how it's shown.
const STORY_WORDS = [
  /* ---- Level 1: arriving (10 words, 2 sentences) ---- */
  { level:1, tulu:'ajji',    term:'ajji (abba)',          en:'grandmother',   match:/\bgrand(?:mother|ma)\b/gi },
  { level:1, tulu:'ajje',    term:'ajje',                 en:'grandfather',   match:/\bgrand(?:father|pa)\b/gi },
  { level:1, tulu:'appae',   term:'appae (amma)',         en:'mother',        match:/\bmother\b/gi },
  { level:1, tulu:'amme',    term:'amme (ayye / poppa)',  en:'father',        match:/\bfather\b/gi },
  { level:1, tulu:'neer',    term:'Neer',                 en:'water',         match:/\bwater\b/gi },
  { level:1, tulu:'pela',    term:'Pela',                 en:'milk',          match:/\bmilk\b/gi },
  { level:1, tulu:'ari',     term:'Ari',                  en:'rice',          match:/\brice\b(?! (?:pancakes|wafers))/gi },
  { level:1, tulu:'meen',    term:'Meen',                 en:'fish',          match:/\bfish\b/gi },
  { level:1, tulu:'Solmelu', term:'Solmelu',              en:'thank you',     match:/\bThank you\b/g },
  { level:1, tulu:'Barpe',   term:'Barpe',                en:'goodbye',       match:/\bGoodbye\b/g },
  { level:1, tulu:'Namaskara! Bale.', term:'Namaskara! Bale.', en:'Hello! Welcome.', match:/\bHello! Welcome\./g },
  { level:1, tulu:'Yencha ullar?',    term:'Yencha ullar?',    en:'How are you?',    match:/\bHow are you\?/g },

  /* ---- Level 2: settling in (13 words, 3 sentences) ---- */
  { level:2, tulu:'ooru',    term:'ooru',                 en:'village / town', match:/\bvillage\b/gi },
  { level:2, tulu:'kadal',   term:'kadal',                en:'sea / beach',   match:/\bsea\b/gi },
  { level:2, tulu:'magal',   term:'magal',                en:'daughter',      match:/\bdaughter\b/gi },
  { level:2, tulu:'palaye',  term:'palaye (aNNe)',        en:'elder brother', match:/\belder brother\b/gi },
  { level:2, tulu:'megdi',   term:'megdi / tangaDi',      en:'younger sister', match:/\byounger sister\b/gi },
  { level:2, tulu:'kandele', term:'kandele',              en:'morning',       match:/\bmorning\b/gi },
  { level:2, tulu:'onji',    term:'onji',                 en:'one',           match:/\bone\b/gi },
  { level:2, tulu:'mUji',   term:'mUji',                 en:'three',         match:/\bthree\b/gi },
  { level:2, tulu:'raDD',    term:'raDD',                 en:'two',           match:/\btwo\b/gi },
  { level:2, tulu:'ulli',    term:'Ulli / Nirulli',       en:'onion',         match:/\bonions?\b/gi },
  { level:2, tulu:'munchi',  term:'Munchi',               en:'chilli',        match:/\bchilli\b/gi },
  { level:2, tulu:'yetti',   term:'Yetti',                en:'prawns',        match:/\bprawns\b/gi },
  { level:2, tulu:'bollulli', term:'Bollulli',            en:'garlic',        match:/\bgarlic\b/gi },
  { level:2, tulu:'Yaan usar ulle', term:'Yaan usar ulle', en:'I am fine',     match:/\bI am fine\b/g },
  { level:2, tulu:'Ulai bale',      term:'Ulai bale',      en:'Come in (polite)', match:/\bCome in\b/g },
  { level:2, tulu:'Vanas aanda?',   term:'vanas aanda?',   en:'Did you have food?', match:/\bDid you have food\?/g },

  /* ---- Level 3: to the market (15 words, 4 sentences) ---- */
  { level:3, tulu:'Bisu Parba', term:'Bisu Parba',        en:'Tulu New Year', match:/\bthe Tulu New Year\b/g },
  { level:3, tulu:'Aitara',  term:'Aitara',               en:'Sunday',        match:/\bSunday\b/g },
  { level:3, tulu:'barsa',   term:'barsa',                en:'rain',          match:/\brain\b/gi },
  { level:3, tulu:'madhyana', term:'madhyana',            en:'afternoon',     match:/\bafternoon\b/gi },
  { level:3, tulu:'bisilu',  term:'bisilu',               en:'sunshine',      match:/\bsunshine\b/gi },
  { level:3, tulu:'angadi',  term:'angadi',               en:'shop',          match:/\bshop\b/gi },
  { level:3, tulu:'maarga',  term:'maarga',               en:'road',          match:/\broad\b/gi },
  { level:3, tulu:'edoru',   term:'edoru',                en:'straight on',   match:/\bstraight\b/gi },
  { level:3, tulu:'bangude', term:'Bangude',              en:'mackerel',      match:/\bmackerel\b/gi },
  { level:3, tulu:'denji',   term:'Denji',                en:'crab',          match:/\bcrabs?\b/gi },
  { level:3, tulu:'uppu',    term:'Uppu',                 en:'salt',          match:/\bsalt\b/gi },
  { level:3, tulu:'patt',    term:'patt',                 en:'ten',           match:/\bten\b/gi },
  { level:3, tulu:'bayya',   term:'bayya',                en:'evening',       match:/\bevening\b/gi },
  { level:3, tulu:'kuTuma',  term:'kuTuma',               en:'family',        match:/\bfamily\b/gi },
  { level:3, tulu:'dOsti',   term:'dOsti',                en:'friend',        match:/\bfriends?\b/gi },
  { level:3, tulu:'Kullule', term:'Kullule',              en:'Please sit down', match:/\bPlease sit down\b/g },
  { level:3, tulu:'Undu dAde?', term:'undu dAde?',        en:'What is this?', match:/\bWhat is this\?/g },
  { level:3, tulu:'nekk Eth?',  term:'nekk Eth?',         en:'How much is this?', match:/\bHow much is this\?/g },
  { level:3, tulu:'Ir dUra pOvondullar?', term:'Ir dUra pOvondullar?', en:'Where are you going?', match:/\bWhere are you going\?/g },

  /* ---- Level 4: feast and festival (16 words, 10 sentences) ---- */
  { level:4, tulu:'mage',    term:'mage',                 en:'son',           match:/\bson\b/gi },
  { level:4, tulu:'tenta',   term:'tenta',                en:'left',          match:/\bleft\b/gi },
  { level:4, tulu:'balatha', term:'balatha',              en:'right',         match:/\bright\b/gi },
  { level:4, tulu:'inji',    term:'Inji',                 en:'ginger',        match:/\bginger\b/gi },
  { level:4, tulu:'kumbala', term:'Kumbala',              en:'pumpkin',       match:/\bpumpkins?\b/gi },
  { level:4, tulu:'pelakaayi', term:'Pelakaayi',          en:'jackfruit',     match:/\bjackfruit\b/gi },
  { level:4, tulu:'ain',     term:'ain',                  en:'five',          match:/\bfive\b/gi },
  { level:4, tulu:'chali',   term:'chali',                en:'cold',          match:/\bcold\b/gi },
  { level:4, tulu:'Neer Dosa',  term:'Neer Dosa',         en:'thin rice pancakes', match:/\bthin rice pancakes\b/gi },
  { level:4, tulu:'Kori Rotti', term:'Kori Rotti',        en:'chicken curry with rice wafers', match:/\bchicken curry with rice wafers\b/gi },
  { level:4, tulu:'raatri',  term:'raatri',               en:'night',         match:/\bnight\b/gi },
  { level:4, tulu:'chende',  term:'chende',               en:'drums',         match:/\bdrums\b/gi },
  { level:4, tulu:'mela',    term:'mela',                 en:'troupe',        match:/\btroupe\b/gi },
  { level:4, tulu:'pira',    term:'pira',                 en:'back',          match:/\bback\b/gi },
  { level:4, tulu:'pulli',   term:'pulli',                en:'grandchild (said as "my dear")', match:/\bmy dear\b/gi },
  { level:4, tulu:'bisu kanni', term:'bisu kanni',        en:'the lucky first sight of the New Year', match:/\bthe lucky first sight\b/g },
  { level:4, tulu:'Ullara?', term:'Ullara?',              en:'Are you there?', match:/\bAre you there\?/g },
  { level:4, tulu:'Erena pudar enchina?', term:'Erena pudar enchina?', en:'What is your name?', match:/\bWhat is your name\?/g },
  { level:4, tulu:'Yenna pudar', term:'Yenna pudar…',     en:'My name is',    match:/\bMy name is\b/g },
  { level:4, tulu:'Kushi aand thikaad', term:'Kushi aand thikaad', en:'Glad to meet you', match:/\bGlad to meet you\b/g },
  { level:4, tulu:'Bombaat', term:'Bombaat',              en:'Awesome',       match:/\bAwesome\b/g },
  { level:4, tulu:'Vanas bhaari laikeyundu', term:'Vanas bhaari laikeyundu', en:'The food is very tasty', match:/\bThe food is very tasty\b/g },
  { level:4, tulu:'Andaa?',  term:'Andaa?',               en:'Is that so?',   match:/\bIs that so\?/g },
  { level:4, tulu:'Onji glass neer korle', term:'Onji glass neer korle', en:'Please give me a glass of water', match:/\bPlease give me a glass of water\b/g },
  { level:4, tulu:'gaNTae EtAND?', term:'gaNTae EtAND?',  en:'What time is it?', match:/\bWhat time is it\?/g },
  { level:4, tulu:'Khanditha', term:'Khanditha',          en:'Definitely',    match:/\bDefinitely\b/g },
];

const STORY_LEVELS = [
  { level:1, title:'Arriving',          desc:'Family, food and goodbyes, and Grandma greets Anu in Tulu.' },
  { level:2, title:'Settling in',       desc:'The village, the sea, brothers and sisters, and three more lines in Tulu.' },
  { level:3, title:'To the market',     desc:'Days, weather, directions and fish, and the shop talk switches to Tulu.' },
  { level:4, title:'Feast and festival', desc:'The feast, the festival and a new friend, with ten whole sentences in Tulu.' },
  { level:5, title:'On your own',       desc:'Every Tulu word and sentence, with the meanings hidden. Can you follow along?', hideMeanings:true },
];

const STORY_PARAGRAPHS = [
  'Every April, when the hot sun shone over Tulu Nadu, Anu travelled with her mother and father to her grandmother’s village by the sea. This year they would stay for three days, for the Tulu New Year. They arrived on a Sunday.',
  '“Hello! Welcome.” Grandmother was waiting at the gate, and she hugged her daughter first, then Anu.',
  '“How are you?” Grandmother asked, holding Anu’s face in her hands.',
  '“I am fine,” said Anu, smiling.',
  'Grandfather came out of the house. “Come in,” he said. “Please sit down.” Anu’s elder brother and younger sister, who had come a week earlier, were already inside, drinking milk.',
  '“Did you have food?” asked Grandmother. Before Anu could answer, a plate of rice and fish was in front of her, with a glass of water.',
  'The next morning, Anu woke to the sound of rain on the roof. By the afternoon the rain had stopped, and the sunshine came back.',
  'A boy was standing at the gate. “Are you there?” he called. It was Ravi, the neighbour’s son.',
  '“What is your name?” asked Ravi. “My name is Anu,” she said. “Glad to meet you,” said Ravi, with a grin.',
  '“Let’s go to the shop by the sea,” said Grandfather. “We need rice, onions, chilli and fish for the festival.” Ravi came along, and so did two of his friends.',
  '“Where are you going?” called a woman from her window. “To the shop!” Anu called out.',
  'They walked straight down the road, turned left at the big banyan tree, and then right at the temple.',
  'The shop was busy. There were mackerel, prawns and crabs, ginger and garlic, salt, pumpkins and a giant jackfruit.',
  'Anu pointed at the jackfruit. “What is this?” she asked. “A jackfruit, of course,” laughed Ravi.',
  '“How much is this?” Grandfather asked the shopkeeper. “Ten rupees for the jackfruit, five for the ginger, and two for the salt,” she said.',
  '“Thank you!” said Anu, and she carried the ginger herself.',
  'On the way home, they stopped by the sea. The water was cold, and Anu laughed as the waves chased her feet. “Awesome!” she shouted.',
  'In the evening, Grandmother made thin rice pancakes and chicken curry with rice wafers, and the whole family ate together.',
  'Anu took one bite and her eyes grew wide. “The food is very tasty!” she said.',
  '“Is that so?” laughed Grandfather. “Then have some more!”',
  'All that chilli made Anu thirsty. “Please give me a glass of water,” she said, and her elder brother ran to fetch it.',
  'That night, the drums of a Yakshagana troupe boomed across the village. “What time is it?” Anu asked, rubbing her eyes. But she stayed up between her grandmother and grandfather until the very last dance.',
  'The next morning was the Tulu New Year. Before Anu opened her eyes, Grandmother led her to a tray of jackfruit, pumpkins, rice and a glowing lamp. “This is the lucky first sight,” she whispered. “May your whole year be this bright.”',
  'When the holiday was over, Anu hugged her grandmother. “Goodbye!” she said. “Thank you for everything.”',
  'Grandmother wiped away a tear. “Goodbye, my dear. Come back soon.”',
  '“Definitely!” said Anu, and she waved from the car until the village was far behind.',
];
