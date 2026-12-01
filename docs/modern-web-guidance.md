# Portfólio e o Modern Web Guidance

Alinhamento local no working tree, sem commit nem publicação. Guias aplicados do Modern Web Guidance: `dialog`, `navigation-drawer` e `secure-external-subresources`.

## O que foi ajustado

- **Subresource Integrity (SRI) e Referrer Policy** (`index.html`): `<meta name="referrer" content="strict-origin-when-cross-origin">` no `<head>` e `integrity="sha384-..."`, `crossorigin="anonymous"` e `referrerpolicy="no-referrer"` nos três scripts versionados em `cdn.jsdelivr.net` (`gsap@3.12.7`, `ScrollTrigger` e `lenis@1.1.18`), com hashes gerados a partir dos bytes reais dos arquivos.
- **Lightbox em `<dialog>` nativo** (`index.html`, `assets/css/styles.css`, `assets/js/script.js`): migração de `<div role="dialog" aria-modal="true">` para `<dialog id="lightbox" closedby="any">` com `showModal()`, `::backdrop`, foco inicial no botão de fechar, contenção de scroll (`overscroll-behavior: contain` em `dialog:modal` e `dialog::backdrop`) e fallback por posição do ponteiro para navegadores sem `closedBy`.
- **Menu mobile em `<dialog>` nativo** (`index.html`, `assets/css/styles.css`, `assets/js/script.js`): migração de `#nav-panel` para `<dialog>` modal com botão de fechar acessível (`#nav-close`, `44×44px`) dentro do painel, foco movido para o painel ao abrir e devolvido a `#menu-toggle` ao fechar (botão, backdrop ou `Escape`), e `overflow-x: clip` em `html` e `body`.
- **Internacionalização e robustez** (`assets/js/i18n.js`, `index.html`): `textContent` por padrão em `[data-i18n]` com `data-i18n-html` explícito apenas nos blocos que usam marcação; `Object.hasOwn` na leitura de chaves; `history.replaceState` protegido por `try/catch`; API `window.__portfolioI18n` congelada sem expor dicionário mutável; bandeiras SVG padronizadas (`21×14px`) e `aria-label`/`title` descritivos.
- **Movimento e responsividade** (`assets/css/styles.css`, `assets/js/script.js`): `animation-fill-mode: backwards` em `.avatar-ring` para liberar o `transform` inline do hover; `prefers-reduced-motion` respeitado em runtime para Lenis, vídeos ambientes, Three.js e tilt; grid simétrico em `#contact` e `min-height: 44px` em `.lang-toggle` no mobile.

## Verificação real

- `npx modern-web-guidance@latest legacy-scan`: `0` achados (38 guias / 52 regras verificadas).
- Scripts CDN carregados sem erro de SRI (`window.gsap`, `window.ScrollTrigger` e `window.Lenis` disponíveis).
- Overflow horizontal: `scrollWidth <= innerWidth` em `1280px` (`1265 <= 1280`) e `375px` (`360 <= 375`).
- Hover no hero: `getComputedStyle(ring).transform` mudou de `none` para `matrix3d(...)` no cursor e retornou a `none` sob `prefers-reduced-motion: reduce`.
- Menu mobile em `375px`: fechamento validado via `#nav-close`, clique no backdrop e tecla `Escape`, com foco retornando a `#menu-toggle`.

## Não verificado

Leitor de tela real, dispositivo iOS/Safari físico e publicação no GitHub Pages.
