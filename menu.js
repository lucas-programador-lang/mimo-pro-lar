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
