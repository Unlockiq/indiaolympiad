/* Free January maths events by Unlock IQ Institute (publisher): ribbon + labelled card. Changes and expires by itself, Indian time. */
(function(){
  var now=Date.now(), A=Date.parse('2027-01-18T00:00:00+05:30'), Z=Date.parse('2027-01-26T21:00:00+05:30');
  if(now>=Z) return;
  var both=now<A, p=location.pathname, U='?utm_source=indiaolympiad&utm_medium=publisher-banner&utm_campaign=jan-events';
  var S='https://papers.unlockiqinstitute.com/republic'+U, T='https://papers.unlockiqinstitute.com/republic/school'+U, I='https://www.unlockiqinstitute.com/live-events/'+U;
  var planner=/school-planner/.test(p);
  function link(h,t,c,ev){return '<a class="'+c+'" href="'+h+'" target="_blank" rel="noopener" data-ev="'+ev+'">'+t+'</a>';}
  function tile(d){return '<span class="je-t"><b>'+d+'</b>JAN</span>';}
  function run(){
    var css=document.createElement('style');
    css.textContent='.je-r{background:#E8A020;color:#0E1A3D;font-family:"IBM Plex Sans",system-ui,sans-serif;font-size:15px;line-height:1.35;padding:9px 16px;display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;justify-content:center;text-align:center;border-bottom:3px solid #0E1A3D}'+
    '.je-r a{background:#0E1A3D;color:#fff;font-weight:700;text-decoration:none;padding:6px 14px;border-radius:6px;white-space:nowrap}.je-r a:hover{background:#26366b}'+
    '.je-w{padding:28px 0}.je-c{max-width:1120px;margin:0 auto;background:#fff;border:1px solid #D5D8CF;border-left:6px solid #E8A020;border-radius:10px;padding:20px 24px;display:flex;gap:22px;align-items:center;color:#0E1A3D;font-family:"IBM Plex Sans",system-ui,sans-serif;box-sizing:border-box}'+
    '.je-o{padding:0 20px}.je-ts{display:flex;gap:10px;flex:none}.je-t{width:76px;padding:10px 0;border-radius:8px;background:#0E1A3D;color:#E8A020;text-align:center;font-size:13px;font-weight:700;letter-spacing:.1em}.je-t b{display:block;font-size:34px;line-height:1;color:#fff;letter-spacing:0}'+
    '.je-l{font-family:"IBM Plex Mono",monospace;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#7a5200}.je-c h3{font-family:"IBM Plex Serif",Georgia,serif;font-size:22px;line-height:1.25;margin:4px 0 8px;color:inherit}.je-c p{margin:0 0 5px;font-size:15px;line-height:1.5;color:inherit}'+
    '.je-a{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin:12px 0 8px}.je-b{background:#E8A020;color:#0E1A3D;font-weight:700;text-decoration:none;padding:11px 18px;border-radius:8px}.je-b:hover{background:#C9880F}.je-s{color:#0E1A3D;font-weight:600;text-decoration:underline;padding:6px 0}.je-c .je-f{font-size:13px;color:#5a6278}'+
    ':root[data-theme="dark"] .je-c{background:#141c34;border-color:#2a3350;border-left-color:#E8A020;color:#F6F7F3}:root[data-theme="dark"] .je-s{color:#F6F7F3}:root[data-theme="dark"] .je-l{color:#E8A020}:root[data-theme="dark"] .je-c .je-f{color:#aeb6cc}:root[data-theme="dark"] .je-t{background:#0a1022}'+
    '@media (max-width:640px){.je-h{display:none}.je-r{font-size:14px;gap:6px 10px}.je-c{flex-direction:column;align-items:flex-start;padding:18px;gap:14px}.je-b{display:block;text-align:center;width:100%;box-sizing:border-box}.je-a{width:100%}.je-x{width:100%}}@media print{.je-r,.je-w{display:none}}';
    document.head.appendChild(css);
    var r=document.createElement('aside');r.className='je-r';r.setAttribute('aria-label','Free live maths events by Unlock IQ Institute');
    r.innerHTML='<span><b>Free live maths events by Unlock IQ Institute</b><span class="je-h"> · Classes 1 to 11</span><br>'+(both?'17 Jan: Kaprekar Day · 26 Jan: Republic Day<span class="je-h"> Maths Challenge</span>':'26 Jan: Inter-School Republic Day Maths Challenge')+'</span>'+
      (planner?link(T,'Register your school','','jan-events-ribbon-school'):link(S,'Register free','','jan-events-ribbon'));
    var h=document.querySelector('header.topbar')||document.querySelector('.topbar'); if(h) h.insertAdjacentElement('afterend',r);
    var c=document.createElement('section');c.className='je-w';c.setAttribute('aria-label','Notice from the publisher');
    var lab='<div class="je-l">From the publisher · Unlock IQ Institute</div>', foot='<p class="je-f">Organised by Unlock IQ Institute, which publishes this site.</p>', b;
    if(planner) b='<h3>Free inter-school maths challenge on 26 January</h3><p>Register your school and get one link for all your students. Online, Classes 1 to 11, no fee.'+(both?' The same registration covers Kaprekar Day on 17 January.':'')+'</p><div class="je-a">'+link(T,'Register your school','je-b','jan-events-school')+link(I,'About the events','je-s','jan-events-about')+'</div>';
    else b='<h3>'+(both?'Two free online maths events in January':'Free online maths event on 26 January')+'</h3>'+(both?'<p><b>17 January:</b> Kaprekar Day, the Magic of 6174</p>':'')+'<p><b>26 January:</b> Inter-School Republic Day Maths Challenge</p><p>For Classes 1 to 11. '+(both?'Register once for both. ':'')+'No fee.</p><div class="je-a">'+link(S,both?'Register for both events':'Register','je-b','jan-events-student')+link(T,'Teachers: register your school','je-s','jan-events-school')+'</div>';
    c.innerHTML='<div class="je-o"><div class="je-c"><div class="je-ts">'+(both?tile(17):'')+tile(26)+'</div><div class="je-x">'+lab+b+foot+'</div></div></div>';
    var cal=document.querySelector('.calendar-section'), rail=document.querySelector('.pub-rail'), main=document.querySelectorAll('body > section');
    if(planner&&main.length) main[main.length-1].insertAdjacentElement('afterend',c);
    else if(cal) cal.insertAdjacentElement('afterend',c);
    else if(rail) rail.insertAdjacentElement('beforebegin',c);
    [r,c].forEach(function(n){n.addEventListener('click',function(e){var a=e.target.closest('a[data-ev]');if(a&&window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:a.getAttribute('data-ev'),title:a.textContent,event:true});});});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
