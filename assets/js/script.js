(function(){
  var root=document.documentElement, reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=window.matchMedia('(pointer: fine)').matches;

  /* Tema claro/escuro */
  var btn=document.getElementById('themeBtn');
  function lang(){return document.documentElement.dataset.uiLang==='en'?'en':'pt';}
  function label(){var en=lang()==='en', dark=root.getAttribute('data-theme')==='dark';
    var ic=document.getElementById('themeIcon'), lb=document.getElementById('themeLabel');
    if(ic) ic.textContent=dark?'☀':'◐';
    if(lb) lb.textContent=dark?(en?'Light':'Claro'):(en?'Dark':'Escuro');
    else btn.textContent=dark?(en?'☀ Light':'☀ Claro'):(en?'◐ Dark':'◐ Escuro');}
  function setTheme(t){root.setAttribute('data-theme',t);try{localStorage.setItem('en-theme',t);}catch(e){}label();}
  var q=new URLSearchParams(location.search).get('theme'), saved=null;
  try{saved=localStorage.getItem('en-theme');}catch(e){}
  if(q==='light'||q==='dark')setTheme(q);
  else if(saved)setTheme(saved);
  else if(window.matchMedia('(prefers-color-scheme: dark)').matches)setTheme('dark'); else label();
  btn.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark');});

  /* Marquee duplicado + velocidade reage à rolagem */
  var track=document.getElementById('marqueeTrack');
  track.innerHTML+=track.innerHTML;
  var marquee=document.getElementById('marquee');
  function marqueeSpeed(v){ if(reduced)return; marquee.style.setProperty('--speed', Math.max(6, 26 - v*2) + 's'); }

  /* Hero: letras que reagem ao mouse/toque */
  var name=document.getElementById('heroName');
  var nodes=[].slice.call(name.childNodes), html='';
  nodes.forEach(function(n){
    if(n.nodeType===3){ n.textContent.split('').forEach(function(c){ html+= c==='\n' ? '<br>' : '<span class="ch">'+c+'</span>'; }); }
    else if(n.tagName==='BR'){ html+='<br>'; }
    else { html+='<span class="dot">.</span>'; }
  });
  name.innerHTML=html;
  var letters=name.querySelectorAll('.ch');
  letters.forEach(function(l){
    l.addEventListener('pointerenter',function(){ if(!reduced) l.classList.add('hot'); });
    l.addEventListener('pointerleave',function(){ l.classList.remove('hot'); });
    l.addEventListener('click',function(){ if(reduced)return; l.classList.remove('pop'); void l.offsetWidth; l.classList.add('pop'); });
  });
  function paintDrawHint(){var dw=document.getElementById('drawWord');if(!dw)return;
    if(!fine) dw.textContent=lang()==='en'?'Tap the letters of my name.':'Toque nas letras do meu nome.';
    dw.classList.add('on');}
  setTimeout(paintDrawHint,400);

  /* Cursor customizado (só mouse) */
  var cur=document.getElementById('cursor');
  if(fine && !reduced){
    document.addEventListener('pointermove',function(e){
      cur.style.opacity='1';
      cur.style.transform='translate('+(e.clientX-7)+'px,'+(e.clientY-7)+'px)';
    },{passive:true});
    document.querySelectorAll('a,button,.card,.tech,.ch').forEach(function(el){
      el.addEventListener('pointerenter',function(){cur.classList.add('big');});
      el.addEventListener('pointerleave',function(){cur.classList.remove('big');});
    });
  }

  /* Fantasma reage ao mouse: parallax + inclinação/distorção conforme o cursor */
  var ghostEl=document.getElementById('sectionGhost'), heroEl=document.querySelector('.hero');
  if(fine && !reduced && ghostEl && heroEl){
    heroEl.addEventListener('pointermove',function(e){
      var r=heroEl.getBoundingClientRect();
      var nx=(e.clientX-r.left)/r.width-.5, ny=(e.clientY-r.top)/r.height-.5;
      ghostEl.style.setProperty('--gx',(nx*44)+'px');
      ghostEl.style.setProperty('--gskew',(nx*7)+'deg');
      ghostEl.style.setProperty('--grot',(nx*2.5)+'deg');
    },{passive:true});
    heroEl.addEventListener('pointerleave',function(){
      ghostEl.style.setProperty('--gx','0px'); ghostEl.style.setProperty('--gskew','0deg'); ghostEl.style.setProperty('--grot','0deg');
    });
  }


  /* Tilt leve nos cards de projeto (só mouse) */
  if(fine && !reduced){
    document.querySelectorAll('.tilt-card').forEach(function(card){
      card.addEventListener('pointermove',function(e){
        var r=card.getBoundingClientRect();
        var x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
        card.style.transform='perspective(900px) rotateY('+(x*4)+'deg) rotateX('+(-y*4)+'deg)';
      });
      card.addEventListener('pointerleave',function(){ card.style.transform=''; });
    });
  }

  /* Cards de atuação expandem (clique/toque/teclado) */
  document.querySelectorAll('.card').forEach(function(c){
    function toggle(){ c.classList.toggle('open'); syncCardHint(c); }
    c.addEventListener('click',toggle);
    c.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); toggle(); }});
  });

  /* Projetos: botão expande o "por que importa" */
  document.querySelectorAll('.toggle-details').forEach(function(b){
    b.addEventListener('click',function(){
      var p=b.closest('.project'); p.classList.toggle('open');
      syncToggleLabel(b);
    });
  });

  /* Pills marcam/desmarcam */
  document.querySelectorAll('.tech').forEach(function(p){
    p.addEventListener('click',function(){ p.classList.toggle('pinned'); });
  });

  /* Reveals palavra por palavra + entradas com direção */
  function splitHeadings(){
    document.querySelectorAll('h2.split').forEach(function(h){
      h.innerHTML=h.textContent.trim().split(/\s+/).map(function(w,i){return '<span class="word" style="transition-delay:'+(i*70)+'ms">'+w+'</span>';}).join(' ');
    });
  }
  splitHeadings();
  document.querySelectorAll('.reveal').forEach(function(el,i){ el.style.transitionDelay=((i%4)*90)+'ms'; });
  /* Fantasma dinâmico: o título da seção em vista surge ao fundo, com transparência */
  var sectionGhost=document.getElementById('sectionGhost'), currentGhost='FRONT-END', ghostTimer=null;
  function setGhost(text){
    if(text===currentGhost){ sectionGhost.classList.add('show'); return; }
    currentGhost=text;
    sectionGhost.classList.add('swap');
    clearTimeout(ghostTimer);
    ghostTimer=setTimeout(function(){
      sectionGhost.textContent=text;
      sectionGhost.classList.remove('swap');
      sectionGhost.classList.add('show');
    },300);
  }
  var ioGhost=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ setGhost(e.target.getAttribute('data-ghost')||'FRONT-END'); } });
  },{rootMargin:'-35% 0px -55% 0px'});
  document.querySelectorAll('[data-ghost]').forEach(function(el){ ioGhost.observe(el); });
  sectionGhost.classList.add('show');

  var ioSec=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in-view'); } }); },{threshold:.1});
  document.querySelectorAll('section.block').forEach(function(el){ ioSec.observe(el); });
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in','revealed'); io.unobserve(e.target);} });
  },{threshold:.15});
  document.querySelectorAll('.reveal, h2.split').forEach(function(el){ io.observe(el); });

  /* Manifesto: palavras acendem com o scroll */
  var m=document.getElementById('manifestoText');
  function accentWords(){return document.documentElement.dataset.uiLang==='en'?['accessible']:['acessíveis'];}
  function renderManifesto(text){
    m.innerHTML=text.trim().split(/\s+/).map(function(w){ return '<span class="w'+(accentWords().indexOf(w)>=0?' accent':'')+'">'+w+'</span>'; }).join(' ');
    spans=m.querySelectorAll('.w'); manifesto();
  }
  var spans=[];
  renderManifesto(m.textContent);
  function manifesto(){
    var r=m.getBoundingClientRect(), vh=window.innerHeight;
    var p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.4)));
    var n=Math.floor(p*spans.length);
    spans.forEach(function(s,i){ s.classList.toggle('on', i<n); });
  }

  /* Scroll: progresso, pincel de vinho, parallax do fantasma, marquee */
  var bar=document.getElementById('progress'), paint=document.getElementById('paint');
  var lastY=window.scrollY, lastT=Date.now();
  function onScroll(){
    var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
    var p=max>0?h.scrollTop/max:0;
    bar.style.width=(p*100)+'%';
    paint.style.setProperty('--paint',(p*100)+'%');
    /* Nav fixo: quando o hero sai da tela, a foto "vai" para o nav, ao lado
       do nome; ao voltar ao topo, o nav volta ao normal, sem a miniatura. */
    var heroEl=document.querySelector('.hero');
    if(heroEl){ document.querySelector('header').classList.toggle('scrolled', heroEl.getBoundingClientRect().bottom < 90); }
    if(!reduced && name) name.style.transform='translateY('+(-h.scrollTop*.06)+'px)';
    var now=Date.now(), v=Math.abs(h.scrollTop-lastY)/Math.max(1,now-lastT);
    marqueeSpeed(v*100); lastY=h.scrollTop; lastT=now;
    manifesto();
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();

  /* Sincroniza rótulos abrir/fechar com o idioma atual */
  function syncCardHint(c){
    var h=c.querySelector('.hint'); if(!h) return;
    h.textContent=c.classList.contains('open')?(lang()==='en'?'\u2212 close':'\u2212 fechar'):(lang()==='en'?'+ detail':'+ detalhe');
  }
  function syncToggleLabel(b){
    var open=b.closest('.project').classList.contains('open');
    b.textContent=open?(lang()==='en'?'Why this project? \u2212':'Por que este projeto? \u2212')
                       :(lang()==='en'?'Why this project? +':'Por que este projeto? +');
  }
  function syncToggles(){
    document.querySelectorAll('.card').forEach(syncCardHint);
    document.querySelectorAll('.toggle-details').forEach(syncToggleLabel);
  }

  /* Menu mobile (dialog) */
  var panel=document.getElementById('nav-panel'), menuBtn=document.getElementById('menu-btn'),
      navClose=document.getElementById('nav-close');
  if(panel && menuBtn){
    menuBtn.addEventListener('click',function(){ panel.showModal(); menuBtn.setAttribute('aria-expanded','true'); });
    function closePanel(){ if(panel.open) panel.close(); menuBtn.setAttribute('aria-expanded','false'); }
    navClose.addEventListener('click',closePanel);
    panel.addEventListener('click',function(e){ if(e.target===panel) closePanel(); });
    panel.addEventListener('close',function(){ menuBtn.setAttribute('aria-expanded','false'); });
    panel.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',closePanel); });
    window.matchMedia('(min-width: 761px)').addEventListener('change',function(e){ if(e.matches) closePanel(); });
  }

  /* Lightbox dos prints */
  var lb=document.getElementById('lightbox'), lbImg=document.getElementById('lightbox-img'),
      lbCap=document.getElementById('lightbox-caption'), lbClose=document.getElementById('lightbox-close');
  if(lb){
    document.querySelectorAll('.shot-img').forEach(function(b){
      b.addEventListener('click',function(){
        lbImg.src=b.getAttribute('data-lightbox-src');
        lbImg.alt=b.getAttribute('data-lightbox-alt')||'';
        lbCap.textContent=b.getAttribute('data-lightbox-caption')||'';
        lb.showModal();
      });
    });
    lbClose.addEventListener('click',function(){ lb.close(); });
    lb.addEventListener('click',function(e){ if(e.target===lb) lb.close(); });
  }

  /* Troca de idioma: recria o que o i18n substitui por texto puro */
  document.addEventListener('uilang',function(){
    label(); splitHeadings(); syncToggles(); paintDrawHint();
    var m2=document.getElementById('manifestoText');
    if(m2) renderManifesto(m2.textContent);
  });
})();
