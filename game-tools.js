var clockBase=0,clockStart=null;
function getGameElapsed(){return Math.floor(clockBase+(clockStart===null?0:performance.now()-clockStart))}
function setGameElapsed(ms){clockBase=Number.isFinite(ms)&&ms>=0?ms:0;clockStart=null;syncGameClock()}
function resetGameClock(){setGameElapsed(0)}
function syncGameClock(){
  var running=!!(window.started&&window.W&&!isGameOver()&&document.visibilityState!=='hidden'&&document.getElementById('c').style.display!=='none');
  if(running&&clockStart===null)clockStart=performance.now();
  if(!running&&clockStart!==null){clockBase=getGameElapsed();clockStart=null}
}
function formatGameTime(){
  var s=Math.floor(getGameElapsed()/1000),h=Math.floor(s/3600),m=Math.floor(s/60)%60;
  return (h?String(h).padStart(2,'0')+':':'')+String(m).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
}
function updatePlayers(){
  var bottom=pvp?1:human,top=3-bottom;
  function fill(id,c,name){
    var el=document.getElementById(id),color=c===1?'흑':'백';
    el.classList.toggle('active',W.turn()===c&&!isGameOver());
    el.querySelector('.player-stone').className='player-stone '+(c===1?'black':'white');
    el.querySelector('.player-name').textContent=name+' · '+color;
    el.querySelector('.player-count').textContent='따낸 돌 '+W.caps(c);
  }
  fill('topPlayer',top,pvp?'상대 (2P)':'AI · '+activeLevel+'단계 '+growthLabel(activeLevel));
  fill('bottomPlayer',bottom,pvp?'플레이어 (1P)':'플레이어');
}
(function(){
  var $=function(id){return document.getElementById(id)},menu=$('gameMenu'),count=$('countDialog');
  $('fullMenu').onclick=function(){
    $('menuTime').textContent='대국 시간 '+formatGameTime();
    menu.querySelector('[data-action="undo"]').disabled=$('undo').disabled;
    menu.querySelector('[data-action="pass"]').disabled=$('pass').disabled;
    menu.showModal();
  };
  $('fullCount').onclick=function(){$('countGame').click()};
  $('fullExit').onclick=function(){$('exitFull').click()};
  $('fullBack').onclick=function(){$('gameHome').click()};
  $('closeMenu').onclick=function(){menu.close()};
  menu.querySelectorAll('[data-action]').forEach(function(b){b.onclick=function(){menu.close();if(b.dataset.action==='reset'&&document.querySelector('main').classList.contains('board-full'))toggleFull();$(b.dataset.action).click()}});
  $('exitFull').onclick=function(){menu.close();toggleFull()};
  $('countGame').onclick=function(){
    if(!window.W)return;
    var b=W.score(1),w=W.score(2),diff=Math.abs(b-w-6.5);
    $('countTitle').textContent=isGameOver()?'대국 계가':'현재 계가 예상';
    $('confirmCount').hidden=isGameOver();
    $('countResult').textContent='흑 '+b+'집 · 백 '+w+'집 + 덤 6.5집 = '+(w+6.5)+'집. '+(b>w+6.5?'흑':'백')+' '+diff+'집 앞섬.';
    count.showModal();
  };
  $('continueCount').onclick=function(){count.close()};
  $('confirmCount').onclick=function(){if(!window.W||isGameOver())return;manualResult={black:W.score(1),white:W.score(2)+6.5};count.close();msg='';render()};
  $('closeCount').onclick=function(){count.close()};
  setInterval(function(){
    syncGameClock();var t=formatGameTime();$('gameTime').textContent='대국 시간 '+t;
    if(menu.open)$('menuTime').textContent='대국 시간 '+t;
  },250);
  document.addEventListener('visibilitychange',syncGameClock);
})();