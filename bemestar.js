// Aplica o visual da aba Bem-estar sem alterar as outras
(() => {
  const anterior = mostrar;
  mostrar = cat => {
    anterior(cat);
    const ativo = cat === "Bem-estar";
    document.body.classList.toggle("cat-bemestar", ativo);
    if (!ativo) return;
    document.querySelectorAll("#lista img").forEach(img => img.onerror = () => {
      const vazio = document.createElement("div");
      vazio.className = "be-foto";
      vazio.textContent = "Foto do produto";
      img.replaceWith(vazio);
    });
  };
})();
