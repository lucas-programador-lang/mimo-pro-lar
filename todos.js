// Aplica o visual da aba "Todos os achados" sem alterar as outras
(() => {
  const anterior = mostrar;
  const contagem = document.createElement("p");
  contagem.className = "contagem";
  document.querySelector("#inicio>.titulo").after(contagem);

  function enfeitar(cat) {
    const ativo = cat === "Todos";
    document.body.classList.toggle("cat-todos", ativo);
    if (!ativo) return;
    contagem.textContent = produtos.length === 1 ? "1 achado na vitrine" : produtos.length + " achados em todas as categorias";
    document.querySelectorAll("#lista article").forEach((card, i) => {
      const p = produtos[i];
      const img = card.querySelector("img");
      const moldura = document.createElement("div");
      moldura.className = "moldura";
      card.prepend(moldura);
      moldura.append(img, card.querySelector(".tag"));

      const semFoto = () => {
        const vazio = document.createElement("div");
        vazio.className = "td-foto";
        vazio.textContent = "Foto em breve";
        img.replaceWith(vazio);
      };
      // a foto pode já ter falhado antes deste script rodar
      if (img.complete && !img.naturalWidth && img.loading !== "lazy") semFoto();
      else img.onerror = semFoto;

      // ficha: só aparecem os campos preenchidos no painel
      const linhas = [["Medidas", p.medidas], ["Material", p.material], ["Voltagem", p.voltagem]].filter(l => l[1]);
      if (linhas.length) {
        const ficha = document.createElement("dl");
        ficha.className = "ficha";
        linhas.forEach(([nome, valor]) => {
          const linha = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
          dt.textContent = nome;
          dd.textContent = valor;
          linha.append(dt, dd);
          ficha.append(linha);
        });
        card.querySelector(".desc").after(ficha);
      }

      const nota = document.createElement("p");
      nota.className = "nota";
      nota.textContent = "Preço e frete confirmados na loja";
      card.querySelector(".preco").after(nota);
      card.querySelector(".comprar").textContent = "Ver na loja parceira";
    });
  }

  mostrar = cat => {
    anterior(cat);
    enfeitar(cat);
  };
  enfeitar("Todos");
})();
