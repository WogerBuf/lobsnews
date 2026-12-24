// Red-and-green look for 25 Dec 2026 (New York date) only; ?rg=1 previews it any day.
(function(){
  var d=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York'}).format(new Date());
  if(d!=='2026-12-25'&&!/[?&]rg=1(&|$)/.test(location.search))return;
  var s=document.createElement('style');
  s.textContent=':root{--blue:#1E5B3A;--blue-soft:rgba(30,91,58,.10);--amber:#A8231B;--amber-soft:rgba(168,35,27,.10);--line:#E2C9C3;}'
   +'html{border-top:10px solid #A8231B;}body{box-shadow:inset 0 6px 0 #1E5B3A;}'
   +'.card{border-top:4px solid #A8231B;}.grid>.card:nth-child(even){border-top-color:#1E5B3A;}'
   +'.cat{color:#A8231B;font-weight:600;}';
  document.head.appendChild(s);
})();
