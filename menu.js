(() => {
  const menu = document.querySelector(".menu-mimo");
  const centro = menu.querySelector(".mm-centro");
  const abrir = sim => {
    menu.classList.toggle("aberto", sim);
    centro.setAttribute("aria-expanded", sim);
  };
  centro.onclick = () => abrir(!menu.classList.contains("aberto"));
  menu.addEventListener("click", e => {
    if (e.target.closest("[data-cat], a, .mm-fundo")) abrir(false);
  });
  addEventListener("keydown", e => { if (e.key === "Escape") abrir(false); });
})();

// quantidade de achados em cada categoria
document.querySelectorAll(".mm-grade button").forEach(b => {
  const n = produtos.filter(p => p.cat === b.dataset.cat).length;
  const s = document.createElement("small");
  s.textContent = n === 1 ? "1 achado" : n + " achados";
  b.append(s);
});
