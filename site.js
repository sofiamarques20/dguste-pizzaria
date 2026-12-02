(() => {
  const dados = window.DGUSTE || {};
  const tabs = document.querySelector("#menu-tabs");
  const grid = document.querySelector("#menu-grid");
  const whatsappLinks = document.querySelectorAll("[data-whatsapp]");
  const menuToggle = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#nav");

  function configurarContato() {
    const numero = (dados.whatsapp || "").replace(/\D/g, "");
    whatsappLinks.forEach(link => {
      if (numero) {
        const mensagem = encodeURIComponent("Olá! Vim pelo site da D'Guste e gostaria de consultar o cardápio.");
        link.href = `https://wa.me/${numero}?text=${mensagem}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.href = "#contato";
        link.addEventListener("click", event => {
          event.preventDefault();
          alert("O WhatsApp oficial ainda precisa ser configurado no arquivo js/dados.js.");
        });
      }
    });

    document.querySelector("#address").textContent = dados.endereco || "Endereço a confirmar.";
    document.querySelector("#hours").textContent = dados.horarios || "Consulte os horários.";
    const instagram = document.querySelector("#instagram-link");
    if (dados.instagram) {
      instagram.href = dados.instagram;
    } else {
      instagram.hidden = true;
    }
    document.querySelector("#year").textContent = new Date().getFullYear();
  }

  function renderizarCategoria(indice) {
    const categoria = (dados.categorias || [])[indice];
    if (!categoria) return;
    grid.innerHTML = "";
    categoria.itens.forEach(item => {
      const card = document.createElement("article");
      card.className = "menu-card";
      const label = document.createElement("span");
      label.className = "category-label";
      label.textContent = categoria.nome;
      const title = document.createElement("h3");
      title.textContent = item.nome;
      const description = document.createElement("p");
      description.textContent = item.descricao;
      card.append(label, title, description);
      grid.append(card);
    });
  }

  function montarCardapio() {
    const categorias = dados.categorias || [];
    tabs.innerHTML = "";
    categorias.forEach((categoria, indice) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `menu-tab${indice === 0 ? " active" : ""}`;
      button.textContent = categoria.nome;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-selected", indice === 0 ? "true" : "false");
      button.addEventListener("click", () => {
        tabs.querySelectorAll("button").forEach(tab => {
          tab.classList.remove("active");
          tab.setAttribute("aria-selected", "false");
        });
        button.classList.add("active");
        button.setAttribute("aria-selected", "true");
        renderizarCategoria(indice);
      });
      tabs.append(button);
    });
    if (categorias.length) renderizarCategoria(0);
  }

  menuToggle?.addEventListener("click", () => {
    const aberto = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(aberto));
    menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }));

  configurarContato();
  montarCardapio();
})();
