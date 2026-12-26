(function(){
  var menuToggle=document.getElementById('menuToggle');
  var primaryLinks=document.getElementById('primaryLinks');
  function setMenu(open){
    if(!menuToggle||!primaryLinks)return;
    menuToggle.setAttribute('aria-expanded',String(open));
    menuToggle.textContent=open ? 'Close' : 'Explore';
    menuToggle.setAttribute('aria-label',open ? 'Close evidence navigation' : 'Explore evidence navigation');
    primaryLinks.dataset.open=String(open);
  }
  if(menuToggle&&primaryLinks){
    menuToggle.addEventListener('click',function(){setMenu(menuToggle.getAttribute('aria-expanded')!=='true');});
    primaryLinks.querySelectorAll('a').forEach(function(link){link.addEventListener('click',function(){setMenu(false);});});
    document.addEventListener('keydown',function(event){if(event.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true'){setMenu(false);menuToggle.focus();}});
    window.addEventListener('resize',function(){if(window.innerWidth>720)setMenu(false);});
  }
})();
