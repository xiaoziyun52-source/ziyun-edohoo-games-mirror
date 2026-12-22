async function readModelBank(){
 if(location.protocol==='file:')throw Error(startup.lang('Abra JOGAR.html na versão portátil ou sirva a pasta dist por HTTP.','Open JOGAR.html in the portable edition or serve dist over HTTP.'));
 if(!window.DecompressionStream)throw Error(startup.lang('Atualize o navegador ou use a versão portátil.','Update your browser or use the portable build.'));
 const response=await fetch('./district.bin');
 if(!response.ok)throw Error('district.bin • HTTP '+response.status);
 const reader=response.body.pipeThrough(new DecompressionStream('gzip')).getReader();
 let offset=0;
 const bank=new Uint8Array(bankSize);
 for(;;){
  const {value,done}=await reader.read();
  if(done)break;
  bank.set(value,offset);
  offset+=value.length;
  const pc=Math.floor(100*offset/bankSize);
  startup.progress(10+.48*pc,'Carregando modelos · '+pc+'%','Loading models · '+pc+'%');
 }
 if(offset!==bankSize)throw Error('Incomplete district.bin');
 return bank.buffer;
}
