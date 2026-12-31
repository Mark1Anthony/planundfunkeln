(() => {
  const id = document.currentScript.dataset.guide;
  const box = document.querySelector('#counts');
  if (!box || navigator.globalPrivacyControl || navigator.doNotTrack === '1' || !/^(lumi|plan)-(de|en)$/.test(id)) return;
  const send = kind => fetch('https://script.google.com/macros/s/AKfycbxa91owkQJ7nrJ18HdjzHnC2PaTKmVmyQeAhFc16bVvyuYyEKGYYmYBi0ZJczfikwo/exec', {
    method:'POST', mode:'no-cors', credentials:'omit', keepalive:true,
    referrerPolicy:'no-referrer', body:id+' '+kind
  }).catch(()=>{});
  const link=document.querySelector('aside a[href^="https://www.etsy.com/"]');
  if (!link) return;
  let counted=false;
  function count(e) {
    if(counted || (e.type==='auxclick' && e.button!==1)) return;
    counted=true; send('click');
  }
  box.hidden=false;
  const no=box.querySelector('#no'), yes=box.querySelector('#yes');
  no.onclick=()=>{box.hidden=true;link.removeEventListener('click',count);link.removeEventListener('auxclick',count)};
  yes.onclick=()=>{
    yes.hidden=true;
    no.textContent=document.documentElement.lang==='de'?'Weitere Messung stoppen':'Stop counting';
    send('view');link.addEventListener('click',count);link.addEventListener('auxclick',count);
  };
})();
