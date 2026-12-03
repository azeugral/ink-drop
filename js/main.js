(function () {
  var d = document, IG_ESTUDIO = 'ink.droptattoo';
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero: uma peça de cada artista abre em close dentro da gota ---------- */
  var hero = d.getElementById('inicio');
  var OBRAS_H = [
    { n: 'p180s1', k: 'bot', f: [.45, .3], z: 3.0, alt: 'Feiticeira com crânio em blackwork, premiada na Tattoo Week', b: ['1º lugar Tattoo Week Rio', 'Feiticeira com crânio'] },
    { n: 'p165s1', k: 'tch', f: [.5, .55], z: 2.8, alt: 'Tigre old school colorido no joelho', b: ['Os clássicos nunca saem de moda', 'Tigre old school'] },
    { n: 'p188s1', k: 'sor', f: [.52, .38], z: 3.0, alt: 'Oni em blackwork com detalhes vermelhos no antebraço', b: ['Sua história, minha arte', 'Oni em blackwork'] },
    { n: 'p007s1', k: 'bru', f: [.42, .32], z: 3.0, alt: 'Luffy de One Piece em preto e cinza no antebraço', b: ['Premiado em Whipshading', 'Luffy, One Piece'] },
    { n: 'p094s1', k: 'rik', f: [.5, .48], z: 3.0, alt: 'Gueixa com máscara de raposa em neo tradicional colorido', b: ['Premiado 43 vezes', 'Gueixa e kitsune'] },
    { n: 'mat002', k: 'mat', f: [.5, .45], z: 2.6, alt: 'Lettering chicano desenhado à mão no braço', b: ['1º lugar em Lettering', 'Americana Tattoo Festival 2025'] },
    { n: 'p021s1', k: 'dub', f: [.48, .26], z: 3.0, alt: 'Marinheira tradicional com timão no braço', b: ['Especialista em old school', 'Marinheira tradicional'] },
    { n: 'p008s1', k: 'nic', f: [.6, .32], z: 2.6, alt: 'Beija-flor e lírio em fineline no braço', b: ['Onde a arte encontra a pele', 'Beija-flor e lírio'] },
    { n: 'p067s1', k: 'ali', f: [.4, .42], z: 2.4, alt: 'Orelha com folhas e gotas cravejadas em zircônia', b: ['Joias em ouro e titânio', 'Composição na orelha'] }
  ];
  var CICLO = 5000, ZOOM = 1300, EASE = 'cubic-bezier(.2,.75,.1,1)';
  var hVer = d.getElementById('hVer'), jan = d.getElementById('qJanela'), fA = d.getElementById('fichaA'), fB = d.getElementById('fichaB');
  OBRAS_H.forEach(function (o) { var im = new Image(); im.src = 'img/h/' + o.n + '.webp'; o.im = im; });
  function ficha(el, v, link) {
    el.classList.add('troca');
    setTimeout(function () {
      el.querySelector('.f-t').textContent = v[0]; el.querySelector('.f-s').textContent = v[1];
      var l = el.querySelector('.f-l a'); if (l && link) { l.href = link; l.setAttribute('aria-label', 'Ver página de ' + v[0]); }
      el.classList.remove('troca');
    }, 300);
  }
  function abrir(i, primeira) {
    var o = OBRAS_H[i], im = jan.querySelector('img:last-child');
    if (!primeira) {
      im = d.createElement('img'); im.src = o.im.src; im.alt = o.alt; im.width = 1200; im.height = 1500;
      jan.appendChild(im);
      var velhas = [].slice.call(jan.querySelectorAll('img')).slice(0, -1);
      setTimeout(function () { velhas.forEach(function (v) { v.remove(); }); }, 450);
      var r = EQ[o.k]; ficha(fA, [r.n, r.e], r.s + '.html'); ficha(fB, o.b);
      hVer.classList.add('troca'); setTimeout(function () { hVer.href = r.s + '.html'; hVer.textContent = 'Ver página ' + (r.f ? 'da ' : 'do ') + r.n; hVer.classList.remove('troca'); }, 300);
    }
    im.style.transformOrigin = (o.f[0] * 100) + '% ' + (o.f[1] * 100) + '%';
    im.animate([{ transform: 'scale(' + o.z + ')', opacity: 0 }, { opacity: 1, offset: .16 }, { transform: 'scale(1)', opacity: 1 }],
      { duration: ZOOM, easing: EASE, fill: 'both' });
    im.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.03)' }], { duration: CICLO - ZOOM, delay: ZOOM, easing: 'linear', fill: 'forwards' });
  }
  if (!reduz) {
    var atual = 0, vis = true;
    new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(jan);
    abrir(0, true);
    setInterval(function () { if (!vis || d.hidden) return; atual = (atual + 1) % OBRAS_H.length; abrir(atual); }, CICLO);
  }
  var faixa = d.getElementById('faixa'), fxH = '';
  FAIXA.forEach(function (x) { var r = EQ[x[0]]; fxH += '<a class="fx" href="' + r.s + '.html"><span class="fr"><img src="img/f/' + x[0] + x[1] + '.webp" alt="' + (x[0] === 'ali' ? 'Piercing' : 'Tatuagem') + ' de ' + r.nc + '" width="400" height="500" draggable="false"></span><b>' + r.n + '</b></a>'; });
  faixa.innerHTML = fxH + fxH.replace(/<a /g, '<a tabindex="-1" aria-hidden="true" ');
  requestAnimationFrame(function () { setTimeout(function () { hero.classList.add('pronto'); }, 30); });

  /* ---------- topo e gaveta ---------- */
  var topo = d.getElementById('topo'), gav = d.getElementById('gaveta'), burger = d.getElementById('burger');
  function rolar() { topo.classList.toggle('solido', scrollY > 30); }
  addEventListener('scroll', rolar, { passive: true }); rolar();
  function gaveta(a) { gav.hidden = !a; burger.setAttribute('aria-expanded', a); burger.setAttribute('aria-label', a ? 'Fechar menu' : 'Abrir menu'); d.body.style.overflow = a ? 'hidden' : ''; }
  burger.addEventListener('click', function () { gaveta(gav.hidden); });
  gav.addEventListener('click', function (e) { if (e.target.closest('a')) gaveta(false); });

  /* ---------- entrada ao rolar ---------- */
  var io = new IntersectionObserver(function (es) {
    var meio = innerWidth / 2; es.forEach(function (e) { if (!e.isIntersecting) return; var r = e.boundingClientRect, dist = Math.abs(r.left + r.width / 2 - meio) / meio; e.target.style.transitionDelay = Math.round(Math.min(1, dist) * 240) + 'ms'; e.target.classList.add('vis'); io.unobserve(e.target); });
  }, { rootMargin: '0px 0px -6% 0px' });
  function observar() { d.querySelectorAll('.rev:not(.vis),.item:not(.vis)').forEach(function (el) { io.observe(el); }); }

  var TAT = ['bot', 'tch', 'dub', 'sor', 'bru', 'rik', 'nic', 'mat'];
  function figura(p, i, pasta) {
    var f = d.createElement('figure'); f.className = 'item'; f.tabIndex = 0; f.dataset.i = i;
    f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'Ampliar: ' + p.t + ', de ' + ART[p.a].n);
    f.innerHTML = '<div class="fr"><img src="img/p/' + p.c + '.webp" alt="' + p.t + ', ' + (p.a === 'ali' ? 'piercing' : 'tatuagem') + ' de ' + ART[p.a].n + ' na Ink Drop" width="720" height="900"></div>';
    return f;
  }

  /* ---------- portfólio com filtro por artista ---------- */
  var grade = d.getElementById('grade'), mais = d.getElementById('mais'), filtros = d.getElementById('filtros'), filtro = 'todos';
  var passoN = matchMedia('(max-width:640px)').matches ? 12 : 24, limite = passoN;
  TAT.forEach(function (a) { var b = d.createElement('button'); b.dataset.f = a; b.textContent = ART[a].n; filtros.appendChild(b); });
  OBRAS.forEach(function (p, i) { grade.appendChild(figura(p, i)); });
  var itens = [].slice.call(grade.children);
  function visiveis() { return itens.filter(function (el) { return filtro === 'todos' || OBRAS[el.dataset.i].a === filtro; }); }
  function aplicar() {
    var v = visiveis();
    itens.forEach(function (el) { el.classList.add('sai'); });
    v.forEach(function (el, k) { if (k < limite) el.classList.remove('sai'); });
    mais.hidden = v.length <= limite;
    observar();
  }
  function filtrar(f) {
    filtro = f; limite = passoN;
    filtros.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x.dataset.f === f); });
    aplicar();
  }
  aplicar();
  mais.addEventListener('click', function () { limite += passoN; aplicar(); });
  filtros.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) filtrar(b.dataset.f); });

  /* ---------- equipe ---------- */
  var time = d.getElementById('time');
  TAT.concat('ali').forEach(function (a) {
    var r = ART[a], q = EQ[a], el = d.createElement('article'); el.className = 'art rev';
    el.innerHTML = '<a class="fr" href="' + q.s + '.html" aria-label="Página de ' + r.n + '"><img src="img/a/' + q.s + '/r.webp" alt="' + r.nc + ', ' + r.e.toLowerCase() + ', na Ink Drop" width="900" height="1125"></a>' +
      '<h3><a href="' + q.s + '.html">' + r.n + '</a></h3><p class="a-nc">' + (r.nc !== r.n ? r.nc + ' · ' : '') + '@' + r.ig + '</p><p class="a-e">' + r.e + '</p>' +
      '<div class="bts"><a class="bt bt-linha" href="' + q.s + '.html">Ver página</a><a class="bt bt-cor" href="#form" data-orcar="' + a + '">Orçar</a></div>';
    time.appendChild(el);
  });
  time.addEventListener('click', function (e) {
    var o = e.target.closest('[data-orcar]');
    if (o) { e.preventDefault(); irForm(o.dataset.orcar); }
  });

  /* ---------- piercing ---------- */
  var pier = d.getElementById('pier');
  PIER.slice(0, 8).forEach(function (p, i) { pier.appendChild(figura(p, i)); });
  observar();

  /* ---------- lightbox ---------- */
  var lb = d.getElementById('lb'), lbImg = d.getElementById('lbImg'), lbT = d.getElementById('lbT'), quero = d.getElementById('lbQuero'), at = 0, lista = [], fonteLb = OBRAS;
  function abrirLb(src, idx) {
    fonteLb = src;
    lista = src === OBRAS ? visiveis().map(function (el) { return +el.dataset.i; }) : PIER.slice(0, 8).map(function (_, k) { return k; });
    at = Math.max(0, lista.indexOf(idx)); mostrar(); lb.hidden = false; d.body.style.overflow = 'hidden';
  }
  function mostrar() {
    var p = fonteLb[lista[at]], r = ART[p.a];
    lbImg.src = 'img/g/' + p.c + '.webp';
    lbImg.alt = p.t + ', de ' + r.n + ' na Ink Drop';
    lbT.innerHTML = '<b>' + p.t + '</b>' + r.n + ' · ' + r.e;
    quero.textContent = p.a === 'ali' ? 'Quero uma composição assim' : 'Quero uma assim com o ' + r.n;
    if (p.a === 'nic' || p.a === 'ali') quero.textContent = p.a === 'ali' ? 'Quero uma composição assim' : 'Quero uma assim com a Nicolle';
  }
  function passo(n) { at = (at + n + lista.length) % lista.length; mostrar(); }
  function fechar() { lb.hidden = true; d.body.style.overflow = ''; }
  function liga(cont, src) {
    cont.addEventListener('click', function (e) { var f = e.target.closest('.item'); if (f) abrirLb(src, +f.dataset.i); });
    cont.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { var f = e.target.closest('.item'); if (f) { e.preventDefault(); abrirLb(src, +f.dataset.i); } } });
  }
  liga(grade, OBRAS); liga(pier, PIER);
  d.getElementById('lbX').onclick = fechar;
  d.getElementById('lbP').onclick = function () { passo(-1); };
  d.getElementById('lbS').onclick = function () { passo(1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) fechar(); });
  addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') fechar(); if (e.key === 'ArrowLeft') passo(-1); if (e.key === 'ArrowRight') passo(1);
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 45) passo(dx < 0 ? 1 : -1); tx = null; });

  /* ---------- formulário ---------- */
  var form = d.getElementById('form'), erro = d.getElementById('erro'), aviso = d.getElementById('aviso'), ideia = d.getElementById('ideia');
  var chips = d.getElementById('chipsArt'), cTam = d.getElementById('cTam'), lLocal = d.getElementById('lLocal'), local = d.getElementById('local');
  TAT.concat('ali', 'nao').forEach(function (a, k) {
    var r = ART[a] || { n: 'Ainda não sei', e: 'O estúdio indica' };
    var l = d.createElement('label');
    l.innerHTML = '<input type="radio" name="art" value="' + a + '"' + (k === 0 ? ' checked' : '') + '><span>' + r.n + '<small>' + r.e + '</small></span>';
    chips.appendChild(l);
  });
  function modo() {
    var a = form.art.value, p = a === 'ali';
    cTam.hidden = p;
    lLocal.textContent = p ? 'Onde quer furar' : 'Região do corpo';
    local.placeholder = p ? 'Ex.: hélix, tragus, septo, umbigo' : 'Ex.: antebraço direito, costas';
    ideia.placeholder = p ? 'Joia que você imagina, se já tem outros furos, referências' : 'Tema, referências, o que a tatuagem significa para você';
  }
  chips.addEventListener('change', modo); modo();
  function irForm(a, texto) {
    var r = form.querySelector('input[name=art][value="' + a + '"]'); if (r) { r.checked = true; modo(); }
    if (texto) ideia.value = texto;
    form.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function () { form.nome.focus({ preventScroll: true }); }, 700);
  }
  quero.addEventListener('click', function () {
    var p = fonteLb[lista[at]]; fechar();
    irForm(p.a, (p.a === 'ali' ? 'Quero uma composição parecida com "' : 'Quero uma tatuagem parecida com "') + p.t + '", que vi no site. ');
  });
  d.getElementById('pierOrcar').addEventListener('click', function (e) { e.preventDefault(); irForm('ali'); });

  function copiar(t) {
    window.__clip = t;
    if (navigator.clipboard) return navigator.clipboard.writeText(t).catch(function () {});
    var x = d.createElement('textarea'); x.value = t; d.body.appendChild(x); x.select(); try { d.execCommand('copy'); } catch (e) {} x.remove();
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form), nome = (f.get('nome') || '').trim(), a = f.get('art'), r = ART[a], p = a === 'ali';
    if (!nome) { erro.hidden = false; form.nome.focus(); return; }
    erro.hidden = true;
    var oi = r ? 'Olá, ' + r.n + '! ' : 'Olá, Ink Drop! ';
    var l = [oi + 'Sou *' + nome + '* e quero um orçamento' + (p ? ' de piercing.' : '.'), ''];
    if (!r) l.push('*Artista:* ainda não sei, quero uma indicação');
    l.push((p ? '*Onde furar:* ' : '*Região:* ') + ((f.get('local') || '').trim() || 'a definir'));
    if (!p) l.push('*Tamanho:* ' + f.get('tamanho'));
    l.push('*Disponibilidade:* ' + f.get('quando'));
    var txt = (f.get('ideia') || '').trim();
    if (txt) l.push('', '*Ideia:* ' + txt);
    l.push('', '(pedido enviado pelo site)');
    var msg = l.join('\n');
    if (r && r.wa) { aviso.hidden = true; window.open('https://wa.me/' + r.wa + '?text=' + encodeURIComponent(msg), '_blank', 'noopener'); return; }
    copiar(msg);
    aviso.textContent = 'Mensagem copiada. No Direct, é só colar e enviar.'; aviso.hidden = false;
    window.open('https://www.instagram.com/m/' + (r ? r.ig : IG_ESTUDIO) + '/', '_blank', 'noopener');
  });
})();
