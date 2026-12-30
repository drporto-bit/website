(function(){
  var links=[].slice.call(document.querySelectorAll('.atlas-zoom'));
  if(!links.length||!window.HTMLDialogElement)return;
  var d=document.createElement('dialog');d.className='atlas-lb';d.setAttribute('aria-label','Enlarged image');
  d.innerHTML='<figure><div class="lb-img"><img alt=""><button class="lb-p" aria-label="Previous image">\u2039</button><button class="lb-n" aria-label="Next image">\u203a</button></div><figcaption></figcaption></figure><button class="lb-x" aria-label="Close">\u00d7</button>';
  document.body.appendChild(d);
  var img=d.querySelector('img'),cap=d.querySelector('figcaption'),set=[],i=0;
  function show(k){i=(k+set.length)%set.length;var a=set[i],t=a.querySelector('img'),fc=a.parentNode.querySelector('figcaption');
    img.src=a.getAttribute('href');img.alt=t.alt;cap.innerHTML=(fc?fc.innerHTML:'')+' <span style="color:#6a7a76">AI-generated illustration, not a real patient. www.skincare.md</span>';
    var multi=set.length>1;d.querySelector('.lb-p').hidden=!multi;d.querySelector('.lb-n').hidden=!multi;}
  links.forEach(function(a){a.addEventListener('click',function(e){
    if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
    var g=a.closest('.atlas-grid');set=[].slice.call(g.querySelectorAll('.atlas-zoom'));show(set.indexOf(a));d.showModal();
    if(window.gtag)gtag('event','atlas_enlarge',{atlas_id:a.parentNode.getAttribute('data-atlas-id')});});});
  d.querySelector('.lb-x').onclick=function(){d.close()};
  d.querySelector('.lb-p').onclick=function(){show(i-1)};
  d.querySelector('.lb-n').onclick=function(){show(i+1)};
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
  d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
  d.addEventListener('close',function(){img.removeAttribute('src')});
})();
