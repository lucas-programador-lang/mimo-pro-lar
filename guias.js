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

// Guias: todos abertos no computador; no celular e tablet, abrem e fecham ao toque
const telaLarga = matchMedia("(min-width: 901px)");
const guias = [...paginaGuias.querySelectorAll("details")];
function ajustarGuias() {
  guias.forEach((g, i) => g.open = telaLarga.matches || i === 0);
}
guias.forEach(g => g.querySelector("summary").addEventListener("click", e => {
  if (telaLarga.matches) e.preventDefault();
}));
telaLarga.addEventListener("change", ajustarGuias);
ajustarGuias();

// Atalhos do topo (usam rolagem para não mudar o endereço #guias)
paginaGuias.querySelectorAll("[data-ir]").forEach(b => b.onclick = () => {
  const guia = document.getElementById(b.dataset.ir);
  guia.open = true;
  guia.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

// Checklist "Tudo certo para comprar?"
const itens = [...paginaGuias.querySelectorAll(".item-ck")];
const resultado = paginaGuias.querySelector(".resultado");
function atualizarConta() {
  const feitos = itens.filter(b => b.getAttribute("aria-pressed") === "true").length;
  const faltam = itens.length - feitos;
  paginaGuias.querySelector(".conta").textContent = faltam ? `${feitos} de ${itens.length} conferidos` : "Tudo conferido. Boa compra!";
  resultado.querySelector("strong").textContent = !faltam ? "Pode comprar com tranquilidade." : faltam === 1 ? "Falta só 1 item." : `Faltam ${faltam} itens.`;
  resultado.querySelector("span").textContent = faltam ? "Marque o que você já conferiu antes de finalizar." : "Agora é finalizar na loja parceira.";
  resultado.classList.toggle("pronto", !faltam);
  paginaGuias.querySelectorAll(".barra span").forEach((s, i) => s.classList.toggle("cheio", i < feitos));
}
itens.forEach(b => b.onclick = () => {
  b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
  atualizarConta();
});
paginaGuias.querySelector(".limpar-ck").onclick = () => {
  itens.forEach(b => b.setAttribute("aria-pressed", "false"));
  atualizarConta();
};
atualizarConta();

addEventListener("hashchange", trocarPagina);
addEventListener("popstate", trocarPagina);
trocarPagina();
