// Mostra a página "Guias de compra" quando o endereço termina em #guias
const inicio = document.getElementById("inicio");
const paginaGuias = document.getElementById("guias");
const linksGuias = document.querySelectorAll('a[href="#guias"]');
let categoria = "Todos";

function trocarPagina() {
  const nosGuias = location.hash === "#guias";
  inicio.hidden = nosGuias;
  paginaGuias.hidden = !nosGuias;
  linksGuias.forEach(a => nosGuias ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.querySelectorAll("[data-cat]").forEach(b => b.setAttribute("aria-pressed", !nosGuias && b.dataset.cat === categoria));
  if (nosGuias) {
    scrollTo(0, 0);
    document.getElementById("tGuias").focus({ preventScroll: true });
  }
}

function abrirCategoria(cat) {
  categoria = cat;
  if (location.hash) history.pushState(null, "", location.pathname + location.search);
  mostrar(cat);
  trocarPagina();
  scrollTo(0, 0);
}

document.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => abrirCategoria(b.dataset.cat));
document.querySelectorAll("[data-ver]").forEach(b => b.onclick = () => abrirCategoria(b.dataset.ver));

const caixas = paginaGuias.querySelectorAll("input[type=checkbox]");
const conta = paginaGuias.querySelector(".conta");
function atualizarConta() {
  const feitos = [...caixas].filter(c => c.checked).length;
  const pronto = feitos === caixas.length;
  conta.textContent = pronto ? "Tudo conferido. Boa compra!" : `${feitos} de ${caixas.length} conferidos`;
  conta.classList.toggle("pronto", pronto);
  paginaGuias.querySelector(".barra span").style.width = (feitos / caixas.length * 100) + "%";
}
caixas.forEach(c => c.onchange = atualizarConta);
atualizarConta();

addEventListener("hashchange", trocarPagina);
addEventListener("popstate", trocarPagina);
trocarPagina();
