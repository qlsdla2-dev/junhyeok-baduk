self.onmessage=async function(e){
  var d=e.data;
  try{
    var bytes=Uint8Array.from(atob(d.wasm),function(c){return c.charCodeAt(0)});
    var module=await WebAssembly.instantiate(bytes,{});
    var w=module.instance.exports;
    w.init(d.n,d.side,d.seed,d.level);
    for(var i=0;i<d.moves.length;i++)if(w.replay(d.moves[i])!==0)throw new Error('기보 오류');
    self.postMessage({move:w.ai_move()});
  }catch(err){self.postMessage({move:-2})}
};