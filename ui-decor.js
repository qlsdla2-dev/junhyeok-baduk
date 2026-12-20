(function(){
  var paths={
    home:'<path d="m3 11 9-8 9 8v10h-6v-6H9v6H3z"/>',
    book:'<path d="M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2zM12 7v14"/>',
    board:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18m6-18v18M3 9h18M3 15h18"/>',
    save:'<path d="M5 3h13l3 3v15H3V3zM7 3v7h10V3M7 21v-8h10v8"/>',
    load:'<path d="M3 8V5h7l2 3h9v12H3zM12 10v7m-3-3 3 3 3-3"/>',
    undo:'<path d="m9 5-6 6 6 6M3 11h10a7 7 0 0 1 7 7"/>',
    pass:'<circle cx="12" cy="12" r="9"/><path d="M9 8v8m6-8v8"/>',
    full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6"/>',
    count:'<path d="M4 20V10h4v10m2 0V5h4v15m2 0V8h4v12M2 21h20"/>',
    settings:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
    new:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M7 12h10"/>',
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
    exit:'<path d="M9 3H3v6m12-6h6v6m0 6v6h-6M9 21H3v-6"/>',
    left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>'
  };
  function decorate(el,name){
    if(!el||!paths[name])return;
    var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
    el.dataset.icon=name;el.style.setProperty('--button-icon','url("data:image/svg+xml,'+encodeURIComponent(svg)+'")');
  }
  var ids={th:'home',tl:'book',tg:'board',homeSaves:'load',new:'new',reset:'settings',undo:'undo',pass:'pass',full:'full',countGame:'count',saveGame:'save',loadGame:'load',fullMenu:'menu',exitFull:'exit',lprev:'left',lnext:'right',storeLocal:'save',exportGame:'save',go:'board'};
  Object.keys(ids).forEach(function(id){decorate(document.getElementById(id),ids[id])});
  var actions={reset:'settings',undo:'undo',pass:'pass',countGame:'count',saveGame:'save',loadGame:'load'};
  document.querySelectorAll('[data-action]').forEach(function(b){decorate(b,actions[b.dataset.action])});
  var learn=document.querySelector('#hl .mode-symbol'),play=document.querySelector('#hg .mode-symbol');
  if(learn)learn.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 10q10-4 20 3 10-7 20-3v27q-10-4-20 3-10-7-20-3z" fill="#fff5c9" stroke="#7455a8" stroke-width="2.5"/><path d="M24 13v27M9 17q6-1 11 3m8 0q5-4 11-3M9 24q6-1 11 3m8 0q5-4 11-3" fill="none" stroke="#9978c6" stroke-width="2.2" stroke-linecap="round"/></svg>';
  if(play)play.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="5" width="42" height="38" rx="7" fill="#f9ce78" stroke="#aa7134" stroke-width="2"/><path d="M10 14h28M10 24h28M10 34h28M15 10v28m9-28v28m9-28v28" stroke="#b98748" stroke-width="1.5"/><circle cx="15" cy="15" r="7" fill="#303948"/><circle cx="33" cy="33" r="7" fill="#fff6e5" stroke="#bb9b6a"/><circle cx="13" cy="13" r="1.5" fill="#9ba6af"/></svg>';
})();