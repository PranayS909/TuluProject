/* ===================================================================
   STORY MODE DATA — the story text and the Tulu words that replace
   English ones, level by level. Used by story.js.

   Only words that are already in the course AND have a native-speaker
   recording (see audio-map.js) are used, so every Tulu word in the
   story can be heard. To add a word: record it, add it to
   audio-map.js, then add an entry to STORY_WORDS below.
=================================================================== */

const STORY_TITLE = 'Little Red Riding Hood';

// Each entry swaps every match of `match` for the Tulu word, from `level` on.
// `term` is the key in audio-map.js; `tulu` is how it's shown.
const STORY_WORDS = [
  { level:1, tulu:'ajji',      term:'ajji',     en:'grandmother',   match:/\bgrand(?:mother|ma)\b/gi },
  { level:1, tulu:'appae',     term:'appae',    en:'mother',        match:/\bmother\b/gi },
  { level:2, tulu:'Namaskara', term:'Namaskara', en:'hello / good morning', match:/\bgood morning\b/gi },
  { level:2, tulu:'Bale',      term:'Bale',     en:'come',          match:/\bCome\b/g },
  { level:2, tulu:'kandele',   term:'kandele',  en:'morning',       match:/(?<!good )\bmorning\b/gi },
  // Whole sentences: the English line is replaced by a recorded Tulu one.
  { level:2, tulu:'Ulai bale', term:'Ulai bale', en:'Come in (for "Lift the latch")', match:/\bLift the latch\b/g },
  { level:3, tulu:'undu dAde?', term:'undu dAde?', en:'What is this? (for "What’s that in your basket?")', match:/\bAnd what[’']s that in your basket\?/g },
  { level:4, tulu:'Ir dUra pOvondullar?', term:'Ir dUra pOvondullar?', en:'Where are you going?', match:/\bWhere are you going so early\?/g },
  { level:3, tulu:'onji',     term:'onji',     en:'one',           match:/\bOne\b/g },
  { level:3, tulu:'mUji',      term:'mUji',     en:'three',         match:/\bthree\b/gi },
  { level:3, tulu:'raDD',      term:'raDD',     en:'two',           match:/\btwo\b/gi },
  { level:3, tulu:'neer',      term:'Neer',     en:'water',         match:/\bwater\b/gi },
  { level:4, tulu:'pulli',     term:'pulli',    en:'grandchild (said as "my child", "my dear")', match:/\bmy (?:child|dear)\b/gi },
  { level:4, tulu:'Ullara?',   term:'Ullara?',  en:'Are you there? (for "Who’s there?")', match:/\bWho[’']s there\?/g },
  { level:4, tulu:'maarga',    term:'maarga',   en:'road / path',   match:/\bpath\b/gi },
  { level:4, tulu:'edoru',     term:'edoru',    en:'straight on',   match:/\bstraight\b/gi },
  { level:4, tulu:'pira',      term:'pira',     en:'back',          match:/\bback\b/gi },
  { level:4, tulu:'ooru',      term:'ooru',     en:'village / town', match:/\bvillage\b/gi },
  { level:4, tulu:'bisilu',    term:'bisilu',   en:'sunshine',      match:/\bsunlight\b/gi },
];

const STORY_LEVELS = [
  { level:1, title:'Family',         desc:'Grandmother and mother become Tulu.' },
  { level:2, title:'Greetings',      desc:'Now the greetings switch too, and Grandma invites the wolf in, in Tulu.' },
  { level:3, title:'Numbers & water', desc:'Count from one in Tulu, ask for water, and ask what is in the basket.' },
  { level:4, title:'On the path',    desc:'The wolf asks where she is going in Tulu, and the path, the village and the sunshine switch too.' },
  { level:5, title:'On your own',    desc:'Every Tulu word, with the meanings hidden. Can you follow along?', hideMeanings:true },
];

const STORY_PARAGRAPHS = [
  'Once upon a time, there was a sweet little girl loved by everyone who met her—but most of all by her grandmother. The old woman adored her so much that she made her a small red velvet hood. It suited her perfectly, and from that day on, everyone called her Little Red Riding Hood.',
  'One morning, her mother said, “Come, Little Red Riding Hood, here’s a piece of cake and a bottle of wine. Take them to your grandmother—she’s sick and weak, and this will do her good. Go before it gets too hot, and remember to walk carefully. Don’t stray from the path, or you might fall and break the bottle. And when you arrive, don’t forget to say good morning before you peek around her room.”',
  '“I’ll be careful, Mother,” said Little Red Riding Hood, and she promised with a smile.',
  'The grandmother lived deep in the forest, about half a league from the village. Just as Little Red Riding Hood entered the woods, a wolf appeared on the path. She didn’t know what a wicked creature he was and felt no fear at all.',
  '“Good morning, Little Red Riding Hood,” said the wolf.',
  '“Good morning, Mr. Wolf,” she replied politely.',
  '“Where are you going so early?” he asked.',
  '“To my grandmother’s house,” said the girl.',
  '“And what’s that in your basket?”',
  '“Cake and wine. Grandma’s been sick, so Mother sent me to cheer her up.”',
  '“And where does your grandmother live?” asked the wolf.',
  '“A little farther into the woods—under the three great oak trees, near the hazel bushes. You must know it,” she said.',
  'The wolf licked his lips and thought, What a tender young thing! She’ll taste even better than the old woman. I’ll eat them both—but I’ll have to be clever about it.',
  'He walked beside her for a bit, then said slyly, “Look how pretty the flowers are here, Little Red Riding Hood. Why not pick some for your grandmother? And listen—don’t you hear how sweetly the birds are singing? You walk along so seriously, as if you were going to school, when the forest is alive with joy!”',
  'Little Red Riding Hood looked up and saw sunlight dancing through the trees, making the wildflowers sparkle. Grandma would love a bouquet, she thought. I still have plenty of time. So she stepped off the path to gather flowers. Each time she picked one, she saw another even prettier farther away, and she wandered deeper and deeper into the forest.',
  'Meanwhile, the wolf ran straight to the grandmother’s house and knocked at the door.',
  '“Who’s there?” called the grandmother.',
  '“It’s me—Little Red Riding Hood,” said the wolf sweetly. “I’ve brought you cake and wine.”',
  '“Lift the latch,” said the grandmother. “I’m too weak to get up.”',
  'The wolf lifted the latch, pushed open the door, and without a word, leapt upon the old woman and swallowed her whole. Then he put on her nightgown and cap, pulled the curtains, and lay down in her bed.',
  'When Little Red Riding Hood finally reached the cottage, she was surprised to find the door standing open. The room felt strange and quiet. “Oh dear,” she whispered, “why do I feel so uneasy today?” She called out, “Good morning, Grandma!” but there was no answer.',
  'She went to the bed and drew back the curtains. There lay her grandmother, cap pulled low, face shadowed, looking quite odd.',
  '“Oh, Grandma, what big ears you have!”',
  '“The better to hear you with, my child,” came the growling reply.',
  '“But, Grandma, what big eyes you have!”',
  '“The better to see you with, my dear.”',
  '“And what big hands you have!”',
  '“The better to hug you with.”',
  '“But, Grandma—what a terrible big mouth you have!”',
  '“The better to eat you with!” roared the wolf, and before she could scream, he sprang from the bed and swallowed Little Red Riding Hood whole.',
  'Full and satisfied, the wolf climbed back into bed and soon began to snore loudly. Just then, a passing huntsman heard the noise and muttered, “That old woman snores like a beast! I should check on her.”',
  'He stepped inside and saw the wolf stretched out in the bed. “So it’s you, you wicked creature!” he said, raising his gun. But then he thought, Maybe the old woman’s still inside. So instead of shooting, he took a pair of scissors and carefully cut open the wolf’s belly.',
  'After two careful snips, he saw a flash of red inside. A few more cuts—and out sprang Little Red Riding Hood, trembling but unharmed. “Oh, how frightened I was! It was so dark inside!” she cried. Then the huntsman cut a little more, and out came the grandmother, pale but alive.',
  'To make sure the wolf could never harm anyone again, they filled his belly with heavy stones. When he awoke and tried to flee, the weight pulled him down, and he fell dead on the spot.',
  'The huntsman skinned the wolf and went on his way. The grandmother ate her cake and drank her wine and soon felt much better. As for Little Red Riding Hood, she thought to herself, From now on, I’ll never wander from the path again when Mother tells me not to.',
  'Some say that later, when she was again walking to her grandmother’s with cakes, another wolf tried to tempt her off the path. But this time, Little Red Riding Hood was wiser. She walked straight ahead and told her grandmother about the wicked creature she’d met. They locked the door tight, and when the wolf tried to sneak down the chimney, he fell into a great trough of boiling sausage water—and that was the end of him.',
  'And from that day forward, Little Red Riding Hood never strayed from the path, and she lived happily ever after.',
];
