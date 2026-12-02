# SalesPlay CSI Experience

Aplicação educacional gratuita para ajudar vendedores de lojas de materiais de construção a refletir sobre critérios de decisão de compra.

## Executar localmente

Abra `index.html` em um navegador moderno. O projeto não precisa de instalação, backend, banco de dados ou chave de API.

## Conteúdo

- 16 afirmações em escala de 1 a 5, distribuídas entre oito dimensões e apresentadas em ordem intercalada.
- Gráfico radar e ranking de pontuações, com as três maiores tendências e empate no corte preservado.
- Interpretações e sugestões comerciais determinísticas, calculadas no navegador.
- Retorno às questões, atalhos de teclado, progresso por `sessionStorage`, reinício e limpeza.
- Compartilhamento pelo WhatsApp e impressão/salvamento em PDF pelo navegador.
- Layout responsivo, navegação por teclado, metadados de compartilhamento e favicon SVG.
- Sem cadastro, coleta de dados, analytics, backend, biblioteca externa ou chamada de IA.

## Publicação no GitHub Pages

1. Envie os arquivos deste diretório para a branch `main` de um repositório público.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, selecione `main` e a pasta `/ (root)`, e salve.
4. Aguarde a conclusão do deployment e abra o URL informado pelo GitHub.

## Marca

O espaço de marca está configurado para `assets/logo-salesplay.png`. Coloque a logo oficial nesse caminho para substituir o wordmark de contingência. As cores da interface usam azul-marinho e laranja da identidade SalesPlay.

## Método de pontuação

Cada dimensão recebe a média aritmética de suas duas respostas. Os oito resultados aparecem em ordem decrescente. Se houver empate no limite das três primeiras posições, todas as dimensões empatadas são incluídas no destaque.

## Referência e limites de interpretação

Sproles, George B.; Kendall, Elizabeth L. “A Methodology for Profiling Consumers' Decision-Making Styles.” *Journal of Consumer Affairs*, v. 20, n. 2, p. 267–279, 1986.

Este exercício é uma adaptação educacional de 16 afirmações, inspirada no Consumer Styles Inventory (CSI). Não corresponde ao instrumento original de 40 itens e não possui validade psicométrica estabelecida. Seus resultados destinam-se exclusivamente à reflexão e ao desenvolvimento educacional. As tendências podem variar conforme produto, contexto e situação de compra. Não é teste psicológico validado.
