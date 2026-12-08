# Eduardo Nobilioni - Portfólio Pessoal

Portfólio pessoal responsivo desenvolvido para apresentar a minha jornada como estudante de Engenharia de Software, experiência profissional e projetos autorais.

---

## O Desafio
Consolidar e expor a jornada profissional, projetos e evolução técnica na área de tecnologia em um espaço centralizado, interativo e fácil de navegar para recrutadores e outros desenvolvedores.

---

## A Solução (O que foi feito e tecnologias)
Desenvolvimento de uma interface escura com profundidade 3D, microinterações fluidas e foco em performance, utilizando tecnologias web modernas sem necessidade de build:

* **HTML5:** Estruturação semântica e acessível do conteúdo.
* **CSS3:** Design tokens, tipografia editorial (**Syne**, **Space Grotesk** e **JetBrains Mono**), curvas de transição customizadas, `clip-path` e respeito a `prefers-reduced-motion`.
* **JavaScript (ES Modules):** Interatividade, lightbox acessível para capturas de tela, menu mobile com gesto de arraste e física de mola 3D nos cards.
* **Three.js:** Cena 3D interativa em estilo voxel/pixel art no fundo, reagindo ao cursor e à rolagem.
* **Lenis & GSAP (ScrollTrigger):** Rolagem suave com inércia, parallax sutil e entradas coreografadas.
* **Git e GitHub:** Controle de versão e hospedagem contínua via [GitHub Pages](https://github.com/EduardoNobilioni/eduardo-nobilioni-portfolio/deployments/github-pages).

---

## Performance

O visual e o conteúdo continuam iguais; o que mudou foi o custo de carregar a página.

* **Fontes no próprio site:** Syne, Space Grotesk e JetBrains Mono saem de `assets/fonts` com `preload`, sem depender do Google Fonts. Os arquivos são os mesmos que o Google serve, então as métricas de texto não mudam.
* **Avatar responsivo:** `srcset` com 480 px e 800 px (o retrato aparece com no máximo 400 px). Saiu de 929 KB para 99 KB no desktop e 101 KB no celular.
* **Vídeos sob demanda:** os dois vídeos de fundo só baixam quando a seção chega perto da tela. Antes da reprodução, um pôster WebP (~60 KB) ocupa o lugar. Economia de ~19 MB no primeiro carregamento.
* **Three.js depois da primeira pintura:** a cena 3D é importada dinamicamente e não bloqueia mais o restante do JavaScript.
* **CSS enxuto:** regras mortas, variáveis sem uso e comentários redundantes removidos; superfícies de card consolidadas. 39,9 KB → 37,1 KB.

Para ver localmente (sem build):

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000`.

---

## Desenvolvimento Assistido por IA
Este portfólio foi desenvolvido com o auxílio de ferramentas de **Inteligência Artificial** como apoio na co-criação — unindo direção criativa, definição de conteúdo e revisão contínua para explorar animações, interações e boas práticas de interface.
