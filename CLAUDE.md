# SERAPH by OT3N Brasil: guia do repositório

## Stack
Site estático em Astro 7 (TypeScript estrito), sem CMS. Node 22.23.4 ou mais (`.nvmrc`).

## Comandos
```sh
npm ci           # instala pelo lockfile
npm run dev      # servidor local
npm run build    # gera dist/
npm run preview  # serve o dist/
npm run lint     # eslint + astro check
npm test         # build + testes (node:test)
```

## Padrões
- Conteúdo em arquivos (`src/content/`), não escrito solto nos componentes.
- HTML semântico, um `h1` por página, CSS por variáveis (tokens do design system), mobile first.
- Títulos sem ponto final (pedido do Athos).
- Fontes e scripts servidos pelo próprio site. JavaScript só quando precisa.
- Todo requisito tem ID (`SR-xxx`); o nome do teste começa com o ID.
- Modo confiança do quadro: uma branch e um PR por sprint (`sites/lote-<sprint>`), com um commit por demanda.
- Textos voltados ao visitante em português do Brasil.

## Limites
- Nunca push na `main`, nunca merge; quem integra e publica é o Athos.
- Nenhum segredo no repositório; variáveis são configuradas no ambiente.
- Não apagar, pular ou enfraquecer teste para passar.
- Dados de teste sempre fictícios.
- Sem 3D. Sem logo, número, certificação ou case sem confirmação.

## Referências
- Telas e design system: https://claude.ai/artifact/9Ssm8QPf9Gt9Sob73WP2W2
- Backlog: `BACKLOG.md` · Decisões: `docs/decisoes.md`
