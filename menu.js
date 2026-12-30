/* Consult and chat click tracking (GA4) */
document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href*="futureclinic.com"]'):null;if(!a||typeof gtag!=='function')return;var chat=/chat/i.test(a.innerText||a.getAttribute('aria-label')||'');gtag('event','generate_lead',{cta_type:chat?'chat':'consult',link_url:a.href,link_text:(a.innerText||'').trim().slice(0,60),page_path:location.pathname,cta_location:a.closest('.dock')?'sticky_bar':a.closest('.consult-nudge')?'inline':a.closest('.quick,.intro')?'top':'other'});},true);
function toggleMobileNav(btn) {
  var nav = document.getElementById('mobile-nav');
  var open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
}
function closeMobileNav() {
  var nav = document.getElementById('mobile-nav');
  var btn = document.querySelector('.nav-toggle');
  nav.classList.remove('open');
  if (btn) { btn.setAttribute('aria-expanded','false'); btn.setAttribute('aria-label','Open navigation menu'); }
}
window.addEventListener('resize', function() { if (window.innerWidth > 1000) closeMobileNav(); });
document.addEventListener('click', function(e) {
  var nav = document.getElementById('mobile-nav');
  var btn = document.querySelector('.nav-toggle');
  if (nav.classList.contains('open') && !nav.contains(e.target) && !btn.contains(e.target)) closeMobileNav();
});
document.getElementById('mobile-nav').addEventListener('keydown', function(e) {
  if (e.key === 'Escape') { closeMobileNav(); document.querySelector('.nav-toggle').focus(); }
});
