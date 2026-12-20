var botNames=['유치원','초등 1학년','초등 2학년','초등 3학년','초등 4학년','초등 5학년','초등 6학년','중학생 1학년','중학생 2학년','중학생 3학년','고등학생 1학년','고등학생 2학년','고등학생 3학년','대학생 1학년','대학생 2학년','대학생 3학년','대학생 4학년','박사','교수','프로 바둑기사'];
var botTraits=[
  '여러 자리를 재미있게 골라요. 수를 고를 때 무작위 요소가 가장 커요.',
  '돌을 따내거나 활로를 늘리는 자리를 조금 더 자주 골라요.',
  '단수에 놓인 돌을 살리고 상대 돌을 공격하는 수를 더 살펴요.',
  '무작위 선택이 줄어들고 돌의 활로와 연결을 더 꾸준히 살펴요.',
  '자기 눈을 메우는 수를 피하고 돌의 모양을 더 중요하게 봐요.',
  '상대가 다음에 따낼 수 있는 자리도 살펴 막는 수를 골라요.',
  '두 무리를 함께 단수 치는 자리를 더 중요하게 봐요.',
  '후보 3개에서 상대의 다음 수를 읽어 골라요.',
  '후보 4개에서 상대의 응수를 비교해요.',
  '후보 5개에서 돌의 안전과 주변 영향력을 비교해요.',
  '후보 5개를 두 수 앞까지 읽고 결과를 비교해요.',
  '후보 6개를 읽어 상대가 버티는 수를 비교해요.',
  '후보 7개를 읽어 돌의 활로와 영향력을 함께 평가해요.',
  '세 수 앞을 읽기 시작해요. 첫 후보는 4개예요.',
  '세 수 앞을 읽고 첫 후보 5개를 비교해요.',
  '세 수 앞을 읽고 첫 후보 6개를 비교해요.',
  '세 수 앞을 읽고 첫 후보 7개를 비교해요.',
  '세 수 앞을 읽고 첫 후보 8개를 비교해요.',
  '세 수 앞을 읽고 첫 후보 9개를 비교해요.',
  '세 수 앞을 읽고 첫 후보 10개를 비교해요. 현재 가장 넓게 읽는 단계예요.'
];
function describeBot(n){return botTraits[n-1]||''}
(function(){
  var dialog=document.getElementById('botDialog'),list=document.getElementById('botDescriptions');
  document.getElementById('botHelp').onclick=function(){
    list.textContent='';
    botNames.forEach(function(name,i){
      var row=document.createElement('div');row.className='bot-row';
      var title=document.createElement('b');title.textContent=(i+1)+'단계 · '+name;
      var p=document.createElement('p');p.textContent=botTraits[i];row.append(title,p);list.appendChild(row);
    });
    dialog.showModal();
  };
  document.getElementById('closeBot').onclick=function(){dialog.close()};
})();