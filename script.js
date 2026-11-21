// O Sistema de Pesquisa consegue pesquisar por nome ou código do produto.
  // No catálogo: filtra os produtos na hora
    // Nas outras páginas: leva ao catálogo já filtrado

(function () {
  var form = document.querySelector('.busca');
  if (!form) return;

  var input = form.querySelector('input');
  var produtos = document.querySelectorAll('.produto');
  var vazio = document.getElementById('sem-resultados');

  // sistema de formatação para ignorar na pesquisa (maiusculas, minusculas...)
  function normalizar(t) {
    return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  }

  function filtrar() {
    var q = normalizar(input.value);
    var achou = 0;
    produtos.forEach(function (p) {
      var nome = normalizar(p.querySelector('h1').textContent);
      var codigo = normalizar(p.querySelector('h3').textContent);
      var ok = !q || nome.indexOf(q) > -1 || codigo.indexOf(q) > -1;
      p.style.display = ok ? '' : 'none';
      if (ok) achou++;
    });
    if (vazio) vazio.style.display = achou ? 'none' : 'block';
  }

  if (produtos.length) {
    // Página do catálogo
    var q = new URLSearchParams(location.search).get('q');
    if (q) input.value = q;
    input.addEventListener('input', filtrar);
    form.addEventListener('submit', function (e) { e.preventDefault(); filtrar(); });
    filtrar();
  } else {
    // Landing e Sobre: vai para o catálogo com a pesquisa
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      location.href = 'catalogo.html' + (v ? '?q=' + encodeURIComponent(v) : '');
    });
  }
})();
