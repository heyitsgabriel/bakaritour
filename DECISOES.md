# BakariTour — decisões da nova versão

Esta versão foi escrita do zero mantendo a identidade, os pacotes e a proposta de turismo em realidade virtual do projeto original da Squad 1 do Senac.

## Estrutura
- `index.html`, `sobrenos.html`, `contacts.html` — mesmos nomes da versão antiga, nenhum link quebra.
- `styles.css` — um único CSS para as três páginas (antes cada página tinha o seu e as regras divergiam).
- `script.js` — um único JS: menu mobile, slider e validação do formulário; cada bloco só roda se o elemento existir na página.
- `image/` — imagens originais do projeto.

## Decisões
- **HTML semântico**: header/nav/main/footer/section/article/figure, um h1 por página — leitor de tela, buscador e o próximo programador entendem a página pelas tags.
- **Mobile-first**: o CSS base é o celular; `@media (min-width)` só adiciona colunas em telas maiores (cards 1 → 2 → 3). Proteções: `box-sizing: border-box`, container com `min()`, imagens com `max-width: 100%` e `object-fit: cover`, fontes com `clamp()`, nenhuma largura fixa em px.
- **Variáveis CSS**: identidade azul/verde num lugar só (`:root`).
- **Grid e Flexbox** para layout; posicionamento absoluto só onde é a ferramenta certa (legenda e botões do slider).
- **JavaScript**: menu com botão de verdade e `aria-expanded`; slider com `translateX` e resto da divisão para dar a volta, pontinhos gerados pelo JS, pausa no hover e respeito a `prefers-reduced-motion`; formulário com validação campo a campo no `blur`, erro abaixo do campo ligado por `aria-describedby` e foco no primeiro erro.
- **Acessibilidade**: skip link, foco visível, `alt` descritivo, `aria-current`, contraste.

## Verificação
Antes de publicar, as três páginas foram abertas em navegador real em desktop (1280px) e mobile (360px), com screenshots conferidos, medição de overflow horizontal (zero rolagem horizontal no celular) e teste de menu, slider e formulário.

A versão antiga continua na branch [`versao-antiga`](https://github.com/heyitsgabriel/bakaritour/tree/versao-antiga).
