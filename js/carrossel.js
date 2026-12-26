// Carrossel compartilhado (acervo, narrativas, pesquisa e territórios).
const cacheCarregados = {};

      function montarCarrossel(idContainer, listaFotos, resolverUrl = (item) => item) {
        const container = document.getElementById(idContainer);
        if (!container || listaFotos.length === 0) return;

        const loadingLabel = container.querySelector(".carrossel-loading");
        const dotsWrapper = container.querySelector(".carrossel-dots");
        let atual = 0;
        let timer;

        cacheCarregados[idContainer] = new Set();

        listaFotos.forEach((url, i) => {
          const slide = document.createElement("div");
          slide.className = "carrossel-slide" + (i === 0 ? " ativo" : "");
          slide.dataset.src = resolverUrl(url);

          container.insertBefore(slide, loadingLabel);

          const dot = document.createElement("span");
          dot.className = "dot" + (i === 0 ? " ativo" : "");
          dot.addEventListener("click", () => irPara(i));
          dotsWrapper.appendChild(dot);
        });

        const slides = container.querySelectorAll(".carrossel-slide");
        const dots = dotsWrapper.querySelectorAll(".dot");

        function carregarSlide(indice) {
          if (cacheCarregados[idContainer].has(indice)) return;
          const slide = slides[indice];
          const url = slide.dataset.src;

          const img = new Image();
          img.onload = () => {
            slide.style.backgroundImage = `url('${url}')`;
            cacheCarregados[idContainer].add(indice);
            if (indice === atual && loadingLabel) {
              loadingLabel.style.display = "none";
            }
          };
          img.onerror = () => {
            cacheCarregados[idContainer].add(indice);
            if (indice === atual && loadingLabel) {
              loadingLabel.textContent = "imagem indisponível";
            }
          };
          img.src = url;
        }

        function irPara(indice) {
          slides[atual].classList.remove("ativo");
          dots[atual].classList.remove("ativo");
          atual = (indice + listaFotos.length) % listaFotos.length;
          slides[atual].classList.add("ativo");
          dots[atual].classList.add("ativo");

          if (loadingLabel) {
            loadingLabel.style.display = cacheCarregados[idContainer].has(atual)
              ? "none"
              : "flex";
            loadingLabel.textContent = "carregando...";
          }

          carregarSlide(atual);
          carregarSlide((atual + 1) % listaFotos.length);
        }

        function reiniciarTimer() {
          clearInterval(timer);
          timer = setInterval(() => irPara(atual + 1), 5000);
        }

        container.querySelector(".anterior").addEventListener("click", () => {
          irPara(atual - 1);
          reiniciarTimer();
        });
        container.querySelector(".proximo").addEventListener("click", () => {
          irPara(atual + 1);
          reiniciarTimer();
        });

        carregarSlide(0);
        carregarSlide(1 % listaFotos.length);

        reiniciarTimer();
      }
