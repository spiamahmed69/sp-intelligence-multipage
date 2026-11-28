
(function(){
"use strict";
function tick(){
  var el=document.getElementById('dhaka-clock'); if(!el) return;
  try{
    var now=new Date();
    el.textContent=new Intl.DateTimeFormat('bn-BD',{timeZone:'Asia/Dhaka',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}).format(now)+' (ঢাকা)';
    var d=document.getElementById('dhaka-date');
    if(d){
      var g=new Intl.DateTimeFormat('bn-BD',{timeZone:'Asia/Dhaka',weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
      var bn='',hj='';
      try{bn=new Intl.DateTimeFormat('bn-BD-u-ca-bengali',{timeZone:'Asia/Dhaka',day:'numeric',month:'long',year:'numeric'}).format(now);}catch(e){}
      try{hj=new Intl.DateTimeFormat('bn-BD-u-ca-islamic',{timeZone:'Asia/Dhaka',day:'numeric',month:'long',year:'numeric'}).format(now);}catch(e){}
      d.textContent=g+(bn?' · বাংলা: '+bn:'')+(hj?' · হিজরি (আনুমানিক): '+hj:'');
    }
  }catch(e){ el.textContent='ঢাকা সময়'; }
}
tick(); setInterval(tick,1000);
var dict={
 'nav-home':['হোম','Home'],'nav-daily':['দৈনিক ব্রিফিং','Daily briefing'],
 'nav-archive':['আর্কাইভ','Archive'],'nav-topics':['বিষয়','Topics'],
 'nav-method':['পদ্ধতি','Methodology'],'nav-about':['আমাদের সম্পর্কে','About us'],
 'nav-admin':['অ্যাডমিন','Admin'],'hero-kicker':['প্রতিদিন সকাল ৮টায়','Every morning at 8:00']
};
var lang='bn';
var btn=document.getElementById('lang-toggle');
if(btn){btn.addEventListener('click',function(){
  lang=(lang==='bn')?'en':'bn';
  btn.textContent=(lang==='bn')?'বাংলা | EN':'BN | English';
  Object.keys(dict).forEach(function(k){
    document.querySelectorAll('[data-i18n="'+k+'"]').forEach(function(el){
      el.textContent=dict[k][lang==='bn'?0:1];
    });
  });
});}
var f=document.getElementById('contact-form');
if(f){f.addEventListener('submit',function(ev){ev.preventDefault();
  var m=document.getElementById('contact-msg'); if(m){m.textContent='ধন্যবাদ — এটি একটি ডেমো ফর্ম; আপনার বার্তা কোথাও পাঠানো হয়নি।';}
});}
})();
