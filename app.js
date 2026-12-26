const GAMES=[
  {id:'pacman',name:'Pac-Man',category:'ארקייד',icon:'🟡',gradient:'linear-gradient(135deg,#412a05,#d99400)',desc:'אכול נקודות, התחמק מהחומה ומלא את המבוך.',instructions:'הזז את Pac-Man בין המבוך ואסוף את כל הנקודות. אל תיגע בקירות.',controls:'חצים או WASD • מסך מגע',reward:'250 מטבעות'},
  {id:'snake',name:'Snake',category:'ארקייד',icon:'🐍',gradient:'linear-gradient(135deg,#063e24,#20a066)',desc:'הנחש הקלאסי – אכול, גדל והימנע מהתנגשות.',instructions:'אסוף את האוכל האדום. כל אוכל מגדיל את הנחש ואת הניקוד.',controls:'חצים או WASD • החלקה',reward:'180 מטבעות'},
  {id:'invaders',name:'Space Invaders',category:'יריות',icon:'👾',gradient:'linear-gradient(135deg,#27127a,#ad2bd7)',desc:'הגן על כדור הארץ מפני פלישה חללית.',instructions:'הזז את החללית וירה בכל הפליטים לפני שהם מגיעים אליך.',controls:'חצים • רווח • נגיעה',reward:'300 מטבעות'},
  {id:'tetris',name:'Tetris',category:'פאזלים',icon:'🧱',gradient:'linear-gradient(135deg,#0a3b63,#249ed4)',desc:'סדר קוביות, מלא שורות והישאר בחיים.',instructions:'סובב והזז קוביות כדי למלא שורות שלמות. שורה מלאה נעלמת.',controls:'חצים • למעלה לסיבוב',reward:'220 מטבעות'},
  {id:'racing',name:'מרוץ סוער',category:'מרוצים',icon:'🏎️',gradient:'linear-gradient(135deg,#5c0a19,#f02d4f)',desc:'נהיגה במהירות, התחמקות מהמכשולים.',instructions:'החלף נתיבים והתחמק מכל מכונית אחרת. ככל שאתה מחזיק – יותר נקודות.',controls:'חצים שמאל/ימין • נגיעה',reward:'240 מטבעות'},
  {id:'football',name:'כדורגל אמיתי',category:'ספורט',icon:'⚽',gradient:'linear-gradient(135deg,#073c27,#22a36f)',desc:'בעיטה לשער, שליטה בכדור וניצחון.',instructions:'הזז את השחקן, פגע בכדור ודחף אותו לתוך השער העליון.',controls:'חצים או WASD • נגיעה',reward:'200 מטבעות'},
  {id:'flappy',name:'Flappy Sky',category:'ארקייד',icon:'🐤',gradient:'linear-gradient(135deg,#147ba1,#6bd7ef)',desc:'עוף בין מכשולים ללא נגיעה בקירות.',instructions:'דאג את הציפור דרך פערים. כל מכשול שעברת מעניק נקודות.',controls:'רווח / לחיצה / נגיעה',reward:'160 מטבעות'},
  {id:'breakout',name:'Breakout',category:'ארקייד',icon:'🧩',gradient:'linear-gradient(135deg,#4c1965,#d751a9)',desc:'שבור לבנים בעזרת כדור ומקלדת.',instructions:'הזז את המקלדת והחזיר את הכדור. שבור את כל הלבנים.',controls:'חצים • עכבר • נגיעה',reward:'210 מטבעות'},
  {id:'memory',name:'משחק זיכרון',category:'פאזלים',icon:'🃏',gradient:'linear-gradient(135deg,#552177,#b44ac9)',desc:'הפתה זוגות קלפים לפני שהזיכרון נגמר.',instructions:'פתח שני קלפים בכל פעם. מצא את כל הזוגות הנכונים.',controls:'לחיצה או נגיעה',reward:'140 מטבעות'},
  {id:'platform',name:'הרפתקת פלטפורמה',category:'הרפתקאות',icon:'🏃',gradient:'linear-gradient(135deg,#244a35,#55b16d)',desc:'קפץ בין פלטפורמות ואסוף מטבעות.',instructions:'הזז וקפץ מעל פלטפורמות. אסוף את כל המטבעות בזהירות.',controls:'חצים • רווח לקפיצה',reward:'260 מטבעות'},
  {id:'space3d',name:'חלל תלת־ממדי',category:'תלת־ממד',icon:'🚀',gradient:'linear-gradient(135deg,#151b55,#4f6ee8)',desc:'טיסה במרחב חלל עם אסטרואידים.',instructions:'הזז את החללית וחסל אסטרואידים. אל תיתן להם להגיע אליך.',controls:'חצים • רווח לירי',reward:'320 מטבעות'},
  {id:'adventure',name:'עולם פתוח',category:'הרפתקאות',icon:'🗺️',gradient:'linear-gradient(135deg,#214e20,#7ba03c)',desc:'חקור עולם, אסוף אוצרות והימנע מאויבים.',instructions:'חקור את המפה, אסוף את כל האוצרות והימנע מאויבים אדומים.',controls:'WASD או חצים • נגיעה',reward:'280 מטבעות'}
];

const categories=[
  ['ארקייד','🕹️','משחקי קלאסיקה'],['מרוצים','🏎️','מהירות ואדרנלין'],['הרפתקאות','🗺️','עולמות ומסעות'],['פאזלים','🧩','חשיבה ואסטרטגיה'],['ספורט','⚽','תחרויות וספורט'],['יריות','👾','קרבות חלל'],['ילדים','🧸','משחקים קלים'],['תלת־ממד','🚀','מרחב עמוק'],['הישרדות','🔥','הישרדות אמיתית'],['קלפים','🃏','אסטרטגיה ולוח']
];
const state={
  user:JSON.parse(localStorage.getItem('amigoUser')||'null'),
  coins:+localStorage.getItem('amigoCoins')||0,
  scores:JSON.parse(localStorage.getItem('amigoScores')||'{}'),
  history:JSON.parse(localStorage.getItem('amigoHistory')||'[]'),
  current:null
};
let engine;

function save(){localStorage.setItem('amigoUser',JSON.stringify(state.user));localStorage.setItem('amigoCoins',state.coins);localStorage.setItem('amigoScores',JSON.stringify(state.scores));localStorage.setItem('amigoHistory',JSON.stringify(state.history))}
function toast(t){const el=document.getElementById('toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
function route(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(name==='home'?'homePage':name==='games'?'gamesPage':name==='leaderboard'?'leaderboardPage':name==='achievements'?'achievementsPage':'gamePage').classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active',b.dataset.route===name));
  window.scrollTo(0,0);
}
function card(g){
  return `<article class="game-card"><div class="game-thumb" style="background:${g.gradient}"><span>${g.icon}</span></div><div class="game-card-body"><h3>${g.name}</h3><p>${g.desc}</p><div class="game-meta"><span>${g.category} • שיא ${state.scores[g.id]||0}</span><button class="play-mini" data-play="${g.id}">שחק עכשיו</button></div></div></article>`;
}
function render(){
  document.getElementById('coinCount').textContent=state.coins;
  document.getElementById('featuredGrid').innerHTML=GAMES.slice(0,4).map(card).join('');
  document.getElementById('allGamesGrid').innerHTML=GAMES.map(card).join('');
  document.getElementById('categoryGrid').innerHTML=categories.map((c,i)=>`<button class="category-card" data-category="${c[0]}"><span>${c[1]}</span><b>${c[0]}</b><small>${c[2]}</small></button>`).join('');
  document.getElementById('filterRow').innerHTML=['הכל',...new Set(GAMES.map(g=>g.category))].map(c=>`<button class="filter-btn ${c==='הכל'?'active':''}" data-filter="${c}">${c}</button>`).join('');
  document.getElementById('profileButton').textContent=state.user?state.user.name:'התחברות';
  renderLeaderboard();renderAchievements();
}
function filterGames(q=''){
  const activeEl=document.querySelector('.filter-btn.active');
  const active=activeEl?activeEl.dataset.filter:'הכל';
  document.getElementById('allGamesGrid').innerHTML=GAMES.filter(g=>(active==='הכל'||g.category===active)&&g.name.includes(q)).map(card).join('');
}
function openGame(id){
  const g=GAMES.find(x=>x.id===id);if(!g)return;state.current=g;route('game');
  document.getElementById('gameTitle').textContent=g.name;document.getElementById('gameCategory').textContent=g.category;
  document.getElementById('gameInstructions').textContent=g.instructions;document.getElementById('gameControls').textContent=g.controls;document.getElementById('gameReward').textContent=g.reward;
  document.getElementById('overlayIcon').textContent=g.icon;document.getElementById('overlayTitle').textContent='מוכן לשחק?';document.getElementById('overlayText').textContent=g.desc;
  document.getElementById('gameOverlay').classList.remove('hidden');document.getElementById('currentScore').textContent='0';document.getElementById('personalBest').textContent=state.scores[id]||0;
  engine=new window.AmigoEngine(document.getElementById('gameCanvas'),score=>document.getElementById('currentScore').textContent=score,finish);
  engine.load(id);
}
function finish(score){
  const g=state.current;if(!g)return;
  const best=state.scores[g.id]||0;if(score>best){state.scores[g.id]=score;toast(`שיא חדש! ${score} נקודות`)}
  const earned=Math.max(5,Math.floor(score/20));state.coins+=earned;state.history.unshift({game:g.name,score,date:new Date().toLocaleDateString('he-IL')});state.history=state.history.slice(0,20);save();render();
  document.getElementById('overlayTitle').textContent=score>best?'שיא חדש!':'המשחק הסתיים';document.getElementById('overlayText').textContent=`סיימת עם ${score} נקודות • הרווחת ${earned} מטבעות`;document.getElementById('startButton').textContent='שחק שוב';document.getElementById('gameOverlay').classList.remove('hidden');
}
function renderLeaderboard(){
  const rows=[{name:'NovaX',score:9820,coins:1450},{name:'Mika',score:8640,coins:1280},{name:'Shadow',score:7320,coins:980},{name:'Lior',score:6100,coins:760}];
  if(state.user)rows.push({name:state.user.name,score:Object.values(state.scores).reduce((a,b)=>a+b,0),coins:state.coins});
  rows.sort((a,b)=>b.score-a.score);
  document.getElementById('leaderboardRows').innerHTML=rows.map((r,i)=>`<div class="leader-row ${state.user&&r.name===state.user.name?'me':''}"><span class="rank">${i+1}</span><span>${r.name}</span><span>${r.score.toLocaleString()}</span><span>◆ ${r.coins}</span></div>`).join('');
}
function renderAchievements(){
  const total=Object.keys(state.scores).length,top=Math.max(0,...Object.values(state.scores));
  const list=[['🏆','שחקן ראשון','שחק במשחק אחד',total>=1],['🔥','שיאן','השג 500 נקודות במשחק',top>=500],['👑','מומחה','שחק בכל 12 המשחקים',total>=12],['💎','אספן','אסוף 500 מטבעות',state.coins>=500],['⚡','מהיר','סיים משחק אחד',state.history.length>=1],['🌟','אגדה','השג 2000 נקודות',top>=2000]];
  document.getElementById('achievementGrid').innerHTML=list.map(a=>`<div class="achievement ${a[3]?'':'locked'}"><div class="achievement-icon">${a[0]}</div><h3>${a[1]}</h3><p>${a[2]} • ${a[3]?'נפתח!':'נעול'}</p></div>`).join('');
}
function openAuth(){
  document.getElementById('authModal').classList.add('open');document.getElementById('authModal').setAttribute('aria-hidden','false');renderAuth(false);
}
function renderAuth(register){
  document.getElementById('authContent').innerHTML=`<h2>${register?'יצירת חשבון':'התחברות'}</h2><p>${register?'הצטרף לעולם Amigo Games':'היכנס כדי לשמור שיאים'}</p>${register?'<input id="authName" placeholder="שם משתמש">':''}<input id="authEmail" type="email" placeholder="אימייל"><input id="authPass" type="password" placeholder="סיסמה"><button id="authSubmit" class="primary">${register?'הרשמה':'התחברות'}</button><button class="modal-switch" id="authSwitch">${register?'יש לך חשבון? התחבר':'חדש כאן? צור חשבון'}</button>`;
  document.getElementById('authSwitch').onclick=()=>renderAuth(!register);
  document.getElementById('authSubmit').onclick=()=>{
    const nameEl=document.getElementById('authName');
    const name=nameEl?nameEl.value:document.getElementById('authEmail').value.split('@')[0];
    state.user={name,email:document.getElementById('authEmail').value};save();render();document.getElementById('authModal').classList.remove('open');toast(`ברוך הבא, ${name}!`);
  };
}

document.addEventListener('click',e=>{
  const routeBtn=e.target.closest('[data-route]');if(routeBtn){route(routeBtn.dataset.route);return}
  const play=e.target.closest('[data-play]');if(play){openGame(play.dataset.play);return}
  const filter=e.target.closest('[data-filter]');if(filter){document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));filter.classList.add('active');filterGames(document.getElementById('gameSearch').value);return}
  const cat=e.target.closest('[data-category]');if(cat){route('games');document.querySelectorAll('.filter-btn').forEach(b=>b.classList.toggle('active',b.dataset.filter===cat.dataset.category));filterGames();return}
});
document.getElementById('gameSearch').addEventListener('input',e=>filterGames(e.target.value));
document.getElementById('randomGame').onclick=()=>openGame(GAMES[Math.floor(Math.random()*GAMES.length)].id);
document.getElementById('facebookShare').onclick=()=>{
  const url=encodeURIComponent(location.href);
  window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`,'facebook-share','width=680,height=520,noopener,noreferrer');
};
document.getElementById('profileButton').onclick=openAuth;
document.getElementById('closeModal').onclick=()=>document.getElementById('authModal').classList.remove('open');
document.getElementById('authModal').onclick=e=>{if(e.target.id==='authModal')e.currentTarget.classList.remove('open')};
document.getElementById('startButton').onclick=()=>{document.getElementById('gameOverlay').classList.add('hidden');engine.start()};
document.getElementById('pauseButton').onclick=()=>{if(engine)engine.pause()};
document.getElementById('restartButton').onclick=()=>{if(engine){engine.restart();document.getElementById('gameOverlay').classList.add('hidden')}};
document.getElementById('soundButton').onclick=e=>{e.currentTarget.textContent=e.currentTarget.textContent.includes('🔊')?'🔇 קול':'🔊 קול'};
render();
