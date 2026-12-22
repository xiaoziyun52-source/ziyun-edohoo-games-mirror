'use strict';
// Independent of Three so an engine or model download failure can still be explained.
const startup=(()=>{
 const id=k=>document.getElementById(k), stage=id('stage'), bar=id('startupBar');
 const pt=/^pt/i.test(navigator.language), lang=(br,en)=>pt?br:en;
 const embedded=window.self!==window.top, out=id('outside');
 const retry=id('retry'), info=id('troubleshoot'), screen=id('loading');
 let failed=false,complete=false,timer;
 if(embedded && /^https?:$/.test(location.protocol)){
  out.href=location.href;out.hidden=false;out.textContent=lang('Abrir em outra aba','Open in a new tab');
 }
 retry.onclick=()=>location.reload();
 retry.textContent=lang('Tentar novamente','Retry');
 function wait(){
  clearTimeout(timer);
  timer=setTimeout(()=>{
   info.hidden=false;
   id('reason').textContent=lang('Está demorando mais que o esperado. Você pode aguardar ou tentar novamente.','This is taking longer than expected. You can wait or retry.');
  },45000);
 }
 function progress(n,br,en){
  if(failed||complete)return;
  bar.value=n;stage.textContent=lang(br,en);
  info.hidden=true;wait();
 }
 function fail(error,advice){
  if(failed)return;
  failed=true;clearTimeout(timer);
  screen.hidden=false;info.hidden=false;bar.hidden=true;
  stage.textContent=advice||lang('Falha ao iniciar o jogo','Unable to start the game');
  id('reason').textContent=String(error?.message||error||'').slice(0,270);
  if(document.pointerLockElement)document.exitPointerLock();
 }
 function finish(){
  if(failed)return false;
  clearTimeout(timer);complete=true;screen.hidden=true;return true;
 }
 window.addEventListener('error',e=>{
  if(complete)return;
  if(e.target?.tagName==='SCRIPT')fail(e.target.src.split('/').pop(),lang('Um arquivo do jogo não carregou.','A game file failed to load.'));
  else if(e.message)fail(e.message);
 },true);
 window.addEventListener('unhandledrejection',e=>{if(!complete)fail(e.reason)});
 const canvas=id('game');
 canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();
  fail(lang('Feche outras abas 3D e tente novamente.','Close other 3D tabs and retry.'),lang('A conexão com a GPU foi perdida','GPU connection lost'));
 });
 progress(3,'Iniciando o motor gráfico','Starting renderer');
 let gl;
 try{gl=canvas.getContext('webgl2',{powerPreference:'high-performance',alpha:false,antialias:false})}catch{}
 if(!gl)fail(lang('Use o Chrome ou Edge com aceleração gráfica ativada. Se estiver na prévia, abra o jogo em uma aba do navegador.','Open the game in Chrome or Edge with graphics acceleration enabled. If embedded, try a separate tab.'),lang('WebGL 2 indisponível','WebGL 2 unavailable'));
 return {progress,finish,fail,lang,gl,get failed(){return failed}};
})();
