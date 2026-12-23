const limpo = t => String(t).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
function mostrar(cat){
  document.getElementById("lista").innerHTML = produtos
    .filter(p => cat === "Todos" || p.cat === cat)
    .map(p => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, limpo(v)])))
    .map(p => `<article>
      <img src="${p.foto}" alt="${p.nome}" loading="lazy">
      <div class="corpo">
        <small>${p.cat}</small>
        <h2>${p.nome}</h2>
        <div class="preco">${p.preco}</div>
        <a class="comprar" href="${p.link}" target="_blank" rel="sponsored noopener">Ver na loja parceira</a>
        <details><summary>Conheça os detalhes</summary>${p.texto}</details>
      </div></article>`).join("");
  document.querySelectorAll("[data-cat]").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === cat));
}
document.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => mostrar(b.dataset.cat));
mostrar("Todos");
