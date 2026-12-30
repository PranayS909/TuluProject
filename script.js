/* ===================================================================
   TULU HOMEPAGE — behaviour
=================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initLeaderboard();
  initCourse();
  initStories();
  initSceneAudio();
  initReveal();
  initFaqSchema();
});

/* ---------- NAV ---------- */
function initNav(){
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!nav) return;

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    if (toggle){
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
  };
  if (toggle) toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  if (links) links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive:true });
}

/* ---------- Scroll reveal ---------- */
function initReveal(){
  const targets = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)){
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.12, rootMargin:'0px 0px -30px 0px' });
  targets.forEach(el => io.observe(el));
}

/* ---------- "A first word" audio ---------- */
function initSceneAudio(){
  const btn = document.getElementById('sceneHear');
  if (!btn || typeof audioSrc !== 'function') return;
  const src = audioSrc('Namaskara');
  if (!src){ btn.hidden = true; return; }
  btn.addEventListener('click', () => {
    const audio = newClip(src);
    btn.classList.add('is-playing');
    const done = () => btn.classList.remove('is-playing');
    audio.addEventListener('ended', done);
    audio.addEventListener('error', done);
    audio.play().catch(done);
  });
}

/* ---------- Leaderboard ---------- */
const LEADERBOARD_DATA = {
  weekly: [
    { name:'Ashwini Poojary', streak:21, xp:2840, initials:'AP' },
    { name:'Rohan Kotian',    streak:14, xp:2615, initials:'RK' },
    { name:'Meera Shetty',    streak:9,  xp:2390, initials:'MS' },
    { name:'Yusuf Baig',      streak:12, xp:2110, initials:'YB' },
    { name:'Divya Amin',      streak:6,  xp:1875, initials:'DA' },
    { name:'Prakash Rai',     streak:5,  xp:1640, initials:'PR' },
    { name:'Sana Fernandes',  streak:8,  xp:1520, initials:'SF' },
  ],
  alltime: [
    { name:'Ashwini Poojary', streak:118, xp:41200, initials:'AP' },
    { name:'Bhavya Kulal',    streak:95,  xp:38750, initials:'BK' },
    { name:'Rohan Kotian',    streak:87,  xp:35980, initials:'RK' },
    { name:'Meera Shetty',    streak:70,  xp:29410, initials:'MS' },
    { name:'Imran Salian',    streak:64,  xp:27305, initials:'IS' },
    { name:'Yusuf Baig',      streak:58,  xp:24870, initials:'YB' },
    { name:'Divya Amin',      streak:44,  xp:19960, initials:'DA' },
  ]
};

function initLeaderboard(){
  const table = document.getElementById('lbTable');
  const tabs = document.querySelectorAll('.lb-tab');
  if (!table) return;

  const render = (range) => {
    table.querySelectorAll('.lb-row--data').forEach(r => r.remove());
    LEADERBOARD_DATA[range].forEach((person, i) => {
      const rank = i + 1;
      const row = document.createElement('div');
      row.className = `lb-row lb-row--data${rank === 1 ? ' is-first' : ''}`;
      row.setAttribute('role', 'row');
      row.innerHTML = `
        <span class="lb-rank${rank <= 3 ? ' is-top' : ''}" role="cell">${String(rank).padStart(2, '0')}</span>
        <span class="lb-user" role="cell">
          <span class="lb-avatar" aria-hidden="true">${person.initials}</span>
          <span class="lb-name">${person.name}</span>
        </span>
        <span class="lb-streak" role="cell">${person.streak} days</span>
        <span class="lb-xp" role="cell">${person.xp.toLocaleString()}</span>
      `;
      table.appendChild(row);
    });
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      render(tab.dataset.range);
    });
  });

  render('weekly');
}

/* ---------- Course syllabus ---------- */
const ROADMAP_UNITS = [
  {
    name:'Unit 1', title:'First Words',
    nodes:[
      { type:'lesson', title:'Greetings', status:'open',
        desc:'Say hello, ask how someone is, and say thank you and goodbye.',
        items:['Common greetings','How are you?','Thank you & goodbye'],
        vocab:[
          {tulu:'Namaskara', en:'hello'},
          {tulu:'Swagatha', en:'welcome'},
          {tulu:'Yencha ullar?', en:'how are you?'},
          {tulu:'Yaan usar ulle', en:'I am fine'},
          {tulu:'Kushi aand thikaad', en:'glad to meet you'},
          {tulu:'Solmelu', en:'thank you'},
          {tulu:'Barpe', en:'goodbye'},
          {tulu:'eDDeppulu', en:'greetings (in wishes)'},
        ],
        source:[{label:'Easy Tulu — Lesson 41', url:'https://www.easytulu.com/2016/12/tulu-lesson-41-useful-phrases-in-tulu.html'},
                {label:'Tulunada Mahathme — Learn Tulu Grammar', url:'https://tulunadamahathme.in/Learningsource/tulu-grammar'}] },
      { type:'lesson', title:'Yes, No & Being Polite', status:'open',
        desc:'Say yes and no, and choose the polite or casual way to speak.',
        items:['Yes & no','Polite or casual?','A guest at the door'],
        vocab:[
          {tulu:'and', en:'yes'},
          {tulu:'att / ata', en:'no (a statement)'},
          {tulu:'ijji / ijja', en:'no (something isn’t there)'},
          {tulu:'Ulai bale', en:'come in (polite)'},
          {tulu:'Ulai bola', en:'come in (casual)'},
          {tulu:'Bale / bala', en:'come (polite / casual)'},
          {tulu:'Kullule', en:'please sit down'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu Grammar', url:'https://tulunadamahathme.in/Learningsource/tulu-grammar'}] },
      { type:'lesson', title:'Numbers 1–20', status:'open',
        desc:'Count from one to twenty, by sight and by ear.',
        items:['Numbers 1–20','Count the dots','Which number?'],
        vocab:[
          {tulu:'onji', en:'1'}, {tulu:'raDD', en:'2'}, {tulu:'mUji', en:'3'},
          {tulu:'nAl', en:'4'}, {tulu:'ain', en:'5'}, {tulu:'Aji', en:'6'},
          {tulu:'El', en:'7'}, {tulu:'enma', en:'8'}, {tulu:'orumba', en:'9'},
          {tulu:'patt', en:'10'}, {tulu:'pattonji', en:'11'}, {tulu:'padiraDD', en:'12'},
          {tulu:'padimUji', en:'13'}, {tulu:'padinAl', en:'14'}, {tulu:'padinain', en:'15'},
          {tulu:'padinAji', en:'16'}, {tulu:'padinEl', en:'17'}, {tulu:'padinenma', en:'18'},
          {tulu:'padinorumba', en:'19'}, {tulu:'irva', en:'20'},
        ],
        note:'Some speakers say “eDma” for 8 and “padraaD” for 12.',
        source:[{label:'Easy Tulu — Lesson 5', url:'https://www.easytulu.com/2016/02/tulu-lesson-5-more-interrogative.html'}] },
      { type:'chest', title:'Bonus: Tongue-Twisters', status:'open',
        desc:'Four playful Tulu tongue-twisters to chant along with, slow, then faster, then fastest.',
        items:['Say it with me','Match the meanings','Twist the order'],
        vocab:[
          {tulu:'Ammana amma ajji, ajjina amma pijji', en:"mother's mother is grandmother, grandmother's mother is great-grandmother"},
          {tulu:'Pela kai paccadi, kukku kai uppad', en:'jackfruit mash, raw mango pickle'},
          {tulu:'Kariya kuruvi kariya marata kodit kullundu', en:'a black sparrow is sitting on the tip of a black tree'},
          {tulu:'Puchche per parnd, per puchche parnd', en:'the cat drank the milk, the milk drank the cat'},
        ] },
      { type:'trophy', title:'Unit 1 Complete', status:'open',
        desc:'You can greet people, be polite, say yes and no, and count to 20 in Tulu.',
        items:['Checkpoint quiz'] },
    ]
  },
  {
    name:'Unit 2', title:'Me, You and My Family',
    nodes:[
      { type:'lesson', title:'I, You, We & They', status:'open',
        desc:'The words for people, including Tulu’s two different words for “our”.',
        items:['Pronouns','Which “our”?','Nearby or not?'],
        vocab:[
          {tulu:'yaan', en:'I'}, {tulu:'ee', en:'you'},
          {tulu:'enna', en:'my'}, {tulu:'ninna', en:'your'},
          {tulu:'namma', en:'our (including the listener)'},
          {tulu:'enkalna', en:'our (not including the listener)'},
          {tulu:'aaye / aal', en:'he / she'},
          {tulu:'akulu', en:'they'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu Grammar', url:'https://tulunadamahathme.in/Learningsource/tulu-grammar'}] },
      { type:'lesson', title:'Names', status:'open',
        desc:'Ask someone’s name and say your own.',
        items:['What is your name?','My name is…','Meeting someone new'],
        vocab:[
          {tulu:'Erena pudar enchina?', en:'what is your name? (polite)'},
          {tulu:'pudar enchine?', en:'what’s your name?'},
          {tulu:'Yenna pudar…', en:'my name is…'},
        ],
        source:[{label:'Raveesh Kumar — Common Phrases', url:'https://www.raveeshkumar.com/2009/05/learn-tulu-online-commonly-used-phrases.html'}] },
      { type:'lesson', title:'Close Family', status:'open',
        desc:'Parents, children, brothers, sisters and grandparents.',
        items:['Immediate family terms','Who’s who?'],
        vocab:[
          {tulu:'appae', en:'mother'}, {tulu:'amme', en:'father'},
          {tulu:'mage', en:'son'}, {tulu:'magal', en:'daughter'},
          {tulu:'palaye', en:'elder brother'}, {tulu:'paldi', en:'elder sister'},
          {tulu:'megye', en:'younger brother'}, {tulu:'megdi', en:'younger sister'},
          {tulu:'ajje', en:'grandfather'}, {tulu:'ajji', en:'grandmother'},
        ],
        note:'Sources list “appae” as mother and “amme” as father — the reverse of Kannada. Surprising enough to double-check before teaching it.',
        source:[{label:'Easy Tulu — Family Relationships', url:'https://www.easytulu.com/p/family-relationships-in-tulu.html'},
                {label:'TuluBuzz — Family Relationship names', url:'https://www.tulubuzz.in/2024/03/Family-Relationship-names-in-tulu.html'}] },
      { type:'lesson', title:'The Wider Family', status:'open',
        desc:'Tulu names every aunt and uncle by side and by age. Build your own family tree.',
        items:['Aunts, uncles & in-laws','Family tree','Mother’s side or father’s side?'],
        vocab:[
          {tulu:'doDDappa', en:'father’s elder brother'},
          {tulu:'tiddi / chikka', en:'father’s younger brother'},
          {tulu:'doDDamma', en:'mother’s elder sister'},
          {tulu:'chikki', en:'mother’s younger sister'},
          {tulu:'tammala', en:'maternal uncle'},
          {tulu:'pulli', en:'grandchild'},
          {tulu:'kuTuma', en:'family'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu Grammar', url:'https://tulunadamahathme.in/Learningsource/tulu-grammar'},
                {label:'Easy Tulu — Family Relationships', url:'https://www.easytulu.com/p/family-relationships-in-tulu.html'}] },
      { type:'trophy', title:'Unit 2 Complete', status:'open',
        desc:'You can talk about yourself, other people and your whole family in Tulu.',
        items:['Checkpoint quiz'] },
    ]
  },
  {
    name:'Unit 3', title:'Asking Questions',
    nodes:[
      { type:'lesson', title:'Question words', status:'open',
        desc:'Who, what, which, where, when, how and why.',
        items:['Question words','Matching game','Which word do you need?'],
        vocab:[
          {tulu:'ehr', en:'who'}, {tulu:'ehreg', en:'to whom'},
          {tulu:'daada', en:'what'}, {tulu:'ov', en:'which'},
          {tulu:'olpa', en:'where'}, {tulu:'ehpa / edaga', en:'when'},
          {tulu:'encha', en:'how'}, {tulu:'oyT', en:'in what'},
          {tulu:'daaye', en:'why'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'This, That, Here & There', status:'open',
        desc:'Point at things near you and far away.',
        items:['Pointing words','Near or far?'],
        vocab:[
          {tulu:'indu', en:'this'}, {tulu:'av', en:'that'},
          {tulu:'mulpa', en:'here'}, {tulu:'alpa', en:'there'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'Everyday Questions', status:'open',
        desc:'What is this, how much, what time, and did you eat?',
        items:['Everyday questions','Questions & answers','At the shop'],
        vocab:[
          {tulu:'undu dAde?', en:'what is this?'},
          {tulu:'nekk Eth?', en:'how much is this?'},
          {tulu:'gaNTae EtAND?', en:'what time is it?'},
          {tulu:'Ir dUra pOvondullar?', en:'where are you going? (polite)'},
          {tulu:'vaNas aanDa?', en:'did you have food?'},
          {tulu:'Cha aanda?', en:'did you have tea or coffee?'},
          {tulu:'Ullara?', en:'are you there?'},
        ],
        source:[{label:'Raveesh Kumar — Common Phrases', url:'https://www.raveeshkumar.com/2009/05/learn-tulu-online-commonly-used-phrases.html'}] },
      { type:'lesson', title:'Want & Don’t Want', status:'open',
        desc:'Say yes or no when someone offers you food and drink.',
        items:['Want and don’t want','At a friend’s house'],
        vocab:[ {tulu:'bohDu', en:'want'}, {tulu:'boDchi', en:'don’t want'} ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'trophy', title:'Unit 3 Complete', status:'open',
        desc:'You can ask simple questions and answer the ones people ask you.',
        items:['Question and answer checkpoint'] },
    ]
  },
  {
    name:'Unit 4', title:'My Body and Colours',
    nodes:[
      { type:'lesson', title:'Head & Face', status:'open',
        desc:'From your hair down to your neck.',
        items:['Face words','Matching game','More of the face'],
        vocab:[
          {tulu:'tare', en:'head'}, {tulu:'kucchi / kujal', en:'hair'},
          {tulu:'munDa', en:'forehead'}, {tulu:'kurbu', en:'eyebrow'},
          {tulu:'kaNN', en:'eye'}, {tulu:'kaNNarenke', en:'eyelid'},
          {tulu:'kebi', en:'ear'}, {tulu:'moonku', en:'nose'},
          {tulu:'keppe', en:'cheek'}, {tulu:'bimma', en:'lip'},
          {tulu:'kooli / paru', en:'tooth'}, {tulu:'naalayi', en:'tongue'},
          {tulu:'kekkil / kanTel', en:'neck'}, {tulu:'donDe', en:'throat'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'Hands & Fingers', status:'open',
        desc:'Your hand, arm, palm and every finger.',
        items:['Hand words','Match the fingers','Hand and arm'],
        vocab:[
          {tulu:'kai', en:'hand'}, {tulu:'raTTe', en:'arm'},
          {tulu:'angai', en:'palm'}, {tulu:'birel', en:'finger'},
          {tulu:'kombabirel', en:'thumb'}, {tulu:'naDpat birel', en:'middle finger'},
          {tulu:'ungila birel', en:'ring finger'}, {tulu:'kinnibirel', en:'little finger'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'The Body', status:'open',
        desc:'Chest, back, legs and feet, and the two words for “back”.',
        items:['Body words','Name the body','Head to toe','Which “back”?'],
        vocab:[
          {tulu:'tigale', en:'chest'}, {tulu:'tigaledagooDu', en:'rib cage'},
          {tulu:'beri', en:'back'}, {tulu:'berimullu', en:'spine'},
          {tulu:'naTTel', en:'waist'}, {tulu:'maTTel', en:'lap'},
          {tulu:'kaar', en:'leg'}, {tulu:'tuDe', en:'thigh'},
          {tulu:'morampu', en:'knee'}, {tulu:'paada', en:'foot'},
          {tulu:'elkoTe', en:'skeleton'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'Colours', status:'open',
        desc:'Seven colours, and the colours of things around you.',
        items:['Colour words','Match the colours','What colour is it?'],
        vocab:[
          {tulu:'boldu', en:'white'}, {tulu:'kappu', en:'black'},
          {tulu:'kempu', en:'red'}, {tulu:'manjolu', en:'yellow'},
          {tulu:'pacche', en:'green'}, {tulu:'neeli', en:'blue'},
          {tulu:'gulaabi', en:'pink'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'trophy', title:'Unit 4 Complete', status:'open',
        desc:'You can name the parts of your body and the colours around you.',
        items:['Checkpoint quiz'] },
    ]
  },
  {
    name:'Unit 5', title:'At the Market',
    nodes:[
      { type:'lesson', title:'Staples', status:'open',
        desc:'Rice, flour, lentils, oil, ghee, water and milk.',
        items:['Staple words','Matching game'],
        vocab:[
          {tulu:'Ari', en:'raw rice'}, {tulu:'Urpel Ari', en:'boiled (parboiled) rice'},
          {tulu:'Nuji', en:'broken rice'}, {tulu:'Artha', en:'flour'},
          {tulu:'Baajil', en:'beaten rice (poha)'}, {tulu:'Bele', en:'lentils'},
          {tulu:'Enme', en:'cooking oil'}, {tulu:'Nenpu', en:'ghee'},
          {tulu:'Neer', en:'water'}, {tulu:'Pela', en:'milk'},
        ] },
      { type:'lesson', title:'Fish & Seafood', status:'open',
        desc:'Name the fish properly and the stall keeper will notice.',
        items:['Fish words','Which fish?','At the fish stall'],
        vocab:[
          {tulu:'Meen', en:'fish'}, {tulu:'Bangude', en:'mackerel'},
          {tulu:'Anjal / Surmai', en:'kingfish'}, {tulu:'Boothai', en:'sardines'},
          {tulu:'Muru', en:'reef cod'}, {tulu:'Yetti', en:'prawns'},
          {tulu:'Denji', en:'crab'}, {tulu:'Noonji', en:'squid'},
        ] },
      { type:'lesson', title:'Vegetables', status:'open',
        desc:'From onions and chillies to gourds, coconut and neem leaves.',
        items:['Vegetable words','Matching game','Which vegetable?'],
        vocab:[
          {tulu:'Ulli / Nirulli', en:'onion'}, {tulu:'Bollulli', en:'garlic'},
          {tulu:'Inji', en:'ginger'}, {tulu:'Paji Munchi', en:'green chilli'},
          {tulu:'Kanchala', en:'bitter gourd'}, {tulu:'Bende', en:'okra'},
          {tulu:'baTaaTe', en:'potato'}, {tulu:'badane', en:'brinjal'},
          {tulu:'irekohs', en:'cabbage'}, {tulu:'taaraayi', en:'coconut'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'Fruit', status:'open',
        desc:'Mangoes, bananas, jackfruit and more, and the second words you may hear for some of them.',
        items:['Fruit words','Vegetable or fruit?','Also heard'],
        vocab:[
          {tulu:'Pelakaayi', en:'jackfruit'}, {tulu:'Gua', en:'guava'},
          {tulu:'Booruda', en:'watermelon'}, {tulu:'kukku', en:'mango'},
          {tulu:'parnd', en:'banana'}, {tulu:'naarangaay', en:'lemon'},
          {tulu:'chikku', en:'chikoo'}, {tulu:'nellikaay', en:'gooseberry'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'Prices & Big Numbers', status:'open',
        desc:'The tens, the hundreds and a thousand, then bargaining at the fish stall.',
        items:['Price tags','Bigger prices','Haggling at the fish stall'],
        vocab:[
          {tulu:'aiva', en:'50'}, {tulu:'nUdu', en:'100'},
          {tulu:'irnoodu', en:'200'}, {tulu:'ainoodu', en:'500'},
          {tulu:'saara', en:'1000'}, {tulu:'nekk Eth?', en:'how much is this?'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'trophy', title:'Unit 5 Complete', status:'open',
        desc:'You can shop for food, name what you buy and understand the price.',
        items:['At the market','Checkpoint quiz'] },
    ]
  },
  {
    name:'Unit 6', title:'Home and Kitchen',
    nodes:[
      { type:'lesson', title:'The House', status:'open',
        desc:'The parts of a traditional Tulu Nadu house, from the courtyard to the roof tiles.',
        items:['Outside the house','Inside the house','Around the house','Inside or outside?'],
        vocab:[
          {tulu:'ill', en:'house'}, {tulu:'illokkel', en:'housewarming'},
          {tulu:'jaal', en:'courtyard'}, {tulu:'jagali', en:'veranda'},
          {tulu:'baakil / kaDi', en:'door'}, {tulu:'kanDi', en:'window'},
          {tulu:'chaavaDi', en:'hall'}, {tulu:'aDpil', en:'kitchen'},
          {tulu:'maaD', en:'roof'}, {tulu:'ohDu / ohDil', en:'roof tile'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'Grains & Pulses', status:'open',
        desc:'Ragi, wheat and the dals, and the difference between raw and cooked rice.',
        items:['Grain words','Matching game','Raw rice or cooked rice?'],
        vocab:[
          {tulu:'nuppu', en:'cooked rice'}, {tulu:'raagi', en:'finger millet'},
          {tulu:'gohdi', en:'wheat'}, {tulu:'urdu', en:'black gram'},
          {tulu:'togari', en:'toor dal'}, {tulu:'kuDu', en:'horse gram'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'The Spice Box', status:'open',
        desc:'Salt, pepper, turmeric and the rest of the masala tin.',
        items:['Spice words','Which spice?','Also heard'],
        vocab:[
          {tulu:'Uppu', en:'salt'}, {tulu:'Churki', en:'black pepper'},
          {tulu:'Thore', en:'cumin'}, {tulu:'Sarsu', en:'mustard seeds'},
          {tulu:'manjal / manjol', en:'turmeric'}, {tulu:'mette', en:'fenugreek'},
          {tulu:'ing', en:'asafoetida'}, {tulu:'beeja', en:'cashew'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'Cooking', status:'open',
        desc:'The stove, the firewood and the curry.',
        items:['Cooking words','Cooking thing or food?'],
        vocab:[ {tulu:'dikkel', en:'stove'}, {tulu:'kanak', en:'firewood'}, {tulu:'kajipu', en:'curry'} ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'At a Tuluva Mess', status:'open',
        desc:'Order coastal dishes, ask for water and praise the cook.',
        items:['Dishes','Match the dishes','Ordering lunch'] },
      { type:'trophy', title:'Unit 6 Complete', status:'open',
        desc:'You can name the parts of a house, talk about the kitchen and order a meal.',
        items:['Where does it belong?','Checkpoint quiz'] },
    ]
  },
  {
    name:'Unit 7', title:'Actions and Tenses',
    nodes:[
      { type:'lesson', title:'Important Verbs', status:'open',
        desc:'Go, come, sit, stand, see, do, catch and leave.',
        items:['Verb words','Matching game','Do what you are told'],
        vocab:[
          {tulu:'pohla', en:'go'}, {tulu:'bala', en:'come'},
          {tulu:'kuldu', en:'sit'}, {tulu:'untudu', en:'stand'},
          {tulu:'toola', en:'see / look'}, {tulu:'malpu', en:'do'},
          {tulu:'patt', en:'catch / hold'}, {tulu:'buDu', en:'leave'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'Simple Sentences', status:'open',
        desc:'Short sentences, and why the verb comes last.',
        items:['Sentence cards','Build the sentence','Who’s going?'],
        vocab:[
          {tulu:'yAn pOpae', en:'I go'}, {tulu:'Aye pOpe', en:'he goes'},
          {tulu:'mOlu pOpal', en:'she goes'}, {tulu:'yAn sAleg pOpae', en:'I go to school'},
          {tulu:'enkulu dinola pEpar Oduva', en:'we read the newspaper daily'},
        ] },
      { type:'lesson', title:'Past, Now & Future', status:'open',
        desc:'Say what you did, are doing and will do, by changing the ending.',
        items:['Two verbs in full','Past, now or future?','Tense table'],
        vocab:[
          {tulu:'toote', en:'I saw'}, {tulu:'toovondulle', en:'I am seeing'},
          {tulu:'toope', en:'I will see'}, {tulu:'parte', en:'I drank'},
          {tulu:'parondulle', en:'I am drinking'}, {tulu:'parpe', en:'I will drink'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu Grammar', url:'https://tulunadamahathme.in/Learningsource/tulu-grammar'}] },
      { type:'lesson', title:'Case Endings', status:'open',
        desc:'The endings that mean to, in, from and of.',
        items:['Ending cards','Build the word','Which ending?'],
        vocab:[
          {tulu:'-g', en:'to (sAleg, to school)'}, {tulu:'-D / -Da', en:'in / at (illaD, in the house)'},
          {tulu:'-rd', en:'from / by'}, {tulu:'-a', en:'of / ’s'},
          {tulu:'-e', en:'the one doing it'}, {tulu:'-n', en:'the one it is done to'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu Grammar', url:'https://tulunadamahathme.in/Learningsource/tulu-grammar'}] },
      { type:'trophy', title:'Unit 7 Complete', status:'open',
        desc:'You can give simple commands, build sentences and talk about past, present and future.',
        items:['Checkpoint quiz','Final sentences'] },
    ]
  },
  {
    name:'Unit 8', title:'Reading Tulu', draft:true,
    nodes:[
      { type:'lesson', title:'Kannada vowels', status:'open',
        desc:'Most modern Tulu is printed in the Kannada script. Start with the vowels.',
        items:['Vowel chart','Letter-to-sound game'] },
      { type:'lesson', title:'Kannada consonants', status:'open',
        desc:'Every consonant, with its built-in "a" sound.',
        items:['Consonant chart','Letter-to-sound game','Find the letter'] },
      { type:'lesson', title:'Words you already know', status:'open',
        desc:'Read about 40 words from Units 1 to 7 written in Kannada script.',
        items:['Units 1 to 4','Units 5 to 7'] },
      { type:'lesson', title:'Signboards & menus', status:'open',
        desc:'Read the kinds of signs you see around Mangaluru and Udupi.',
        items:['Hotel & bus stand','Place names','Shops','Market signs'] },
      { type:'chest', title:'Bonus: Proverbs', status:'open',
        desc:'Five Tulu proverbs, with what they say word for word and what they really mean.',
        items:['Proverbs with word-for-word meanings','Meaning quiz'] },
    ]
  },
  {
    name:'Unit 9', title:'Out and About', draft:true,
    nodes:[
      { type:'lesson', title:'Directions & places', status:'open',
        desc:'Left, right, straight on, and the places you head for.',
        items:['Direction words','Matching game'],
        vocab:[
          {tulu:'edoru', en:'forward / straight on'}, {tulu:'pira', en:'back'},
          {tulu:'tenta', en:'left'}, {tulu:'balatha', en:'right'},
          {tulu:'kadal', en:'sea / beach'}, {tulu:'angadi', en:'shop'},
        ] },
      { type:'lesson', title:'Taking an auto-rickshaw', status:'open',
        desc:'Say where you are going and where to stop.',
        items:['Ride phrases','A ride to Mangaluru'],
        vocab:[
          {tulu:'Kudlag pova', en:'let’s go to Mangaluru'},
          {tulu:'edoru nilpisi', en:'stop up ahead'},
        ] },
      { type:'lesson', title:'Days of the week', status:'open',
        desc:'Aitara to Sanyara, and what comes next.',
        items:['Day words','Match the days','Which day?'],
        vocab:[
          {tulu:'Aitara', en:'Sunday'}, {tulu:'Somara', en:'Monday'},
          {tulu:'Angare', en:'Tuesday'}, {tulu:'Budara', en:'Wednesday'},
          {tulu:'Gurvara', en:'Thursday'}, {tulu:'Sukrara', en:'Friday'},
          {tulu:'Sanyara', en:'Saturday'},
        ] },
      { type:'lesson', title:'Times of day & wishes', status:'open',
        desc:'Morning to night, and how to say good morning and good night.',
        items:['Times and wishes','What do you say?'],
        vocab:[
          {tulu:'kandele', en:'morning'}, {tulu:'bayya', en:'evening'},
          {tulu:'pulyakaanDeda eDDeppulu', en:'good morning'},
          {tulu:'raatreda eDDeppulu / tirl dirl', en:'good night'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'lesson', title:'Weather', status:'open',
        desc:'Rain, sunshine and cold.',
        items:['Weather words','Listen and pick','Days, times or weather?'],
        vocab:[ {tulu:'barsa', en:'rain'}, {tulu:'bisilu', en:'sunshine / heat'}, {tulu:'chali', en:'cold'} ] },
      { type:'chest', title:'Bonus: Coastal slang', status:'open',
        desc:'Casual words you might hear among friends on the coast.',
        items:['Slang words','Matching game'] },
      { type:'trophy', title:'Unit 9 quiz', status:'open',
        desc:'A short round mixing everything from this unit.',
        items:['Quiz'] },
    ]
  },
  {
    name:'Unit 10', title:'Culture and Celebrations',
    nodes:[
      { type:'lesson', title:'Ritual words', status:'open',
        desc:'Words from Bhoota Kola, the Paddana tradition and Nagaradhane.',
        items:['daiva, bhoota, sthana','paddana','naga kallu, naga bana'] },
      { type:'lesson', title:'Festivals & food', status:'open',
        desc:'Bisu Parba, Aati, Pili Nalike and the dishes of the coast.',
        items:['Festival calendar','Pili Nalike','Kori Rotti & Neer Dosa'] },
      { type:'lesson', title:'On the Yakshagana stage', status:'open',
        desc:"Who's who in an all-night Yakshagana: troupe, musicians, drums and plays.",
        items:['mela, himmela, mummela','chende & maddale','prasanga'] },
      { type:'lesson', title:'Wishes for special days', status:'open',
        desc:'Happy birthday and happy anniversary, and a birthday visit to practise them.',
        items:['Wish cards','Which wish when?','A friend’s birthday'],
        vocab:[
          {tulu:'puTTu parbada eDDeppulu', en:'happy birthday'},
          {tulu:'madmeda dinatta eDDeppulu', en:'happy wedding anniversary'},
        ],
        source:[{label:'Tulunada Mahathme — Learn Tulu', url:'https://tulunadamahathme.in/'}] },
      { type:'chest', title:'Bonus: Paddana listening', status:'open',
        desc:'Listen to part of a Paddana, a sung Tulu oral epic (Divakara parava, sung by Vandana Rai Karkala).',
        items:['Listening practice'] },
      { type:'trophy', title:'Course complete', status:'open',
        desc:'Sort the culture words, a culture quiz, then a last review with a question from every unit.',
        items:['Sorting game','Culture quiz','Course review'] },
    ]
  },
];

// Units with a practice page of their own
const UNIT_PRACTICE = {
  'Unit 1':'unit1.html', 'Unit 2':'unit2.html', 'Unit 3':'unit3.html', 'Unit 4':'unit4.html',
  'Unit 5':'unit5.html', 'Unit 6':'unit6.html', 'Unit 7':'unit7.html',
  'Unit 8':'unit8.html', 'Unit 9':'unit9.html', 'Unit 10':'unit10.html',
};
// Progress key each practice page saves under (window.UNIT.key). Units 8 to 10
// were Units 3 to 5 before the course grew to ten units, so they keep their old
// keys and nobody loses progress.
const UNIT_KEY = {
  'Unit 1':'unit-1', 'Unit 2':'unit-2', 'Unit 3':'unit-questions', 'Unit 4':'unit-body',
  'Unit 5':'unit-market', 'Unit 6':'unit-home', 'Unit 7':'unit-verbs',
  'Unit 8':'unit-3', 'Unit 9':'unit-5', 'Unit 10':'unit-4',
};

const STATUS_LABEL = { complete:'Complete', current:'Up next', open:'Available', locked:'Coming soon' };
const TYPE_TAG = { chest:'Bonus', trophy:'Review' };

function escapeHtml(s){
  return String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
}

function initCourse(){
  const wrap = document.getElementById('pathWrap');
  if (!wrap) return;
  let total = 0, complete = 0;
  // Units finished on this device (see progress.js); finishing a unit's
  // practice page marks all its available lessons complete.
  const doneUnits = typeof TuluProgress !== 'undefined' ? TuluProgress.localDone() : [];

  ROADMAP_UNITS.forEach((unit, u) => {
    if (doneUnits.includes(UNIT_KEY[unit.name])){
      unit.nodes.forEach(n => { if (n.status !== 'locked') n.status = 'complete'; });
    }
    const states = unit.nodes.map(n => n.status).filter(s => s !== 'locked');
    const unitState = states.length && states.every(s => s === 'complete') ? 'done'
      : states.length ? 'active' : 'later';
    const unitStateLabel = { done:'Complete', active:unit.draft ? 'Draft' : 'Available', later:'Coming soon' }[unitState];

    const card = document.createElement('article');
    card.className = 'unit card';
    card.setAttribute('data-reveal', '');

    const practice = UNIT_PRACTICE[unit.name]
      ? `<a class="arrow-link unit-practice" href="${UNIT_PRACTICE[unit.name]}">Practise this unit <span class="arr" aria-hidden="true">→</span></a>`
      : '';

    card.innerHTML = `
      <header class="unit-head">
        <div>
          <p class="unit-label">${unit.name} · ${unit.nodes.length} lesson${unit.nodes.length === 1 ? "" : "s"}</p>
          <h3 class="unit-title">${unit.title}</h3>
        </div>
        <span class="unit-state is-${unitState}">${unitStateLabel}</span>
      </header>
      ${practice}
      <ol class="lessons"></ol>
    `;

    const list = card.querySelector('.lessons');
    unit.nodes.forEach((node, n) => {
      if (node.status !== 'locked') total++;
      if (node.status === 'complete') complete++;
      list.appendChild(lessonItem(node, `${u + 1}.${n + 1}`));
    });

    wrap.appendChild(card);
  });

  // Point "Continue" at the first unit not yet finished on this device.
  const btn = document.getElementById('continueBtn');
  if (btn){
    const next = ROADMAP_UNITS.findIndex((unit, u) => UNIT_PRACTICE[unit.name] && !doneUnits.includes(UNIT_KEY[unit.name]));
    if (next === -1){
      btn.href = 'unit1.html';
      btn.textContent = 'Review from Unit 1';
    } else {
      btn.href = UNIT_PRACTICE[ROADMAP_UNITS[next].name];
      btn.textContent = doneUnits.length ? `Continue: ${ROADMAP_UNITS[next].name}` : 'Start Unit 1';
    }
  }

  const pct = total ? Math.round((complete / total) * 100) : 0;
  document.getElementById('ppCount').textContent = `${complete} / ${total}`;
  document.getElementById('ppBar').setAttribute('aria-valuenow', String(pct));
  requestAnimationFrame(() => { document.getElementById('ppFill').style.width = pct + '%'; });
}

function lessonItem(node, idx){
  const li = document.createElement('li');
  li.className = `lesson is-${node.status}`;
  const tag = TYPE_TAG[node.type] ? `<span class="lesson-tag">${TYPE_TAG[node.type]}</span>` : '';
  const title = node.title.replace(/^Bonus:\s*/, '');

  const vocab = node.vocab
    ? `<table class="vocab-table"><tbody>${node.vocab.map(v => `<tr><td>${escapeHtml(v.tulu)}</td><td>${escapeHtml(v.en)}</td></tr>`).join('')}</tbody></table>`
    : `<ul class="lesson-list">${node.items.map(i => `<li>${escapeHtml(i)}</li>`).join('')}</ul>`;
  const note = node.note ? `<p class="lesson-note">${escapeHtml(node.note)}</p>` : '';
  const sources = node.source
    ? `<p class="lesson-sources">Sources: ${node.source.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${escapeHtml(s.label)}</a>`).join(', ')}</p>`
    : '';

  li.innerHTML = `
    <details>
      <summary>
        <span class="lesson-idx">${idx}</span>
        <span class="lesson-name">${escapeHtml(title)}${tag}</span>
        <span class="lesson-status">${STATUS_LABEL[node.status]}</span>
        <span class="lesson-chev" aria-hidden="true"></span>
      </summary>
      <div class="lesson-body">
        <p>${escapeHtml(node.desc)}</p>
        ${vocab}
        ${note}
        ${sources}
      </div>
    </details>
  `;
  return li;
}

/* ---------- Stories ----------
   One card per story in STORIES (stories-list.js), with this device's
   progress, then a "coming soon" card for the stories still to come. */
function initStories(){
  const grid = document.getElementById('storyGrid');
  if (!grid || typeof STORIES === 'undefined') return;

  grid.classList.toggle('has-many', STORIES.length > 1);
  STORIES.forEach(story => {
    const reached = storyProgress(story);
    const card = document.createElement('a');
    card.className = 'story-card card card-link';
    card.href = story.href;
    card.setAttribute('data-reveal', '');
    card.innerHTML = `
      <div class="story-card-media${story.photo ? ' story-card-media--photo' : ''}"><img src="${story.image}" alt="" loading="lazy"></div>
      <div class="story-card-body">
        <h3>${escapeHtml(story.title)}</h3>
        <p>${escapeHtml(story.desc)}</p>
        <span class="story-card-progress">
          <span class="story-card-bar" aria-hidden="true"><span style="width:${(reached / story.levels) * 100}%"></span></span>
          ${reached ? `Level ${reached} of ${story.levels} unlocked` : `${story.levels} levels`}
        </span>
        <span class="btn ${reached ? 'btn-dark' : 'btn-primary'} story-card-btn">${reached ? 'Continue' : 'Start the story'} <span class="arr" aria-hidden="true">→</span></span>
      </div>
    `;
    grid.appendChild(card);
  });

  const soon = document.createElement('div');
  soon.className = 'story-card story-card--soon';
  soon.setAttribute('data-reveal', '');
  soon.innerHTML = '<p class="num">More soon</p><h3>More stories are on the way.</h3><p>New stories will appear here as they are recorded.</p>';
  grid.appendChild(soon);
}

/* ---------- FAQ structured data ----------
   Builds schema.org FAQPage JSON-LD from the visible #faqList, so
   search engines can show the answers and the two never drift apart. */
function initFaqSchema(){
  const items = document.querySelectorAll('#faqList .faq-item');
  if (!items.length) return;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: Array.from(items).map(item => ({
      '@type': 'Question',
      name: item.querySelector('summary').textContent.trim(),
      acceptedAnswer: { '@type': 'Answer', text: item.querySelector('p').textContent.replace(/\s+/g, ' ').trim() },
    })),
  };
  const tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.textContent = JSON.stringify(schema);
  document.head.appendChild(tag);
}
