# Camp Temptation

Visual novel adulta (+18) em primeira pessoa, ambientada num retiro só para adultos na serra. Todas as personagens têm 21 anos ou mais.

Este repositório tem o **protótipo web** jogável (HTML, CSS e JavaScript puros, sem dependências) com a Chegada, o Dia 1 e o Dia 2, o sistema de afinidade e o celular interativo.

## Como jogar

Abra o `index.html` no navegador. Não precisa instalar nada.

- **Espaço / clique:** avançar o diálogo
- **1–7:** escolher uma opção
- **C** ou botão 📱: mostrar ou ocultar o celular

## Estrutura

| Arquivo | O que tem |
|---|---|
| `story.js` | Personagens, chegada (prólogo), fotos, cenas e o mapa de arte (`ART`) |
| `day1.js` | Dia 1: manhã, tarde, Noite das Lendas e as noites das 6 rotas |
| `day2.js` | Dia 2: manhã, visitas da tarde, a noite no Chalé 13, as noites das 6 rotas e a 13ª batida |
| `relationships.js` | Efeito das escolhas em confiança, atração e ciúmes, e mensagens da noite |
| `audio.js` | Som ambiente e música de suspense, gerados por código (sem arquivos de áudio) |
| `game.js` | Motor: diálogo, escolhas, afinidade, celular, salvar/carregar |
| `style.css` | Visual do jogo e do celular |
| `index.html` | Página do jogo |
| `GDD.md` | Mini-GDD: sinopse, fichas das personagens, fluxo do celular |
| `assets/` | Artes do jogo. Veja `assets/LEIA-ME.md` para os nomes e tamanhos de arquivo |

## Celular (HUD)

- **Mensagens:** conversas com respostas de escolha que mudam a afinidade
- **Galeria:** fotos recebidas e cenas especiais / +18 desbloqueadas para rever
- **Contatos:** ficha e nível de afinidade de cada personagem
- **Configurações:** volume, ambiente e música, velocidade do texto, aviso de reação às escolhas, opacidade do diálogo, lado do celular e 3 slots de save (localStorage)

## Escrevendo conteúdo

Novas falas, escolhas e cenas são adicionadas nos arquivos de roteiro (`story.js`, `day1.js`, `day2.js`). O formato de cada nó do roteiro está documentado no comentário acima de `SCRIPT`.

## Arte

Coloque os arquivos em `assets/` com os nomes listados em `assets/LEIA-ME.md`. Enquanto um arquivo não existir, o jogo mostra um placeholder; no caso das ilustrações de cena, ficam o cenário e a personagem.
