(function () {
  var d = document, k = d.body.dataset.k, A = EQ[k], S = A.s, BASE = 'https://azeugral.github.io/ink-drop/';
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches, pier = k === 'ali';
  var COM = A.f ? 'com a ' : 'com o ';

  /* topo e gaveta */
  var topo = d.getElementById('topo'), gav = d.getElementById('gaveta'), burger = d.getElementById('burger');
  function rolar() { topo.classList.toggle('solido', scrollY > 30); }
  addEventListener('scroll', rolar, { passive: true }); rolar();
  function gaveta(a) { gav.hidden = !a; burger.setAttribute('aria-expanded', a); burger.setAttribute('aria-label', a ? 'Fechar menu' : 'Abrir menu'); d.body.style.overflow = a ? 'hidden' : ''; }
  burger.addEventListener('click', function () { gaveta(gav.hidden); });
  gav.addEventListener('click', function (e) { if (e.target.closest('a')) gaveta(false); });
  requestAnimationFrame(function () { setTimeout(function () { d.body.classList.add('pronto'); }, 30); });

  /* entrada ao rolar */
  var io = new IntersectionObserver(function (es) {
    var meio = innerWidth / 2; es.forEach(function (e) { if (!e.isIntersecting) return; var r = e.boundingClientRect, dist = Math.abs(r.left + r.width / 2 - meio) / meio; e.target.style.transitionDelay = Math.round(Math.min(1, dist) * 240) + 'ms'; e.target.classList.add('vis'); io.unobserve(e.target); });
  }, { rootMargin: '0px 0px -6% 0px' });
  function observar() { d.querySelectorAll('.rev:not(.vis),.item:not(.vis)').forEach(function (el) { io.observe(el); }); }

  /* portfólio */
  var grade = d.getElementById('grade'), mais = d.getElementById('mais');
  var passoN = matchMedia('(max-width:640px)').matches ? 12 : 24, limite = passoN;
  A.fotos.forEach(function (n, i) {
    var f = d.createElement('figure'); f.className = 'item'; f.tabIndex = 0; f.dataset.i = i; f.setAttribute('role', 'button');
    f.setAttribute('aria-label', 'Ampliar trabalho ' + (i + 1) + ' de ' + A.n);
    f.innerHTML = '<div class="fr"><img src="img/a/' + S + '/p/' + n + '.webp" alt="' + (pier ? 'Piercing' : 'Tatuagem') + ' de ' + A.nc + ', ' + A.e.toLowerCase() + ', na Ink Drop" width="720" height="900"></div>';
    grade.appendChild(f);
  });
  var itens = [].slice.call(grade.children);
  function aplicar() { itens.forEach(function (el, i) { el.classList.toggle('sai', i >= limite); }); mais.hidden = itens.length <= limite; observar(); }
  aplicar();
  mais.addEventListener('click', function () { limite += passoN; aplicar(); });

  /* lightbox */
  var lb = d.getElementById('lb'), lbImg = d.getElementById('lbImg'), lbT = d.getElementById('lbT'), quero = d.getElementById('lbQuero'), at = 0;
  function mostrar() {
    lbImg.src = 'img/a/' + S + '/g/' + A.fotos[at] + '.webp';
    lbImg.alt = 'Trabalho ' + (at + 1) + ' de ' + A.nc;
    lbT.innerHTML = '<b>' + A.n + '</b>' + A.e + ' · ' + (at + 1) + ' de ' + A.fotos.length;
    quero.textContent = pier ? 'Quero uma composição assim' : 'Quero uma assim ' + COM + A.n;
  }
  function abrir(i) { at = i; mostrar(); lb.hidden = false; d.body.style.overflow = 'hidden'; }
  function passo(n) { at = (at + n + A.fotos.length) % A.fotos.length; mostrar(); }
  function fechar() { lb.hidden = true; d.body.style.overflow = ''; }
  grade.addEventListener('click', function (e) { var f = e.target.closest('.item'); if (f) abrir(+f.dataset.i); });
  grade.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { var f = e.target.closest('.item'); if (f) { e.preventDefault(); abrir(+f.dataset.i); } } });
  d.getElementById('lbX').onclick = fechar;
  d.getElementById('lbP').onclick = function () { passo(-1); };
  d.getElementById('lbS').onclick = function () { passo(1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) fechar(); });
  addEventListener('keydown', function (e) { if (lb.hidden) return; if (e.key === 'Escape') fechar(); if (e.key === 'ArrowLeft') passo(-1); if (e.key === 'ArrowRight') passo(1); });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 45) passo(dx < 0 ? 1 : -1); tx = null; });

  /* formulário */
  var form = d.getElementById('form'), erro = d.getElementById('erro'), aviso = d.getElementById('aviso'), ideia = d.getElementById('ideia'), ref = '';
  quero.addEventListener('click', function () {
    ref = BASE + 'img/a/' + S + '/g/' + A.fotos[at] + '.webp'; fechar();
    ideia.value = (pier ? 'Quero uma composição parecida com esta do seu portfólio. ' : 'Quero uma tatuagem parecida com esta do seu portfólio. ');
    form.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
    setTimeout(function () { form.nome.focus({ preventScroll: true }); }, 700);
  });
  function copiar(t) {
    window.__clip = t;
    if (navigator.clipboard) return navigator.clipboard.writeText(t).catch(function () {});
    var x = d.createElement('textarea'); x.value = t; d.body.appendChild(x); x.select(); try { d.execCommand('copy'); } catch (e) {} x.remove();
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form), nome = (f.get('nome') || '').trim();
    if (!nome) { erro.hidden = false; form.nome.focus(); return; }
    erro.hidden = true;
    var l = ['Olá, ' + A.n + '! Sou *' + nome + '* e quero um orçamento' + (pier ? ' de piercing.' : '.'), ''];
    l.push((pier ? '*Procedimento:* ' : '*Estilo:* ') + f.get('tema'));
    l.push((pier ? '*Onde furar:* ' : '*Região:* ') + ((f.get('local') || '').trim() || 'a definir'));
    if (!pier) l.push('*Tamanho:* ' + f.get('tamanho'));
    l.push('*Disponibilidade:* ' + f.get('quando'));
    var txt = (f.get('ideia') || '').trim();
    if (txt) l.push('', '*Ideia:* ' + txt);
    if (ref) l.push('*Referência:* ' + ref);
    l.push('', '(pedido enviado pelo site da Ink Drop)');
    var msg = l.join('\n');
    if (A.wa) { aviso.hidden = true; window.open('https://wa.me/' + A.wa + '?text=' + encodeURIComponent(msg), '_blank', 'noopener'); return; }
    copiar(msg);
    aviso.textContent = 'Mensagem copiada. No Direct, é só colar e enviar.'; aviso.hidden = false;
    window.open('https://www.instagram.com/m/' + A.ig + '/', '_blank', 'noopener');
  });
  observar();
})();
