# Decisões

## 2026-12-29: Astro estático
Sem CMS e sem 3D no lançamento, como no Escopo. Mesma base do site da OT3N.

## 2026-12-29: testes com `node:test`
Os testes olham o HTML gerado, sem dependência extra. A conferência visual é feita com navegador à parte.

## 2026-12-29: alertas do `npm audit` em aberto
Alertas em `css-select`, `css-what` e `domutils`, que chegam por `astro > svgo`. Só rodam no build, sobre
arquivos do próprio repositório, e não vão para o `dist/`. Rever a cada atualização do Astro.
