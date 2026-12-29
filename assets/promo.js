/* Publisher header strip: Maharashtra Scholarship practice packs (Unlock IQ). Auto-expires when the exam day begins, 21 Feb 2027 IST. */
(function(){
  var END=Date.parse('2027-02-21T00:00:00+05:30'), KEY='promoMSP2027';
  if(Date.now()>END) return;
  if(/\/olympiads\//.test(location.pathname)) return; /* never on organiser profile pages */
  var today=new Date().toISOString().slice(0,10);
  try{ if(localStorage.getItem(KEY)===today) return; }catch(e){}
  var U='?utm_source=indiaolympiad&utm_medium=header-strip&utm_campaign=maha-scholarship-pack', B='https://papers.unlockiqinstitute.com/scholarship/';
  function show(){
    var css=document.createElement('style');
    css.textContent='.ms-bar{position:relative;background:#E8A020;color:#0E1A3D;font-family:"IBM Plex Sans",system-ui,sans-serif;font-size:15px;line-height:1.35;padding:9px 46px 9px 16px;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:center;text-align:center}'+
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
    b.querySelector('.ms-x').addEventListener('click',function(){try{localStorage.setItem(KEY,today);}catch(e){} b.remove();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show();
})();
