      (function () {
        if (!("IntersectionObserver" in window)) return;

        document
          .querySelectorAll(".sub-nav, .indice-metodologia")
          .forEach((nav) => {
            const links = nav.querySelectorAll("a");
            const alvos = Array.from(links)
              .map((a) => document.querySelector(a.getAttribute("href")))
              .filter(Boolean);

            const observador = new IntersectionObserver(
              (entradas) => {
                entradas.forEach((entrada) => {
                  if (entrada.isIntersecting) {
                    links.forEach((a) =>
                      a.classList.toggle(
                        "ativo",
                        a.getAttribute("href") === "#" + entrada.target.id,
                      ),
                    );
                  }
                });
              },
              { rootMargin: "-25% 0px -65% 0px" },
            );

            alvos.forEach((alvo) => observador.observe(alvo));
          });
      })();
    
