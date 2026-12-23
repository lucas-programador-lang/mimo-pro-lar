// Aplica o visual da categoria Organização sem alterar as outras
(() => {
  const anterior = mostrar;
  mostrar = cat => {
    anterior(cat);
    const ativo = cat === "Organização";
    document.body.classList.toggle("cat-organizacao", ativo);
    if (!ativo) return;
    document.querySelectorAll("#lista img").forEach(img => img.onerror = () => {
      const vazio = document.createElement("div");
      vazio.className = "og-foto";
      vazio.textContent = "Foto do produto";
      img.replaceWith(vazio);
    });
  };
})();
document.getElementById("medir").onclick = () => document.getElementById("medidas").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
