# Atelier Criativo Anna Bornhausen

Site do Atelier Criativo Anna Bornhausen — Save the Date, lançamento em 05.01.2027.

Publicado com GitHub Pages em https://ateliercriativoanna.com.br

## Estrutura

- `index.html`: página inicial
- `catalogo.html`: catálogo com todas as peças, filtro por categoria e detalhe de cada peça
- `js/dados.js`: número do WhatsApp, data de abertura e lista de peças. Para incluir uma peça nova, copie um bloco `{ ... }` e ajuste os textos e a foto. Com `destaque: true` a peça aparece também na página inicial.
- `css/estilo.css`: cores, fontes e layout
- `js/site.js`: animações, contagem regressiva, catálogo e botões do WhatsApp
- `js/vendor/`: bibliotecas de animação (GSAP, ScrollTrigger e Lenis)
- `img/`: fotos das peças e logomarca

Links úteis: `catalogo.html?categoria=croche` abre o catálogo já filtrado (também `bordado` e `madeira`), e `catalogo.html?peca=girafa` abre direto a peça pelo `id` dela em `js/dados.js`.

