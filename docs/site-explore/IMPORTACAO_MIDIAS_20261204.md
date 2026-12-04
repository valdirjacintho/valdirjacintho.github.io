# SEEAI EXPLORE: importação, origem e mídias

## Estado desta entrega

O conteúdo está preparado em `explore/index.html` para revisão. As mídias novas ainda serão fornecidas pelo desenvolvedor. Os vídeos e as imagens existentes continuam nos mesmos caminhos. Nenhum arquivo novo de mídia é solicitado pela página nesta etapa.

A referência funcional informada é a governança `06e6c66c76a7edf02fba613c276235302ae881d3`, mapa da R20 revisão 8. Ela confirma os fluxos principais de importação, origem, pesquisa visual, permissões, auditoria e treinamento. A relação detalhada de formatos, os modelos de telefonia/RIF e a política de descarte temporário seguem o texto fornecido pelo responsável pelo produto. Conferir esses detalhes no runtime da edição a publicar, especialmente a eliminação de cópias temporárias, antes da publicação definitiva.

## Mudanças de conteúdo

- Seção própria `#importacao-documentos`, com nome e subtítulo aprovados, escolha de arquivos/pastas, revisão do lote e origem de entidades e vínculos.
- Explicações expansíveis de formatos, OCR por página, CDR, SITTEL e RIF, preservando as ressalvas de conteúdo, modelo compatível e leitura parcial.
- Seção `#pesquisa-visual`, com o exemplo pessoa, endereço e cidade contendo São Paulo, limitada aos registros autorizados.
- Coincidências no diagrama e no banco em `#coincidencias`.
- Exportação em XLSX com prévia e fichas investigativas de pessoa física e jurídica em `#artefatos`.
- Tour e trilha básica de 18 aulas em `#treinamento`.
- Auditoria administrativa, detalhes de pesquisa, sessões, tentativas recusadas e segundo fator em `#seguranca`.
- Assistente descrito pelo chat, com a pergunta “Quem são os influenciadores deste gráfico?”. Removidas as chamadas de voz.
- Face Expand descrito como busca de candidatos por semelhança para revisão, sem confirmação automática de identidade.

## Pontos preparados para receber as mídias

Os contêineres abaixo estão vazios e ocultos com `hidden`. Inserir as mídias reais e remover `hidden` somente depois de confirmar a existência dos arquivos. Não publicar molduras vazias, imagens genéricas nem botões que apontem a arquivos ainda ausentes.

| Ponto de inserção | Material | Sugestão de arquivo, relativa à raiz do repositório |
| --- | --- | --- |
| `#importacao-midia` | Vídeo de 75 a 90 s: “De onde veio este vínculo?” | `video/sx-importacao-origem.mp4` |
| `#importacao-capturas` | Escolher arquivos e escolher pasta | `explore/img/sx-importacao-arquivos.jpg` |
| `#importacao-capturas` | Resumo do lote, entidades por tipo e modelos reconhecidos | `explore/img/sx-importacao-lote.jpg` |
| `#importacao-capturas` | Vínculo com Origem dos dados legível; usar como capa | `explore/img/sx-importacao-origem.jpg` |
| `#pesquisa-visual-midia` | Vídeo de 30 a 45 s e captura da pergunta ao lado de uma ocorrência | `video/sx-pesquisa-visual.mp4`; `explore/img/sx-pesquisa-visual.jpg` |
| `#coincidencias-midia` | Dois registros fictícios, campo coincidente e ação de levar ao gráfico | `explore/img/sx-coincidencias-banco.jpg` |
| `#exportacao-midia` | Prévia das planilhas/colunas e ficha do mesmo gráfico | `explore/img/sx-exportacao-excel.jpg`; `explore/img/sx-ficha-investigativa.jpg` |
| `#treinamento-midia` | Uma etapa do tour e tela do curso | `explore/img/sx-tour.jpg`; `explore/img/sx-treinamento.jpg` |
| `#auditoria-midia` | Sequência de eventos fictícios, com pesquisa aberta em detalhe | `explore/img/sx-auditoria.jpg` |

Os nomes são sugestões, não dependências já incluídas no HTML. Se o desenvolvedor entregar nomes diferentes, usar os arquivos efetivamente recebidos.

## Roteiro do vídeo principal

1. Usar uma pasta fictícia com um PDF digitalizado e uma planilha de chamadas.
2. Mostrar a escolha da pasta e o Resumo do lote.
3. Conferir um telefone identificado por OCR, revisar e importar.
4. Selecionar o telefone e mostrar a referência à página do PDF.
5. Selecionar o vínculo da chamada e mostrar a referência à aba e à linha da planilha.

Para pesquisa visual: desenhar duas entidades e um vínculo, aplicar uma condição, executar a pesquisa e levar uma ocorrência ao gráfico.

As aulas 3, 14 e 17 podem fornecer trechos de importação de Excel, coincidências e exportação. Usar apenas capturas da interface real, dados fictícios e legendas legíveis. Remover notificações, janelas pessoais e trechos que exponham informações privadas.

## Integração e verificação

- Vídeos novos devem iniciar automaticamente, sem som, com `autoplay muted loop playsinline`, como os vídeos atuais. Adicionar um controle de pausa acessível. Não exigir clique inicial para reprodução.
- Preferir MP4/H.264, formato de pixels yuv420p e início rápido (`faststart`). Usar um pôster real e proporção correspondente à gravação.
- Imagens com texto alternativo descritivo, legendas e carregamento sob demanda abaixo da primeira tela.
- Ao inserir mídias, configurar o layout dos contêineres sem sobrescrever `[hidden]` e conferir desktop e celular.
- Preservar links, login, consentimento de cookies, analytics e os quatro vídeos existentes, incluindo as duas gravações publicadas em 03/12.
- Conferir que o relato de origem corresponde à entidade ou ao vínculo selecionado e que múltiplas referências permanecem legíveis.
- Conferir que nenhum exemplo promete identificação facial conclusiva nem voz ativa nesta edição.

## Verificação desta etapa

A verificação estrutural compara scripts, referências de mídia e vídeos com a base; verifica os links internos, identificadores, quantidade de cartões e a presença dos conteúdos solicitados. A conferência visual de desktop/celular e o roteiro com as mídias finais devem ser feitos após o recebimento dos arquivos. Não foi alegada inspeção visual em navegador nesta etapa.
