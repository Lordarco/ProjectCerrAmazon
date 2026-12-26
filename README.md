# Portal CerrAmazon — guia de desenvolvimento

Site estático em HTML, CSS e JavaScript puros, sem build nem dependências. Publicação pela Vercel.

## Estrutura
```
index.html              página inicial
header.html, footer.html  parciais compartilhados
menu-plataforma/ menu-producao/ menu-institucional/  páginas do menu
Noticias/               notícias
css/styles.css          estilo global
css/header.css          estilo do header
css/inline.css          antigos atributos style="" (classes u-*)
css/pages/              um CSS por página (noticia.css atende as três)
js/layout.js            injeta header/footer e carrega app.js
js/app.js               menu e carrossel da página inicial
js/carrossel.js         montarCarrossel(id, fotos, resolverUrl?)
js/sub-nav.js           destaque das seções em Pesquisa
js/pages/               fotos e inicialização de cada carrossel
assets/                 arquivos locais
```

## Fluxo de carregamento
1. A página carrega os CSS; `header.css` vem depois dos estilos da página.
2. `carrossel.js` roda antes de `js/pages/<página>.js`, que o chama.
3. `layout.js` busca `header.html` e `footer.html`, corrige os caminhos com `data-root` e insere nos placeholders.
4. `layout.js` carrega `app.js` e dispara `DOMContentLoaded` de novo. Não registre outros ouvintes desse evento sem considerar isso.

## Nova página
Copie uma página da mesma pasta. Mantenha `header-placeholder`, `footer-placeholder`, o link de `header.css` e:

```html
<script src="../js/layout.js" data-root="../"></script>
```
Na raiz, use `src="js/layout.js"` e `data-root=""`. Em `header.html` e `footer.html`, escreva os caminhos a partir da raiz, sem `../`.

## Setup e verificação
```bash
python3 -m http.server 8080
for f in js/*.js js/pages/*.js; do node --check "$f"; done
grep -rn "<style\| style=\"" --include=*.html .   # só comentários devem aparecer
npx prettier --check "**/*.{html,css,js}"
npx jscpd js css
```