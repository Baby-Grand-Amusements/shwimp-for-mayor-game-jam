'use strict';
const $ = id => document.getElementById(id);
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const total = g => g.score.reduce((a,b)=>a+b,0);
const order = [...entries].sort((a,b)=>total(b)-total(a));
const nameOf = g => g.team.toLowerCase();
const rank = g => order.indexOf(g)+1;
const url = g => 'games/'+g.team+'/index.html';
const labels = ['Fun','Controls','Originality','Comedy','Replay','Polish'];
const limits = [30,20,20,15,10,5];
const favoriteKey = 'portMarzipanJam2026.ballot';
let vote = '', saved = true;
try { vote = localStorage.getItem(favoriteKey) || ''; } catch { saved=false; }
const play = (g,text='Play game') => '<a class="btn" href="#play/'+nameOf(g)+'">'+icon('play')+text+'</a>';
const score = g => '<span class="score">'+total(g)+'<small>/100</small></span>';
const details = g => '<a class="details" href="#team/'+nameOf(g)+'">Scorecard '+icon('arrow')+'</a>';
function ballotButtons() {
  const picked = order.find(g=>g.team===vote);
  document.querySelectorAll('[data-ballot]').forEach(b=>{
    b.classList.toggle('saved',!!picked);
    b.title = picked ? 'Your vote goes to '+picked.title : 'Choose your favorite';
    b.onclick = ()=>openView('#ballot');
  });
}
function cards() {
  const by = $('sort').value;
  const list = [...order];
  if(by!=='rank')list.sort((a,b)=>a[by].localeCompare(b[by]));
  $('entries').innerHTML=list.map(g=>`
    <article class="card rank${rank(g)}">
      <a href="#play/${nameOf(g)}" class="shot" aria-label="Play ${g.title}">
        <img src="images/${g.team}.webp" alt="" width="1280" height="720">
        <span class="badge">${rank(g)===1?icon('cup')+' Winner':'#'+rank(g)}</span>
        <span class="hoverplay">${icon('play')}</span>
      </a>
      <div class="summary">
        <div class="meta">Team ${g.team}<b>★</b>${g.type}</div>
        <div class="name"><h3><a href="#team/${nameOf(g)}">${g.title}</a></h3>${score(g)}</div>
        <p>${g.pitch}</p>
        <div class="actions">${play(g)}${details(g)}</div>
      </div>
    </article>`).join('')+`
    <aside class="prizes">
      <div class="eyebrow">★ &nbsp; Judge’s picks &nbsp; ★</div>
      <h3>Special awards</h3>
      ${order.filter(g=>g.award&&rank(g)>1).map(g=>`<a href="#team/${nameOf(g)}"><strong>${g.award}</strong><span>${g.title} ${icon('arrow')}</span></a>`).join('')}
    </aside>`;
}
function scores(){
  const first=order[0];
  $('winnerPlay').href='#play/'+nameOf(first);
  $('winner').innerHTML=`<div><div class="eyebrow">${icon('cup')} Grand prize · Team ${first.team}</div><h3>${first.title}</h3><p>${first.win}</p>${play(first,'Play the winner')}</div>
  <a href="#play/${nameOf(first)}" aria-label="Play the winner"><img src="images/${first.team}.webp" alt="Shwimp flips a limousine over a seaside road." width="1280" height="720" loading="lazy"></a>`;
  $('standings').innerHTML=`<table><caption class="sr">Final standings and judging breakdown</caption>
  <thead><tr><th scope="col">Rank</th><th scope="col">Entry</th>${labels.map((l,i)=>`<th scope="col" class="mark">${l}<small> / ${limits[i]}</small></th>`).join('')}<th scope="col">Total</th><th scope="col"><span class="sr">View</span></th></tr></thead>
  <tbody>${order.map(g=>`<tr><td>#${rank(g)}</td><th scope="row"><a href="#team/${nameOf(g)}">${g.title}<small>Team ${g.team}</small></a></th>${g.score.map(v=>'<td class="mark">'+v+'</td>').join('')}<td>${total(g)}</td><td>${icon('arrow')}</td></tr>`).join('')}</tbody></table>`;
}
function team(g){
  return `<div class="eyebrow">#${rank(g)} &nbsp; / &nbsp; Team ${g.team} ${g.award?' &nbsp; ★ &nbsp; '+g.award:''}</div>
  <h2 id="panel-title">${g.title}</h2>
  <p>${g.pitch}</p>
  <div class="actions">${play(g)}<a class="details" href="${url(g)}" download="${nameOf(g)}.html">Download game ↓</a></div>
  <div class="sheet"><strong>Judge’s score ${score(g)}</strong>
  <dl>${labels.map((l,i)=>`<div><dt>${l}</dt><dd>${g.score[i]}<small>/${limits[i]}</small></dd></div>`).join('')}</dl></div>
  <h3>Best moment</h3><p>${g.quote}</p>
  <h3>What I’d tune</h3><p>${g.crit}</p>
  <h3>How to play</h3><p>${g.keys}</p>
  <button data-ballot class="details">${icon('box')} ${vote===g.team?'Your pick · Edit ballot':'My ballot'}</button>`;
}
function ballot(){
  return `<div class="eyebrow">Port Marzipan &nbsp; ★ &nbsp; Popular vote</div>
    <h2 id="panel-title">My ballot</h2>
    <p>Which game gets your vote? This pick stays ${saved?'in this browser':'until you close this page'} and doesn’t change the judge’s scores.</p>
    <form id="voting">${order.map(g=>`<label><input type="radio" name="candidate" required value="${g.team}" ${vote===g.team?'checked':''}><span>${g.title}</span><small>Team ${g.team}</small></label>`).join('')}
    <div class="actions"><button class="btn">${icon('box')} Save my vote</button>${vote?'<button type="button" id="clear" class="details">Clear vote</button>':''}</div></form>`;
}
function save(value) {
  vote=value;
  try { localStorage.setItem(favoriteKey,vote); } catch {saved=false;}
  ballotButtons();
  const g=order.find(g=>g.team===vote);
  $('voting').outerHTML=`<div class="receipt" role="status"><strong>${g?'★ '+g.title+' ★':'Vote cleared'}</strong>
  <p>${g?(saved?'Your vote is saved in this browser.':'Your vote is saved for this visit.'):'Your ballot is empty.'}</p>
  <button id="done" class="btn">Done</button></div>`;
  $('done').onclick=closeView;
  $('done').focus();
}
const panel=$('panel'), player=$('player');
let active, base='', opener;
function resetGame(){
  $('tips').hidden=true;
  $('help').setAttribute('aria-expanded','false');
  const frame=document.createElement('iframe');
  frame.title=active.title;
  frame.src=url(active);
  frame.onload=()=>frame.contentWindow?.focus();
  $('screen').replaceChildren(frame);
}
function openView(hash){
  const method = panel.open || player.open ? 'replaceState' : 'pushState';
  history[method]({fromShowcase:method==='pushState' || !!history.state?.fromShowcase},'',hash);
  navigate();
}
document.addEventListener('click',event=>{
  if(event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
  const link=event.target.closest('a[href^="#team/"],a[href^="#play/"]');
  if(link){
    event.preventDefault();
    openView(link.hash);
  }
});
function closeView(){
  if(history.state?.fromShowcase){
    history.back();
    return;
  }
  history.replaceState(null,'',location.pathname+location.search+base);
  navigate();
}
function navigate(){
  const [route,slug]=location.hash.slice(1).split('/');
  const g=order.find(v=>nameOf(v)===slug);
  const isGame=route==='play'&&g;
  const isPanel=route==='ballot'||(route==='team'&&g);
  if(!panel.open&&!player.open)opener=document.activeElement;
  if(player.open){
    if(document.fullscreenElement) document.exitFullscreen().catch(()=>{});
    $('screen').replaceChildren();
    player.close();
  }
  if(panel.open)panel.close();
  document.body.classList.toggle('locked',!!(isGame||isPanel));
  if(isGame){
    active=g;
    $('game-name').textContent=g.title;
    $('tips').textContent=g.keys;
    player.showModal();
    resetGame();
  } else if(isPanel){
    panel.innerHTML='<button class="close" aria-label="Close">'+icon('x')+'</button>'+(g?team(g):ballot());
    panel.querySelector('.close').onclick=closeView;
    if($('voting'))$('voting').onsubmit=e=>{e.preventDefault();save(new FormData(e.target).get('candidate'))};
    if($('clear'))$('clear').onclick=()=>save('');
    ballotButtons();
    panel.showModal();
    panel.scrollTop=0;
  } else {
    base=location.hash;
    opener?.focus({preventScroll:true});
  }
}
for(const d of [panel,player])d.oncancel=e=>{e.preventDefault();closeView()};
panel.onclick=e=>{
  const r=panel.getBoundingClientRect();
  if(e.target===panel&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))closeView();
};
$('help').onclick=()=>{
  $('tips').hidden=!$('tips').hidden;
  $('help').setAttribute('aria-expanded',String(!$('tips').hidden));
  $('screen').firstChild.contentWindow.focus();
};
$('full').hidden=!document.fullscreenEnabled;
$('full').onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{ $('full').hidden=true; }
  $('screen').firstChild?.contentWindow.focus();
};
$('replay').onclick=resetGame;
$('leave').onclick=closeView;
$('sort').onchange=cards;
window.addEventListener('hashchange',navigate);
cards();scores();ballotButtons();navigate();
