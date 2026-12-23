// Aplica o visual da categoria Cozinha sem alterar as outras
(() => {
  const mostrarOriginal = mostrar;
  mostrar = cat => {
    mostrarOriginal(cat);
    const cozinha = cat === "Cozinha";
    document.body.classList.toggle("cat-cozinha", cozinha);
    if (!cozinha) return;
    document.querySelectorAll("#lista img").forEach(img => img.onerror = () => {
      const vazio = document.createElement("div");
      vazio.className = "cz-foto";
      vazio.textContent = "Foto do produto";
      img.replaceWith(vazio);
    });
  };
})();
