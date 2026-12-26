// Injeta header.html e footer.html e depois carrega js/app.js.
// Uso: <script src="../js/layout.js" data-root="../"></script>
(function () {
  const ROOT = document.currentScript.dataset.root || "";

  async function injetar(arquivo, idAlvo) {
    try {
      const resposta = await fetch(ROOT + arquivo);
      if (!resposta.ok) throw new Error("HTTP " + resposta.status);
      // <template> é inerte: os caminhos são corrigidos antes de o navegador
      // pedir as imagens (evita 404 do logo nas subpastas).
      const molde = document.createElement("template");
      molde.innerHTML = await resposta.text();
      ajustarCaminhos(molde.content);
      const alvo = document.getElementById(idAlvo);
      if (alvo) alvo.replaceChildren(molde.content);
    } catch (erro) {
      console.error("Falha ao carregar " + arquivo, erro);
    }
  }

  function ajustarCaminhos(area) {
    area.querySelectorAll('a[href$=".html"]').forEach((a) => {
      a.setAttribute("href", ROOT + a.getAttribute("href"));
    });
    area.querySelectorAll("img").forEach((img) => {
      const src = img.getAttribute("src");
      if (src && !/^(https?:|data:|\/|\.\.\/)/.test(src)) {
        img.setAttribute("src", ROOT + src);
      }
    });
  }

  function carregarApp() {
    const script = document.createElement("script");
    script.src = ROOT + "js/app.js";
    // app.js inicia o carrossel no DOMContentLoaded, que já passou.
    script.onload = () => document.dispatchEvent(new Event("DOMContentLoaded"));
    document.body.appendChild(script);
  }

  Promise.all([
    injetar("header.html", "header-placeholder"),
    injetar("footer.html", "footer-placeholder"),
  ]).then(carregarApp);
})();
