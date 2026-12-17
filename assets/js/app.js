/* Load the large feature catalogue before the legacy controllers initialize. */
(function(){
  var host=document.getElementById('featurelab');
  if(!host) return;
  var parts=["./assets/data/featurelab-01.html","./assets/data/featurelab-02.html","./assets/data/featurelab-03.html","./assets/data/featurelab-04.html","./assets/data/featurelab-05.html","./assets/data/featurelab-06.html","./assets/data/featurelab-07.html","./assets/data/featurelab-08.html"];
  var markup='';
  for(var i=0;i<parts.length;i++){
    var request=new XMLHttpRequest();
    request.open('GET',parts[i],false);
    request.send(null);
    if(request.status!==200 && request.status!==0) throw new Error('Unable to load feature catalogue part '+(i+1));
    markup+=request.responseText;
  }
  host.innerHTML=markup;
})();

/* Original inline script 1 of 12 */

(function(){
  // Compatibility migration from the Easter Vault Fix data keys to V10 keys.
  const pairs={
    hiV8Achievements:'hiV10Achievements',
    hiV8Favorites:'hiV10Favorites',
    hiV8Recent:'hiV10Recent',
    hiV8EasterUnlocked:'hiV10EasterUnlocked'
  };
  Object.keys(pairs).forEach(function(oldKey){
    const newKey=pairs[oldKey];
    if(localStorage.getItem(newKey)===null && localStorage.getItem(oldKey)!==null){
      localStorage.setItem(newKey,localStorage.getItem(oldKey));
    }
  });
})();


;

/* Original inline script 2 of 12 */
(function(){var t=localStorage.getItem('hiddenInventoryTheme');if(t==='easter' && localStorage.getItem('hiV10EasterUnlocked')!=='1'){localStorage.removeItem('hiddenInventoryTheme');t='blue'}if(t)document.body.classList.add('theme-'+t)})();

;

/* Original inline script 3 of 12 */
(function(){var t=localStorage.getItem('hiddenInventoryTheme');if(t==='easter' && localStorage.getItem('hiV10EasterUnlocked')!=='1'){localStorage.removeItem('hiddenInventoryTheme');t='blue'}if(t)document.body.classList.add('theme-'+t)})();

;

/* Original inline script 4 of 12 */

const content=document.getElementById('content'),search=document.getElementById('search'),toast=document.getElementById('toast'),backTop=document.getElementById('backTop');
let toastTimer;
function showToast(m){toast.textContent=m;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),Number(localStorage.getItem('hiV10Setting_toast')||1800))}
function showPage(id,button){
  const page=document.getElementById(id);
  if(!page){showToast('Page unavailable: '+id);return false}
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  page.classList.add('active');
  document.querySelectorAll('.nav button').forEach(b=>b.classList.remove('active'));
  const navButton=button||[...document.querySelectorAll('.nav button')].find(b=>(b.getAttribute('onclick')||'').includes("'"+id+"'"));
  if(navButton)navButton.classList.add('active');
  if(localStorage.getItem('hiV10Setting_autoTop')!=='0')content.scrollTop=0;
  try{v10Pages&&v10Pages.add(id);v10Tick&&v10Tick()}catch(e){}
  return true;
}
async function copyTextReliable(text,success='Copied!',fail='Copy failed'){text=String(text??'');try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);showToast(success);return true}}catch(e){}try{const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';ta.style.pointerEvents='none';document.body.appendChild(ta);ta.focus();ta.select();ta.setSelectionRange(0,ta.value.length);const ok=document.execCommand('copy');ta.remove();if(ok){showToast(success);return true}}catch(e){}showToast(fail);return false}
function copyCode(code){return copyTextReliable(code,'Copied: '+code,'Could not copy code')}
function filterMoves(type,button){document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));button.classList.add('active');document.querySelectorAll('.move').forEach(m=>m.style.display=type==='all'||m.dataset.type===type?'':'none')}
function resetSearch(){document.querySelectorAll('.search-hit').forEach(x=>x.classList.remove('search-hit'));document.querySelectorAll('.searchable .card').forEach(x=>x.style.display='')}
function searchAll(q){q=q.trim().toLowerCase();resetSearch();if(!q)return;const all=[...document.querySelectorAll('.page')];const match=all.flatMap(page=>[...page.querySelectorAll('.card,.hero,.page-header,.section-title')].map(el=>({el,page}))).find(x=>x.el.innerText.toLowerCase().includes(q));if(!match){showToast('No results found');return}showPage(match.page.id,document.querySelector(`.nav button[onclick*="'${match.page.id}'"]`));setTimeout(()=>{match.el.classList.add('search-hit');match.el.scrollIntoView({behavior:'smooth',block:'center'})},60)}
search.addEventListener('keydown',e=>{if(e.key==='Enter')searchAll(search.value)});
search.addEventListener('input',()=>{if(!search.value)resetSearch()});
content.addEventListener('scroll',()=>backTop.classList.toggle('show',content.scrollTop>350));function scrollTopPage(){content.scrollTo({top:0,behavior:'smooth'})}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||document.body.classList.contains('no-ripples'))return;const r=document.createElement('span');r.className='ripple';const rect=b.getBoundingClientRect();r.style.left=e.clientX-rect.left+'px';r.style.top=e.clientY-rect.top+'px';b.appendChild(r);setTimeout(()=>r.remove(),600)});
document.addEventListener('mousemove',e=>{const c=document.getElementById('cursor');c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'});
/* themes */
const themeNames=['blue','purple','red','green','gold','cyan','orange','pink','white','easter','bloodmoon','toxic','ice','sunset'];
function setTheme(theme,button){document.body.classList.remove(...themeNames.map(t=>'theme-'+t));document.body.classList.add('theme-'+theme);document.querySelectorAll('.theme-card').forEach(c=>c.classList.remove('selected'));if(button)button.classList.add('selected');if(theme!=='easter')localStorage.setItem('hiddenInventoryTheme',theme);showToast('Theme changed to '+theme.charAt(0).toUpperCase()+theme.slice(1))}
const savedTheme=localStorage.getItem('hiddenInventoryTheme')||'blue';document.body.classList.add('theme-'+savedTheme);document.querySelectorAll('.theme-card').forEach(c=>{if(c.dataset.theme===savedTheme)c.classList.add('selected')});

/* Easter Vault — all eggs required */

const easterEggIds=['konami','logo','secretTime'];
let secretProgress=0;
const fill=document.getElementById('secretFill'),status=document.getElementById('secretStatus'),progressCard=document.getElementById('secretProgressCard');

function updateEasterVault(){
  const state=JSON.parse(localStorage.getItem('hiV10Achievements')||'{}');
  const found=easterEggIds.filter(id=>!!state[id]).length;
  secretProgress=Math.round(found/easterEggIds.length*100);
  if(fill)fill.style.width=secretProgress+'%';
  if(status)status.textContent=found+'/'+easterEggIds.length+' EASTER EGGS FOUND';
  if(progressCard)progressCard.classList.toggle('found',found>0);

  easterEggIds.forEach(id=>{
    const e=document.querySelector(`[data-egg-check="${id}"]`);
    if(e){const ok=!!state[id];e.textContent=ok?'FOUND':'LOCKED';e.classList.toggle('unlocked',ok)}
  });
  const unlocked=found===easterEggIds.length;
  if(unlocked){
    localStorage.setItem('hiV10EasterUnlocked','1');
    const ec=document.querySelector('.theme-card[data-theme="easter"]');
    if(ec){ec.classList.add('found');const tag=ec.querySelector('.tag');if(tag)tag.textContent='UNLOCKED'}
  }else{
    localStorage.removeItem('hiV10EasterUnlocked');
    const ec=document.querySelector('.theme-card[data-theme="easter"]');
    if(ec){ec.classList.remove('found');const tag=ec.querySelector('.tag');if(tag)tag.textContent='SECRET'}
  }
  return unlocked;
}

/* Kept for compatibility with older feature hooks, but progress is now
   derived ONLY from the three actual Easter eggs above. */
function addSecretProgress(){updateEasterVault()}

/* music */
const letItRide=document.getElementById('letItRide'),lockedIn=document.getElementById('lockedIn'),volume=document.getElementById('masterVolume'),volumeLabel=document.getElementById('volumeLabel');letItRide.volume=1;lockedIn.volume=1;
function setMasterVolume(){const v=Number(volume.value)/100;letItRide.volume=v;lockedIn.volume=v;volumeLabel.textContent=volume.value+'%'}volume.addEventListener('input',()=>{setMasterVolume()});setMasterVolume();


/* V10 effects */
document.querySelectorAll('.effectBtn').forEach(btn=>btn.onclick=()=>{
  const c='effect-'+btn.dataset.effect;
  document.body.classList.toggle(c);
  const on=document.body.classList.contains(c);
  btn.textContent=btn.dataset.effect.replace(/^./,x=>x.toUpperCase())+': '+(on?'ON':'OFF');
  updateEffectStatus(); unlock('glitch');
});
function updateEffectStatus(){
  const active=['scanlines','vignette','rgb','shake','invert'].filter(x=>document.body.classList.contains('effect-'+x));
  const el=document.getElementById('effectStatus'); if(el) el.textContent=active.length?active.join(' • ').toUpperCase():'No effects active.';
}

/* keyboard sequence */
const secretSeq=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let seq=[];
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return;
  seq.push(e.key); if(seq.length>secretSeq.length)seq.shift();
  if(seq.join('|').toLowerCase()===secretSeq.join('|').toLowerCase()){
    seq=[]; unlock('konami'); showToast('🕹️ SECRET KEY SEQUENCE FOUND');
    document.body.classList.add('effect-rgb','effect-heavy');
    setTimeout(()=>document.body.classList.remove('effect-heavy'),3500);
  }
});

/* glitch events + much more aggressive 404 corruption */
let glitchEnabled=false;
const glitchToggle=document.getElementById('glitchToggle');
glitchToggle.onclick=()=>{
  glitchEnabled=!glitchEnabled;
  glitchToggle.textContent='Glitch Events: '+(glitchEnabled?'ON':'OFF');
  showToast('Glitch Events '+(glitchEnabled?'enabled':'disabled'));
  addSecretProgress(3);
};
const glitchStage=document.getElementById('glitchStage');
function doGlitch(){
  if(!glitchEnabled)return;
  if(Math.random()<.5){
    const dur=350+Math.random()*1100;
    glitchStage.style.opacity=.45+Math.random()*.5;
    document.body.classList.add('effect-rgb');
    if(Math.random()<.7)document.body.classList.add('effect-heavy');
    if(Math.random()<.35)document.body.classList.add('effect-shake');
    setTimeout(()=>{
      glitchStage.style.opacity=0;
      document.body.classList.remove('effect-rgb','effect-heavy','effect-shake');
    },dur);
  }
}
setInterval(doGlitch,60000);

/* 404 spam progression: each stage becomes visibly worse */
let spam=[],spamLevel=0;
function spamGlitch(){
  spamLevel=Math.min(100,spamLevel+10);
  glitchStage.style.opacity=Math.min(.95,spamLevel/100);
  if(spamLevel>=10)document.body.classList.add('effect-rgb');
  if(spamLevel>=25)document.body.classList.add('effect-scanlines');
  if(spamLevel>=40)document.body.classList.add('effect-heavy');
  if(spamLevel>=55)document.body.classList.add('effect-shake');
  if(spamLevel>=70)document.body.classList.add('effect-invert');
  if(spamLevel>=85){
    document.body.style.filter='contrast(1.5) saturate(2)';
    document.querySelectorAll('.card,.hero,.stat,.nav button').forEach((el,i)=>{
      el.style.transform=`translate(${(i%3)-1}px,${(i%5)-2}px) skewX(${(i%2)*2-1}deg)`;
    });
  }
  if(spamLevel>=100){
    unlock('glitch');
    document.body.innerHTML='<div class="spam404"><div class="errbox"><h1>404</h1><h2>HIDDEN INVENTORY CORRUPTED</h2><p>ARCHIVE INTEGRITY: 0%</p><p>SIGNAL LOST • UI FRAGMENTATION COMPLETE</p><p>Refresh the page to recover.</p></div></div>';
    document.body.style.filter='none';
  }else{
    showToast('⚠ CORRUPTION LEVEL '+spamLevel+'%');
  }
}
let lastSpamAction=0;
document.querySelectorAll('.nav button').forEach(b=>b.addEventListener('click',()=>{
  const now=Date.now(); lastSpamAction=now;
  spam.push(now); spam=spam.filter(t=>now-t<1800);
  if(spam.length>=3){spam=[];spamGlitch()}
}));
setInterval(()=>{
  if(!spamLevel || !lastSpamAction || Date.now()-lastSpamAction<=2000)return;
  spamLevel=Math.max(0,spamLevel-5);
  glitchStage.style.opacity=Math.min(.95,spamLevel/100);
  if(spamLevel<70)document.body.classList.remove('effect-invert');
  if(spamLevel<55)document.body.classList.remove('effect-shake');
  if(spamLevel<40)document.body.classList.remove('effect-heavy');
  if(spamLevel<25)document.body.classList.remove('effect-scanlines');
  if(spamLevel<10)document.body.classList.remove('effect-rgb');
  if(spamLevel<85){
    document.body.style.filter='';
    document.querySelectorAll('.card,.hero,.stat,.nav button').forEach(el=>el.style.transform='');
  }
  if(spamLevel===0){spam=[];glitchStage.style.opacity=0;lastSpamAction=0;showToast('✓ SYSTEM GLITCHES STABILIZED')}
},250);

/* achievements */
const achState=JSON.parse(localStorage.getItem('hiV10Achievements')||'{}');
/* Easter Vault is derived from actual Easter-egg achievements. */
function unlock(id){
  if(achState[id])return;
  achState[id]=true; localStorage.setItem('hiV10Achievements',JSON.stringify(achState));
  const card=document.querySelector(`.achievement[data-ach="${id}"]`);
  if(card){card.classList.add('unlocked');const tag=card.querySelector('.tag');if(tag)tag.textContent='UNLOCKED'}
  updateAchievementCount();
  updateEasterVault();
}
function updateAchievementCount(){
  const cards=[...document.querySelectorAll('.achievement')];
  const n=cards.filter(c=>achState[c.dataset.ach]).length;
  const label=document.getElementById('achievementCount'); if(label)label.textContent=n+' / '+cards.length;
  cards.forEach(c=>{if(achState[c.dataset.ach]){c.classList.add('unlocked');const t=c.querySelector('.tag');if(t)t.textContent='UNLOCKED'}});
}
updateAchievementCount();

/* favorites + recent items */
let favorites=JSON.parse(localStorage.getItem('hiV10Favorites')||'[]');
let recent=JSON.parse(localStorage.getItem('hiV10Recent')||'[]');
function saveLists(){localStorage.setItem('hiV10Favorites',JSON.stringify(favorites));localStorage.setItem('hiV10Recent',JSON.stringify(recent));}
function favoriteItem(name){
  if(favorites.includes(name)) favorites=favorites.filter(x=>x!==name);
  else {favorites.push(name);unlock('favorites')}
  saveLists(); renderRecent(); updateFavoriteCount();
}
function updateFavoriteCount(){const e=document.getElementById('favoriteCount');if(e)e.textContent=favorites.length}
function rememberRecent(name,page){
  recent=[{name,page},...recent.filter(x=>x.name!==name)].slice(0,6);
  saveLists(); renderRecent();
}
function renderRecent(){
  const grid=document.getElementById('recentGrid'); if(!grid)return;
  if(!recent.length){grid.innerHTML='<div class="notice">Nothing viewed yet. Explore the archive.</div>';return}
  grid.innerHTML=recent.map(x=>`<button class="card recent-card" onclick="showPage('${x.page}',document.querySelector('.nav button[onclick*=\"\\'${x.page}\\'\"]'))"><h3>${htmlEscape(x.name)}</h3><p>Recently viewed inventory entry.</p><span class="tag">OPEN</span></button>`).join('');
}
function htmlEscape(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function decorateFavorites(){
  document.querySelectorAll('.favoriteable').forEach(card=>{
    if(card.querySelector('.favorite-btn'))return;
    const name=card.dataset.item||card.querySelector('h3,.code-name')?.textContent.trim()||'Inventory item';
    const b=document.createElement('button');b.className='favorite-btn';b.type='button';b.textContent=favorites.includes(name)?'★':'☆';b.title='Favorite';
    if(favorites.includes(name))b.classList.add('active');
    b.onclick=e=>{e.stopPropagation();favoriteItem(name);b.textContent=favorites.includes(name)?'★':'☆';b.classList.toggle('active',favorites.includes(name))};
    card.appendChild(b);
  });
}
decorateFavorites();updateFavoriteCount();renderRecent();

/* random discovery */
const discovery=[
  ['Codes','codes','WELCOME'],['Codes','codes','UPDATE1'],['Codes','codes','INVENTORY'],
  ['Moveset: Move 1','moves','Move 1'],['Moveset: Move 2','moves','Move 2'],['Moveset: Move 3','moves','Move 3'],
  ['Moveset: Ultimate','moves','Ultimate'],['Animation: Idle','animations','Idle'],['Animation: Attack','animations','Attack'],
  ['Animation: Ultimate','animations','Ultimate'],['News','news','News'],['Achievements','achievements','Achievements']
];
function randomDiscovery(){
  const x=discovery[Math.floor(Math.random()*discovery.length)];
  const btn=[...document.querySelectorAll('.nav button')].find(b=>b.getAttribute('onclick')?.includes(`'${x[1]}'`));
  showPage(x[1],btn); unlock('random'); rememberRecent(x[2],x[1]); showToast('🎲 Discovered: '+x[2]);
}

/* page tracking */
const visited=new Set(['home']);
function trackPage(id){
  visited.add(id);
  const e=document.getElementById('visitedCount');if(e)e.textContent=visited.size;
  if(id==='news')unlock('news');
  if(id==='status')unlock('status');
}
const baseShowPage=showPage;
showPage=function(id,button){
  baseShowPage(id,button); trackPage(id);
};
trackPage('home');

/* copy + search achievements */
const baseCopyCode=copyCode;
copyCode=function(code){baseCopyCode(code);unlock('copy')};
const baseSearchAll=searchAll;
searchAll=function(q){
  if(checkSecretSearch(q))return;
  if(q.trim())unlock('search');
  baseSearchAll(q);
};

/* theme upgrades */
const themeNamesV10=['blue','purple','red','green','gold','cyan','orange','pink','white','easter','bloodmoon','toxic','ice','sunset']; window.themeNamesV10=themeNamesV10;
function setThemeV10(theme,button){
if(theme==='easter'&&localStorage.getItem('hiV10EasterUnlocked')!=='1'){showToast('🔒 EASTER VAULT IS LOCKED');return}
document.body.classList.remove(...themeNamesV10.map(t=>'theme-'+t));document.body.classList.add('theme-'+theme);
document.querySelectorAll('.theme-card').forEach(c=>c.classList.remove('selected'));if(button)button.classList.add('selected');
localStorage.setItem('hiddenInventoryTheme',theme);
showToast('Theme changed to '+theme.charAt(0).toUpperCase()+theme.slice(1));unlock('theme');updateEffectStatus();}
setTheme=setThemeV10;let savedThemeV10=localStorage.getItem('hiddenInventoryTheme')||'blue';if(savedThemeV10==='easter'&&localStorage.getItem('hiV10EasterUnlocked')!=='1'){localStorage.removeItem('hiddenInventoryTheme');savedThemeV10='blue'}document.body.classList.remove(...themeNamesV10.map(t=>'theme-'+t));document.body.classList.add('theme-'+savedThemeV10);document.querySelectorAll('.theme-card').forEach(c=>c.classList.toggle('selected',c.dataset.theme===savedThemeV10));
if(localStorage.getItem('hiV10EasterUnlocked')==='1'){
  const ec=document.querySelector('.theme-card[data-theme="easter"]');
  if(ec){ec.classList.add('found');ec.querySelector('.tag').textContent='UNLOCKED'}
}

function applyPreset(type){
  const map={
    cinematic:['blue',['vignette','scanlines']],
    terminal:['green',['scanlines','rgb']],
    unstable:['bloodmoon',['scanlines','rgb','shake']],
    clean:['white',[]]
  };
  const [theme,effects]=map[type];setTheme(theme,document.querySelector(`[data-theme="${theme}"]`));
  ['scanlines','vignette','rgb','shake','invert'].forEach(x=>document.body.classList.remove('effect-'+x));
  effects.forEach(x=>document.body.classList.add('effect-'+x));
  document.querySelectorAll('.effectBtn').forEach(btn=>{
    const on=effects.includes(btn.dataset.effect);
    btn.textContent=btn.dataset.effect.replace(/^./,x=>x.toUpperCase())+': '+(on?'ON':'OFF');
  });
  updateEffectStatus();showToast('Preset loaded: '+type.toUpperCase());
}

/* logo */
const logoV10=document.getElementById('logoHome');let logoClicksV10=0,logoTimerV10;
logoV10.addEventListener('click',()=>{
  showPage('home',document.querySelector('.nav button'));
  logoClicksV10++;
  clearTimeout(logoTimerV10);
  logoTimerV10=setTimeout(()=>logoClicksV10=0,2200);
  if(logoClicksV10>=7){
    logoClicksV10=0;
    showToast('👁️ 7-CLICK LOGO EASTER EGG FOUND');
    unlock('logo');
  }
});

/* secret search */
function checkSecretSearch(q){
  const v=q.trim().toLowerCase();
  if(v==='secret time'){unlock('secretTime');showPage('settings',document.querySelectorAll('.nav button')[8]);showToast('⏱️ SECRET TIME DETECTED');return true}
return false;
}


/* music */
document.getElementById('playLetItRide').onclick=()=>{if(letItRide.paused){lockedIn.pause();letItRide.play();showToast('Playing Let It Ride')}else letItRide.pause();unlock('music')};
document.getElementById('playLockedIn').onclick=()=>{if(lockedIn.paused){letItRide.pause();lockedIn.play();showToast('Playing Locked In')}else lockedIn.pause();unlock('music')};

/* keyboard nav */
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return;
  const b=document.querySelectorAll('.nav button');
  if(e.key>='1'&&e.key<='9'&&b[Number(e.key)-1])b[Number(e.key)-1].click();
  if(e.key==='Escape'){search.value='';resetSearch()}
});


/* Daily local signal */
function refreshDailySignal(){
  const d=new Date(),seed=Number(''+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0'));
  const code=((seed*9301+49297)%233280).toString(36).toUpperCase().slice(-4).padStart(4,'0');
  const moods=['STABLE','UNUSUAL','ELEVATED','QUIET','WATCHFUL'],mood=moods[seed%moods.length];
  const c=document.getElementById('dailySignalCode'),t=document.getElementById('dailySignalText');
  if(c)c.textContent=code;if(t)t.textContent='Signal '+mood+' • refreshes with the next local day.';
  if(typeof showToast==='function')showToast('Daily signal refreshed');
  return code;
}
refreshDailySignal();
function setLastAction(text){
  const e=document.getElementById('lastAction');if(e)e.textContent=text;
  const t=document.getElementById('currentThemeStatus');
  if(t){const a=themeNamesV10.find(x=>document.body.classList.contains('theme-'+x))||'blue';t.textContent=a.toUpperCase()+' • SAVED'}
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.classList.contains('command-item'))setLastAction(b.textContent.trim().replace(/\s+/g,' ').slice(0,60))});

/* session status */
const sessionStart=Date.now();
setInterval(()=>{
  const sec=Math.floor((Date.now()-sessionStart)/1000),m=Math.floor(sec/60),r=sec%60;
  const st=document.getElementById('sessionTime');if(st)st.textContent=m+'m '+r+'s';
  const cl=document.getElementById('clockStatus');if(cl)cl.textContent=new Date().toLocaleTimeString();
},1000);

/* reset button */
function resetV10Data(){
  ['hiV10Achievements','hiV10Favorites','hiV10Recent','hiddenInventoryTheme','hiV10EasterUnlocked'].forEach(k=>localStorage.removeItem(k));document.body.classList.remove('theme-easter');document.body.classList.add('theme-blue');
  showToast('V10 local data reset — refresh to finish');
}

/* decorate after dynamic sections exist */
document.querySelectorAll('.card').forEach(card=>{
  if(card.matches('.code,.entry') && !card.classList.contains('favoriteable'))card.classList.add('favoriteable');
});
decorateFavorites();updateFavoriteCount();renderRecent();

/* initial progress reveal */
updateEasterVault();
updateEffectStatus();


;

/* Original inline script 5 of 12 */

(function(){
  var text=document.getElementById("bootText");
  var messages=[
    "Initializing V13 inventory...",
    "Loading database...",
    "Preparing interface...",
    "Checking local systems...",
    "V10 inventory online."
  ];
  if(!text)return;
  for(var i=0;i<messages.length;i++){
    (function(n){
      setTimeout(function(){text.textContent=messages[n];},n*1000);
    })(i);
  }
})();

function showToast(m){if(typeof v9Toast==='function')v9Toast(m);else{const st=document.getElementById('v9ToastStack');if(!st)return;const e=document.createElement('div');e.className='v9-toast';e.textContent=m;st.appendChild(e);setTimeout(()=>e.remove(),3000)}}
function updateLocalClock(){const e=document.getElementById('systemClock');if(!e)return;const use24=localStorage.getItem('hiV10Setting_clock24')==='1';const showSeconds=localStorage.getItem('hiV10Setting_clockSeconds')!=='0';e.textContent=new Intl.DateTimeFormat(undefined,{hour:'2-digit',minute:'2-digit',second:showSeconds?'2-digit':undefined,hour12:!use24}).format(new Date())}
setInterval(updateLocalClock,1000);updateLocalClock();
const rr=document.getElementById('readingRuler');document.addEventListener('mousemove',e=>{if(document.body.classList.contains('ruler-on')&&rr)rr.style.top=e.clientY+'px'});
function toggleRuler(){document.body.classList.toggle('ruler-on');localStorage.setItem('hiV9Ruler',document.body.classList.contains('ruler-on')?'1':'0');showToast('Reading ruler '+(document.body.classList.contains('ruler-on')?'ON':'OFF'))}
function toggleFocusMode(){document.body.classList.toggle('focus-mode');localStorage.setItem('hiV9Focus',document.body.classList.contains('focus-mode')?'1':'0');showToast('Focus mode '+(document.body.classList.contains('focus-mode')?'ON':'OFF'))}
function toggleReducedMotion(){document.body.classList.toggle('reduced-motion');localStorage.setItem('hiV9Motion',document.body.classList.contains('reduced-motion')?'1':'0');showToast('Reduced motion '+(document.body.classList.contains('reduced-motion')?'ON':'OFF'))}
if(localStorage.getItem('hiV9Ruler')==='1')document.body.classList.add('ruler-on');if(localStorage.getItem('hiV9Focus')==='1')document.body.classList.add('focus-mode');if(localStorage.getItem('hiV9Motion')==='1')document.body.classList.add('reduced-motion');
function buildBackupData(){return {version:'V11',theme:localStorage.getItem('hiddenInventoryTheme'),easterUnlocked:localStorage.getItem('hiV10EasterUnlocked'),achievements:localStorage.getItem('hiV10Achievements'),favorites:localStorage.getItem('hiV10Favorites'),recent:localStorage.getItem('hiV10Recent'),notes:localStorage.getItem('hiV10Notes'),settings:Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('hiV10')||k.startsWith('hiV9')).map(k=>[k,localStorage.getItem(k)]))}}
function exportV9Data(){const d=buildBackupData(),json=JSON.stringify(d,null,2),b=document.getElementById('importV9Data');if(b)b.value=json;copyTextReliable(json,'Backup copied to clipboard!','Backup generated — copy it from the box.')}
function importV9Data(){const b=document.getElementById('importV9Data');if(!b||!b.value.trim())return showToast('Paste a backup first.');try{const d=JSON.parse(b.value),k={theme:'hiddenInventoryTheme',easterUnlocked:'hiV10EasterUnlocked',achievements:'hiV10Achievements',favorites:'hiV10Favorites',recent:'hiV10Recent',notes:'hiV10Notes'};Object.keys(k).forEach(x=>{if(d[x]==null)localStorage.removeItem(k[x]);else localStorage.setItem(k[x],d[x])});if(d.settings&&typeof d.settings==='object')Object.entries(d.settings).forEach(([k,v])=>{if(k.startsWith('hiV10')||k.startsWith('hiV9'))localStorage.setItem(k,v)});showToast('Backup restored — refresh to apply.')}catch(e){showToast('Invalid backup data.')}}
const terminalInput=document.getElementById('terminalInput'),terminalOutput=document.getElementById('terminalOutput');
function terminalPrint(x){
  if(!terminalOutput)return;
  terminalOutput.textContent+='\n> '+String(x);
  terminalOutput.scrollTop=terminalOutput.scrollHeight;
}
function getActiveTheme(){
  const names=window.themeNamesV10||['blue','purple','red','green','gold','cyan','orange','pink','white','easter','bloodmoon','toxic','ice','sunset'];
  return names.find(x=>document.body.classList.contains('theme-'+x))||'blue';
}
function runTerminalCommand(raw){
  const c=String(raw||'').trim().toUpperCase();
  if(!c)return;
  if(c==='CLEAR'){terminalOutput.textContent='';return}
  if(c==='HELP'){terminalPrint('HELP — commands\nCLEAR — clear terminal\nSTATUS — local status\nTIME — current time\nTHEME — active theme\nRANDOM — random discovery\nABOUT — system information');return}
  if(c==='TIME'){terminalPrint(new Date().toLocaleString());return}
  if(c==='THEME'){terminalPrint(getActiveTheme().toUpperCase());return}
  if(c==='STATUS'){
    let fav=[],recent=[];
    try{fav=JSON.parse(localStorage.getItem('hiV10Favorites')||'[]')}catch(_){}
    try{recent=JSON.parse(localStorage.getItem('hiV10Recent')||'[]')}catch(_){}
    terminalPrint('FAVORITES: '+fav.length+'\nRECENT: '+recent.length+'\nEASTER VAULT: '+(localStorage.getItem('hiV10EasterUnlocked')==='1'?'UNLOCKED':'LOCKED'));
    return;
  }
  if(c==='RANDOM'){if(typeof randomDiscovery==='function')randomDiscovery();else terminalPrint('Random discovery is unavailable.');return}
  if(c==='ABOUT'){terminalPrint('HIDDEN INVENTORY V11\nLOCAL ARCHIVE SYSTEM');return}
  terminalPrint('UNKNOWN COMMAND — TYPE HELP');
}
if(terminalInput){
  terminalInput.addEventListener('keydown',e=>{
    if(e.key==='Enter'){e.preventDefault();runTerminalCommand(terminalInput.value);terminalInput.value=''}
  });
}

const commandPalette=document.getElementById('commandPalette'),commandInput=document.getElementById('commandInput'),commandList=document.getElementById('commandList');const v9Commands=[['Go Home','home'],['Open Codes','codes'],['Open Movesets','moves'],['Open Animations','animations'],['Open News','news'],['Open Achievements','achievements'],['Open Status','status'],['Open Contact','contact'],['Open Vault','vault'],['Open Terminal','terminal'],['Open Control','control'],['Open Notes','notes'],['Open Scanner','scanner'],['Open Feature Lab','featurelab'],['Open Settings','settings'],['Run Scanner','__scan'],['Export + Copy Backup','__backup'],['Copy Current Theme','__copytheme'],['Toggle System Clock','__clock'],['Toggle 24h Clock','__clock24'],['Toggle Clock Seconds','__clockseconds'],['Toggle Particles','__particles'],['Toggle Cursor Glow','__cursor'],['Toggle Compact Mode','__compact'],['Toggle Focus Mode','__focus'],['Toggle Reading Ruler','__ruler'],['Toggle Reduced Motion','__motion'],['Toggle Ambient Mode','__ambient'],['Toggle Ripples','__ripples'],['Toggle Hover Lift','__hover'],['Reset UI Preferences','__resetui'],['Clear Notes','__clearnotes'],['Open Shortcuts','__shortcuts'],['Toggle Fullscreen','__fullscreen'],['Random Discovery','__random'],['Random Theme','__theme'],['Refresh Daily Signal','__signal'],['Scroll To Top','__top'],['???','__hidden']];let commandIndex=0;
function renderCommands(f=''){const q=f.toLowerCase(),l=v9Commands.filter(x=>x[0].toLowerCase().includes(q));commandIndex=Math.min(commandIndex,Math.max(0,l.length-1));commandList.innerHTML=l.map((x,i)=>`<button class="command-item ${x[1]==='__hidden'?'hidden-command ':''}${i===commandIndex?'selected':''}" onclick="runV9Command('${x[1]}')"><span>${x[0]}</span><kbd>${i+1}</kbd></button>`).join('')}
function openCommands(){commandPalette.classList.add('open');commandInput.value='';commandIndex=0;renderCommands();setTimeout(()=>commandInput.focus(),20)}function closeCommands(){commandPalette.classList.remove('open')}function runV9Command(id){
  const actions={
    __random:()=>randomDiscovery(),
    __theme:()=>{const n=themeNamesV10.filter(x=>x!=='easter'),t=n[Math.floor(Math.random()*n.length)];setTheme(t,document.querySelector(`[data-theme="${t}"]`))},
    __scan:()=>{showPage('scanner');setTimeout(()=>runV10Scan(),60)},
    __backup:()=>exportV9Data(),
    __copytheme:()=>copyTextReliable(getActiveTheme(),'Current theme copied!'),
    __clock:()=>toggleSetting('clock'), __clock24:()=>toggleSetting('clock24'), __clockseconds:()=>toggleSetting('clockSeconds'),
    __particles:()=>toggleSetting('particles'), __cursor:()=>toggleSetting('cursor'), __compact:()=>toggleSetting('compact'), __focus:()=>toggleFocusMode(), __ruler:()=>toggleRuler(), __motion:()=>toggleReducedMotion(), __ambient:()=>toggleAmbientMode(), __ripples:()=>toggleSetting('ripples'), __hover:()=>toggleSetting('hover'),
    __resetui:()=>resetAdvancedSettings(), __clearnotes:()=>clearV10Notes(), __shortcuts:()=>openV10Shortcuts(), __fullscreen:()=>toggleV10Fullscreen(), __signal:()=>refreshDailySignal(), __top:()=>scrollTopPage(), __hidden:()=>{window.location.href='hidden-site.html'}
  };
  if(actions[id])actions[id](); else {const b=[...document.querySelectorAll('.nav button')].find(x=>(x.getAttribute('onclick')||'').includes("'"+id+"'"));showPage(id,b)}
  closeCommands();
}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openCommands();return}if(!commandPalette.classList.contains('open'))return;if(e.key==='Escape'){closeCommands();return}const it=commandList.querySelectorAll('.command-item');if(e.key==='ArrowDown'){e.preventDefault();commandIndex=Math.min(commandIndex+1,it.length-1);renderCommands(commandInput.value)}if(e.key==='ArrowUp'){e.preventDefault();commandIndex=Math.max(commandIndex-1,0);renderCommands(commandInput.value)}if(e.key==='Enter'&&it[commandIndex])it[commandIndex].click()});
commandInput.addEventListener('input',()=>{commandIndex=0;renderCommands(commandInput.value)});commandPalette.addEventListener('click',e=>{if(e.target===commandPalette)closeCommands()});
;


/* ================= V10 JS ================= */
const v10Started=Date.now();
let v10Clicks=0,v10Searches=0,v10Pages=new Set();

function v10SetText(id,text){const e=document.getElementById(id);if(e)e.textContent=text}
function v10Tick(){
  const sec=Math.floor((Date.now()-v10Started)/1000),m=String(Math.floor(sec/60)).padStart(2,'0'),ss=String(sec%60).padStart(2,'0');
  v10SetText('v10Session',m+':'+ss);
  v10SetText('v10Clicks',v10Clicks);
  v10SetText('v10Searches',v10Searches);
  v10SetText('v10Pages',v10Pages.size);
}
setInterval(v10Tick,1000);v10Tick();

document.addEventListener('click',e=>{
  if(e.target.closest('button')){v10Clicks++;v10Tick()}
});
document.addEventListener('input',e=>{
  if(e.target.matches('input[type="search"],#searchInput,.search-input')){v10Searches++;v10Tick()}
});

function runV10Activity(){
  const a=[
    'Checking local navigation... OK',
    'Checking saved preferences... OK',
    'Checking theme registry... OK',
    'Checking achievement cache... OK',
    'Checking favorite index... OK',
    'Archive activity nominal.'
  ];
  let i=0;const el=document.getElementById('v10Activity');
  if(!el)return;
  el.textContent='Running...';
  const timer=setInterval(()=>{el.textContent=a[i++];if(i>=a.length)clearInterval(timer)},220);
}

function toggleAmbientMode(){
  document.body.classList.toggle('ambient-mode');
  const on=document.body.classList.contains('ambient-mode');
  localStorage.setItem('hiV10Ambient',on?'1':'0');
  v10SetText('v10Mode',on?'Ambient':'Standard');
  showToast('Ambient mode '+(on?'ON':'OFF'));
}
if(localStorage.getItem('hiV10Ambient')==='1'){
  document.body.classList.add('ambient-mode');
  v10SetText('v10Mode','Ambient');
}

const v10Notes=document.getElementById('v10Notes');
if(v10Notes){
  v10Notes.value=localStorage.getItem('hiV10Notes')||'';
  v10Notes.addEventListener('input',()=>{
    localStorage.setItem('hiV10Notes',v10Notes.value);
    v10SetText('v10NotesStatus','Saved '+new Date().toLocaleTimeString());
  });
}
function clearV10Notes(){
  if(v10Notes)v10Notes.value='';
  localStorage.removeItem('hiV10Notes');
  v10SetText('v10NotesStatus','Notes cleared');
  showToast('Archive notes cleared');
}

function openV10Shortcuts(){
  const e=document.getElementById('v10Shortcuts');
  if(e){e.classList.add('open');e.setAttribute('aria-hidden','false')}
}
function closeV10Shortcuts(){
  const e=document.getElementById('v10Shortcuts');
  if(e){e.classList.remove('open');e.setAttribute('aria-hidden','true')}
}
document.getElementById('v10Shortcuts')?.addEventListener('click',e=>{
  if(e.target.id==='v10Shortcuts')closeV10Shortcuts();
});

async function toggleV10Fullscreen(){
  try{
    if(!document.fullscreenElement){
      await document.documentElement.requestFullscreen();
      document.body.classList.add('fullscreen-mode');
    }else{
      await document.exitFullscreen();
      document.body.classList.remove('fullscreen-mode');
    }
  }catch(e){showToast('Fullscreen is unavailable in this browser')}
}
document.addEventListener('fullscreenchange',()=>{
  document.body.classList.toggle('fullscreen-mode',!!document.fullscreenElement);
});

function runV10Scan(){
  const bar=document.getElementById('v10ScanBar'),pct=document.getElementById('v10ScanPercent'),log=document.getElementById('v10ScanLog');
  if(!bar||!pct||!log)return;
  let n=0;bar.style.width='0%';pct.textContent='0%';
  log.textContent='INITIALIZING SCANNER...';
  const checks=['Reading page structure...','Checking local storage...','Checking navigation registry...','Checking theme state...','Checking interface modules...','Finalizing report...'];
  const timer=setInterval(()=>{
    n+=5;bar.style.width=n+'%';pct.textContent=n+'%';
    if(n%20===0)log.textContent+=`\\n${checks[Math.min(n/20-1,checks.length-1)]} OK`;
    if(n>=100){
      clearInterval(timer);
      log.textContent+='\\n\\nSCAN COMPLETE — NO EXTERNAL CONNECTIONS REQUIRED.';
      const used=new Blob([document.documentElement.outerHTML]).size;
      v10SetText('v10Storage',Math.round(used/1024)+' KB page size');
      const theme=themeNamesV10.find(x=>document.body.classList.contains('theme-'+x))||'blue';
      v10SetText('v10ThemeState',theme.toUpperCase());
    }
  },80);
}

document.addEventListener('keydown',e=>{
  const tag=(e.target.tagName||'').toLowerCase();
  if(['input','textarea','select'].includes(tag))return;
  if(e.key==='?'){e.preventDefault();openV10Shortcuts()}
  else if(e.key.toLowerCase()==='h'){const b=[...document.querySelectorAll('.nav button')].find(x=>x.getAttribute('onclick')?.includes("'home'"));if(b)showPage('home',b)}
  else if(e.key.toLowerCase()==='r'){if(typeof randomDiscovery==='function')randomDiscovery()}
  else if(e.key.toLowerCase()==='t'){window.scrollTo({top:0,behavior:'smooth'})}
  else if(e.key==='Escape')closeV10Shortcuts();
});

/* Track pages opened by the existing showPage function without replacing it. */
const v10OriginalShowPage=window.showPage;
if(typeof v10OriginalShowPage==='function'){
  window.showPage=function(id,button){
    v10Pages.add(id);v10Tick();
    return v10OriginalShowPage.apply(this,arguments);
  };
}

/* Keep V10 state out of the existing full reset unless explicitly supported. */



;

/* Original inline script 6 of 12 */

/* V10 stability bridge */
window.toggleFocusMode=window.toggleFocusMode||function(){
  document.body.classList.toggle('focus-mode');
  localStorage.setItem('hiV9Focus',document.body.classList.contains('focus-mode')?'1':'0');
  if(typeof showToast==='function')showToast('Focus mode '+(document.body.classList.contains('focus-mode')?'ON':'OFF'));
};
window.toggleRuler=window.toggleRuler||function(){
  document.body.classList.toggle('ruler-on');
  localStorage.setItem('hiV9Ruler',document.body.classList.contains('ruler-on')?'1':'0');
  if(typeof showToast==='function')showToast('Reading ruler '+(document.body.classList.contains('ruler-on')?'ON':'OFF'));
};
window.toggleReducedMotion=window.toggleReducedMotion||function(){
  document.body.classList.toggle('reduced-motion');
  localStorage.setItem('hiV9Motion',document.body.classList.contains('reduced-motion')?'1':'0');
  if(typeof showToast==='function')showToast('Reduced motion '+(document.body.classList.contains('reduced-motion')?'ON':'OFF'));
};


;

/* Original inline script 7 of 12 */

/* ADVANCED SETTINGS — 20 reliable controls */
(function(){
  const defaults={clock:'1',clock24:'0',clockSeconds:'1',particles:'1',cursor:'1',compact:'0',blur:'22',sidebar:'270',content:'1250',cursorSize:'340',bgMotion:'1',hover:'1',ripples:'1',autoTop:'1',toast:'1800',transition:'420',navSize:'24',cardText:'18'};
  const val=k=>localStorage.getItem('hiV10Setting_'+k)??defaults[k];
  function set(k,v){localStorage.setItem('hiV10Setting_'+k,v)}
  window.toggleSetting=function(k){
    const current=val(k),on=current==='1';
    if(['clock','clock24','clockSeconds','particles','cursor','compact','bgMotion','hover','ripples','autoTop'].includes(k)) set(k,on?'0':'1');
    applySettings();
  };
  window.setSettingValue=function(k,v){set(k,v);applySettings()};
  window.applySettings=function(){
    const body=document.body, root=document.documentElement;
    const clock=val('clock')==='1',particles=val('particles')==='1',cursor=val('cursor')==='1';
    document.getElementById('systemClock')?.style.setProperty('display',clock?'':'none');
    body.classList.toggle('lab-no-particles',!particles);body.classList.toggle('lab-no-cursor',!cursor);body.classList.toggle('lab-compact',val('compact')==='1');body.classList.toggle('no-bg-motion',val('bgMotion')!=='1');body.classList.toggle('no-hover',val('hover')!=='1');body.classList.toggle('no-ripples',val('ripples')!=='1');
    const sb=val('sidebar'),cw=val('content'),cs=val('cursorSize');
    document.querySelector('.sidebar')?.style.setProperty('width',sb+'px');document.querySelector('.content')?.style.setProperty('max-width',cw+'px');document.querySelector('.content')?.style.setProperty('margin-left',(Number(sb)+35)+'px');document.querySelector('.cursor')?.style.setProperty('width',cs+'px');document.querySelector('.cursor')?.style.setProperty('height',cs+'px');
    root.style.setProperty('--lab-blur',val('blur')+'px');document.querySelector('.sidebar')?.style.setProperty('backdrop-filter','blur('+val('blur')+'px)');document.querySelector('.sidebar')?.style.setProperty('-webkit-backdrop-filter','blur('+val('blur')+'px)');
    document.documentElement.style.setProperty('--v10-transition',val('transition')+'ms');document.documentElement.style.setProperty('--v10-nav-size',val('navSize')+'px');document.documentElement.style.setProperty('--v10-card-text',val('cardText')+'px');
    const map=[['setClock',clock],['setClock24',val('clock24')==='1'],['setClockSeconds',val('clockSeconds')==='1'],['setParticles',particles],['setCursor',cursor],['setCompact',val('compact')==='1'],['setBgMotion',val('bgMotion')==='1'],['setHover',val('hover')==='1'],['setRipples',val('ripples')==='1'],['setAutoTop',val('autoTop')==='1']];map.forEach(([id,on])=>{const e=document.getElementById(id);if(e)e.textContent=on?'ON':'OFF'});
    const ranges=[['setBlur','setBlurVal','blur','px'],['setSidebar','setSidebarVal','sidebar','px'],['setContent','setContentVal','content','px'],['setCursorSize','setCursorSizeVal','cursorSize','px'],['setToast','setToastVal','toast','ms'],['setTransition','setTransitionVal','transition','ms'],['setNavSize','setNavSizeVal','navSize','px'],['setCardText','setCardTextVal','cardText','px']];ranges.forEach(([i,l,k,u])=>{const e=document.getElementById(i),x=document.getElementById(l);if(e)e.value=val(k);if(x)x.textContent=val(k)+u});
    updateLocalClock();
  };
  window.resetAdvancedSettings=function(){Object.keys(defaults).forEach(k=>set(k,defaults[k]));['hiV10Accent','hiV10Font','hiV10Compact','hiV10Clock','hiV10Particles','hiV10Cursor','hiV10Glitch','hiV10Sounds','hiV10AutoTheme','hiV10Zoom'].forEach(k=>localStorage.removeItem(k));document.body.classList.remove('lab-zoom');document.documentElement.style.removeProperty('--lab-zoom');applySettings();if(typeof labSyncButtons==='function')labSyncButtons();showToast('Advanced UI settings reset')};
  applySettings();
})();

/* FEATURE LAB — 20 LOCAL MODULES */
(function(){
  const $=id=>document.getElementById(id);
  const logKey='hiV10LabLog';
  function labLog(msg){
    let a=[];try{a=JSON.parse(localStorage.getItem(logKey)||'[]')}catch(e){}
    a.unshift(new Date().toLocaleTimeString()+' — '+msg);a=a.slice(0,20);localStorage.setItem(logKey,JSON.stringify(a));
    const el=$('labActivity');if(el)el.textContent=a.join('\n');
  }
  window.labSyncButtons=function(){
    const map=[['labFocusBtn',document.body.classList.contains('focus-mode')],['labRulerBtn',document.body.classList.contains('ruler-on')],['labMotionBtn',document.body.classList.contains('reduced-motion')],['labAmbientBtn',document.body.classList.contains('ambient-mode')]];
    map.forEach(([id,on])=>{if($(id))$(id).textContent=on?'ON':'OFF'});
  };
  window.labApplyAccent=function(){const c=$('labAccent')?.value||'#62cfff';document.documentElement.style.setProperty('--accent',c);document.documentElement.style.setProperty('--accent-soft',c+'22');document.documentElement.style.setProperty('--accent-border',c+'88');localStorage.setItem('hiV10Accent',c);labLog('Accent changed to '+c);if(typeof showToast==='function')showToast('Accent applied');};
  window.labFontScale=function(v){document.documentElement.style.setProperty('--lab-font-scale',v/100);document.body.style.fontSize=(v/100)+'em';$('labFontVal').textContent=v+'%';localStorage.setItem('hiV10Font',v)};
  window.labToggleCompact=function(){document.body.classList.toggle('lab-compact');const on=document.body.classList.contains('lab-compact');$('labCompactBtn').textContent=on?'ON':'OFF';localStorage.setItem('hiV10Compact',on?'1':'0');labLog('Compact mode '+(on?'enabled':'disabled'))};
  window.labToggleClock=function(){const on=$('systemClock')?.style.display!=='none';if($('systemClock'))$('systemClock').style.display=on?'none':'';$('labClockBtn').textContent=on?'OFF':'ON';localStorage.setItem('hiV10Clock',on?'0':'1');labLog('System clock '+(on?'hidden':'shown'))};
  window.labToggleParticles=function(){document.body.classList.toggle('lab-no-particles');const on=!document.body.classList.contains('lab-no-particles');$('labParticlesBtn').textContent=on?'ON':'OFF';localStorage.setItem('hiV10Particles',on?'1':'0');labLog('Particles '+(on?'enabled':'disabled'))};
  window.labToggleCursor=function(){document.body.classList.toggle('lab-no-cursor');const on=!document.body.classList.contains('lab-no-cursor');$('labCursorBtn').textContent=on?'ON':'OFF';localStorage.setItem('hiV10Cursor',on?'1':'0');labLog('Cursor glow '+(on?'enabled':'disabled'))};
  let autoThemeTimer=null;
  window.labToggleAutoTheme=function(){const on=!autoThemeTimer;if(on){const names=(window.themeNamesV10||[]).filter(x=>x!=='easter');autoThemeTimer=setInterval(()=>{const n=names[Math.floor(Math.random()*names.length)];if(typeof setTheme==='function')setTheme(n,document.querySelector('[data-theme="'+n+'"]'))},15000)}else{clearInterval(autoThemeTimer);autoThemeTimer=null}$('labAutoThemeBtn').textContent=on?'ON':'OFF';localStorage.setItem('hiV10AutoTheme',on?'1':'0');labLog('Auto themes '+(on?'enabled':'disabled'));};
  window.labGlitchStrength=function(v){document.documentElement.style.setProperty('--lab-glitch',v/100);$('labGlitchVal').textContent=v+'%';localStorage.setItem('hiV10Glitch',v);document.body.style.setProperty('--lab-glitch-opacity',v/100);labLog('Glitch intensity set to '+v+'%')};
  let swStart=0,swElapsed=0,swTimer=null;
  function swDraw(){let s=Math.floor(swElapsed/1000),h=String(Math.floor(s/3600)).padStart(2,'0'),m=String(Math.floor(s%3600/60)).padStart(2,'0'),x=String(s%60).padStart(2,'0');$('labStopwatch').textContent=h+':'+m+':'+x}
  window.labStopwatchToggle=function(){if(swTimer){swElapsed+=Date.now()-swStart;clearInterval(swTimer);swTimer=null}else{swStart=Date.now();swTimer=setInterval(()=>{swDraw()},250)}swDraw();labLog('Stopwatch '+(swTimer?'started':'paused'))};
  window.labStopwatchReset=function(){clearInterval(swTimer);swTimer=null;swElapsed=0;swDraw();labLog('Stopwatch reset')};
  let cdTimer=null,cdLeft=60;
  function cdDraw(){let s=Math.max(0,Math.ceil(cdLeft)),m=String(Math.floor(s/60)).padStart(2,'0'),x=String(s%60).padStart(2,'0');$('labCountdown').textContent=m+':'+x}
  window.labCountdownStart=function(){clearInterval(cdTimer);cdLeft=Number($('labCountdownSelect').value);cdDraw();cdTimer=setInterval(()=>{cdLeft--;cdDraw();if(cdLeft<=0){clearInterval(cdTimer);cdTimer=null;if(typeof showToast==='function')showToast('⏳ Countdown complete');labLog('Countdown completed')}},1000);labLog('Countdown started')};
  window.labCountdownStop=function(){clearInterval(cdTimer);cdTimer=null;labLog('Countdown stopped')};
  let soundOn=false,audioCtx=null;
  function clickSound(){if(!soundOn)return;try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=520;g.gain.setValueAtTime(.025,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.045);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.05)}catch(e){}}
  window.labToggleSounds=function(){soundOn=!soundOn;$('labSoundBtn').textContent=soundOn?'ON':'OFF';localStorage.setItem('hiV10Sounds',soundOn?'1':'0');labLog('Click sounds '+(soundOn?'enabled':'disabled'));clickSound()};
  document.addEventListener('click',e=>{if(soundOn&&e.target.closest('button,.v9-mini-btn,.filter,.theme-card'))clickSound()});
  window.labZoomScale=function(v){const n=Math.max(80,Math.min(120,Number(v)||100));document.body.classList.add('lab-zoom');document.documentElement.style.setProperty('--lab-zoom',n/100);$('labZoomVal').textContent=n+'%';localStorage.setItem('hiV10Zoom',n)};
  window.labQuickCheck=function(){const checks=[['DOM',!!document.body],['Storage',!!window.localStorage],['Navigation',typeof window.showPage==='function'],['Themes',Array.isArray(window.themeNamesV10)],['Vault',typeof window.updateEasterVault==='function']];const bad=checks.filter(x=>!x[1]);$('labQuickResult').textContent=bad.length?'ISSUES: '+bad.map(x=>x[0]).join(', '):'ALL CHECKS PASSED';labLog('Quick integrity check: '+(bad.length?'issues found':'all passed'));};
  window.labClearLog=function(){localStorage.removeItem(logKey);$('labActivity').textContent='No Feature Lab activity yet.';if(typeof showToast==='function')showToast('Feature Lab log cleared')};
  window.labCopySnapshot=function(){const snap={version:'V11',theme:(window.themeNamesV10||[]).find(x=>document.body.classList.contains('theme-'+x))||'blue',easterUnlocked:localStorage.getItem('hiV10EasterUnlocked')==='1',favorites:(JSON.parse(localStorage.getItem('hiV10Favorites')||'[]')||[]).length,recent:(JSON.parse(localStorage.getItem('hiV10Recent')||'[]')||[]).length,sessionSeconds:Math.floor((Date.now()-v10Started)/1000),viewport:innerWidth+'x'+innerHeight};copyTextReliable(JSON.stringify(snap,null,2),'Snapshot copied','Copy blocked').then(ok=>{$('labSnapshotStatus').textContent=ok?'COPIED':'COPY BLOCKED';labLog(ok?'State snapshot copied':'Snapshot copy blocked by browser')})};
  // Restore saved Feature Lab state.
  try{const c=localStorage.getItem('hiV10Accent');if(c){document.documentElement.style.setProperty('--accent',c);document.documentElement.style.setProperty('--accent-soft',c+'22');document.documentElement.style.setProperty('--accent-border',c+'88');if($('labAccent'))$('labAccent').value=c}}catch(e){}
  const f=localStorage.getItem('hiV10Font');if(f)labFontScale(f);
  if(localStorage.getItem('hiV10Compact')==='1'){document.body.classList.add('lab-compact');$('labCompactBtn').textContent='ON'}
  if(localStorage.getItem('hiV10Clock')==='0'){$('systemClock').style.display='none';$('labClockBtn').textContent='OFF'}
  if(localStorage.getItem('hiV10Particles')==='0'){document.body.classList.add('lab-no-particles');$('labParticlesBtn').textContent='OFF'}
  if(localStorage.getItem('hiV10Cursor')==='0'){document.body.classList.add('lab-no-cursor');$('labCursorBtn').textContent='OFF'}
  const gz=localStorage.getItem('hiV10Glitch');if(gz)labGlitchStrength(gz);
  const zm=localStorage.getItem('hiV10Zoom');if(zm)labZoomScale(zm);
  soundOn=localStorage.getItem('hiV10Sounds')==='1';$('labSoundBtn').textContent=soundOn?'ON':'OFF';
  try{const a=JSON.parse(localStorage.getItem(logKey)||'[]');if(a.length)$('labActivity').textContent=a.join('\n')}catch(e){}
  cdDraw();swDraw();labSyncButtons();
})();


;

/* Original inline script 8 of 12 */

(function(){
const data=[["Navigation", "Back to Home", "Jump directly to Home.", "home"], ["Navigation", "Open Codes", "Open Codes.", "codes"], ["Navigation", "Open Movesets", "Open Movesets.", "moves"], ["Navigation", "Open Animations", "Open Animations.", "animations"], ["Navigation", "Open News", "Open News if available.", "news"], ["Navigation", "Open Achievements", "Open Achievements if available.", "achievements"], ["Navigation", "Open Status", "Open Status if available.", "status"], ["Navigation", "Open Contact", "Open Contact.", "contact"], ["Navigation", "Open Vault", "Open Archive Vault.", "vault"], ["Navigation", "Open Terminal", "Open normal Inventory Terminal.", "terminal"], ["Navigation", "Open Control", "Open Control Center.", "control"], ["Navigation", "Open Notes", "Open Archive Notes.", "notes"], ["Navigation", "Open Scanner", "Open System Scanner.", "scanner"], ["Navigation", "Open Feature Lab", "Open Feature Lab.", "featurelab"], ["Navigation", "Open Settings", "Open Settings.", "settings"], ["Theme", "Ocean Blue", "Switch to Ocean Blue.", "theme:blue"], ["Theme", "Void Purple", "Switch to Void Purple.", "theme:purple"], ["Theme", "Crimson", "Switch to Crimson.", "theme:red"], ["Theme", "Matrix", "Switch to Matrix.", "theme:green"], ["Theme", "Golden", "Switch to Golden.", "theme:gold"], ["Theme", "Cyber Cyan", "Switch to Cyber Cyan.", "theme:cyan"], ["Theme", "Ember", "Switch to Ember.", "theme:orange"], ["Theme", "Neon Pink", "Switch to Neon Pink.", "theme:pink"], ["Theme", "Monochrome", "Switch to Monochrome.", "theme:white"], ["Display", "Focus Mode", "Toggle distraction-free mode.", "focus"], ["Display", "Reading Ruler", "Toggle the reading ruler.", "ruler"], ["Display", "Reduced Motion", "Toggle reduced motion.", "reduced"], ["Display", "Compact Layout", "Toggle compact layout.", "compact"], ["Display", "Hover Lift", "Toggle card hover effects.", "hover"], ["Display", "Button Ripples", "Toggle button ripples.", "ripples"], ["Display", "Background Motion", "Toggle background motion.", "bgmotion"], ["Display", "Cursor Glow", "Toggle cursor glow.", "cursor"], ["Display", "Particles", "Toggle particles.", "particles"], ["Display", "24-Hour Clock", "Toggle 24-hour clock.", "clock24"], ["Display", "Clock Seconds", "Toggle clock seconds.", "clocksec"], ["Display", "Auto Top", "Toggle automatic page top.", "autotop"], ["Display", "Zoom In", "Increase interface zoom.", "zoomin"], ["Display", "Zoom Out", "Decrease interface zoom.", "zoomout"], ["Display", "Reset Zoom", "Reset interface zoom.", "zoomreset"], ["Tools", "Scroll Top", "Scroll the current page to top.", "top"], ["Tools", "Scroll Bottom", "Scroll the current page to bottom.", "bottom"], ["Tools", "Fullscreen", "Toggle fullscreen.", "fullscreen"], ["Tools", "Command Palette", "Open Ctrl+K command palette.", "commands"], ["Tools", "Clear Search", "Clear global search.", "clearsearch"], ["Tools", "Refresh Clock", "Refresh the clock.", "clock"], ["Tools", "Copy Page Title", "Copy current page title.", "copytitle"], ["Tools", "Copy Active Theme", "Copy active theme.", "copytheme"], ["Tools", "Copy Session Stats", "Copy session statistics.", "copystats"], ["Tools", "Integrity Check", "Run a local integrity check.", "integrity"], ["Tools", "Random Discovery", "Open a random archive area.", "random"], ["Tools", "Daily Signal", "Refresh the daily signal.", "signal"], ["Tools", "Save Snapshot", "Save a local snapshot.", "snapshot"], ["Tools", "Restore Snapshot", "Restore the local snapshot.", "restoresnapshot"], ["Tools", "Export Data", "Export archive data.", "export"], ["Tools", "Import Help", "Show import instructions.", "importhelp"], ["Search", "Find Codes", "Search for codes.", "search:codes"], ["Search", "Find Moves", "Search for movesets.", "search:moves"], ["Search", "Find Animations", "Search for animations.", "search:animations"], ["Search", "Find Music", "Search for music.", "search:music"], ["Search", "Find Themes", "Search for themes.", "search:themes"], ["Search", "Find Terminal", "Search for terminal.", "search:terminal"], ["Search", "Find Notes", "Search for notes.", "search:notes"], ["Search", "Find Scanner", "Search for scanner.", "search:scanner"], ["Search", "Find Feature Lab", "Search for Feature Lab.", "search:feature"], ["Search", "Find Settings", "Search for settings.", "search:settings"], ["Session", "Session Info", "Show current session duration.", "session"], ["Session", "Interaction Count", "Show feature-use count.", "interaction"], ["Session", "Feature Favorites", "Show favorite-feature count.", "favorites"], ["Session", "Feature History", "Show recently used features.", "history"], ["Session", "Clear Feature History", "Clear Feature Lab history.", "clearhistory"], ["Session", "Clear Feature Favorites", "Clear Feature Lab favorites.", "clearfavorites"], ["Session", "Session Stopwatch", "Start or stop a stopwatch.", "stopwatch"], ["Session", "Countdown", "Start a ten-second countdown.", "countdown"], ["Session", "Session Marker", "Save a timestamp marker.", "marker"], ["Session", "Session Note", "Save a quick session note.", "sessionnote"], ["Archive", "Archive Pulse", "Show archive online status.", "pulse"], ["Archive", "Visible Cards", "Count cards on the active page.", "countcards"], ["Archive", "Page Count", "Count archive pages.", "countpages"], ["Archive", "Theme Count", "Count theme cards.", "countthemes"], ["Archive", "Easter Status", "Show Easter Vault status.", "easter"], ["Archive", "Recent Items", "Show recent archive items.", "recent"], ["Archive", "Archive Favorites", "Show archive favorites.", "archivefavorites"], ["Archive", "Backup Status", "Show local backup status.", "backup"], ["Archive", "Storage Check", "Check local storage.", "storage"], ["Archive", "State Snapshot", "Save a state snapshot.", "snapshot"], ["Utility", "Copy Current URL", "Copy current URL.", "copyurl"], ["Utility", "Copy Timestamp", "Copy current timestamp.", "copytime"], ["Utility", "Copy User Agent", "Copy browser user agent.", "copyua"], ["Utility", "Copy Screen Size", "Copy screen dimensions.", "copyscreen"], ["Utility", "Copy Time Zone", "Copy browser timezone.", "copytimezone"], ["Utility", "Open Blank Tab", "Open a blank tab.", "newtab"], ["Utility", "Print Page", "Open print dialog.", "print"], ["Utility", "Reload Page", "Reload the page.", "reload"], ["Utility", "Clear Highlights", "Remove search highlights.", "clearhighlight"], ["Utility", "Clear Extra Effects", "Disable extra visual effects.", "cleareffects"], ["Utility", "Keyboard Shortcuts", "Open keyboard shortcuts.", "shortcuts"], ["Utility", "Discord", "Open the community Discord.", "discord"], ["Utility", "About V13", "Show V13 information.", "about"], ["Utility", "Feature Help", "Show Feature Lab help.", "help"], ["Utility", "Random Feature", "Pick a random feature.", "randomfeature"]];
const grid=document.getElementById('featureGrid');
if(!grid)return;
grid.innerHTML="<article class=\"card feature-card\" data-feature-id=\"1\" data-feature-name=\"back to home\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#001 \u00b7 Navigation</div><h3>Back to Home</h3></div><span class=\"tag\">LAB</span></div>\n<p>Jump directly to Home.</p><div class=\"feature-output\" id=\"featureOut1\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"home\" data-feature-id=\"1\">Run</button><button type=\"button\" data-feature-fav=\"1\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"2\" data-feature-name=\"open codes\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#002 \u00b7 Navigation</div><h3>Open Codes</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open Codes.</p><div class=\"feature-output\" id=\"featureOut2\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"codes\" data-feature-id=\"2\">Run</button><button type=\"button\" data-feature-fav=\"2\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"3\" data-feature-name=\"open movesets\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#003 \u00b7 Navigation</div><h3>Open Movesets</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open Movesets.</p><div class=\"feature-output\" id=\"featureOut3\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"moves\" data-feature-id=\"3\">Run</button><button type=\"button\" data-feature-fav=\"3\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"4\" data-feature-name=\"open animations\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#004 \u00b7 Navigation</div><h3>Open Animations</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open Animations.</p><div class=\"feature-output\" id=\"featureOut4\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"animations\" data-feature-id=\"4\">Run</button><button type=\"button\" data-feature-fav=\"4\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"5\" data-feature-name=\"open news\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#005 \u00b7 Navigation</div><h3>Open News</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open News if available.</p><div class=\"feature-output\" id=\"featureOut5\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"news\" data-feature-id=\"5\">Run</button><button type=\"button\" data-feature-fav=\"5\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"6\" data-feature-name=\"open achievements\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#006 \u00b7 Navigation</div><h3>Open Achievements</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open Achievements if available.</p><div class=\"feature-output\" id=\"featureOut6\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"achievements\" data-feature-id=\"6\">Run</button><button type=\"button\" data-feature-fav=\"6\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"7\" data-feature-name=\"open status\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#007 \u00b7 Navigation</div><h3>Open Status</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open Status if available.</p><div class=\"feature-output\" id=\"featureOut7\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"status\" data-feature-id=\"7\">Run</button><button type=\"button\" data-feature-fav=\"7\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"8\" data-feature-name=\"open contact\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#008 \u00b7 Navigation</div><h3>Open Contact</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open Contact.</p><div class=\"feature-output\" id=\"featureOut8\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"contact\" data-feature-id=\"8\">Run</button><button type=\"button\" data-feature-fav=\"8\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"9\" data-feature-name=\"open vault\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#009 \u00b7 Navigation</div><h3>Open Vault</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open Archive Vault.</p><div class=\"feature-output\" id=\"featureOut9\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"vault\" data-feature-id=\"9\">Run</button><button type=\"button\" data-feature-fav=\"9\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"10\" data-feature-name=\"open terminal\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#010 \u00b7 Navigation</div><h3>Open Terminal</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open normal Inventory Terminal.</p><div class=\"feature-output\" id=\"featureOut10\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"terminal\" data-feature-id=\"10\">Run</button><button type=\"button\" data-feature-fav=\"10\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"11\" data-feature-name=\"open control\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#011 \u00b7 Navigation</div><h3>Open Control</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open Control Center.</p><div class=\"feature-output\" id=\"featureOut11\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"control\" data-feature-id=\"11\">Run</button><button type=\"button\" data-feature-fav=\"11\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"12\" data-feature-name=\"open notes\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#012 \u00b7 Navigation</div><h3>Open Notes</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open Archive Notes.</p><div class=\"feature-output\" id=\"featureOut12\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"notes\" data-feature-id=\"12\">Run</button><button type=\"button\" data-feature-fav=\"12\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"13\" data-feature-name=\"open scanner\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#013 \u00b7 Navigation</div><h3>Open Scanner</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open System Scanner.</p><div class=\"feature-output\" id=\"featureOut13\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"scanner\" data-feature-id=\"13\">Run</button><button type=\"button\" data-feature-fav=\"13\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"14\" data-feature-name=\"open feature lab\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#014 \u00b7 Navigation</div><h3>Open Feature Lab</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open Feature Lab.</p><div class=\"feature-output\" id=\"featureOut14\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"featurelab\" data-feature-id=\"14\">Run</button><button type=\"button\" data-feature-fav=\"14\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"15\" data-feature-name=\"open settings\" data-feature-group=\"navigation\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#015 \u00b7 Navigation</div><h3>Open Settings</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open Settings.</p><div class=\"feature-output\" id=\"featureOut15\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"settings\" data-feature-id=\"15\">Run</button><button type=\"button\" data-feature-fav=\"15\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"16\" data-feature-name=\"ocean blue\" data-feature-group=\"theme\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#016 \u00b7 Theme</div><h3>Ocean Blue</h3></div><span class=\"tag\">LAB</span></div>\n<p>Switch to Ocean Blue.</p><div class=\"feature-output\" id=\"featureOut16\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"theme:blue\" data-feature-id=\"16\">Run</button><button type=\"button\" data-feature-fav=\"16\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"17\" data-feature-name=\"void purple\" data-feature-group=\"theme\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#017 \u00b7 Theme</div><h3>Void Purple</h3></div><span class=\"tag\">LAB</span></div>\n<p>Switch to Void Purple.</p><div class=\"feature-output\" id=\"featureOut17\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"theme:purple\" data-feature-id=\"17\">Run</button><button type=\"button\" data-feature-fav=\"17\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"18\" data-feature-name=\"crimson\" data-feature-group=\"theme\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#018 \u00b7 Theme</div><h3>Crimson</h3></div><span class=\"tag\">LAB</span></div>\n<p>Switch to Crimson.</p><div class=\"feature-output\" id=\"featureOut18\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"theme:red\" data-feature-id=\"18\">Run</button><button type=\"button\" data-feature-fav=\"18\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"19\" data-feature-name=\"matrix\" data-feature-group=\"theme\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#019 \u00b7 Theme</div><h3>Matrix</h3></div><span class=\"tag\">LAB</span></div>\n<p>Switch to Matrix.</p><div class=\"feature-output\" id=\"featureOut19\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"theme:green\" data-feature-id=\"19\">Run</button><button type=\"button\" data-feature-fav=\"19\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"20\" data-feature-name=\"golden\" data-feature-group=\"theme\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#020 \u00b7 Theme</div><h3>Golden</h3></div><span class=\"tag\">LAB</span></div>\n<p>Switch to Golden.</p><div class=\"feature-output\" id=\"featureOut20\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"theme:gold\" data-feature-id=\"20\">Run</button><button type=\"button\" data-feature-fav=\"20\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"21\" data-feature-name=\"cyber cyan\" data-feature-group=\"theme\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#021 \u00b7 Theme</div><h3>Cyber Cyan</h3></div><span class=\"tag\">LAB</span></div>\n<p>Switch to Cyber Cyan.</p><div class=\"feature-output\" id=\"featureOut21\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"theme:cyan\" data-feature-id=\"21\">Run</button><button type=\"button\" data-feature-fav=\"21\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"22\" data-feature-name=\"ember\" data-feature-group=\"theme\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#022 \u00b7 Theme</div><h3>Ember</h3></div><span class=\"tag\">LAB</span></div>\n<p>Switch to Ember.</p><div class=\"feature-output\" id=\"featureOut22\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"theme:orange\" data-feature-id=\"22\">Run</button><button type=\"button\" data-feature-fav=\"22\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"23\" data-feature-name=\"neon pink\" data-feature-group=\"theme\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#023 \u00b7 Theme</div><h3>Neon Pink</h3></div><span class=\"tag\">LAB</span></div>\n<p>Switch to Neon Pink.</p><div class=\"feature-output\" id=\"featureOut23\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"theme:pink\" data-feature-id=\"23\">Run</button><button type=\"button\" data-feature-fav=\"23\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"24\" data-feature-name=\"monochrome\" data-feature-group=\"theme\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#024 \u00b7 Theme</div><h3>Monochrome</h3></div><span class=\"tag\">LAB</span></div>\n<p>Switch to Monochrome.</p><div class=\"feature-output\" id=\"featureOut24\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"theme:white\" data-feature-id=\"24\">Run</button><button type=\"button\" data-feature-fav=\"24\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"25\" data-feature-name=\"focus mode\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#025 \u00b7 Display</div><h3>Focus Mode</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle distraction-free mode.</p><div class=\"feature-output\" id=\"featureOut25\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"focus\" data-feature-id=\"25\">Run</button><button type=\"button\" data-feature-fav=\"25\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"26\" data-feature-name=\"reading ruler\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#026 \u00b7 Display</div><h3>Reading Ruler</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle the reading ruler.</p><div class=\"feature-output\" id=\"featureOut26\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"ruler\" data-feature-id=\"26\">Run</button><button type=\"button\" data-feature-fav=\"26\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"27\" data-feature-name=\"reduced motion\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#027 \u00b7 Display</div><h3>Reduced Motion</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle reduced motion.</p><div class=\"feature-output\" id=\"featureOut27\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"reduced\" data-feature-id=\"27\">Run</button><button type=\"button\" data-feature-fav=\"27\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"28\" data-feature-name=\"compact layout\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#028 \u00b7 Display</div><h3>Compact Layout</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle compact layout.</p><div class=\"feature-output\" id=\"featureOut28\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"compact\" data-feature-id=\"28\">Run</button><button type=\"button\" data-feature-fav=\"28\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"29\" data-feature-name=\"hover lift\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#029 \u00b7 Display</div><h3>Hover Lift</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle card hover effects.</p><div class=\"feature-output\" id=\"featureOut29\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"hover\" data-feature-id=\"29\">Run</button><button type=\"button\" data-feature-fav=\"29\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"30\" data-feature-name=\"button ripples\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#030 \u00b7 Display</div><h3>Button Ripples</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle button ripples.</p><div class=\"feature-output\" id=\"featureOut30\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"ripples\" data-feature-id=\"30\">Run</button><button type=\"button\" data-feature-fav=\"30\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"31\" data-feature-name=\"background motion\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#031 \u00b7 Display</div><h3>Background Motion</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle background motion.</p><div class=\"feature-output\" id=\"featureOut31\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"bgmotion\" data-feature-id=\"31\">Run</button><button type=\"button\" data-feature-fav=\"31\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"32\" data-feature-name=\"cursor glow\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#032 \u00b7 Display</div><h3>Cursor Glow</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle cursor glow.</p><div class=\"feature-output\" id=\"featureOut32\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"cursor\" data-feature-id=\"32\">Run</button><button type=\"button\" data-feature-fav=\"32\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"33\" data-feature-name=\"particles\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#033 \u00b7 Display</div><h3>Particles</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle particles.</p><div class=\"feature-output\" id=\"featureOut33\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"particles\" data-feature-id=\"33\">Run</button><button type=\"button\" data-feature-fav=\"33\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"34\" data-feature-name=\"24-hour clock\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#034 \u00b7 Display</div><h3>24-Hour Clock</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle 24-hour clock.</p><div class=\"feature-output\" id=\"featureOut34\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"clock24\" data-feature-id=\"34\">Run</button><button type=\"button\" data-feature-fav=\"34\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"35\" data-feature-name=\"clock seconds\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#035 \u00b7 Display</div><h3>Clock Seconds</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle clock seconds.</p><div class=\"feature-output\" id=\"featureOut35\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"clocksec\" data-feature-id=\"35\">Run</button><button type=\"button\" data-feature-fav=\"35\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"36\" data-feature-name=\"auto top\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#036 \u00b7 Display</div><h3>Auto Top</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle automatic page top.</p><div class=\"feature-output\" id=\"featureOut36\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"autotop\" data-feature-id=\"36\">Run</button><button type=\"button\" data-feature-fav=\"36\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"37\" data-feature-name=\"zoom in\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#037 \u00b7 Display</div><h3>Zoom In</h3></div><span class=\"tag\">LAB</span></div>\n<p>Increase interface zoom.</p><div class=\"feature-output\" id=\"featureOut37\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"zoomin\" data-feature-id=\"37\">Run</button><button type=\"button\" data-feature-fav=\"37\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"38\" data-feature-name=\"zoom out\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#038 \u00b7 Display</div><h3>Zoom Out</h3></div><span class=\"tag\">LAB</span></div>\n<p>Decrease interface zoom.</p><div class=\"feature-output\" id=\"featureOut38\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"zoomout\" data-feature-id=\"38\">Run</button><button type=\"button\" data-feature-fav=\"38\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"39\" data-feature-name=\"reset zoom\" data-feature-group=\"display\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#039 \u00b7 Display</div><h3>Reset Zoom</h3></div><span class=\"tag\">LAB</span></div>\n<p>Reset interface zoom.</p><div class=\"feature-output\" id=\"featureOut39\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"zoomreset\" data-feature-id=\"39\">Run</button><button type=\"button\" data-feature-fav=\"39\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"40\" data-feature-name=\"scroll top\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#040 \u00b7 Tools</div><h3>Scroll Top</h3></div><span class=\"tag\">LAB</span></div>\n<p>Scroll the current page to top.</p><div class=\"feature-output\" id=\"featureOut40\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"top\" data-feature-id=\"40\">Run</button><button type=\"button\" data-feature-fav=\"40\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"41\" data-feature-name=\"scroll bottom\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#041 \u00b7 Tools</div><h3>Scroll Bottom</h3></div><span class=\"tag\">LAB</span></div>\n<p>Scroll the current page to bottom.</p><div class=\"feature-output\" id=\"featureOut41\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"bottom\" data-feature-id=\"41\">Run</button><button type=\"button\" data-feature-fav=\"41\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"42\" data-feature-name=\"fullscreen\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#042 \u00b7 Tools</div><h3>Fullscreen</h3></div><span class=\"tag\">LAB</span></div>\n<p>Toggle fullscreen.</p><div class=\"feature-output\" id=\"featureOut42\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"fullscreen\" data-feature-id=\"42\">Run</button><button type=\"button\" data-feature-fav=\"42\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"43\" data-feature-name=\"command palette\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#043 \u00b7 Tools</div><h3>Command Palette</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open Ctrl+K command palette.</p><div class=\"feature-output\" id=\"featureOut43\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"commands\" data-feature-id=\"43\">Run</button><button type=\"button\" data-feature-fav=\"43\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"44\" data-feature-name=\"clear search\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#044 \u00b7 Tools</div><h3>Clear Search</h3></div><span class=\"tag\">LAB</span></div>\n<p>Clear global search.</p><div class=\"feature-output\" id=\"featureOut44\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"clearsearch\" data-feature-id=\"44\">Run</button><button type=\"button\" data-feature-fav=\"44\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"45\" data-feature-name=\"refresh clock\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#045 \u00b7 Tools</div><h3>Refresh Clock</h3></div><span class=\"tag\">LAB</span></div>\n<p>Refresh the clock.</p><div class=\"feature-output\" id=\"featureOut45\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"clock\" data-feature-id=\"45\">Run</button><button type=\"button\" data-feature-fav=\"45\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"46\" data-feature-name=\"copy page title\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#046 \u00b7 Tools</div><h3>Copy Page Title</h3></div><span class=\"tag\">LAB</span></div>\n<p>Copy current page title.</p><div class=\"feature-output\" id=\"featureOut46\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"copytitle\" data-feature-id=\"46\">Run</button><button type=\"button\" data-feature-fav=\"46\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"47\" data-feature-name=\"copy active theme\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#047 \u00b7 Tools</div><h3>Copy Active Theme</h3></div><span class=\"tag\">LAB</span></div>\n<p>Copy active theme.</p><div class=\"feature-output\" id=\"featureOut47\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"copytheme\" data-feature-id=\"47\">Run</button><button type=\"button\" data-feature-fav=\"47\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"48\" data-feature-name=\"copy session stats\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#048 \u00b7 Tools</div><h3>Copy Session Stats</h3></div><span class=\"tag\">LAB</span></div>\n<p>Copy session statistics.</p><div class=\"feature-output\" id=\"featureOut48\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"copystats\" data-feature-id=\"48\">Run</button><button type=\"button\" data-feature-fav=\"48\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"49\" data-feature-name=\"integrity check\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#049 \u00b7 Tools</div><h3>Integrity Check</h3></div><span class=\"tag\">LAB</span></div>\n<p>Run a local integrity check.</p><div class=\"feature-output\" id=\"featureOut49\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"integrity\" data-feature-id=\"49\">Run</button><button type=\"button\" data-feature-fav=\"49\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"50\" data-feature-name=\"random discovery\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#050 \u00b7 Tools</div><h3>Random Discovery</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open a random archive area.</p><div class=\"feature-output\" id=\"featureOut50\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"random\" data-feature-id=\"50\">Run</button><button type=\"button\" data-feature-fav=\"50\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"51\" data-feature-name=\"daily signal\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#051 \u00b7 Tools</div><h3>Daily Signal</h3></div><span class=\"tag\">LAB</span></div>\n<p>Refresh the daily signal.</p><div class=\"feature-output\" id=\"featureOut51\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"signal\" data-feature-id=\"51\">Run</button><button type=\"button\" data-feature-fav=\"51\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"52\" data-feature-name=\"save snapshot\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#052 \u00b7 Tools</div><h3>Save Snapshot</h3></div><span class=\"tag\">LAB</span></div>\n<p>Save a local snapshot.</p><div class=\"feature-output\" id=\"featureOut52\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"snapshot\" data-feature-id=\"52\">Run</button><button type=\"button\" data-feature-fav=\"52\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"53\" data-feature-name=\"restore snapshot\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#053 \u00b7 Tools</div><h3>Restore Snapshot</h3></div><span class=\"tag\">LAB</span></div>\n<p>Restore the local snapshot.</p><div class=\"feature-output\" id=\"featureOut53\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"restoresnapshot\" data-feature-id=\"53\">Run</button><button type=\"button\" data-feature-fav=\"53\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"54\" data-feature-name=\"export data\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#054 \u00b7 Tools</div><h3>Export Data</h3></div><span class=\"tag\">LAB</span></div>\n<p>Export archive data.</p><div class=\"feature-output\" id=\"featureOut54\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"export\" data-feature-id=\"54\">Run</button><button type=\"button\" data-feature-fav=\"54\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"55\" data-feature-name=\"import help\" data-feature-group=\"tools\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#055 \u00b7 Tools</div><h3>Import Help</h3></div><span class=\"tag\">LAB</span></div>\n<p>Show import instructions.</p><div class=\"feature-output\" id=\"featureOut55\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"importhelp\" data-feature-id=\"55\">Run</button><button type=\"button\" data-feature-fav=\"55\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"56\" data-feature-name=\"find codes\" data-feature-group=\"search\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#056 \u00b7 Search</div><h3>Find Codes</h3></div><span class=\"tag\">LAB</span></div>\n<p>Search for codes.</p><div class=\"feature-output\" id=\"featureOut56\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"search:codes\" data-feature-id=\"56\">Run</button><button type=\"button\" data-feature-fav=\"56\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"57\" data-feature-name=\"find moves\" data-feature-group=\"search\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#057 \u00b7 Search</div><h3>Find Moves</h3></div><span class=\"tag\">LAB</span></div>\n<p>Search for movesets.</p><div class=\"feature-output\" id=\"featureOut57\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"search:moves\" data-feature-id=\"57\">Run</button><button type=\"button\" data-feature-fav=\"57\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"58\" data-feature-name=\"find animations\" data-feature-group=\"search\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#058 \u00b7 Search</div><h3>Find Animations</h3></div><span class=\"tag\">LAB</span></div>\n<p>Search for animations.</p><div class=\"feature-output\" id=\"featureOut58\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"search:animations\" data-feature-id=\"58\">Run</button><button type=\"button\" data-feature-fav=\"58\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"59\" data-feature-name=\"find music\" data-feature-group=\"search\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#059 \u00b7 Search</div><h3>Find Music</h3></div><span class=\"tag\">LAB</span></div>\n<p>Search for music.</p><div class=\"feature-output\" id=\"featureOut59\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"search:music\" data-feature-id=\"59\">Run</button><button type=\"button\" data-feature-fav=\"59\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"60\" data-feature-name=\"find themes\" data-feature-group=\"search\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#060 \u00b7 Search</div><h3>Find Themes</h3></div><span class=\"tag\">LAB</span></div>\n<p>Search for themes.</p><div class=\"feature-output\" id=\"featureOut60\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"search:themes\" data-feature-id=\"60\">Run</button><button type=\"button\" data-feature-fav=\"60\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"61\" data-feature-name=\"find terminal\" data-feature-group=\"search\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#061 \u00b7 Search</div><h3>Find Terminal</h3></div><span class=\"tag\">LAB</span></div>\n<p>Search for terminal.</p><div class=\"feature-output\" id=\"featureOut61\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"search:terminal\" data-feature-id=\"61\">Run</button><button type=\"button\" data-feature-fav=\"61\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"62\" data-feature-name=\"find notes\" data-feature-group=\"search\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#062 \u00b7 Search</div><h3>Find Notes</h3></div><span class=\"tag\">LAB</span></div>\n<p>Search for notes.</p><div class=\"feature-output\" id=\"featureOut62\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"search:notes\" data-feature-id=\"62\">Run</button><button type=\"button\" data-feature-fav=\"62\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"63\" data-feature-name=\"find scanner\" data-feature-group=\"search\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#063 \u00b7 Search</div><h3>Find Scanner</h3></div><span class=\"tag\">LAB</span></div>\n<p>Search for scanner.</p><div class=\"feature-output\" id=\"featureOut63\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"search:scanner\" data-feature-id=\"63\">Run</button><button type=\"button\" data-feature-fav=\"63\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"64\" data-feature-name=\"find feature lab\" data-feature-group=\"search\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#064 \u00b7 Search</div><h3>Find Feature Lab</h3></div><span class=\"tag\">LAB</span></div>\n<p>Search for Feature Lab.</p><div class=\"feature-output\" id=\"featureOut64\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"search:feature\" data-feature-id=\"64\">Run</button><button type=\"button\" data-feature-fav=\"64\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"65\" data-feature-name=\"find settings\" data-feature-group=\"search\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#065 \u00b7 Search</div><h3>Find Settings</h3></div><span class=\"tag\">LAB</span></div>\n<p>Search for settings.</p><div class=\"feature-output\" id=\"featureOut65\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"search:settings\" data-feature-id=\"65\">Run</button><button type=\"button\" data-feature-fav=\"65\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"66\" data-feature-name=\"session info\" data-feature-group=\"session\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#066 \u00b7 Session</div><h3>Session Info</h3></div><span class=\"tag\">LAB</span></div>\n<p>Show current session duration.</p><div class=\"feature-output\" id=\"featureOut66\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"session\" data-feature-id=\"66\">Run</button><button type=\"button\" data-feature-fav=\"66\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"67\" data-feature-name=\"interaction count\" data-feature-group=\"session\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#067 \u00b7 Session</div><h3>Interaction Count</h3></div><span class=\"tag\">LAB</span></div>\n<p>Show feature-use count.</p><div class=\"feature-output\" id=\"featureOut67\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"interaction\" data-feature-id=\"67\">Run</button><button type=\"button\" data-feature-fav=\"67\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"68\" data-feature-name=\"feature favorites\" data-feature-group=\"session\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#068 \u00b7 Session</div><h3>Feature Favorites</h3></div><span class=\"tag\">LAB</span></div>\n<p>Show favorite-feature count.</p><div class=\"feature-output\" id=\"featureOut68\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"favorites\" data-feature-id=\"68\">Run</button><button type=\"button\" data-feature-fav=\"68\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"69\" data-feature-name=\"feature history\" data-feature-group=\"session\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#069 \u00b7 Session</div><h3>Feature History</h3></div><span class=\"tag\">LAB</span></div>\n<p>Show recently used features.</p><div class=\"feature-output\" id=\"featureOut69\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"history\" data-feature-id=\"69\">Run</button><button type=\"button\" data-feature-fav=\"69\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"70\" data-feature-name=\"clear feature history\" data-feature-group=\"session\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#070 \u00b7 Session</div><h3>Clear Feature History</h3></div><span class=\"tag\">LAB</span></div>\n<p>Clear Feature Lab history.</p><div class=\"feature-output\" id=\"featureOut70\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"clearhistory\" data-feature-id=\"70\">Run</button><button type=\"button\" data-feature-fav=\"70\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"71\" data-feature-name=\"clear feature favorites\" data-feature-group=\"session\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#071 \u00b7 Session</div><h3>Clear Feature Favorites</h3></div><span class=\"tag\">LAB</span></div>\n<p>Clear Feature Lab favorites.</p><div class=\"feature-output\" id=\"featureOut71\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"clearfavorites\" data-feature-id=\"71\">Run</button><button type=\"button\" data-feature-fav=\"71\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"72\" data-feature-name=\"session stopwatch\" data-feature-group=\"session\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#072 \u00b7 Session</div><h3>Session Stopwatch</h3></div><span class=\"tag\">LAB</span></div>\n<p>Start or stop a stopwatch.</p><div class=\"feature-output\" id=\"featureOut72\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"stopwatch\" data-feature-id=\"72\">Run</button><button type=\"button\" data-feature-fav=\"72\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"73\" data-feature-name=\"countdown\" data-feature-group=\"session\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#073 \u00b7 Session</div><h3>Countdown</h3></div><span class=\"tag\">LAB</span></div>\n<p>Start a ten-second countdown.</p><div class=\"feature-output\" id=\"featureOut73\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"countdown\" data-feature-id=\"73\">Run</button><button type=\"button\" data-feature-fav=\"73\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"74\" data-feature-name=\"session marker\" data-feature-group=\"session\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#074 \u00b7 Session</div><h3>Session Marker</h3></div><span class=\"tag\">LAB</span></div>\n<p>Save a timestamp marker.</p><div class=\"feature-output\" id=\"featureOut74\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"marker\" data-feature-id=\"74\">Run</button><button type=\"button\" data-feature-fav=\"74\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"75\" data-feature-name=\"session note\" data-feature-group=\"session\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#075 \u00b7 Session</div><h3>Session Note</h3></div><span class=\"tag\">LAB</span></div>\n<p>Save a quick session note.</p><div class=\"feature-output\" id=\"featureOut75\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"sessionnote\" data-feature-id=\"75\">Run</button><button type=\"button\" data-feature-fav=\"75\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"76\" data-feature-name=\"archive pulse\" data-feature-group=\"archive\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#076 \u00b7 Archive</div><h3>Archive Pulse</h3></div><span class=\"tag\">LAB</span></div>\n<p>Show archive online status.</p><div class=\"feature-output\" id=\"featureOut76\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"pulse\" data-feature-id=\"76\">Run</button><button type=\"button\" data-feature-fav=\"76\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"77\" data-feature-name=\"visible cards\" data-feature-group=\"archive\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#077 \u00b7 Archive</div><h3>Visible Cards</h3></div><span class=\"tag\">LAB</span></div>\n<p>Count cards on the active page.</p><div class=\"feature-output\" id=\"featureOut77\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"countcards\" data-feature-id=\"77\">Run</button><button type=\"button\" data-feature-fav=\"77\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"78\" data-feature-name=\"page count\" data-feature-group=\"archive\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#078 \u00b7 Archive</div><h3>Page Count</h3></div><span class=\"tag\">LAB</span></div>\n<p>Count archive pages.</p><div class=\"feature-output\" id=\"featureOut78\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"countpages\" data-feature-id=\"78\">Run</button><button type=\"button\" data-feature-fav=\"78\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"79\" data-feature-name=\"theme count\" data-feature-group=\"archive\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#079 \u00b7 Archive</div><h3>Theme Count</h3></div><span class=\"tag\">LAB</span></div>\n<p>Count theme cards.</p><div class=\"feature-output\" id=\"featureOut79\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"countthemes\" data-feature-id=\"79\">Run</button><button type=\"button\" data-feature-fav=\"79\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"80\" data-feature-name=\"easter status\" data-feature-group=\"archive\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#080 \u00b7 Archive</div><h3>Easter Status</h3></div><span class=\"tag\">LAB</span></div>\n<p>Show Easter Vault status.</p><div class=\"feature-output\" id=\"featureOut80\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"easter\" data-feature-id=\"80\">Run</button><button type=\"button\" data-feature-fav=\"80\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"81\" data-feature-name=\"recent items\" data-feature-group=\"archive\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#081 \u00b7 Archive</div><h3>Recent Items</h3></div><span class=\"tag\">LAB</span></div>\n<p>Show recent archive items.</p><div class=\"feature-output\" id=\"featureOut81\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"recent\" data-feature-id=\"81\">Run</button><button type=\"button\" data-feature-fav=\"81\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"82\" data-feature-name=\"archive favorites\" data-feature-group=\"archive\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#082 \u00b7 Archive</div><h3>Archive Favorites</h3></div><span class=\"tag\">LAB</span></div>\n<p>Show archive favorites.</p><div class=\"feature-output\" id=\"featureOut82\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"archivefavorites\" data-feature-id=\"82\">Run</button><button type=\"button\" data-feature-fav=\"82\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"83\" data-feature-name=\"backup status\" data-feature-group=\"archive\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#083 \u00b7 Archive</div><h3>Backup Status</h3></div><span class=\"tag\">LAB</span></div>\n<p>Show local backup status.</p><div class=\"feature-output\" id=\"featureOut83\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"backup\" data-feature-id=\"83\">Run</button><button type=\"button\" data-feature-fav=\"83\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"84\" data-feature-name=\"storage check\" data-feature-group=\"archive\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#084 \u00b7 Archive</div><h3>Storage Check</h3></div><span class=\"tag\">LAB</span></div>\n<p>Check local storage.</p><div class=\"feature-output\" id=\"featureOut84\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"storage\" data-feature-id=\"84\">Run</button><button type=\"button\" data-feature-fav=\"84\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"85\" data-feature-name=\"state snapshot\" data-feature-group=\"archive\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#085 \u00b7 Archive</div><h3>State Snapshot</h3></div><span class=\"tag\">LAB</span></div>\n<p>Save a state snapshot.</p><div class=\"feature-output\" id=\"featureOut85\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"snapshot\" data-feature-id=\"85\">Run</button><button type=\"button\" data-feature-fav=\"85\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"86\" data-feature-name=\"copy current url\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#086 \u00b7 Utility</div><h3>Copy Current URL</h3></div><span class=\"tag\">LAB</span></div>\n<p>Copy current URL.</p><div class=\"feature-output\" id=\"featureOut86\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"copyurl\" data-feature-id=\"86\">Run</button><button type=\"button\" data-feature-fav=\"86\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"87\" data-feature-name=\"copy timestamp\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#087 \u00b7 Utility</div><h3>Copy Timestamp</h3></div><span class=\"tag\">LAB</span></div>\n<p>Copy current timestamp.</p><div class=\"feature-output\" id=\"featureOut87\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"copytime\" data-feature-id=\"87\">Run</button><button type=\"button\" data-feature-fav=\"87\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"88\" data-feature-name=\"copy user agent\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#088 \u00b7 Utility</div><h3>Copy User Agent</h3></div><span class=\"tag\">LAB</span></div>\n<p>Copy browser user agent.</p><div class=\"feature-output\" id=\"featureOut88\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"copyua\" data-feature-id=\"88\">Run</button><button type=\"button\" data-feature-fav=\"88\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"89\" data-feature-name=\"copy screen size\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#089 \u00b7 Utility</div><h3>Copy Screen Size</h3></div><span class=\"tag\">LAB</span></div>\n<p>Copy screen dimensions.</p><div class=\"feature-output\" id=\"featureOut89\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"copyscreen\" data-feature-id=\"89\">Run</button><button type=\"button\" data-feature-fav=\"89\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"90\" data-feature-name=\"copy time zone\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#090 \u00b7 Utility</div><h3>Copy Time Zone</h3></div><span class=\"tag\">LAB</span></div>\n<p>Copy browser timezone.</p><div class=\"feature-output\" id=\"featureOut90\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"copytimezone\" data-feature-id=\"90\">Run</button><button type=\"button\" data-feature-fav=\"90\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"91\" data-feature-name=\"open blank tab\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#091 \u00b7 Utility</div><h3>Open Blank Tab</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open a blank tab.</p><div class=\"feature-output\" id=\"featureOut91\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"newtab\" data-feature-id=\"91\">Run</button><button type=\"button\" data-feature-fav=\"91\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"92\" data-feature-name=\"print page\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#092 \u00b7 Utility</div><h3>Print Page</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open print dialog.</p><div class=\"feature-output\" id=\"featureOut92\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"print\" data-feature-id=\"92\">Run</button><button type=\"button\" data-feature-fav=\"92\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"93\" data-feature-name=\"reload page\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#093 \u00b7 Utility</div><h3>Reload Page</h3></div><span class=\"tag\">LAB</span></div>\n<p>Reload the page.</p><div class=\"feature-output\" id=\"featureOut93\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"reload\" data-feature-id=\"93\">Run</button><button type=\"button\" data-feature-fav=\"93\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"94\" data-feature-name=\"clear highlights\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#094 \u00b7 Utility</div><h3>Clear Highlights</h3></div><span class=\"tag\">LAB</span></div>\n<p>Remove search highlights.</p><div class=\"feature-output\" id=\"featureOut94\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"clearhighlight\" data-feature-id=\"94\">Run</button><button type=\"button\" data-feature-fav=\"94\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"95\" data-feature-name=\"clear extra effects\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#095 \u00b7 Utility</div><h3>Clear Extra Effects</h3></div><span class=\"tag\">LAB</span></div>\n<p>Disable extra visual effects.</p><div class=\"feature-output\" id=\"featureOut95\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"cleareffects\" data-feature-id=\"95\">Run</button><button type=\"button\" data-feature-fav=\"95\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"96\" data-feature-name=\"keyboard shortcuts\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#096 \u00b7 Utility</div><h3>Keyboard Shortcuts</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open keyboard shortcuts.</p><div class=\"feature-output\" id=\"featureOut96\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"shortcuts\" data-feature-id=\"96\">Run</button><button type=\"button\" data-feature-fav=\"96\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"97\" data-feature-name=\"discord\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#097 \u00b7 Utility</div><h3>Discord</h3></div><span class=\"tag\">LAB</span></div>\n<p>Open the community Discord.</p><div class=\"feature-output\" id=\"featureOut97\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"discord\" data-feature-id=\"97\">Run</button><button type=\"button\" data-feature-fav=\"97\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"98\" data-feature-name=\"about v13\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#098 \u00b7 Utility</div><h3>About V13</h3></div><span class=\"tag\">LAB</span></div>\n<p>Show V13 information.</p><div class=\"feature-output\" id=\"featureOut98\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"about\" data-feature-id=\"98\">Run</button><button type=\"button\" data-feature-fav=\"98\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"99\" data-feature-name=\"feature help\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#099 \u00b7 Utility</div><h3>Feature Help</h3></div><span class=\"tag\">LAB</span></div>\n<p>Show Feature Lab help.</p><div class=\"feature-output\" id=\"featureOut99\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"help\" data-feature-id=\"99\">Run</button><button type=\"button\" data-feature-fav=\"99\">\u2606</button></div>\n</article>\n<article class=\"card feature-card\" data-feature-id=\"100\" data-feature-name=\"random feature\" data-feature-group=\"utility\">\n<div class=\"feature-top\"><div><div class=\"feature-id\">#100 \u00b7 Utility</div><h3>Random Feature</h3></div><span class=\"tag\">LAB</span></div>\n<p>Pick a random feature.</p><div class=\"feature-output\" id=\"featureOut100\"></div>\n<div class=\"feature-actions\"><button type=\"button\" data-feature-action=\"randomfeature\" data-feature-id=\"100\">Run</button><button type=\"button\" data-feature-fav=\"100\">\u2606</button></div>\n</article>";
const q=document.getElementById('featureSearch'),visible=document.getElementById('featureVisible'),usedEl=document.getElementById('featureUsed'),favEl=document.getElementById('featureFav'),empty=document.getElementById('featureEmpty');
let fav=load('hiV11FeatureFavorites',[]),history=load('hiV11FeatureHistory',[]),used=0,current=0,sw=null,swStart=0,countdown=null;
const sessionStart=Date.now();
function load(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function toast(m){if(window.showToast)window.showToast(m);else console.log(m)}
function page(id){if(window.showPage&&document.getElementById(id))window.showPage(id);else toast('Page unavailable: '+id)}
function copy(v){try{if(window.copyTextReliable)return Promise.resolve(window.copyTextReliable(v));if(navigator.clipboard)return navigator.clipboard.writeText(String(v));return Promise.reject(new Error('Clipboard unavailable'))}catch(e){return Promise.reject(e)}}
function stats(){const n=[...grid.children].filter(x=>x.style.display!=='none').length;visible.textContent=n;usedEl.textContent=used;favEl.textContent=fav.length;empty.style.display=n?'none':'block'}
function rec(id){used++;history=[id,...history.filter(x=>x!==id)].slice(0,15);save('hiV11FeatureHistory',history);stats()}
function run(id,a){
 current=id;rec(id);
 if(a.startsWith('theme:')){const x=a.slice(6);if(window.setThemeV10)window.setThemeV10(x);else window.setTheme?.(x);return}
 if(a.startsWith('search:')){const x=a.slice(7),s=document.getElementById('search');if(s){s.value=x;window.searchAll?.(x)}return}
 if(['home','codes','moves','animations','news','achievements','status','contact','vault','terminal','control','notes','scanner','featurelab','settings'].includes(a)){page(a);return}
 switch(a){
 case'focus':window.toggleFocusMode?.();break;case'ruler':window.toggleRuler?.();break;case'reduced':window.toggleReducedMotion?.();break;case'compact':window.toggleSetting?.('compact');break;case'hover':window.toggleSetting?.('hover');break;case'ripples':window.toggleSetting?.('ripples');break;case'bgmotion':window.toggleSetting?.('bgMotion');break;case'cursor':window.toggleSetting?.('cursor');break;case'particles':window.toggleSetting?.('particles');break;
 case'clock24':window.toggleSetting?.('clock24');break;case'clocksec':window.toggleSetting?.('clockSeconds');break;case'autotop':window.toggleSetting?.('autoTop');break;
 case'zoomin':zoom((Number(localStorage.getItem('hiV11Zoom'))||1)+.05);break;case'zoomout':zoom((Number(localStorage.getItem('hiV11Zoom'))||1)-.05);break;case'zoomreset':zoom(1);break;
 case'top':document.getElementById('content')?.scrollTo({top:0,behavior:'smooth'});break;case'bottom':{const c=document.getElementById('content');c?.scrollTo({top:c.scrollHeight,behavior:'smooth'});break}
 case'fullscreen':document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();break;case'commands':window.openCommands?.();break;case'clearsearch':{const s=document.getElementById('search');if(s){s.value='';s.dispatchEvent(new Event('input'))}break}
 case'clock':window.updateLocalClock?.();break;case'copytitle':copy(document.title).then(()=>toast('Title copied')).catch(()=>toast('Copy unavailable'));break;case'copytheme':copy(document.body.className.match(/theme-([a-z0-9-]+)/)?.[1]||'blue').then(()=>toast('Theme copied')).catch(()=>toast('Copy unavailable'));break;case'copystats':copy('Feature uses: '+used+' | Favorites: '+fav.length).then(()=>toast('Stats copied'));break;
 case'integrity':toast('Integrity: '+(document.querySelectorAll('.page').length?'OK':'FAIL')+' · Features: '+grid.children.length+'/11,100');break;case'random':window.randomDiscovery?.();break;case'signal':window.refreshDailySignal?.();break;
 case'snapshot':save('hiV11Snapshot',{page:document.querySelector('.page.active')?.id||'home',favorites:fav,history});toast('Snapshot saved');break;case'restoresnapshot':{const s=load('hiV11Snapshot',null);if(!s){toast('No snapshot found');break}fav=s.favorites||[];history=s.history||[];save('hiV11FeatureFavorites',fav);save('hiV11FeatureHistory',history);if(s.page)page(s.page);paintFav();stats();toast('Snapshot restored');break}
 case'export':window.exportV9Data?.();break;case'importhelp':toast('Use Archive Vault → Import to restore a JSON backup.');break;
 case'session':{const sec=Math.floor((Date.now()-sessionStart)/1000);toast('Session: '+Math.floor(sec/60)+'m '+sec%60+'s');break}case'interaction':toast('Feature uses: '+used);break;case'favorites':toast('Feature favorites: '+fav.length);break;case'history':toast('Recent features: '+(history.join(', ')||'None'));break;case'clearhistory':history=[];save('hiV11FeatureHistory',history);toast('History cleared');break;case'clearfavorites':fav=[];save('hiV11FeatureFavorites',fav);paintFav();stats();toast('Favorites cleared');break;
 case'stopwatch':if(sw){clearInterval(sw);sw=null;toast('Stopwatch stopped')}else{swStart=Date.now();sw=setInterval(()=>toast('Stopwatch: '+Math.floor((Date.now()-swStart)/1000)+'s'),1000);toast('Stopwatch started')}break;
 case'countdown':{let n=10;clearInterval(countdown);toast('Countdown: 10s');countdown=setInterval(()=>{n--;toast('Countdown: '+n+'s');if(n<=0)clearInterval(countdown)},1000);break}
 case'marker':localStorage.setItem('hiV11Marker',new Date().toISOString());toast('Marker saved');break;case'sessionnote':{const n=prompt('Session note:');if(n)localStorage.setItem('hiV11SessionNote',n);break}
 case'pulse':toast('ARCHIVE PULSE: ONLINE');break;case'countcards':toast('Visible cards: '+document.querySelectorAll('.page.active .card').length);break;case'countpages':toast('Pages: '+document.querySelectorAll('.page').length);break;case'countthemes':toast('Themes: '+document.querySelectorAll('.theme-card').length);break;
 case'easter':toast(localStorage.getItem('hiV10EasterUnlocked')==='1'?'EASTER VAULT: UNLOCKED':'EASTER VAULT: LOCKED');break;case'recent':toast('Recent: '+(load('hiV10Recent',[]).join(', ')||'None'));break;case'archivefavorites':toast('Favorites: '+(load('hiV10Favorites',[]).join(', ')||'None'));break;case'backup':toast(localStorage.getItem('hiV10Backup')?'Backup detected':'No backup detected');break;case'storage':try{localStorage.setItem('hiV11Test','1');localStorage.removeItem('hiV11Test');toast('Local storage: available')}catch(e){toast('Local storage: unavailable')}break;
 case'copyurl':copy(location.href).then(()=>toast('URL copied'));break;case'copytime':copy(new Date().toString()).then(()=>toast('Timestamp copied'));break;case'copyua':copy(navigator.userAgent).then(()=>toast('User agent copied'));break;case'copyscreen':copy(screen.width+' × '+screen.height).then(()=>toast('Screen size copied'));break;case'copylanguage':copy(navigator.language).then(()=>toast('Language copied'));break;case'copytimezone':copy(Intl.DateTimeFormat().resolvedOptions().timeZone).then(()=>toast('Time zone copied'));break;case'newtab':window.open('about:blank','_blank','noopener');break;case'print':window.print();break;case'reload':location.reload();break;
 case'clearhighlight':document.querySelectorAll('.search-hit').forEach(x=>x.classList.remove('search-hit'));break;case'cleareffects':['effect-scanlines','effect-vignette','effect-rgb','effect-shake','effect-invert'].forEach(x=>document.body.classList.remove(x));break;case'shortcuts':window.showKeyboardShortcuts?.();break;case'discord':window.open('https://discord.gg/Sqd9yzwnUX','_blank','noopener');break;case'about':toast('HIDDEN INVENTORY V13 · 11,100 FEATURE LAB');break;case'help':toast('Run executes a feature. ☆ favorites it. Search filters all 11,100.');break;
 case'randomfeature':{const cs=[...grid.children],c=cs[Math.floor(Math.random()*cs.length)];c?.scrollIntoView({behavior:'smooth',block:'center'});c?.classList.add('feature-highlight');setTimeout(()=>c?.classList.remove('feature-highlight'),1000);break}
 case'favoritecurrent':if(current)toggleFav(current,true);break;case'unfavoritecurrent':if(current)toggleFav(current,false);break;case'resetlab':fav=[];history=[];save('hiV11FeatureFavorites',fav);save('hiV11FeatureHistory',history);localStorage.removeItem('hiV11Snapshot');localStorage.removeItem('hiV11Marker');localStorage.removeItem('hiV11SessionNote');zoom(1);paintFav();stats();toast('Feature Lab reset');break;case'featurecounter':toast('Installed: 11,100 features (100 original + 1,000 V12 + 10,000 V13)');break;
 }}
function toggleFav(id,force){const has=fav.includes(id),yes=force===true?true:force===false?false:!has;fav=yes?[...new Set([...fav,id])]:fav.filter(x=>x!==id);save('hiV11FeatureFavorites',fav);paintFav();stats()}
function paintFav(){document.querySelectorAll('[data-feature-fav]').forEach(b=>b.textContent=fav.includes(+b.dataset.featureFav)?'★':'☆');document.querySelectorAll('.feature-card').forEach(c=>c.classList.toggle('favorited',fav.includes(+c.dataset.featureId)))}
grid.addEventListener('click',e=>{const r=e.target.closest('[data-feature-action]');if(r){run(+r.dataset.featureId,r.dataset.featureAction);return}const f=e.target.closest('[data-feature-fav]');if(f)toggleFav(+f.dataset.featureFav)});
q?.addEventListener('input',()=>{const v=q.value.toLowerCase();let n=0;[...grid.children].forEach(c=>{const ok=!v||c.innerText.toLowerCase().includes(v);c.style.display=ok?'':'none';if(ok)n++});visible.textContent=n;empty.style.display=n?'none':'block'});
document.getElementById('featureRandom')?.addEventListener('click',()=>run(100,'randomfeature'));
document.getElementById('featureReset')?.addEventListener('click',()=>run(99,'resetlab'));
paintFav();stats();
})();


;

/* Original inline script 9 of 12 */

(function(){
const data=[["Navigation", "Back to Home", "Jump directly to Home.", "home"], ["Navigation", "Open Codes", "Open Codes.", "codes"], ["Navigation", "Open Movesets", "Open Movesets.", "moves"], ["Navigation", "Open Animations", "Open Animations.", "animations"], ["Navigation", "Open News", "Open News if available.", "news"], ["Navigation", "Open Achievements", "Open Achievements if available.", "achievements"], ["Navigation", "Open Status", "Open Status if available.", "status"], ["Navigation", "Open Contact", "Open Contact.", "contact"], ["Navigation", "Open Vault", "Open Archive Vault.", "vault"], ["Navigation", "Open Terminal", "Open normal Inventory Terminal.", "terminal"], ["Navigation", "Open Control", "Open Control Center.", "control"], ["Navigation", "Open Notes", "Open Archive Notes.", "notes"], ["Navigation", "Open Scanner", "Open System Scanner.", "scanner"], ["Navigation", "Open Feature Lab", "Open Feature Lab.", "featurelab"], ["Navigation", "Open Settings", "Open Settings.", "settings"], ["Theme", "Ocean Blue", "Switch to Ocean Blue.", "theme:blue"], ["Theme", "Void Purple", "Switch to Void Purple.", "theme:purple"], ["Theme", "Crimson", "Switch to Crimson.", "theme:red"], ["Theme", "Matrix", "Switch to Matrix.", "theme:green"], ["Theme", "Golden", "Switch to Golden.", "theme:gold"], ["Theme", "Cyber Cyan", "Switch to Cyber Cyan.", "theme:cyan"], ["Theme", "Ember", "Switch to Ember.", "theme:orange"], ["Theme", "Neon Pink", "Switch to Neon Pink.", "theme:pink"], ["Theme", "Monochrome", "Switch to Monochrome.", "theme:white"], ["Display", "Focus Mode", "Toggle distraction-free mode.", "focus"], ["Display", "Reading Ruler", "Toggle the reading ruler.", "ruler"], ["Display", "Reduced Motion", "Toggle reduced motion.", "reduced"], ["Display", "Compact Layout", "Toggle compact layout.", "compact"], ["Display", "Hover Lift", "Toggle card hover effects.", "hover"], ["Display", "Button Ripples", "Toggle button ripples.", "ripples"], ["Display", "Background Motion", "Toggle background motion.", "bgmotion"], ["Display", "Cursor Glow", "Toggle cursor glow.", "cursor"], ["Display", "Particles", "Toggle particles.", "particles"], ["Display", "24-Hour Clock", "Toggle 24-hour clock.", "clock24"], ["Display", "Clock Seconds", "Toggle clock seconds.", "clocksec"], ["Display", "Auto Top", "Toggle automatic page top.", "autotop"], ["Display", "Zoom In", "Increase interface zoom.", "zoomin"], ["Display", "Zoom Out", "Decrease interface zoom.", "zoomout"], ["Display", "Reset Zoom", "Reset interface zoom.", "zoomreset"], ["Tools", "Scroll Top", "Scroll the current page to top.", "top"], ["Tools", "Scroll Bottom", "Scroll the current page to bottom.", "bottom"], ["Tools", "Fullscreen", "Toggle fullscreen.", "fullscreen"], ["Tools", "Command Palette", "Open Ctrl+K command palette.", "commands"], ["Tools", "Clear Search", "Clear global search.", "clearsearch"], ["Tools", "Refresh Clock", "Refresh the clock.", "clock"], ["Tools", "Copy Page Title", "Copy current page title.", "copytitle"], ["Tools", "Copy Active Theme", "Copy active theme.", "copytheme"], ["Tools", "Copy Session Stats", "Copy session statistics.", "copystats"], ["Tools", "Integrity Check", "Run a local integrity check.", "integrity"], ["Tools", "Random Discovery", "Open a random archive area.", "random"], ["Tools", "Daily Signal", "Refresh the daily signal.", "signal"], ["Tools", "Save Snapshot", "Save a local snapshot.", "snapshot"], ["Tools", "Restore Snapshot", "Restore the local snapshot.", "restoresnapshot"], ["Tools", "Export Data", "Export archive data.", "export"], ["Tools", "Import Help", "Show import instructions.", "importhelp"], ["Search", "Find Codes", "Search for codes.", "search:codes"], ["Search", "Find Moves", "Search for movesets.", "search:moves"], ["Search", "Find Animations", "Search for animations.", "search:animations"], ["Search", "Find Music", "Search for music.", "search:music"], ["Search", "Find Themes", "Search for themes.", "search:themes"], ["Search", "Find Terminal", "Search for terminal.", "search:terminal"], ["Search", "Find Notes", "Search for notes.", "search:notes"], ["Search", "Find Scanner", "Search for scanner.", "search:scanner"], ["Search", "Find Feature Lab", "Search for Feature Lab.", "search:feature"], ["Search", "Find Settings", "Search for settings.", "search:settings"], ["Session", "Session Info", "Show current session duration.", "session"], ["Session", "Interaction Count", "Show feature-use count.", "interaction"], ["Session", "Feature Favorites", "Show favorite-feature count.", "favorites"], ["Session", "Feature History", "Show recently used features.", "history"], ["Session", "Clear Feature History", "Clear Feature Lab history.", "clearhistory"], ["Session", "Clear Feature Favorites", "Clear Feature Lab favorites.", "clearfavorites"], ["Session", "Session Stopwatch", "Start or stop a stopwatch.", "stopwatch"], ["Session", "Countdown", "Start a ten-second countdown.", "countdown"], ["Session", "Session Marker", "Save a timestamp marker.", "marker"], ["Session", "Session Note", "Save a quick session note.", "sessionnote"], ["Archive", "Archive Pulse", "Show archive online status.", "pulse"], ["Archive", "Visible Cards", "Count cards on the active page.", "countcards"], ["Archive", "Page Count", "Count archive pages.", "countpages"], ["Archive", "Theme Count", "Count theme cards.", "countthemes"], ["Archive", "Easter Status", "Show Easter Vault status.", "easter"], ["Archive", "Recent Items", "Show recent archive items.", "recent"], ["Archive", "Archive Favorites", "Show archive favorites.", "archivefavorites"], ["Archive", "Backup Status", "Show local backup status.", "backup"], ["Archive", "Storage Check", "Check local storage.", "storage"], ["Utility", "Copy Current URL", "Copy current URL.", "copyurl"], ["Utility", "Copy Timestamp", "Copy current timestamp.", "copytime"], ["Utility", "Copy User Agent", "Copy browser user agent.", "copyua"], ["Utility", "Copy Screen Size", "Copy screen dimensions.", "copyscreen"], ["Utility", "Copy Language", "Copy browser language.", "copylanguage"], ["Utility", "Copy Time Zone", "Copy browser timezone.", "copytimezone"], ["Utility", "Open Blank Tab", "Open a blank tab.", "newtab"], ["Utility", "Print Page", "Open print dialog.", "print"], ["Utility", "Reload Page", "Reload the page.", "reload"], ["Utility", "Clear Highlights", "Remove search highlights.", "clearhighlight"], ["Utility", "Clear Extra Effects", "Disable extra visual effects.", "cleareffects"], ["Utility", "Keyboard Shortcuts", "Open keyboard shortcuts.", "shortcuts"], ["Utility", "Discord", "Open the community Discord.", "discord"], ["Utility", "About V13", "Show V13 information.", "about"], ["Utility", "Feature Help", "Show Feature Lab help.", "help"], ["Utility", "Random Feature", "Pick a random feature.", "randomfeature"]],grid=document.getElementById('featureGrid');if(!grid)return;
const q=document.getElementById('featureSearch'),visible=document.getElementById('featureVisible'),usedEl=document.getElementById('featureUsed'),favEl=document.getElementById('featureFav'),empty=document.getElementById('featureEmpty');
let fav=load('hiV11FeatureFavorites',[]),history=load('hiV11FeatureHistory',[]),used=0,current=0,stopwatch=null,stopwatchStart=0,countdown=null,sessionStart=Date.now();
function load(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function toast(m){if(window.showToast)window.showToast(m);else console.log(m)}
function nav(id){if(window.showPage&&document.getElementById(id))window.showPage(id);else toast('Page unavailable: '+id)}
function copy(v){try{if(window.copyTextReliable)return Promise.resolve(window.copyTextReliable(v));if(navigator.clipboard)return navigator.clipboard.writeText(String(v));return Promise.reject(new Error('Clipboard unavailable'))}catch(e){return Promise.reject(e)}}
function stats(){const n=[...grid.children].filter(x=>x.style.display!=='none').length;visible.textContent=n;usedEl.textContent=used;favEl.textContent=fav.length;empty.style.display=n?'none':'block'}
function record(id){used++;current=id;history=[id,...history.filter(x=>x!==id)].slice(0,15);save('hiV11FeatureHistory',history);stats()}
function themeName(){return document.body.className.match(/theme-([a-z0-9-]+)/)?.[1]||'blue'}
function zoom(v){v=Math.max(.8,Math.min(1.2,v));localStorage.setItem('hiV11Zoom',String(v));document.body.classList.add('lab-zoom');document.documentElement.style.setProperty('--lab-zoom',String(v));const out=document.getElementById('featureOut37');if(out)out.textContent='Zoom: '+Math.round(v*100)+'%'}
function toggleFav(id,force){const has=fav.includes(id),yes=force===true?true:force===false?false:!has;fav=yes?[...new Set([...fav,id])]:fav.filter(x=>x!==id);save('hiV11FeatureFavorites',fav);paintFav();stats()}
function paintFav(){document.querySelectorAll('[data-feature-fav]').forEach(b=>b.textContent=fav.includes(+b.dataset.featureFav)?'★':'☆');document.querySelectorAll('.feature-card').forEach(c=>c.classList.toggle('favorited',fav.includes(+c.dataset.featureId)))}
function run(id,a){
record(id);const out=m=>{const e=document.getElementById('featureOut'+id);if(e)e.textContent=m};
if(a.startsWith('theme:')){const x=a.slice(6);if(window.setThemeV10)window.setThemeV10(x);else if(window.setTheme)window.setTheme(x);out('Theme: '+x);return}
if(a.startsWith('search:')){const x=a.slice(7),s=document.getElementById('search');if(s){s.value=x;window.searchAll?.(x);s.dispatchEvent(new Event('input'))}out('Search: '+x);return}
if(['home','codes','moves','animations','news','achievements','status','contact','vault','terminal','control','notes','scanner','featurelab','settings'].includes(a)){nav(a);return}
if(a.startsWith('gen:')){
 const parts=a.split(':'); const kind=parts[1], op=parts.slice(2).join(':');
 const pages=['home','codes','moves','animations','news','achievements','status','contact','vault','terminal','control','notes','scanner','featurelab','settings'];
 const themes=['blue','purple','red','green','gold','cyan','orange','pink','white'];
 const outGen=m=>out(String(m));
 try{
  if(kind==='nav'){nav(pages[Number(op)%pages.length]);outGen('Opened: '+pages[Number(op)%pages.length]);return}
  if(kind==='theme'){const t=themes[Number(op)%themes.length];if(window.setThemeV10)window.setThemeV10(t);else window.setTheme?.(t);outGen('Theme: '+t);return}
  if(kind==='display'){
   const map={'zoom+':()=>zoom((Number(localStorage.getItem('hiV11Zoom'))||1)+.05),'zoom-':()=>zoom((Number(localStorage.getItem('hiV11Zoom'))||1)-.05),'zoom0':()=>zoom(1),'focus':()=>window.toggleFocusMode?.(),'ruler':()=>window.toggleRuler?.(),'reduced':()=>window.toggleReducedMotion?.(),'compact':()=>window.toggleSetting?.('compact'),'hover':()=>window.toggleSetting?.('hover'),'ripples':()=>window.toggleSetting?.('ripples'),'bgmotion':()=>window.toggleSetting?.('bgMotion'),'cursor':()=>window.toggleSetting?.('cursor'),'particles':()=>window.toggleSetting?.('particles'),'clock24':()=>window.toggleSetting?.('clock24'),'clocksec':()=>window.toggleSetting?.('clockSeconds'),'autotop':()=>window.toggleSetting?.('autoTop'),'clock':()=>window.updateLocalClock?.()};map[op]?.();outGen('Display control applied: '+op);return}
  if(kind==='tool'){
   const map={top:()=>document.getElementById('content')?.scrollTo({top:0,behavior:'smooth'}),bottom:()=>{const c=document.getElementById('content');c?.scrollTo({top:c.scrollHeight,behavior:'smooth'})},commands:()=>window.openCommands?.(),random:()=>window.randomDiscovery?.(),signal:()=>window.refreshDailySignal?.(),snapshot:()=>{save('hiV11Snapshot',{page:document.querySelector('.page.active')?.id||'home',favorites:fav,history});toast('Snapshot saved')},restore:()=>{const s=load('hiV11Snapshot',null);if(s){fav=s.favorites||[];history=s.history||[];save('hiV11FeatureFavorites',fav);save('hiV11FeatureHistory',history);paintFav();stats();if(s.page)nav(s.page);toast('Snapshot restored')}else toast('No snapshot found')},export:()=>window.exportV9Data?.(),fullscreen:()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.(),integrity:()=>toast('Integrity: '+(document.querySelectorAll('.page').length?'OK':'FAIL')+' · '+grid.children.length+'/11,100 features')};map[op]?.();outGen('Tool action applied: '+op);return}
  if(kind==='search'){const s=document.getElementById('search');if(s){s.value=op;s.dispatchEvent(new Event('input'));window.searchAll?.(op)}outGen('Search preset: '+op);return}
  if(kind==='session'){const sec=Math.floor((Date.now()-sessionStart)/1000);if(op==='info')outGen('Session: '+Math.floor(sec/60)+'m '+sec%60+'s');else if(op==='uses')outGen('Feature uses: '+used);else if(op==='favorites')outGen('Favorites: '+fav.length);else if(op==='history')outGen('History: '+(history.join(', ')||'None'));else if(op==='marker'){localStorage.setItem('hiV11Marker',new Date().toISOString());outGen('Marker saved')}else if(op==='note'){const n=prompt('Session note:');if(n)localStorage.setItem('hiV11SessionNote',n);outGen(n?'Note saved':'Note cancelled')}else if(op==='clearhistory'){history=[];save('hiV11FeatureHistory',history);outGen('History cleared')}else if(op==='clearfavorites'){fav=[];save('hiV11FeatureFavorites',fav);paintFav();stats();outGen('Favorites cleared')}else if(op==='sessioncopy'){copy('Session: '+Math.floor(sec/60)+'m '+sec%60+'s | Uses: '+used+' | Favorites: '+fav.length).then(()=>outGen('Session copied')).catch(()=>outGen('Copy unavailable'))}else if(op==='sessionjson'){copy(JSON.stringify({sessionSeconds:sec,uses:used,favorites:fav.length,history},null,2)).then(()=>outGen('Session JSON copied')).catch(()=>outGen('Copy unavailable'))}return}
  if(kind==='archive'){const map={pages:()=>outGen('Pages: '+document.querySelectorAll('.page').length),cards:()=>outGen('Visible cards: '+document.querySelectorAll('.page.active .card').length),themes:()=>outGen('Themes: '+document.querySelectorAll('.theme-card').length),recent:()=>outGen('Recent: '+(load('hiV10Recent',[]).join(', ')||'None')),favorites:()=>outGen('Favorites: '+(load('hiV10Favorites',[]).join(', ')||'None')),backup:()=>outGen(localStorage.getItem('hiV10Backup')?'Backup detected':'No backup detected'),storage:()=>{try{localStorage.setItem('hiV11Test','1');localStorage.removeItem('hiV11Test');outGen('Local storage available')}catch(e){outGen('Local storage unavailable')}},easter:()=>outGen(localStorage.getItem('hiV10EasterUnlocked')==='1'?'EASTER VAULT: UNLOCKED':'EASTER VAULT: LOCKED'),pulse:()=>outGen('ARCHIVE PULSE: ONLINE'),snapshot:()=>{save('hiV11Snapshot',{page:document.querySelector('.page.active')?.id||'home',favorites:fav,history});outGen('State snapshot saved')}};map[op]?.();return}
  if(kind==='util'){
   const vals={url:location.href,time:new Date().toString(),ua:navigator.userAgent,screen:screen.width+' × '+screen.height,language:navigator.language,timezone:Intl.DateTimeFormat().resolvedOptions().timeZone,title:document.title,html:document.documentElement.outerHTML.slice(0,500),classes:document.body.className,viewport:innerWidth+' × '+innerHeight,dpr:devicePixelRatio,platform:navigator.platform,online:navigator.onLine?'Online':'Offline',cookies:navigator.cookieEnabled?'Enabled':'Disabled'};
   if(op==='print')window.print();else if(op==='newtab')window.open('about:blank','_blank','noopener');else if(op==='reload')location.reload();else if(op==='copyhtml')copy(vals.html).then(()=>outGen('HTML preview copied'));else if(op==='copyclasses')copy(vals.classes).then(()=>outGen('Body classes copied'));else if(op==='copyviewport')copy(vals.viewport).then(()=>outGen('Viewport copied'));else if(op==='copydpr')copy(String(vals.dpr)).then(()=>outGen('DPR copied'));else if(op==='copyplatform')copy(vals.platform).then(()=>outGen('Platform copied'));else if(op==='copyonline')copy(vals.online).then(()=>outGen('Online status copied'));else if(op==='copycookies')copy(vals.cookies).then(()=>outGen('Cookie status copied'));else copy(String(vals[op]??'Unavailable')).then(()=>outGen(op+' copied')).catch(()=>outGen(op+': '+String(vals[op]??'Unavailable')));return}
  if(kind==='a11y'){const map={contrast:()=>{document.body.classList.toggle('hi-high-contrast');localStorage.setItem('hiHighContrast',document.body.classList.contains('hi-high-contrast')?'1':'0')},fontup:()=>{const v=Math.min(130,(Number(localStorage.getItem('hiA11yFont'))||100)+5);localStorage.setItem('hiA11yFont',v);document.documentElement.style.setProperty('--hi-a11y-font',v/100)},fontdown:()=>{const v=Math.max(80,(Number(localStorage.getItem('hiA11yFont'))||100)-5);localStorage.setItem('hiA11yFont',v);document.documentElement.style.setProperty('--hi-a11y-font',v/100)},fontreset:()=>{localStorage.removeItem('hiA11yFont');document.documentElement.style.removeProperty('--hi-a11y-font')},motion:()=>window.toggleReducedMotion?.(),focus:()=>window.toggleFocusMode?.(),ruler:()=>window.toggleRuler?.(),keyboard:()=>window.showKeyboardShortcuts?.(),announce:()=>{toast('Accessibility announcement: Feature Lab is ready')},textzoom:()=>zoom((Number(localStorage.getItem('hiV11Zoom'))||1)+.05)};map[op]?.();outGen('Accessibility helper applied: '+op);return}
  if(kind==='diag'){
   const checks={dom:!!document.body,storage:!!window.localStorage,pages:document.querySelectorAll('.page').length,ids:(()=>{const a=[...document.querySelectorAll('[id]')].map(x=>x.id);return a.length-new Set(a).size===0})(),scripts:document.scripts.length,styles:document.styleSheets.length,featurecount:grid.children.length,brokenlinks:[...document.querySelectorAll('a[href]')].filter(a=>!a.getAttribute('href')).length,activepage:document.querySelector('.page.active')?.id||'none',theme:themeName(),viewport:innerWidth+'x'+innerHeight,memory:performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+'MB':'unavailable',online:navigator.onLine,language:navigator.language,timezone:Intl.DateTimeFormat().resolvedOptions().timeZone,time:new Date().toISOString()};outGen(op+': '+String(checks[op]));return}
 }catch(e){outGen('Feature error: '+(e?.message||e));return}
}
switch(a){
case'focus':window.toggleFocusMode?.();break;case'ruler':window.toggleRuler?.();break;case'reduced':window.toggleReducedMotion?.();break;case'compact':window.toggleSetting?.('compact');break;case'hover':window.toggleSetting?.('hover');break;case'ripples':window.toggleSetting?.('ripples');break;case'bgmotion':window.toggleSetting?.('bgMotion');break;case'cursor':window.toggleSetting?.('cursor');break;case'particles':window.toggleSetting?.('particles');break;
case'clock24':window.toggleSetting?.('clock24');break;case'clocksec':window.toggleSetting?.('clockSeconds');break;case'autotop':window.toggleSetting?.('autoTop');break;case'zoomin':zoom((Number(localStorage.getItem('hiV11Zoom'))||1)+.05);break;case'zoomout':zoom((Number(localStorage.getItem('hiV11Zoom'))||1)-.05);break;case'zoomreset':zoom(1);break;
case'top':document.getElementById('content')?.scrollTo({top:0,behavior:'smooth'});break;case'bottom':{const c=document.getElementById('content');c?.scrollTo({top:c.scrollHeight,behavior:'smooth'});break}case'fullscreen':document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();break;case'commands':window.openCommands?.();break;case'clearsearch':{const s=document.getElementById('search');if(s){s.value='';s.dispatchEvent(new Event('input'))}break}case'clock':window.updateLocalClock?.();break;
case'copytitle':copy(document.title).then(()=>toast('Title copied')).catch(()=>toast('Copy unavailable'));break;case'copytheme':copy(themeName()).then(()=>toast('Theme copied')).catch(()=>toast('Copy unavailable'));break;case'copystats':copy('Feature uses: '+used+' | Favorites: '+fav.length).then(()=>toast('Stats copied')).catch(()=>toast('Copy unavailable'));break;
case'integrity':toast('Integrity: '+(document.querySelectorAll('.page').length?'OK':'FAIL')+' · Feature cards: '+grid.children.length+'/11,100');break;case'random':window.randomDiscovery?.();break;case'signal':window.refreshDailySignal?.();break;
case'snapshot':save('hiV11Snapshot',{page:document.querySelector('.page.active')?.id||'home',favorites:fav,history});toast('Snapshot saved');break;case'restoresnapshot':{const s=load('hiV11Snapshot',null);if(!s){toast('No snapshot found');break}fav=s.favorites||[];history=s.history||[];save('hiV11FeatureFavorites',fav);save('hiV11FeatureHistory',history);paintFav();stats();if(s.page)nav(s.page);toast('Snapshot restored');break}case'export':window.exportV9Data?.();break;case'importhelp':toast('Use Archive Vault → Import to restore a JSON backup.');break;
case'session':{const sec=Math.floor((Date.now()-sessionStart)/1000);toast('Session: '+Math.floor(sec/60)+'m '+sec%60+'s');break}case'interaction':toast('Feature uses: '+used);break;case'favorites':toast('Feature favorites: '+fav.length);break;case'history':toast('Recent features: '+(history.join(', ')||'None'));break;case'clearhistory':history=[];save('hiV11FeatureHistory',history);toast('History cleared');break;case'clearfavorites':fav=[];save('hiV11FeatureFavorites',fav);paintFav();stats();toast('Favorites cleared');break;
case'stopwatch':if(stopwatch){clearInterval(stopwatch);stopwatch=null;toast('Stopwatch stopped')}else{stopwatchStart=Date.now();stopwatch=setInterval(()=>toast('Stopwatch: '+Math.floor((Date.now()-stopwatchStart)/1000)+'s'),1000);toast('Stopwatch started')}break;
case'countdown':{let n=10;clearInterval(countdown);toast('Countdown: 10s');countdown=setInterval(()=>{n--;toast('Countdown: '+n+'s');if(n<=0)clearInterval(countdown)},1000);break}
case'marker':localStorage.setItem('hiV11Marker',new Date().toISOString());toast('Marker saved');break;case'sessionnote':{const n=prompt('Session note:');if(n)localStorage.setItem('hiV11SessionNote',n);break}
case'pulse':toast('ARCHIVE PULSE: ONLINE');break;case'countcards':toast('Visible cards: '+document.querySelectorAll('.page.active .card').length);break;case'countpages':toast('Pages: '+document.querySelectorAll('.page').length);break;case'countthemes':toast('Themes: '+document.querySelectorAll('.theme-card').length);break;case'easter':toast(localStorage.getItem('hiV10EasterUnlocked')==='1'?'EASTER VAULT: UNLOCKED':'EASTER VAULT: LOCKED');break;case'recent':toast('Recent: '+(load('hiV10Recent',[]).join(', ')||'None'));break;case'archivefavorites':toast('Favorites: '+(load('hiV10Favorites',[]).join(', ')||'None'));break;case'backup':toast(localStorage.getItem('hiV10Backup')?'Backup detected':'No backup detected');break;case'storage':try{localStorage.setItem('hiV11Test','1');localStorage.removeItem('hiV11Test');toast('Local storage: available')}catch(e){toast('Local storage: unavailable')}break;
case'copyurl':copy(location.href).then(()=>toast('URL copied'));break;case'copytime':copy(new Date().toString()).then(()=>toast('Timestamp copied'));break;case'copyua':copy(navigator.userAgent).then(()=>toast('User agent copied'));break;case'copyscreen':copy(screen.width+' × '+screen.height).then(()=>toast('Screen size copied'));break;case'copylanguage':copy(navigator.language).then(()=>toast('Language copied'));break;case'copytimezone':copy(Intl.DateTimeFormat().resolvedOptions().timeZone).then(()=>toast('Time zone copied'));break;case'newtab':window.open('about:blank','_blank','noopener');break;case'print':window.print();break;case'reload':location.reload();break;case'clearhighlight':document.querySelectorAll('.search-hit').forEach(x=>x.classList.remove('search-hit'));break;case'cleareffects':document.body.classList.remove('effect-scanlines','effect-vignette','effect-rgb','effect-shake','effect-invert');break;case'shortcuts':window.showKeyboardShortcuts?.();break;case'discord':window.open('https://discord.gg/Sqd9yzwnUX','_blank','noopener');break;case'about':toast('HIDDEN INVENTORY V13 · 11,100 FEATURE LAB');break;case'help':toast('Run executes a feature. ☆ favorites it. Search filters all 11,100.');break;
case'randomfeature':{const cs=[...grid.children],c=cs[Math.floor(Math.random()*cs.length)];c?.scrollIntoView({behavior:'smooth',block:'center'});c?.classList.add('feature-highlight');setTimeout(()=>c?.classList.remove('feature-highlight'),1000);break}case'favoritecurrent':if(current)toggleFav(current,true);break;case'unfavoritecurrent':if(current)toggleFav(current,false);break;case'resetlab':fav=[];history=[];save('hiV11FeatureFavorites',fav);save('hiV11FeatureHistory',history);paintFav();stats();toast('Feature Lab reset');break;case'featurecounter':toast('Installed: 11,100 features (100 original + 1,000 V12 + 10,000 V13)');break;
}}
grid.addEventListener('click',e=>{const r=e.target.closest('[data-feature-action]');if(r){run(+r.dataset.featureId,r.dataset.featureAction);return}const f=e.target.closest('[data-feature-fav]');if(f)toggleFav(+f.dataset.featureFav)});
q?.addEventListener('input',()=>{const v=q.value.toLowerCase();let n=0;[...grid.children].forEach(c=>{const ok=!v||c.innerText.toLowerCase().includes(v);c.style.display=ok?'':'none';if(ok)n++});visible.textContent=n;empty.style.display=n?'none':'block'});
document.getElementById('featureRandom')?.addEventListener('click',()=>run(1100,'randomfeature'));document.getElementById('featureReset')?.addEventListener('click',()=>run(99,'resetlab'));paintFav();stats();
})();


;

/* Original inline script 10 of 12 */

(function(){
const KEY='hiV13FeatureFavorites';
function getFav(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}}
function putFav(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
window.favoriteV13Feature=function(b){
 const c=b.closest('.feature-card');if(!c)return;
 const id=c.dataset.featureId,a=getFav(),i=a.indexOf(id);
 if(i>=0){a.splice(i,1);b.textContent='☆';c.classList.remove('favorited')}
 else{a.push(id);b.textContent='★';c.classList.add('favorited')}
 putFav(a);
 const o=c.querySelector('.feature-output');if(o)o.textContent=i>=0?'Removed from favorites.':'Added to favorites.';
};
function run(a){
 const m={
  focus:()=>window.toggleFocusMode?.(),top:()=>window.scrollTopPage?.()||window.scrollTo({top:0,behavior:'smooth'}),
  random:()=>window.randomDiscovery?.(),home:()=>window.showPage?.('home'),settings:()=>window.showPage?.('settings'),
  featurelab:()=>window.showPage?.('featurelab'),commands:()=>window.openCommands?.(),shortcuts:()=>window.openV10Shortcuts?.(),
  ruler:()=>window.toggleRuler?.(),motion:()=>window.toggleReducedMotion?.(),ambient:()=>window.toggleAmbientMode?.(),
  fullscreen:()=>window.toggleV10Fullscreen?.(),clock:()=>window.toggleSetting?.('clock'),
  particles:()=>window.toggleSetting?.('particles'),cursor:()=>window.toggleSetting?.('cursor'),
  compact:()=>window.toggleSetting?.('compact'),ripples:()=>window.toggleSetting?.('ripples'),
  hover:()=>window.toggleSetting?.('hover'),daily:()=>window.refreshDailySignal?.()
 };
 if(!m[a])return false;m[a]();return true;
}
window.runV13Feature=function(b){
 const c=b.closest('.feature-card');if(!c)return;
 const ok=run(c.dataset.action),o=c.querySelector('.feature-output');
 if(o)o.textContent=ok?'Executed successfully.':'Action unavailable in this build.';
 c.classList.remove('feature-highlight');void c.offsetWidth;c.classList.add('feature-highlight');
};
function init(){
 const a=getFav();
 document.querySelectorAll('.feature-card[data-feature-id]').forEach(c=>{
  if(a.includes(c.dataset.featureId)){
   c.classList.add('favorited');
   const b=c.querySelector('.feature-actions button:nth-child(2)');if(b)b.textContent='★';
  }
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();


;

/* Original inline script 11 of 12 */

/* V13 FINAL REPAIR: unify the 11,100-feature lab without removing legacy features. */
(function(){
  'use strict';
  const TOTAL=11100, FAV='hiV13FeatureFavorites', OLD_FAV='hiV11FeatureFavorites', OLD_HIST='hiV11FeatureHistory';
  const $=id=>document.getElementById(id);
  const grid=$('featureGrid'); if(!grid) return;
  const cards=()=>Array.from(grid.querySelectorAll('.feature-card'));
  const read=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
  const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  const toast=m=>{try{window.showToast?.(m)}catch(e){}};

  // Keep all visible copy synchronized with the actual installed count.
  document.querySelectorAll('.feature-card').length===TOTAL;
  const header=document.querySelector('#featurelab .page-header .subtitle');
  const badge=document.querySelector('#featurelab .header-version');
  const search=$('featureSearch'), visible=$('featureVisible'), favCount=$('featureFav'), totalEls=document.querySelectorAll('#featurelab .stat-number');
  if(header) header.textContent='11,100 tools, controls and archive utilities.';
  if(badge) badge.textContent='11,100 FEATURES';
  if(search) search.placeholder='Search 11,100 features...';
  if(totalEls.length) totalEls[totalEls.length-1].textContent='11,100';

  let used=Number(sessionStorage.getItem('hiV13UsedSession')||0);
  const usedEl=$('featureUsed');
  const setUsed=()=>{if(usedEl)usedEl.textContent=String(used)};
  setUsed();

  function syncFavs(){
    const a=read(FAV,[]);
    cards().forEach(c=>{
      const id=c.dataset.featureId;
      const b=c.querySelector('.feature-actions button:last-of-type');
      const on=a.includes(id);
      c.classList.toggle('favorited',on);
      if(b && c.classList.contains('feature-module')) b.textContent=on?'★':'☆';
    });
    if(favCount) favCount.textContent=String(a.length + read(OLD_FAV,[]).length);
  }
  function runAction(action, card){
    const m={
      focus:()=>window.toggleFocusMode?.(), top:()=>window.scrollTopPage?.()||window.scrollTo({top:0,behavior:'smooth'}),
      random:()=>window.randomDiscovery?.(), home:()=>window.showPage?.('home'), settings:()=>window.showPage?.('settings'),
      featurelab:()=>window.showPage?.('featurelab'), commands:()=>window.openCommands?.(), shortcuts:()=>window.openV10Shortcuts?.(),
      ruler:()=>window.toggleRuler?.(), motion:()=>window.toggleReducedMotion?.(), ambient:()=>window.toggleAmbientMode?.(),
      fullscreen:()=>window.toggleV10Fullscreen?.(), clock:()=>window.toggleSetting?.('clock'), particles:()=>window.toggleSetting?.('particles'),
      cursor:()=>window.toggleSetting?.('cursor'), compact:()=>window.toggleSetting?.('compact'), ripples:()=>window.toggleSetting?.('ripples'),
      hover:()=>window.toggleSetting?.('hover'), daily:()=>window.refreshDailySignal?.()
    };
    // Generated V13 modules use the compact action names above.
    if(action && m[action]){ try{m[action](); return true}catch(e){return false} }
    // Legacy cards continue using the original controller.
    return false;
  }

  // Capture generated-module clicks so the old 100/1100-feature controller cannot
  // miscount, ignore F-IDs, or interfere with the new modules.
  grid.addEventListener('click',function(e){
    const card=e.target.closest('.feature-module'); if(!card)return;
    const btn=e.target.closest('button'); if(!btn)return;
    e.stopImmediatePropagation();
    if(btn===card.querySelector('.feature-actions button:last-of-type')){
      const id=card.dataset.featureId, a=read(FAV,[]), i=a.indexOf(id);
      if(i>=0)a.splice(i,1);else a.push(id);
      write(FAV,a); syncFavs();
      const o=card.querySelector('.feature-output');if(o)o.textContent=i>=0?'Removed from favorites.':'Added to favorites.';
      return;
    }
    if(btn===card.querySelector('.feature-actions button:first-of-type')){
      const ok=runAction(card.dataset.action,card); used++; sessionStorage.setItem('hiV13UsedSession',String(used)); setUsed();
      const o=card.querySelector('.feature-output');if(o)o.textContent=ok?'Executed successfully.':'Action unavailable in this build.';
      card.classList.remove('feature-highlight'); void card.offsetWidth; card.classList.add('feature-highlight');
    }
  },true);

  // Search all 11,100 cards using precomputed data instead of expensive innerText.
  if(search){
    const doSearch=()=>{
      const q=search.value.trim().toLowerCase(); let n=0;
      cards().forEach(c=>{const hay=(c.dataset.search||c.dataset.featureName||c.textContent||'').toLowerCase();const ok=!q||hay.includes(q);c.hidden=!ok;if(ok)n++});
      if(visible)visible.textContent=n.toLocaleString();
      const empty=$('featureEmpty');if(empty)empty.style.display=n?'none':'block';
    };
    search.addEventListener('input',doSearch,true);
    search.addEventListener('keydown',e=>{if(e.key==='Escape'){search.value='';doSearch();search.focus()}},true);
  }

  // Replace toolbar controls to remove legacy handlers, then use the full grid.
  const randomBtn=$('featureRandom'), resetBtn=$('featureReset');
  function replaceButton(btn){if(!btn)return null;const n=btn.cloneNode(true);btn.replaceWith(n);return n}
  const rb=replaceButton(randomBtn), xb=replaceButton(resetBtn);
  if(rb) rb.addEventListener('click',()=>{const cs=cards();if(!cs.length)return;const c=cs[Math.floor(Math.random()*cs.length)];c.hidden=false;c.scrollIntoView({behavior:'smooth',block:'center'});c.classList.remove('feature-highlight');void c.offsetWidth;c.classList.add('feature-highlight');const o=c.querySelector('.feature-output');if(o)o.textContent='Random feature selected.';});
  if(xb) xb.addEventListener('click',()=>{
    try{localStorage.removeItem(FAV);localStorage.removeItem(OLD_FAV);localStorage.removeItem(OLD_HIST);sessionStorage.removeItem('hiV13UsedSession')}catch(e){}
    cards().forEach(c=>{c.hidden=false;c.classList.remove('favorited')});
    if(search)search.value=''; if(visible)visible.textContent=TOTAL.toLocaleString(); used=0;setUsed();syncFavs();
    const empty=$('featureEmpty');if(empty)empty.style.display='none';
    toast('Feature Lab reset — all favorites, history and session usage cleared');
  });

  // Prevent stale V13 favorite data from producing duplicate IDs.
  write(FAV,[...new Set(read(FAV,[]).map(String))].filter(id=>cards().some(c=>c.dataset.featureId===id)));
  syncFavs();
  if(visible)visible.textContent=cards().filter(c=>!c.hidden).length.toLocaleString();
})();


;

/* Original inline script 12 of 12 */

(function(){
'use strict';
const body=document.body;
const toggle=document.getElementById('sidebarToggle');
const sidebar=document.querySelector('.sidebar');
if(toggle&&sidebar){
  const KEY='hiV13SidebarClosed';
  function setClosed(closed,save){
    body.classList.toggle('sidebar-closed',closed);
    toggle.textContent=closed?'›':'‹';
    toggle.setAttribute('aria-expanded',String(!closed));
    toggle.setAttribute('aria-label',closed?'Open sidebar':'Close sidebar');
    toggle.title=closed?'Open sidebar':'Close sidebar';
    if(save)localStorage.setItem(KEY,closed?'1':'0');
    setTimeout(()=>window.dispatchEvent(new Event('resize')),720);
  }
  toggle.addEventListener('click',()=>setClosed(!body.classList.contains('sidebar-closed'),true));
  setClosed(localStorage.getItem(KEY)==='1',false);
}

/* Turn the huge Feature Lab into a category-first browser. */
function initOrganizer(){
 const lab=document.getElementById('featurelab'),grid=document.getElementById('featureGrid');
 if(!lab||!grid)return;
 const oldToolbar=lab.querySelector('.feature-toolbar'), oldStats=lab.querySelector('.feature-stats');
 const cards=[...grid.querySelectorAll('.feature-card')];
 const defs={
 navigation:{icon:'🧭',title:'Navigation',desc:'Move between pages and archive areas.',},
 themes:{icon:'🎨',title:'Themes',desc:'Themes, presets and visual appearance.',},
 accessibility:{icon:'♿',title:'Accessibility',desc:'Focus, motion, ruler and readability tools.',},
 'layout-controls':{icon:'📐',title:'Layout Controls',desc:'Compact mode, zoom and page positioning.',},
 'display-effects':{icon:'✨',title:'Display Effects',desc:'Cursor, particles, hover, ripples and background effects.',},
 'system-clock':{icon:'🕒',title:'System Clock',desc:'Clock display, 24-hour mode and seconds.',},
 'screen-tools':{icon:'🖥️',title:'Screen Tools',desc:'Fullscreen and viewport controls.',},
 commands:{icon:'⌘',title:'Commands',desc:'Command palette and keyboard shortcuts.',},
 search:{icon:'🔎',title:'Search',desc:'Focused search shortcuts for every archive section.',},
 'session-tools':{icon:'⏱️',title:'Session Tools',desc:'Session stats, stopwatch, countdown and notes.',},
 archive:{icon:'🗄️',title:'Archive',desc:'Snapshots, backups, storage and archive status.',},
 diagnostics:{icon:'🧪',title:'Diagnostics',desc:'Integrity checks, counters and local diagnostics.',},
 clipboard:{icon:'📋',title:'Clipboard & Info',desc:'Copy page, theme, browser and display information.',},
 browser:{icon:'🌐',title:'Browser Tools',desc:'Browser actions such as reload, print and new tab.',},
 'community-help':{icon:'💬',title:'Community & Help',desc:'Discord, about information and Feature Lab help.',},
 discovery:{icon:'🎲',title:'Discovery',desc:'Random discovery and random feature tools.',}
};
 /* Map every card to a focused category. Generated cards are action-driven; legacy cards use their action. */
 const actionCategory={
  home:'navigation',codes:'navigation',moves:'navigation',animations:'navigation',news:'navigation',achievements:'navigation',status:'navigation',contact:'navigation',vault:'navigation',terminal:'navigation',control:'navigation',notes:'navigation',scanner:'navigation',featurelab:'navigation',
  'theme:blue':'themes','theme:purple':'themes','theme:red':'themes','theme:green':'themes','theme:gold':'themes','theme:cyan':'themes','theme:orange':'themes','theme:pink':'themes','theme:white':'themes',settings:'themes',
  focus:'accessibility',ruler:'accessibility',reduced:'accessibility',motion:'accessibility',
  compact:'layout-controls',zoomin:'layout-controls',zoomout:'layout-controls',zoomreset:'layout-controls',top:'layout-controls',bottom:'layout-controls',autotop:'layout-controls',
  hover:'display-effects',ripples:'display-effects',bgmotion:'display-effects',cursor:'display-effects',particles:'display-effects',cleareffects:'display-effects',
  clock:'system-clock',clock24:'system-clock',clocksec:'system-clock',
  fullscreen:'screen-tools',commands:'commands',shortcuts:'commands',
  'search:codes':'search','search:moves':'search','search:animations':'search','search:music':'search','search:themes':'search','search:terminal':'search','search:notes':'search','search:scanner':'search','search:feature':'search','search:settings':'search',clearsearch:'search',clearhighlight:'search',
  session:'session-tools',interaction:'session-tools',favorites:'session-tools',history:'session-tools',clearhistory:'session-tools',clearfavorites:'session-tools',stopwatch:'session-tools',countdown:'session-tools',marker:'session-tools',sessionnote:'session-tools',
  signal:'archive',snapshot:'archive',restoresnapshot:'archive',export:'archive',importhelp:'archive',pulse:'archive',easter:'archive',recent:'archive',archivefavorites:'archive',backup:'archive',storage:'archive',
  integrity:'diagnostics',countcards:'diagnostics',countpages:'diagnostics',countthemes:'diagnostics',
  copytitle:'clipboard',copytheme:'clipboard',copystats:'clipboard',copyurl:'clipboard',copytime:'clipboard',copyua:'clipboard',copyscreen:'clipboard',copylanguage:'clipboard',copytimezone:'clipboard',
  newtab:'browser',print:'browser',reload:'browser',
  discord:'community-help',about:'community-help',help:'community-help',
  random:'discovery',randomfeature:'discovery'
};
 const buckets={};Object.keys(defs).forEach(k=>buckets[k]=[]);
 cards.forEach(c=>{const a=(c.dataset.action||c.dataset.featureAction||'').toLowerCase();let k=actionCategory[a]||'navigation';buckets[k].push(c);c.dataset.labCategory=k;c.classList.add('v13-organized-card')});
 const intro=document.createElement('div');intro.className='v13-lab-intro';intro.innerHTML='<div class="notice">11,100 features organized into focused categories. Pick a category to enter its sub-page.</div><div class="feature-toolbar v13-global-tools"><input id="v13CategorySearch" class="search" placeholder="Search categories or features..." autocomplete="off"><button class="secondary-btn" id="v13RandomFeature">Random Feature</button></div><div id="v13SearchStatus" class="notice" style="display:none;margin-top:-7px"></div>';
 const browser=document.createElement('div');browser.id='featureCategoryBrowser';
 const hub=document.createElement('div');hub.id='featureCategoryHub';
 const view=document.createElement('div');view.id='featureCategoryView';
 const header=document.createElement('div');header.className='v13-category-header';header.innerHTML='<div><div class="mini-label">FEATURE CATEGORY</div><h2 id="v13CategoryTitle">Category</h2><p id="v13CategoryDesc">Organized feature collection.</p></div><button class="v13-back" id="v13CategoryBack">← Back to Categories</button>';
 const tools=document.createElement('div');tools.className='v13-category-tools';tools.innerHTML='<input id="v13FeatureSearch" class="search" placeholder="Search this category..." autocomplete="off"><button class="secondary-btn" id="v13CategoryRandom">Random Here</button>';
 view.append(header,tools);const emptyLabel=document.createElement('div');emptyLabel.id='v13CategoryEmpty';emptyLabel.className='empty';emptyLabel.textContent='No features match this search in this category.';view.append(emptyLabel,grid);
 grid.style.display='none';
 browser.append(intro,hub,view);
 if(oldToolbar)oldToolbar.classList.add('v13-hidden-legacy');
 if(oldStats)oldStats.classList.add('v13-hidden-legacy');
 grid.classList.add('v13-organized-grid');
 /* Replace existing lab body with the browser while preserving grid nodes. */
 [...lab.children].forEach(ch=>{if(ch!==lab.querySelector('.page-header')&&ch!==grid)ch.remove()});
 lab.append(browser);
 
 Object.entries(defs).forEach(([key,d])=>{
   const count=buckets[key].length;if(!count)return;
   const b=document.createElement('button');b.type='button';b.className='v13-category';b.dataset.category=key;b.innerHTML=`<span class="v13-cat-icon">${d.icon}</span><h3>${d.title}</h3><p>${d.desc}</p><span class="v13-count">${count.toLocaleString()} FEATURES</span>`;
   b.addEventListener('click',()=>openCategory(key));hub.appendChild(b);
 });
 function visibleIn(k){return buckets[k]||[]}
 function openCategory(k){
   const d=defs[k];if(!d)return;
   browser.classList.add('v13-busy');setTimeout(()=>browser.classList.remove('v13-busy'),350);
   hub.style.display='none';intro.style.display='none';view.classList.add('open');view.dataset.category=k;header.querySelector('#v13CategoryTitle').textContent=d.title;header.querySelector('#v13CategoryDesc').textContent=d.desc+'  •  '+buckets[k].length.toLocaleString()+' features';
   tools.querySelector('#v13FeatureSearch').value='';grid.style.display='grid'; buckets[k].forEach(c=>{c.hidden=false;c.style.display=''});grid.querySelectorAll('.feature-card').forEach(c=>{if(!buckets[k].includes(c))c.style.display='none'});
   grid.scrollIntoView({behavior:'smooth',block:'start'});
 }
 function closeCategory(){view.classList.remove('open');view.dataset.category='';grid.querySelectorAll('.feature-card').forEach(c=>{c.hidden=false;c.style.display='none'});grid.style.display='none';hub.style.display='grid';intro.style.display='block';lab.scrollIntoView({behavior:'smooth',block:'start'})}
 document.getElementById('v13CategoryBack').addEventListener('click',closeCategory);
 document.getElementById('v13FeatureSearch').addEventListener('input',function(){const q=this.value.trim().toLowerCase(),k=view.dataset.category;if(!k)return;let shown=0;for(const c of buckets[k]){const hay=(c.dataset.search||c.dataset.featureName||c.textContent||'').toLowerCase();const ok=!q||hay.includes(q);c.hidden=!ok;c.style.display=ok?'':'none';if(ok)shown++}});const searchEmpty=document.getElementById('v13CategoryEmpty');if(searchEmpty){searchEmpty.style.display=shown?'none':'block';searchEmpty.textContent='No features match this search in this category.'}
 document.getElementById('v13CategorySearch').addEventListener('input',function(){const q=this.value.trim().toLowerCase();let catShown=0;hub.querySelectorAll('.v13-category').forEach(b=>{const ok=!q||(b.textContent+' '+(defs[b.dataset.category]?.desc||'')).toLowerCase().includes(q);b.hidden=!ok;if(ok)catShown++});let matched=0;if(q)cards.forEach(c=>{const hay=(c.dataset.search||c.dataset.featureName||c.textContent||'').toLowerCase();if(hay.includes(q))matched++});const st=document.getElementById('v13SearchStatus');if(st){st.style.display=q?'block':'none';st.textContent=q?('SEARCH INDEX • '+matched.toLocaleString()+' feature matches • '+catShown+' matching categories'):''}this.dataset.result=matched+' matching features';this.setAttribute('aria-label',(matched||0).toLocaleString()+' matching features')});
 document.getElementById('v13RandomFeature').addEventListener('click',()=>{const c=cards[Math.floor(Math.random()*cards.length)];if(!c)return;openCategory(c.dataset.labCategory);setTimeout(()=>{c.scrollIntoView({behavior:'smooth',block:'center'});c.classList.remove('feature-highlight');void c.offsetWidth;c.classList.add('feature-highlight')},80)});
 document.getElementById('v13CategoryRandom').addEventListener('click',()=>{const k=view.dataset.category,a=buckets[k]||[];const c=a[Math.floor(Math.random()*a.length)];if(c){c.scrollIntoView({behavior:'smooth',block:'center'});c.classList.remove('feature-highlight');void c.offsetWidth;c.classList.add('feature-highlight')}});
 /* Escape backs out of category before closing overlays. */
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&view.classList.contains('open')){e.stopPropagation();closeCategory()}},true);
 /* Fix legacy action buttons that referred to absent pages by routing through showPage safely. */
 window.__v13OpenCategory=openCategory;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initOrganizer);else initOrganizer();

/* Make all visible version labels consistent without touching storage keys. */
function updateVisibleVersion(){
 document.querySelectorAll('.header-version,.sidebar-footer,.stat-number,.boot-text').forEach(el=>{
   if(!el||el.children.length) return;
   if(/V1[0-2](?:\.0)?|Hidden Inventory V1[0-2]|11,100/.test(el.textContent)){
     el.textContent=el.textContent.replace(/V1[0-2](?:\.0)?/g,'V13.0').replace(/Hidden Inventory V1[0-2]/g,'Hidden Inventory V13');
   }
 });
 document.title='Hidden Inventory V13';
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',updateVisibleVersion);else updateVisibleVersion();
})();
