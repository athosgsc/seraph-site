# Backlog

Cópia do quadro, que é a fonte do andamento.


## S1

### 01. Preparar o repositório e o projeto Astro
- SR-001: CLAUDE.md, BACKLOG.md e .gitignore que bloqueia .env existem no PR
- SR-002: build, lint e testes rodam em clone limpo, com comandos no CLAUDE.md e lockfile no Git
- SR-003: a página provisória abre em 1440 e 390 sem erro no console e sem rolagem lateral

### 02. Ligar a prévia por PR sem indexação
- SR-004: cada PR gera um link de prévia, gravado no card
- SR-005: a prévia responde com noindex (conferido na resposta real)
- SR-006: domínio, WhatsApp e e-mail ficam como marcadores em um único arquivo de configuração

### 03. Aplicar tokens, fontes e temas claro e escuro
- SR-007: cores, tipografia, espaços, raios e breakpoints são variáveis CSS com os valores do doc Design system
- SR-008: Manrope e Inter (ou as fontes aprovadas) são servidas pelo próprio site, com font-display swap
- SR-009: o tema segue o sistema (claro ou escuro) e o texto passa contraste AA nos dois

### 04. Criar botões, links, cartões e sanfona
- SR-010: estados normal, hover, foco e desabilitado iguais ao canvas, com alvo de pelo menos 44px
- SR-011: a sanfona abre e fecha por teclado e informa o estado ao leitor de tela

### 05. Montar cabeçalho e mega menu no desktop
- SR-012: cabeçalho fixo com link Pular para o conteúdo, igual ao canvas em 1440 e 1280
- SR-013: mega menu em 4 colunas (Produtos, Plataforma, Aplicações, Serviços), cada item com nome e descrição, e rodapé do menu com Solicitar demonstração
- SR-014: abre por clique e teclado e fecha com Esc e clique fora, devolvendo o foco ao botão
- SR-015: os itens vêm de um arquivo de dados usado também pelo rodapé e pelo mapa do site

### 06. Montar o menu em sanfonas no celular e tablet
- SR-016: em 800, 390 e 360 cada grupo abre e fecha e tem o link Ver tudo para o mapa do site
- SR-017: com o menu aberto o fundo escurece, a rolagem trava e Esc fecha

### 07. Montar rodapé, layout base e página 404
- SR-018: rodapé com as 4 colunas, Institucional e a linha Privacidade, Cookies e Ajustar cookies, com assinatura por OT3N Brasil
- SR-019: a 404 tem Comparar versões, Falar com a equipe e Todas as páginas, e responde com status 404


## S2

### 08. Construir o formulário de contato
- SR-020: campos: nome (até 120), escolha E-mail ou Telefone, empresa opcional, área, produto e mensagem opcional até 500 com contador
- SR-021: cada erro aparece junto do campo com o texto da captura do protótipo e recebe o foco
- SR-022: estados enviando, sucesso e falha existem, sem o aviso de simulação
- SR-023: há campo isca oculto e aviso com link para Privacidade

### 09. Enviar o formulário pelo servidor
- SR-024: POST /api/contato valida os campos de novo no servidor e recusa entrada inválida
- SR-025: campo isca preenchido e excesso de envios do mesmo endereço são barrados
- SR-026: o envio chega à caixa de teste com origem e tema, e nenhum segredo nem dado pessoal vai para o Git ou para log

### 10. Criar o painel Falar com a equipe
- SR-027: o título e o assunto mudam conforme a origem do clique
- SR-028: o painel prende o foco, fecha com Esc e devolve o foco a quem abriu
- SR-029: em 390 o formulário rola dentro da janela sem rolagem lateral

### 11. Adicionar barra flutuante e mensagens de WhatsApp
- SR-030: Falar com a equipe e WhatsApp aparecem em 1440 e 390 sem cobrir o rodapé; no celular a barra some ao digitar
- SR-031: a mensagem do WhatsApp segue a página (geral, Lite, comparar e serviços)

### 12. Montar o hero da home e a demonstração em abas
- SR-032: H1, texto, Solicitar demonstração, Comparar versões e link da Lite conforme a tela aprovada em 1440 e 390
- SR-033: abas RH, Comercial e Operações com pergunta, resposta e Abrir trecho, operáveis por teclado
- SR-034: o rótulo de exemplo com dados fictícios fica sempre visível

### 13. Montar os dois caminhos e as aplicações na home
- SR-035: os cartões SERAPH e SERAPH Lite levam às suas páginas e há o link Ainda não sei qual escolher
- SR-036: os 6 cartões de aplicações e o destaque Quando o documento não responde conferem com a tela em 1440 e 390

### 14. Construir o caminho da resposta
- SR-037: os 5 nós são HTML acessível e as 3 perguntas destacam o nó certo com o texto correspondente
- SR-038: com prefers-reduced-motion não há animação e todo o conteúdo continua visível

### 15. Completar a home com custo, passos e contato
- SR-039: bloco de custo, 5 passos e Criada no Brasil pela OT3N conferem com a tela em 1440 e 390
- SR-040: o formulário da home envia com a mensagem Qual pergunta sua equipe gostaria de fazer à SERAPH?


## S3

### 16. Criar o modelo de página de catálogo com a página SERAPH
- SR-041: o modelo é preenchido por arquivo de conteúdo, sem HTML repetido por página
- SR-042: a página SERAPH tem os textos da captura, a arte de três painéis e os extras Conheça por dentro e demonstração em 3 passos
- SR-043: título e descrição são únicos e há um só h1

### 17. Publicar a página SERAPH Lite
- SR-044: textos, arte do servidor, faixa Quero falar com alguém e sanfona Se souber conferem com a tela
- SR-045: o botão Avaliar meu servidor abre o painel com o produto Lite marcado

### 18. Publicar SERAPH ou Lite com tabela e seletor
- SR-046: a tabela de 6 critérios é legível em 390 sem rolagem lateral
- SR-047: cada uma das 3 opções do seletor mostra a recomendação e o botão certos, por teclado

### 19. Publicar a página de Licenciamento
- SR-048: textos e arte em camadas conferem com a tela, com a ressalva junto de sem cobrança por token
- SR-049: Solicitar proposta abre o painel com o assunto de licenciamento

### 20. Construir a ficha de custo do primeiro ano
- SR-050: o total é licença + implantação + integração + 12 x (infraestrutura + suporte), coberto por teste
- SR-051: aceita 12.500,00 e mostra os textos de vazio e de erro; Limpar zera
- SR-052: nenhum valor digitado sai do navegador


## S4

### 21. Publicar Arquitetura e AI Fabric
- SR-053: as duas páginas usam o modelo de catálogo com os textos da captura e arte própria de fluxo
- SR-054: as artes viram coluna em 390 sem cortar texto

### 22. Publicar Conhecimento corporativo e Agentes de IA
- SR-055: as duas páginas usam o modelo com os textos da captura e arte própria
- SR-056: os exemplos fictícios estão rotulados

### 23. Publicar Segurança e governança com checklist
- SR-057: a arte separa o que fica dentro do cliente do que sai, com os textos da captura
- SR-058: as 7 perguntas aparecem e Imprimir lista gera só o checklist


## S5

### 24. Publicar as aplicações Diretoria, Jurídico e Comercial
- SR-059: as 3 páginas usam o modelo com textos e artes da captura
- SR-060: cada exemplo está marcado como fictício

### 25. Publicar as aplicações RH, Operações e Tecnologia
- SR-061: as 3 páginas usam o modelo com textos e artes da captura
- SR-062: cada exemplo está marcado como fictício

### 26. Publicar Dimensionamento, Prova de conceito e Implantação
- SR-063: as 3 páginas usam o modelo, com Entrega a combinar no lugar de Exemplo de uso
- SR-064: as artes (ficha, matriz e trilha) são legíveis em 390

### 27. Publicar Curadoria, Integrações e Capacitação
- SR-065: as 3 páginas usam o modelo, com Entrega a combinar
- SR-066: as artes (árvore, trilhas e roteiro) são legíveis em 390


## S6

### 28. Publicar Sobre e Contato
- SR-067: os nomes dos criadores saem de um campo que pode ser ocultado até a autorização
- SR-068: Contato tem o formulário, o aviso para não anexar documentos, WhatsApp e e-mail

### 29. Publicar Demonstração e Perguntas frequentes
- SR-069: Demonstração tem as 3 perguntas, o roteiro em 3 passos e o formulário Solicitar demonstração
- SR-070: Perguntas frequentes agrupa por categoria, em sanfona, com link para a página de cada resposta

### 30. Publicar Privacidade, Cookies e Mapa do site
- SR-071: os textos descrevem os dados realmente coletados, sem citar novidades por e-mail
- SR-072: o mapa lista as 29 páginas a partir do mesmo arquivo de dados do menu, sem link quebrado

### 31. Implementar o aviso de cookies e a medição com consentimento
- SR-073: Recusar, Personalizar e Aceitar têm o mesmo nível de destaque e a escolha dura 12 meses
- SR-074: nenhuma requisição de medição sai antes do consentimento (conferido na aba de rede)
- SR-075: os eventos não levam o texto digitado nem os valores da calculadora


## S7

### 32. Configurar SEO e compartilhamento
- SR-076: todas as páginas têm título, descrição, canonical e Open Graph 1200 x 630
- SR-077: sitemap e robots são gerados, e o noindex continua na prévia

### 33. Endurecer segurança, desempenho e acessibilidade
- SR-078: a resposta traz CSP, HSTS, X-Content-Type-Options, Referrer-Policy e frame-ancestors
- SR-079: Lighthouse no celular com 90 ou mais nas 4 notas na home e nas páginas de modelo
- SR-080: axe sem falha grave nos dois temas e tudo navegável por teclado
- SR-081: LCP até 2,5s e CLS até 0,1 medidos em laboratório; INP marcado como não medido até haver dados reais

### 34. Preparar a entrega, o domínio e o redirecionamento
- SR-082: doc de publicação com passo a passo, backup, como voltar atrás e retirada do noindex
- SR-083: regra 301 de /ia-seraph e link no menu da OT3N descritos para o projeto Novo Site OT3N Brasil
- SR-084: lista de marcadores pendentes (domínio, WhatsApp, e-mail) com zero itens ou avisada ao Athos
