/* ===================================================================
   LEADERBOARD — shown on the homepage and at the bottom of the
   dashboard. The learners below are SAMPLE DATA, not real accounts.
=================================================================== */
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
