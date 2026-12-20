(function(){
  var $=function(id){return document.getElementById(id)};
  var key='junhyeok-baduk-saves-v1',dialog=$('saveDialog');
  function message(t){$('saveMessage').textContent=t}
  function read(){
    var raw=localStorage.getItem(key);
    var a=raw?JSON.parse(raw):[];
    if(!Array.isArray(a))throw new Error('저장 목록을 읽을 수 없습니다.');
    return a;
  }
  function capture(){
    var moves=[];
    for(var i=0;i<W.hist_len();i++)moves.push(W.move_at(i));
    return {version:1,size:N,side:pvp?1:human,level:activeLevel,aiMode:activeAiMode,elapsedMs:getGameElapsed(),moves:moves,date:new Date().toISOString()};
  }
  function valid(s){
    if(!s||s.version!==1||[9,13,19].indexOf(s.size)<0||[1,2].indexOf(s.side)<0||
       !Number.isInteger(s.level)||s.level<0||s.level>20||!Array.isArray(s.moves)||
       s.moves.length>s.size*s.size*4||!s.moves.every(function(i){return Number.isInteger(i)&&i>=-1&&i<s.size*s.size}))throw new Error('대국 파일 형식이 올바르지 않습니다.');
  }
  function apply(s){
    valid(s);
    var old=capture();
    function restore(t){
      gameVersion++;clearTimeout(aiTimer);aiTimer=null;cancelAiWorker();thinking=false;msg='';hover=-1;
      N=t.size;human=t.side;activeLevel=t.level;pvp=t.level===0;activeAiMode=t.aiMode==='fixed'?'fixed':'adaptive';
      $('size').value=String(N);$('side').value=String(human);$('lvl').value=String(t.level);
      W.init(N,human,123456,t.level);
      for(var i=0;i<t.moves.length;i++)if(W.replay(t.moves[i])!==0)throw new Error('대국 순서가 올바르지 않습니다.');
      setGameElapsed(t.elapsedMs||0);
    }
    try{restore(s)}catch(e){restore(old);render();ai();throw e}
    window.started=true;window.openSavedGame();render();ai();
  }
  function renderList(){
    var box=$('savedList');box.textContent='';
    var a;
    try{a=read()}catch(e){message('이 브라우저의 저장 목록에 접근할 수 없습니다. 파일 저장을 이용해 주세요.');return}
    if(!a.length){var p=document.createElement('p');p.textContent='이 기기에 저장된 대국이 없습니다.';box.appendChild(p)}
    a.forEach(function(s,index){
      var row=document.createElement('div');row.className='save-row';
      var label=document.createElement('span');
      label.textContent=s.size+'줄 · '+(s.level===0?'사람 vs 사람':'컴퓨터 '+s.level+'단계');
      var sub=document.createElement('small');sub.textContent=new Date(s.date).toLocaleString('ko-KR')+' · '+s.moves.length+'수';label.appendChild(sub);
      var actions=document.createElement('span');
      var load=document.createElement('button');load.textContent='이어 두기';load.onclick=function(){
        try{apply(s);dialog.close()}catch(e){message(e.message)}
      };
      var del=document.createElement('button');del.textContent='삭제';del.onclick=function(){
        if(!confirm('이 저장 기록을 삭제할까요?'))return;
        try{var current=read();current.splice(index,1);localStorage.setItem(key,JSON.stringify(current));renderList()}catch(e){message('삭제하지 못했습니다.')}
      };
      actions.append(load,del);row.append(label,actions);box.appendChild(row);
    });
  }
  function open(mode){
    $('saveTitle').textContent=mode==='save'?'대국 저장':'저장한 대국';
    $('saveActions').style.display=mode==='save'?'flex':'none';
    message('');renderList();dialog.showModal();
  }
  $('saveGame').onclick=function(){open('save')};
  $('loadGame').onclick=$('homeSaves').onclick=function(){open('load')};
  $('closeSaves').onclick=function(){dialog.close()};
  $('storeLocal').onclick=function(){
    try{var a=read();if(a.length>=20){message('저장 목록이 가득 찼습니다. 필요 없는 기록을 삭제해 주세요.');return}
      a.unshift(capture());localStorage.setItem(key,JSON.stringify(a));message('이 기기에 저장했습니다.');renderList();
    }catch(e){message('기기에 저장하지 못했습니다. 대국 파일 내려받기를 이용해 주세요.')}
  };
  $('exportGame').onclick=function(){
    try{
      var s=capture(),blob=new Blob([JSON.stringify(s)],{type:'application/json'});
      var url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download='baduk-'+s.date.slice(0,10)+'.baduk';document.body.appendChild(a);a.click();a.remove();
      setTimeout(function(){URL.revokeObjectURL(url)},30000);
      message('대국 파일을 내려받습니다.');
    }catch(e){message('파일을 만들지 못했습니다.')}
  };
  $('importGame').onchange=async function(){
    var file=this.files[0];if(!file)return;
    try{if(file.size>1000000)throw new Error('파일이 너무 큽니다.');
      var s=JSON.parse(await file.text());apply(s);dialog.close();
    }catch(e){message('불러오기 실패 · '+e.message)}
    finally{this.value=''}
  };
})();