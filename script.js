var WHATSAPP = '5547997452033';
function linkWpp(msg) {
  return 'https://wa.me/' + WHATSAPP + (msg ? '?text=' + encodeURIComponent(msg) : '');
}
document.querySelectorAll('[data-wpp]').forEach(function (a) {
  a.href = linkWpp(a.getAttribute('data-wpp'));
  a.target = '_blank';
  a.rel = 'noopener';
});

document.querySelectorAll('.produto').forEach(function (p) {
  var nome = p.querySelector('h1').textContent.trim();
  var modelo = p.querySelector('h2').textContent.trim();
  var a = document.createElement('a');
  a.className = 'btn-wpp';
  a.target = '_blank';
  a.rel = 'noopener';
  a.href = linkWpp('Olá! Tenho interesse no produto: ' + nome + ' (' + modelo + ').');
  a.textContent = 'Pedir no WhatsApp';
  var info = p.querySelector('.info');
  info.insertBefore(a, info.querySelector('p'));
});

(function () {
  var form = document.querySelector('.busca');
  if (!form) return;

  var input = form.querySelector('input');
  var produtos = document.querySelectorAll('.produto');
  var vazio = document.getElementById('sem-resultados');
  var filtros = document.getElementById('filtros');
  var categoria = '';

  function normalizar(t) {
    return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  }

  function filtrar() {
    var q = normalizar(input.value);
    var achou = 0;
    produtos.forEach(function (p) {
      var nome = normalizar(p.querySelector('h1').textContent);
      var modelo = normalizar(p.querySelector('h2').textContent.replace(/^Modelo:\s*/i, ''));
      var okBusca = !q || nome.indexOf(q) > -1 || modelo.indexOf(q) > -1;
      var okCat = !categoria || p.getAttribute('data-categoria') === categoria;
      var ok = okBusca && okCat;
      p.style.display = ok ? '' : 'none';
      if (ok) achou++;
    });
    if (vazio) vazio.hidden = achou > 0;
  }

  function criarFiltros() {
    if (!filtros) return;
    var cats = [];
    produtos.forEach(function (p) {
      var c = p.getAttribute('data-categoria');
      if (c && cats.indexOf(c) === -1) cats.push(c);
    });
    if (cats.length < 2) return;

    ['Todos'].concat(cats).forEach(function (nome, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = nome;
      if (i === 0) b.className = 'ativo';
      b.addEventListener('click', function () {
        categoria = i === 0 ? '' : nome;
        filtros.querySelectorAll('button').forEach(function (x) { x.classList.remove('ativo'); });
        b.classList.add('ativo');
        filtrar();
      });
      filtros.appendChild(b);
    });
  }

  if (produtos.length) {
    var q = new URLSearchParams(location.search).get('q');
    if (q) input.value = q;
    criarFiltros();
    input.addEventListener('input', filtrar);
    form.addEventListener('submit', function (e) { e.preventDefault(); filtrar(); });
    filtrar();
  } else {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      location.href = 'catalogo.html' + (v ? '?q=' + encodeURIComponent(v) : '');
    });
  }
})();
