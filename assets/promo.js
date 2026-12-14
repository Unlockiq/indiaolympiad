/* Publisher pop-up: Ganit Diwas 22 Challenge (Unlock IQ). Auto-expires after 22 Dec 2026, 8 PM IST. */
(function(){
  var END=Date.parse('2026-12-22T20:00:00+05:30'), KEY='promoGD2026', HREF='https://www.unlockiqinstitute.com/ganit-diwas/?utm_source=indiaolympiad&utm_medium=publisher-popup&utm_campaign=ganit-diwas-2026';
  if(Date.now()>END) return;
  if(/\/olympiads\//.test(location.pathname)) return; /* never on organiser profile pages */
  var today=new Date().toISOString().slice(0,10);
  try{ if(localStorage.getItem(KEY)===today) return; }catch(e){}
  var base=(document.currentScript&&document.currentScript.src)||'';
  var img=base.replace(/promo\.js.*$/,'promo/ganit-diwas-2026.jpg');
  function show(){
    var css=document.createElement('style');
    css.textContent='.gd-ov{position:fixed;inset:0;z-index:9999;background:rgba(14,26,61,.62);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .25s}'+
    '.gd-ov.on{opacity:1}.gd-box{position:relative;width:min(520px,100%);max-height:94vh;overflow:auto;background:#F6F7F3;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.45);font-family:"IBM Plex Sans",system-ui,sans-serif;color:#0E1A3D}'+
    '.gd-lab{font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.12em;text-transform:uppercase;padding:10px 46px 8px 14px;color:#5a6278}'+
    '.gd-box img{display:block;width:100%;height:auto}.gd-cta{display:block;margin:14px;padding:13px;border-radius:9px;background:#E8A020;color:#0E1A3D;font-weight:700;text-align:center;text-decoration:none;font-size:16px}.gd-cta:hover{background:#C9880F}'+
    '.gd-x{position:absolute;top:4px;right:6px;width:36px;height:36px;border:0;background:none;font-size:26px;line-height:1;color:#0E1A3D;cursor:pointer}'+
    ':root[data-theme="dark"] .gd-box{background:#16224a;color:#F6F7F3}:root[data-theme="dark"] .gd-lab{color:#aeb6cc}:root[data-theme="dark"] .gd-x{color:#F6F7F3}';
    document.head.appendChild(css);
    var ov=document.createElement('div');ov.className='gd-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Ganit Diwas 22 Challenge');
    ov.innerHTML='<div class="gd-box"><div class="gd-lab">From the publisher · Unlock IQ Institute</div><button class="gd-x" aria-label="Close">&times;</button>'+
      '<a href="'+HREF+'" target="_blank" rel="noopener"><img src="'+img+'" alt="Ganit Diwas 22 Challenge on National Mathematics Day, Tue 22 Dec, 8 AM to 8 PM, free for Classes 1 to 11"></a>'+
      '<a class="gd-cta" href="'+HREF+'" target="_blank" rel="noopener">Register free for Ganit Diwas &rarr;</a></div>';
    document.body.appendChild(ov);requestAnimationFrame(function(){ov.classList.add('on');});
    function close(){try{localStorage.setItem(KEY,today);}catch(e){} ov.remove();document.removeEventListener('keydown',esc);}
    function esc(e){if(e.key==='Escape')close();}
    ov.addEventListener('click',function(e){if(e.target===ov||e.target.classList.contains('gd-x'))close();});
    ov.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem(KEY,today);}catch(e){}});});
    document.addEventListener('keydown',esc);
    ov.querySelector('.gd-x').focus();
  }
  function later(){setTimeout(show,4000);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',later);else later();
})();
