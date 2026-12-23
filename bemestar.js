// Aplica o visual da categoria Bem-estar sem alterar as outras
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
      vazio.innerHTML = '<svg width="96" height="96" viewBox="0 0 110 100" fill="none" aria-hidden="true"><rect x="3" y="3" width="104" height="94" rx="16" stroke="currentColor" stroke-width="4" stroke-dasharray="10 9"/><circle cx="36" cy="34" r="10" fill="currentColor"/><path d="M16 80l30-32 20 20 16-16 20 28z" fill="currentColor"/></svg><span>Foto do produto</span>';
      img.replaceWith(vazio);
    });
  };
})();
document.getElementById("verBemestar").onclick = () => document.getElementById("lista").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
