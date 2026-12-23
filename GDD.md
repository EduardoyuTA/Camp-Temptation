# Camp Temptation — Mini-GDD (v0.1)

**Gênero:** Visual Novel / Simulador de relacionamento e escolhas (+18)
**Perspectiva:** Primeira pessoa
**Protagonista:** homem adulto, com nome escolhido pelo jogador no início
**Plataforma do protótipo:** Web (HTML/CSS/JS, sem dependências)
**Classificação:** Somente adultos. Todas as personagens têm 21 anos ou mais, e isso é dito em texto no jogo.

## Sinopse

Depois de um ano esgotante, o protagonista ganha uma vaga no **Retiro Pinheiro Alto**, um resort rústico na serra que, por sete dias, recebe somente adultos: ex-alunos da universidade, staff e alguns convidados. Não há sinal de celular fora do lounge e da torre do lago, então o Wi-Fi do resort vira a ponte entre todo mundo.

Ao longo da semana há trilhas, fogueiras, um festival no último dia e um boato: a coordenadora do retiro está escondendo o motivo real de o resort estar prestes a fechar. Cada personagem tem um motivo para estar ali, e as escolhas do jogador decidem com quem ele se aproxima, que segredos descobre e como a semana termina.

**Estrutura:** 7 dias, cada dia dividido em Manhã, Tarde e Noite. Cada período tem uma cena de história e, em seguida, uma janela livre em que o jogador usa o celular para conversar e marcar encontros.

## Personagens principais

| | Valentina "Val" Rocha | Isabela Moreau | Luna Sato | Marina Duarte |
|---|---|---|---|---|
| **Idade** | 26 | 29 | 23 | 31 |
| **Papel** | Instrutora de escalada e trilhas | Coordenadora do retiro | Mestranda em fotografia, convidada | Bartender do lounge |
| **Visual** | Cabelo cacheado escuro preso no alto, sardas, camiseta vermelha, cadeirinha e corda de escalada | Coque trançado ruivo-escuro, colete verde-oliva, camisa clara, prancheta e molho de chaves | Cabelo preto curto, sardas, jaqueta mostarda, regata verde, câmera profissional | Cabelo castanho ondulado, camisa vinho, avental de bar, brincos dourados |
| **Personalidade** | Competitiva, direta, ri alto, odeia ficar parada | Perfeccionista, controlada, ironia seca | Observadora, fala melhor por mensagem, solta quando está atrás da câmera | Descontraída, provocadora, ótima ouvinte |
| **Gosta de** | Desafios, honestidade, café forte | Planilhas, vinho tinto, silêncio | Luz do fim da tarde, filmes antigos | Música ao vivo, gente sem filtro |
| **Não gosta de** | Quem desiste fácil | Improviso, atrasos | Ser fotografada | Gente que se leva a sério demais |
| **Arco** | Uma lesão antiga ameaça a carreira; ela precisa aceitar ajuda | Tenta salvar o resort da família; aprende a dividir o peso | Faz um ensaio final para o mestrado; aprende a se mostrar | Planeja ir embora para abrir o próprio bar; decide o que quer ficar |
| **Cor da UI** | Laranja | Vinho | Lilás | Turquesa |

### Helena Vasconcelos (personagem secundária com rota)

- **Idade:** 54
- **Papel:** diretora e dona do Retiro Pinheiro Alto, chefe da Isabela
- **Personalidade:** elegante, segura de si, charmosa e enigmática. Usa ironia leve e controla tudo sem levantar a voz.
- **Gosta de:** gente com iniciativa, jazz, café coado
- **Não gosta de:** fofoca sobre o futuro do retiro
- **Arco:** fundou o retiro há vinte anos. É ela quem recebe as cartas do banco, e precisa decidir se vende o lugar ou arrisca tudo no festival do último dia.
- **Cor da UI:** dourado
- **Arte:** `assets/chars/hel/` (neutro, sorriso, oculos, avatar)

### Camila Torres (personagem secundária com rota)

- **Idade:** 38
- **Papel:** instrutora-chefe de atividades ao ar livre, chefe da Val
- **Personalidade:** prática, sorridente e mandona no rádio. Protege todo mundo e sempre tem um plano B.
- **Gosta de:** orientação com bússola, nascer do sol, gente preparada
- **Não gosta de:** hóspede que sai da trilha sem avisar
- **Arco:** ex-guia de expedições na Patagônia que parou depois de um acidente com o grupo. No retiro, precisa voltar a confiar em alguém além dela mesma.
- **Cor da UI:** verde-oliva
- **Arte:** `assets/chars/cam/` (neutro, sorriso, oculos, avatar)

### Afinidade

Escala de 0 a 100 por personagem, mostrada no app Contatos com cinco níveis:
**Desconhecida (0)** → **Conhecida (15)** → **Amiga (35)** → **Próxima (60)** → **Íntima (85)**.

Escolhas no diálogo e respostas no app Mensagens somam ou subtraem pontos. A escala vale para os sete dias: a Chegada e o Dia 1 somam no máximo 55 (Amiga). O Dia 2 soma cerca de 10 pontos para quem segue uma rota. Do Dia 3 em diante, a referência é de 8 a 10 por dia, o que põe Próxima ao alcance no Dia 2 e Íntima por volta do Dia 5.

As cenas da Galeria não pedem afinidade. Cada uma abre quando a noite correspondente termina, e as +18 abrem ao concluir a noite do Dia 1 com a personagem.

### Confiança, atração e ciúmes

Três medidores de 0 a 100 por personagem, no app Contatos. Os limites ficam em `BOND` (`story.js`) e os efeitos de cada escolha em `relationships.js`.

- **Confiança 15:** abre, na noite do Dia 1, uma pergunta que faz a personagem contar um segredo. Grava `val_surgery`, `luna_past`, `isa_bank`, `mar_past`, `hel_silence` ou `cam_voice`.
- **Atração 20:** abre, na mesma noite, um gesto de aproximação. Grava `<personagem>_moment`.
- **Ciúmes:** se o jogador passou a noite da Chegada com alguém (atração 10 ou mais) e a tarde do Dia 1 com outra, ela cobra na fogueira. Acolher resolve; desdenhar leva o ciúme a 18 ou mais, e ela recusa a companhia na volta ao chalé. Quem passou a tarde com o jogador e é trocada à noite manda mensagem, e a resposta aumenta ou reduz o vínculo.

No Dia 2, os limites das escolhas da noite sobem para confiança 28 e atração 32 (`deepTrust` e `deepAttraction`), e o ciúme compara a noite do Dia 1 com a tarde do Dia 2.

Os medidores e as flags vêm no save. Qualquer escolha, variação de fala (`alt`) ou desvio (`branch`) aceita `trust`, `attraction`, `jealousy` e `not` como condição.

## Celular (HUD)

- Fica na lateral da tela durante o jogo. O botão 📱 ou a tecla **C** recolhe e expande. O lado (esquerdo ou direito) é configurável.
- **Mensagens:** conversas por personagem, com notificações durante a história. Algumas mensagens têm respostas de escolha que mudam a afinidade.
- **Galeria:** aba Fotos (recebidas por mensagem) e aba Cenas (cenas especiais e +18). Cenas bloqueadas mostram o requisito; desbloqueadas podem ser revistas, com as falas da partida em que foram vividas.
- **Contatos:** ficha, barra de afinidade e nível de cada personagem.
- **Configurações:** volume, velocidade do texto, lado do celular, opacidade da caixa de diálogo, 3 slots de salvar/carregar (localStorage) e reinício.

## Prólogo (jogável no protótipo)

1. Chegada de van ao resort; o protagonista escolhe o próprio nome.
2. Check-in com Isabela (primeira escolha de tom).
3. Encontro com Val na trilha até o chalé (aceitar ou recusar o desafio).
4. Luna fotografando o lago (respeitar ou não o espaço dela).
5. Lounge com Marina (conversa no bar).
6. Mensagens chegam no celular; o jogador responde e escolhe o convite da noite.
7. Cena especial da noite com a personagem escolhida, desbloqueada na Galeria.

## Conteúdo adulto

Toda a arte é carregada da pasta `assets/` (lista completa em `assets/LEIA-ME.md`). Enquanto um arquivo não existir, o jogo mostra o placeholder.

O protótipo usa **placeholders** para as cenas +18 (cartões que indicam onde a arte e o roteiro entram). O sistema de desbloqueio e a revisita pela Galeria já funcionam; a arte e o texto explícitos são adicionados depois, no arquivo `story.js`, sem mudar o código.

## Dia 1 (jogável)

O primeiro dia inteiro no retiro, depois da chegada. Arquivo: `day1.js`.

**Sobrenatural:** cada rota puxa uma lenda de acampamento brasileira. Toda aparição começa ambígua, com uma explicação racional possível que vai ficando cada vez mais difícil de sustentar.

| Lenda | O que acontece | Rota |
|---|---|---|
| Curupira | Pegadas de pés virados para trás e a bússola girando no círculo de 13 pedras | Camila |
| Boitatá | Luzes azuis andando na crista e uma marca queimada e morna na rocha | Val |
| Iara | Uma mulher dentro do lago nas fotos e um canto sem palavras na água | Luna |
| Saci | Garrafas que somem, cadeiras viradas, panos com nó e um gorro vermelho | Marina |
| Dama do Chalé 13 | Adèle Moreau, hóspede de 1987, tia-avó da Isabela. Bate 13 vezes nas portas | Isabela e Helena |

**Fluxo:**
1. **Manhã:** quem aceitou a orientação da Camila vai até o círculo de pedras com ela. Quem recusou encontra as pegadas na varanda e cruza com a Val. A Luna manda a foto do lago, com resposta de escolha.
2. **Café:** Helena anuncia a Noite das Lendas e a regra da cerca norte. O jogador escolhe a mesa: Luna, instrutores, Isabela ou Marina.
3. **Tarde livre:** escalada com a Val, ensaio com a Luna, arquivo com a Isabela, bar com a Marina, adega com a Helena (falta a safra de 1987 e ela deixa escapar que já usou avental ali) ou ronda até a cerca norte com a Camila (os fios foram cortados por dentro).
4. **Noite das Lendas:** Camila, Val e Helena contam suas histórias. Luzes azuis aparecem na crista, alguém grita no lago e há pegadas de mulher saindo da água. Luna fotografa uma mulher de branco.
5. **Volta ao chalé:** o jogador escolhe quem o acompanha. A opção só aparece com afinidade ou flag suficiente, e voltar sozinho leva às ruínas do Chalé 13. Cada uma das 6 noites vira uma cena na Galeria.
6. **Madrugada:** um número desconhecido manda mensagem e alguém bate 12 vezes na porta. "Falta uma."

## Dia 2 (jogável)

O dia em que a história de 1987 é contada na ordem certa. Arquivo: `day2.js`.

**Fluxo:**
1. **Manhã:** doze marcas de mão na porta e a mensagem "hoje é dia 13". Reencontro com quem passou a noite do Dia 1 com o jogador, ou com a Camila, se ele voltou sozinho.
2. **Café:** Helena falta pela primeira vez. Otávio Prado, que representa o comprador, quer ver o terreno norte.
3. **Tarde livre:** uma visita entre seis. Cada uma dá uma pista e uma foto:

| Visita | Pista | Flag |
|---|---|---|
| Val, na crista | Lanterna azul com a etiqueta PRADO, e um rastro queimado que nenhuma pilha explica | `d2_val` |
| Luna, no laboratório | A mulher de branco usa o relógio da Helena, parado em 21h40 | `d2_luna` |
| Isabela, no arquivo | A encosta norte era da Adèle e a venda nunca foi assinada | `d2_isa` |
| Marina, no bar | O número desconhecido é o ramal do chalé 13, cortado há quase 40 anos | `d2_mar` |
| Helena, na adega | Ela cortou a cerca porque a chave do portão sumiu na terça | `d2_hel` |
| Camila, na cerca | O alicate foi retirado pela Helena, e há um segundo buraco, puxado de lá para cá | `d2_cam` |

4. **Fim de tarde:** conversa de ciúme, se houver. Isabela vai à cerca norte, com o jogador (`isa_pact`) ou sozinha.
5. **Chalé 13:** a pista da tarde muda a conversa com a Helena. O jogador apoia Isabela, Helena ou nenhuma das duas (`sided_isa`, `sided_hel`, `sided_none`).
6. **Volta:** uma das seis noites, com pergunta de confiança e beijo por atração (`<personagem>_kiss`), ou a volta sozinho até o lago.
7. **Madrugada:** a 13ª batida vem de dentro do quarto. Embaixo do chão há uma foto, um bilhete da Adèle e a chave 13.

**O que ficou respondido:** Helena cortou a cerca; Adèle era a dona da encosta e fugia de alguém; o fogo veio antes do lago.

**Ganchos para o Dia 3:** quem acendeu o fogo; quem carregava a lanterna azul em 1987 (Augusto Prado é o suspeito óbvio); quem da equipe tirou a chave do gancho; quem está na varanda; quem abriu o segundo buraco na cerca. Flags sem uso ainda: `prado_father`, `has_key13`, `hel_urged`, `d2_shared_wine`, `val_tellcam`, `isa_letter`, `cam_lost`, `sided_*` e `*_kiss`.
