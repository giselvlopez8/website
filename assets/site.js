function track(name){
  try{ if(window.goatcounter && window.goatcounter.count){ window.goatcounter.count({path:name,title:name,event:true}); } }catch(e){}
}
function toast(msg){
  var t=document.querySelector('.toast'); if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t);}
  t.textContent=msg; t.classList.add('on'); setTimeout(function(){t.classList.remove('on')},1800);
}
function copyFrom(id,eventName){
  var text=document.getElementById(id).textContent;
  var done=function(){toast('Copied');track(eventName);};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallback(text);done();});}
  else{fallback(text);done();}
}
function fallback(text){var a=document.createElement('textarea');a.value=text;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();}
function downloadText(id,filename,eventName,type){
  var text=document.getElementById(id).textContent;
  var blob=new Blob([text],{type:type||'text/markdown'});
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();a.remove();
  track(eventName);
}
