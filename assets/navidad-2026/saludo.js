/* Optional, once per tab/session; always available via the reopen button. */
(function(){
  'use strict';
  const dlg=document.getElementById('stcm-holiday'),frame=document.getElementById('stcm-holiday-game'),dismiss=document.getElementById('stcm-holiday-dismiss'),reopen=document.getElementById('stcm-holiday-reopen');
  if(!dlg||!frame||!dismiss||!reopen)return;
  const key='stcm_navidad2026_dismissed';
  const game='assets/navidad-2026/juego.html';
  let seen=false,previousOverflow='';
  try{seen=sessionStorage.getItem(key)==='1'}catch(e){}
  function showHoliday(){
    if(dlg.open)return;
    if(typeof dlg.showModal!=='function'){location.href=game;return;}
    try{
      dlg.showModal();
      frame.src=game;
      previousOverflow=document.body.style.overflow;
      document.body.style.overflow='hidden';
      dismiss.focus();
    }catch(e){if(dlg.open)dlg.close();frame.removeAttribute('src');document.body.style.overflow=previousOverflow;}
  }
  function closeHoliday(){
    if(!dlg.open)return;
    dlg.close();frame.src='about:blank';document.body.style.overflow=previousOverflow;
    try{sessionStorage.setItem(key,'1')}catch(e){}
    reopen.focus();
  }
  dismiss.addEventListener('click',closeHoliday);
  reopen.addEventListener('click',showHoliday);
  dlg.addEventListener('cancel',e=>{e.preventDefault();closeHoliday()});
  window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===frame.contentWindow&&e.data==='stcm-holiday-close')closeHoliday()});
  dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeHoliday()}});
  reopen.hidden=false;
  function firstVisit(){if(!seen&&typeof dlg.showModal==='function')showHoliday()}
  if(document.readyState==='complete')firstVisit();else window.addEventListener('load',firstVisit,{once:true});
})();
