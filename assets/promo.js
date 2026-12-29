/* Publisher header strip + once-a-day pop-up: Maharashtra Scholarship practice packs (Unlock IQ). Auto-expires when the exam day begins, 21 Feb 2027 IST. */
(function(){
  var END=Date.parse('2027-02-21T00:00:00+05:30'), KEY='promoMSP2027';
  if(Date.now()>END) return;
  if(/\/olympiads\//.test(location.pathname)) return; /* never on organiser profile pages */
  var today=new Date().toISOString().slice(0,10);
  function seen(k){try{return localStorage.getItem(k)===today;}catch(e){return false;}}
  function mark(k){try{localStorage.setItem(k,today);}catch(e){}}
  var U='?utm_source=indiaolympiad&utm_medium=header-strip&utm_campaign=maha-scholarship-pack', B='https://papers.unlockiqinstitute.com/scholarship/';
  function show(){
    var css=document.createElement('style');
    css.textContent='.ms-bar{position:relative;background:#7CCBF2;color:#0E1A3D;font-family:"IBM Plex Sans",system-ui,sans-serif;font-size:15px;line-height:1.35;padding:9px 46px 9px 16px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:center;text-align:center}'+
    '.ms-new{background:#B3261E;color:#fff;font-weight:700;font-size:12px;letter-spacing:.06em;padding:3px 8px;border-radius:4px;animation:msp 1.4s ease-in-out infinite}'+
    '@keyframes msp{50%{transform:scale(1.12)}}@media (prefers-reduced-motion:reduce){.ms-new{animation:none}}'+
    '.ms-bar a{background:#0E1A3D!important;color:#fff!important;font-weight:700;text-decoration:none;padding:6px 13px;border-radius:6px;white-space:nowrap}.ms-bar a:hover{background:#26366b!important}'+
    '.ms-x{position:absolute;top:2px;right:4px;width:40px;height:40px;border:0;background:none;color:#0E1A3D;font-size:24px;line-height:1;cursor:pointer}'+
    '.ms-s{display:none}@media (max-width:640px){.ms-bar{font-size:14px;padding:8px 40px 8px 12px}.ms-l{display:none}.ms-s{display:inline}}@media print{.ms-bar{display:none}}';
    document.head.appendChild(css);
    var b=document.createElement('aside');b.className='ms-bar';b.setAttribute('aria-label','Maharashtra Scholarship practice papers');
    b.innerHTML='<span class="ms-new">NEW</span><span class="ms-l"><b>Maharashtra Scholarship, 21 Feb 2027:</b> Maths and Intelligence papers with free English papers, <b>₹249</b></span>'+
      '<span class="ms-s"><b>Maharashtra Scholarship papers ₹249</b><br>Maths + Intelligence, English free</span>'+
      '<span><a href="'+B+'std-4'+U+'" target="_blank" rel="noopener">Std 4</a> <a href="'+B+'std-7'+U+'" target="_blank" rel="noopener">Std 7</a></span>'+
      '<button class="ms-x" type="button" aria-label="Close">&times;</button>';
    document.body.insertBefore(b,document.body.firstChild);
    b.querySelector('.ms-x').addEventListener('click',function(){mark(KEY); b.remove();});
  }
  function popup(){
    var P=KEY+'pop2'; if(seen(P)) return;
    var days=Math.max(1,Math.ceil((END-Date.now())/864e5));
    var V=U.replace('header-strip','popup'), css=document.createElement('style');
    css.textContent='.mp-ov{position:fixed;inset:0;z-index:9999;background:rgba(14,26,61,.6);display:flex;align-items:center;justify-content:center;padding:16px}'+
    '.mp{position:relative;box-sizing:border-box;width:min(440px,100%);max-height:92vh;overflow:auto;background:#BFE6FA;color:#0E1A3D;border-top:10px solid #4DB5E8;border-radius:14px;padding:22px 22px 20px;text-align:center;font-family:"IBM Plex Sans",system-ui,sans-serif;font-size:16px;line-height:1.45;box-shadow:0 20px 60px rgba(0,0,0,.45)}'+
    '.mp *{box-sizing:border-box}.mp:focus{outline:none}.mp .mp-h{font-family:inherit;font-weight:800;font-size:clamp(25px,7.6vw,34px);line-height:1.15;margin:12px 0 12px;color:#B3261E;animation:mpb 1.2s ease-in-out infinite}.mp-h span{display:block;font-size:.68em;color:#0E1A3D;margin-top:5px}.mp-h em{display:block;font-style:normal;margin-top:3px}'+
    '@keyframes mpb{0%,55%,100%{opacity:1}75%,85%{opacity:.15}}@media (prefers-reduced-motion:reduce){.mp .mp-h{animation:none}}'+
    '.mp-d{display:inline-block;background:#0E1A3D;color:#fff;border-radius:10px;padding:6px 18px;margin:0 0 10px;font-size:18px;font-weight:600}.mp-d b{font-size:32px;line-height:1.1;color:#FFD166;vertical-align:-3px;margin-right:4px}.mp .mp-t{font-size:18px;margin-bottom:4px}.mp p{margin:0 0 12px;color:#0E1A3D}'+
    '.mp ul{list-style:none;margin:0 0 14px;padding:12px 14px;background:#fff;border-radius:10px;text-align:left;color:#0E1A3D}.mp li{padding:4px 0 4px 26px;position:relative;margin:0}.mp li:before{content:"\\2713";position:absolute;left:2px;color:#1A6B45;font-weight:700}'+
    '.mp-b{display:flex;gap:10px}.mp-b a{flex:1;background:#0E1A3D;color:#fff;text-decoration:none;font-weight:700;padding:13px 6px;border-radius:9px}.mp-b a:hover{background:#26366b}'+
    '@media (max-height:640px){.mp{padding:10px 18px 14px}.mp-n{display:none}.mp .mp-h{margin:6px 30px 8px;font-size:24px}.mp ul{padding:8px 12px;margin-bottom:10px;font-size:15px}.mp li{padding-top:2px;padding-bottom:2px}.mp-b a{padding:11px 6px}}'+
    '.mp-x{position:absolute;top:2px;right:4px;width:44px;height:44px;border:0;background:none;color:#0E1A3D;font-size:28px;line-height:1;cursor:pointer}';
    document.head.appendChild(css);
    var o=document.createElement('div');o.className='mp-ov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby','mpT');
    o.innerHTML='<div class="mp" tabindex="-1"><button class="mp-x" type="button" aria-label="Close">&times;</button><h2 id="mpT" class="mp-h">Maharashtra Scholarship<span>Sunday, 21 February 2027</span><em>Practice Papers</em></h2>'+
      '<div class="mp-d"><b>'+days+'</b> '+(days===1?'day':'days')+' left for the exam</div>'+
      '<p class="mp-t"><b>Solve these papers fast for real practice.</b></p>'+
      '<p class="mp-n">The exam gives 90 minutes for 75 questions. That is just 72 seconds each.</p>'+
      '<ul><li><b>5 Maths + 5 Intelligence papers</b></li><li><b>5 English papers free</b></li><li><b>Solutions to every question</b></li></ul>'+
      '<div class="mp-b"><a href="'+B+'std-4'+V+'" target="_blank" rel="noopener">Std 4 · ₹249</a><a href="'+B+'std-7'+V+'" target="_blank" rel="noopener">Std 7 · ₹249</a></div></div>';
    var last=document.activeElement;
    function close(){mark(P);o.remove();document.removeEventListener('keydown',key);if(last&&last.focus)last.focus();}
    function key(e){if(e.key==='Escape')return close();if(e.key!=='Tab')return;var f=o.querySelectorAll('button,a'),a=f[0],z=f[f.length-1];if(e.shiftKey&&(document.activeElement===a||document.activeElement===o.firstChild)){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}
    o.addEventListener('click',function(e){if(e.target===o||e.target.classList.contains('mp-x')||e.target.closest('.mp-b a'))close();});
    document.addEventListener('keydown',key);document.body.appendChild(o);o.firstChild.focus();
  }
  function go(){if(!seen(KEY))show();setTimeout(popup,3000);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
