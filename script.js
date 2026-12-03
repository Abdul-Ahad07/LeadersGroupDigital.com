document.addEventListener("DOMContentLoaded", function(){
  var menu = document.getElementById("sideMenu");
  var overlay = document.getElementById("overlay");
  function openMenu(){ if(menu) menu.classList.add("open"); if(overlay) overlay.classList.add("show"); }
  function closeMenu(){ if(menu) menu.classList.remove("open"); if(overlay) overlay.classList.remove("show"); }
  var openBtn = document.getElementById("hamburgerBtn");
  var closeBtn = document.getElementById("closeBtn");
  if(openBtn) openBtn.addEventListener("click", openMenu);
  if(closeBtn) closeBtn.addEventListener("click", closeMenu);
  if(overlay) overlay.addEventListener("click", closeMenu);
  document.querySelectorAll(".menu-link").forEach(function(l){ l.addEventListener("click", closeMenu); });

  function showTab(id){
    ['duty','services','team','portfolio','contact'].forEach(function(t){
      var el = document.getElementById('tab-'+t); if(el) el.classList.add('hidden');
    });
    var target = document.getElementById('tab-'+id); if(target) target.classList.remove('hidden');
    document.querySelectorAll('[data-tab-btn]').forEach(function(b){ b.classList.remove('active'); });
    var activeBtn = document.querySelector('[data-tab-btn="'+id+'"]'); if(activeBtn) activeBtn.classList.add('active');
    closeMenu();
  }
  window.showTab = showTab;
  window.openMenu = openMenu;
  window.closeMenu = closeMenu;
  document.querySelectorAll('[data-tab-btn]').forEach(function(btn){
    btn.addEventListener("click", function(){ showTab(btn.getAttribute('data-tab-btn')); });
  });
  document.querySelectorAll('.side-menu [data-tab]').forEach(function(link){
    link.addEventListener("click", function(e){ e.preventDefault(); showTab(link.getAttribute('data-tab')); });
  });
});
