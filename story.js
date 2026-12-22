/* =========================================================
   Camp Temptation — dados de história (personagens, roteiro,
   fotos e cenas). Para escrever conteúdo novo, edite só este
   arquivo: o motor (game.js) lê tudo daqui.
   ========================================================= */

const CHARACTERS = {
  val: {
    name: "Val", full: "Valentina Rocha", age: 26, color: "#ff8a3d", initial: "V",
    role: "Instrutora de escalada e trilhas",
    bio: "Competitiva e direta. Trabalha na equipe da Camila, conhece cada pedra da serra e não aceita um 'não consigo' sem tentar antes.",
    likes: "Desafios, honestidade, café forte", dislikes: "Quem desiste fácil"
  },
  isa: {
    name: "Isabela", full: "Isabela Moreau", age: 29, color: "#b0305a", initial: "I",
    role: "Coordenadora do retiro",
    bio: "Perfeccionista e controlada, com uma ironia seca. Braço direito da diretora Helena, carrega o resort nas costas e não conta para ninguém.",
    likes: "Planilhas, vinho tinto, silêncio", dislikes: "Improviso e atrasos"
  },
  luna: {
    name: "Luna", full: "Luna Sato", age: 23, color: "#a98bff", initial: "L",
    role: "Mestranda em fotografia",
    bio: "Observadora e tímida ao vivo, mas solta e engraçada por mensagem. Veio fazer o ensaio final do mestrado.",
    likes: "Luz do fim da tarde, filmes antigos", dislikes: "Ser fotografada"
  },
  hel: {
    name: "Helena", full: "Helena Vasconcelos", age: 54, color: "#c9a227", initial: "H",
    role: "Diretora e dona do retiro",
    bio: "Fundou o Pinheiro Alto há vinte anos. Elegante, segura de si e charmosa, sabe tudo o que acontece no retiro, mas ninguém sabe o que ela está pensando.",
    likes: "Gente com iniciativa, jazz, café coado", dislikes: "Fofoca sobre o futuro do retiro"
  },
  cam: {
    name: "Camila", full: "Camila Torres", age: 38, color: "#6b8e23", initial: "C",
    role: "Instrutora-chefe de atividades ao ar livre",
    bio: "Ex-guia de expedições na Patagônia, hoje comanda a equipe de instrutores do retiro, Val incluída. Prática, sorridente e mandona no rádio. Sempre tem uma chave, um mapa ou um plano B no bolso.",
    likes: "Orientação com bússola, nascer do sol, gente preparada", dislikes: "Hóspede que sai da trilha sem avisar"
  },
  mar: {
    name: "Marina", full: "Marina Duarte", age: 31, color: "#2ec4b6", initial: "M",
    role: "Bartender do lounge",
    bio: "Descontraída e provocadora, ouve mais do que fala. Está juntando dinheiro para abrir o próprio bar na praia.",
    likes: "Música ao vivo, gente sem filtro", dislikes: "Gente que se leva a sério demais"
  }
};

const AFFINITY_LEVELS = [
  { min: 0, label: "Desconhecida" },
  { min: 15, label: "Conhecida" },
  { min: 35, label: "Amiga" },
  { min: 60, label: "Próxima" },
  { min: 85, label: "Íntima" }
];

/* ---------------------------------------------------------
   ARTE
   Coloque os arquivos nas pastas de assets/ com os nomes abaixo.
   Enquanto um arquivo não existir, o jogo mostra o placeholder
   (gradiente ou silhueta), então dá para ir adicionando aos poucos.
   Veja assets/LEIA-ME.md para tamanhos e formatos.
   --------------------------------------------------------- */
const ART = {
  bg:     (key) => `assets/bg/${key}.jpg`,                 // cenários: chave de BACKGROUNDS
  sprite: (who, expr) => `assets/chars/${who}/${expr}.png`, // personagem + expressão (padrão: "neutro")
  photo:  (id) => `assets/photos/${id}.jpg`,                // fotos do celular: chave de PHOTOS
  cg:     (id) => `assets/cg/${id}.jpg`,                    // ilustrações de cena (campo cg do nó)
  avatar: (who) => `assets/chars/${who}/avatar.png`         // ícone redondo do celular
};

/* Cenários: gradientes no lugar de arte final. */
const BACKGROUNDS = {
  road:    "linear-gradient(180deg,#ff9a62 0%,#c4556b 45%,#2b2340 100%)",
  lobby:   "linear-gradient(180deg,#6b4a32 0%,#3b2a1f 60%,#1e1510 100%)",
  trail:   "linear-gradient(180deg,#9fd3a8 0%,#3f7d4f 50%,#1d3a26 100%)",
  lake:    "linear-gradient(180deg,#ffd29a 0%,#e78c6e 35%,#3c6e8f 70%,#163049 100%)",
  lounge:  "linear-gradient(180deg,#3a1f3d 0%,#20122a 60%,#0d0812 100%)",
  cabin:   "linear-gradient(180deg,#1b2338 0%,#0e1322 70%,#05070d 100%)",
  fire:    "radial-gradient(ellipse at 50% 85%,#ffb347 0%,#c2411f 18%,#2a1410 45%,#07060a 100%)",
  dock:    "linear-gradient(180deg,#0b1430 0%,#1e2f5e 55%,#0a1226 100%)",
  office:  "linear-gradient(180deg,#3d1622 0%,#1f0b12 70%,#0c0407 100%)",
  bar:     "linear-gradient(180deg,#0d3b3a 0%,#0a2423 60%,#041010 100%)",
  black:   "#000"
};

/* Fotos recebidas por mensagem (placeholders em gradiente). */
const PHOTOS = {
  p_val_peak:  { char: "val",  title: "Vista do Pico do Corvo", grad: "linear-gradient(160deg,#ffcf8a,#ff8a3d 50%,#5a2a14)", icon: "🏔️" },
  p_luna_lake: { char: "luna", title: "O lago às 17h48",        grad: "linear-gradient(160deg,#ffd6a5,#a98bff 55%,#2b2050)", icon: "🌅" },
  p_mar_drink: { char: "mar",  title: "Drink da casa: 'Serra'", grad: "linear-gradient(160deg,#9ff3e6,#2ec4b6 55%,#0b3b36)", icon: "🍸" },
  p_isa_map:   { char: "isa",  title: "Mapa do retiro",          grad: "linear-gradient(160deg,#f4c6d2,#b0305a 55%,#3a0d1d)", icon: "🗺️" }
};

/* Cenas especiais e +18. 'start' é o nó do roteiro onde a cena começa;
   a revisita roda do 'start' até o nó com endScene.
   As cenas +18 são placeholders: troque o texto quando o roteiro existir. */
const SCENES = [
  { id: "sc_val_fire",  char: "val",  title: "Fogueira no mirante",     adult: false, req: { flag: "seen_night_val",  aff: 0 },  start: "night_val_1" },
  { id: "sc_luna_dock", char: "luna", title: "Estrelas no píer",        adult: false, req: { flag: "seen_night_luna", aff: 0 },  start: "night_luna_1" },
  { id: "sc_mar_bar",   char: "mar",  title: "Depois do expediente",    adult: false, req: { flag: "seen_night_mar",  aff: 0 },  start: "night_mar_1" },
  { id: "sc_isa_office",char: "isa",  title: "Vinho no escritório",     adult: false, req: { flag: "seen_night_isa",  aff: 0 },  start: "night_isa_1" },
  { id: "x_val",  char: "val",  title: "Cena +18 — Val",      adult: true, req: { flag: "seen_night_val",  aff: 85 }, start: "x_placeholder_val" },
  { id: "x_luna", char: "luna", title: "Cena +18 — Luna",     adult: true, req: { flag: "seen_night_luna", aff: 85 }, start: "x_placeholder_luna" },
  { id: "x_mar",  char: "mar",  title: "Cena +18 — Marina",   adult: true, req: { flag: "seen_night_mar",  aff: 85 }, start: "x_placeholder_mar" },
  { id: "x_hel",  char: "hel",  title: "Cena +18 — Helena",   adult: true, req: { flag: "intrigued_hel",  aff: 85 }, start: "x_placeholder_hel" },
  { id: "x_cam",  char: "cam",  title: "Cena +18 — Camila",   adult: true, req: { flag: "joined_cam",     aff: 85 }, start: "x_placeholder_cam" },
  { id: "x_isa",  char: "isa",  title: "Cena +18 — Isabela",  adult: true, req: { flag: "seen_night_isa",  aff: 85 }, start: "x_placeholder_isa" }
];

/* ---------------------------------------------------------
   ROTEIRO
   Campos de um nó:
     bg       cenário (chave de BACKGROUNDS)
     show     personagem em cena (chave de CHARACTERS) ou null
     expr     expressão da personagem (arquivo assets/chars/<show>/<expr>.png)
     cg       ilustração de tela cheia (assets/cg/<cg>.jpg), ex.: cenas especiais e +18
     speaker  "me", chave de personagem, ou omitido (narração)
     text     fala. {name} vira o nome do jogador.
     alt      [{ if, text }] variações da fala: vale a primeira cuja condição bater; senão, usa text
     next     próximo nó
     choices  [{ text, aff:{val:5}, flag, next }]
     input    "name" pede o nome do jogador
     actions  executadas ao entrar: { msg, from, text, photo },
              { replies: { char, options:[{ text, aff, answer, flag, goto }] } },
              { flag }, { aff:{...} }, { time }
     music    "suspense" liga a música (continua nos nós seguintes); null desliga
     wait     o nó só avança quando a flag indicada existir
     endScene marca o fim de uma cena (volta à Galeria em revisita)
   --------------------------------------------------------- */
const SCRIPT = {
  start: { bg: "road", time: "Chegada · Tarde", text: "A van sacode na última curva de terra. Pela janela, a placa de madeira aparece entre os pinheiros: RETIRO PINHEIRO ALTO — SOMENTE ADULTOS.", next: "start_2" },
  start_2: { bg: "road", text: "Sete dias sem prazo, sem chefe e, segundo o folheto, sem sinal de celular fora do lounge. Eu ainda não sei se isso é um presente ou uma armadilha.", next: "start_name" },
  start_name: { bg: "road", text: "O motorista olha pelo retrovisor: \"Nome pra lista de chegada?\"", input: "name", next: "lobby_1" },

  lobby_1: { bg: "lobby", time: "Chegada · Tarde", text: "A recepção cheira a madeira e café. Atrás do balcão, uma mulher de colete verde-oliva e coque trançado digita num tablet sem olhar para cima.", next: "lobby_2" },
  lobby_2: { bg: "lobby", show: "isa", speaker: "isa", text: "{name}? Você é o último da lista. A van estava prevista para as 15h. São 15h40.", next: "lobby_3" },
  lobby_3: { bg: "lobby", show: "isa", speaker: "isa", text: "Isabela Moreau, coordenadora. Chalé 7, wi-fi \"PinheiroAlto\", senha no verso do mapa. Alguma pergunta?",
    choices: [
      { text: "Desculpa o atraso. Prometo ser o hóspede mais pontual daqui pra frente.", aff: { isa: 6 }, next: "lobby_4a" },
      { text: "A estrada não leu o seu cronograma, mas eu li o folheto inteiro.", aff: { isa: 3 }, next: "lobby_4b" },
      { text: "Relaxa, estamos de férias.", aff: { isa: -4 }, next: "lobby_4c" }
    ] },
  lobby_4a: { expr: "sorriso", bg: "lobby", show: "isa", speaker: "isa", text: "Vou cobrar. (Pela primeira vez ela levanta os olhos, e quase sorri.)", next: "lobby_5" },
  lobby_4b: { bg: "lobby", show: "isa", speaker: "isa", text: "Então você é a primeira pessoa a fazer isso. Bem-vindo, {name}.", next: "lobby_5" },
  lobby_4c: { expr: "seria", bg: "lobby", show: "isa", speaker: "isa", text: "Vocês estão de férias. Eu estou trabalhando. Chalé 7.", next: "lobby_5" },
  lobby_5: { bg: "lobby", show: "isa", text: "Ela me entrega uma chave e um mapa dobrado. No verso, além da senha, um número de celular escrito à mão.",
    actions: [ { photo: "p_isa_map", from: "isa", msg: "isa", text: "Mapa do retiro. Se perder, não me peça outro." } ], next: "hel_1" },
  hel_1: { bg: "lobby", text: "Antes que eu pegue a mochila, a porta do escritório atrás do balcão se abre. Uma mulher de cabelo grisalho preso, blazer marrom e óculos dourados sai com uma prancheta na mão.", next: "hel_2" },
  hel_2: { bg: "lobby", show: "hel", speaker: "hel", text: "Então esse é o famoso atrasado da van das três. Helena Vasconcelos. Eu dirijo este lugar há vinte anos, então qualquer reclamação chega primeiro em mim.", next: "hel_3" },
  hel_3: { bg: "lobby", show: "hel", expr: "oculos", speaker: "hel", text: "(Ela ajusta os óculos e me olha de cima a baixo.) Me diga, {name}: o que veio procurar aqui na serra?",
    choices: [
      { text: "\"Descanso. E talvez um pouco de aventura.\"", aff: { hel: 6 }, next: "hel_4a" },
      { text: "\"Ainda não sei. Achei que a senhora soubesse me dizer.\"", aff: { hel: 8 }, flag: "intrigued_hel", next: "hel_4b" },
      { text: "\"Só wi-fi, sinceramente.\"", aff: { hel: -3 }, next: "hel_4c" }
    ] },
  hel_4a: { bg: "lobby", show: "hel", expr: "sorriso", speaker: "hel", text: "Resposta honesta. Aqui tem as duas coisas, se você souber onde procurar.", next: "hel_5" },
  hel_4b: { bg: "lobby", show: "hel", expr: "sorriso", speaker: "hel", text: "\"Senhora\" me envelhece dez anos. Helena. (Ela sorri devagar.) E sim, eu sei. Mas vou deixar você descobrir.", next: "hel_5" },
  hel_4c: { bg: "lobby", show: "hel", speaker: "hel", text: "Então você vai passar muito tempo no lounge. Que desperdício.", next: "hel_5" },
  hel_5: { bg: "lobby", show: "hel", speaker: "hel", text: "Isabela, coloca o rapaz na trilha antes que escureça. (Para mim:) A gente se vê por aí.",
    actions: [ { msg: "hel", from: "hel", text: "Meu número, caso o chalé 7 dê problema. Ou caso você descubra o que veio procurar. — H." } ], next: "trail_1" },

  trail_1: { bg: "trail", time: "Chegada · Fim de tarde", text: "A trilha até o chalé sobe mais do que eu esperava. Na metade, uma mulher de cabelo cacheado preso no alto, camiseta vermelha e uma corda de escalada no ombro desce correndo e para ao meu lado, nem um pouco ofegante.", next: "trail_2" },
  trail_2: { expr: "feliz", bg: "trail", show: "val", speaker: "val", text: "Novato? Dá pra ver pela mochila. Valentina, mas é Val. Eu cuido das trilhas e da parede de escalada.", next: "trail_3" },
  trail_3: { bg: "trail", show: "val", speaker: "val", text: "Aposta: quem chegar primeiro no chalé 7 escolhe o lugar na fogueira de hoje. Topa?",
    choices: [
      { text: "Topo. Mas eu tô carregando a mochila, então você dá dez segundos de vantagem.", aff: { val: 8 }, flag: "raced_val", next: "trail_4a" },
      { text: "Topo, e não quero vantagem nenhuma.", aff: { val: 10 }, flag: "raced_val", next: "trail_4b" },
      { text: "Passo. Acabei de chegar, quero só respirar.", aff: { val: -3 }, next: "trail_4c" }
    ] },
  trail_4a: { bg: "trail", show: "val", speaker: "val", text: "Negociador, hein? Fechado. (Ela ganha com folga, mesmo assim.) Não foi feio. Pra um novato.", next: "trail_5" },
  trail_4b: { expr: "feliz", bg: "trail", show: "val", speaker: "val", text: "Gostei! (Eu perco por pouco e chego sem ar. Ela ri e me dá um tapinha no ombro.) Amanhã você ganha.", next: "trail_5" },
  trail_4c: { bg: "trail", show: "val", speaker: "val", text: "Justo. Mas a serra não espera, viu? Até a fogueira.", next: "trail_5" },
  trail_5: { bg: "trail", show: null, text: "Ela some trilha acima. Alguns minutos depois, o celular vibra com sinal fraco.",
    actions: [ { msg: "val", from: "val", photo: "p_val_peak", text: "Vista lá do pico. Um dia te levo. Se aguentar 😏" } ], next: "cam_1" },
  cam_1: { bg: "trail", text: "Na porta do chalé 7, uma mulher de uniforme verde-oliva está conferindo um molho de chaves preso no cinto. Um rádio chia na mão dela.", next: "cam_2" },
  cam_2: { bg: "trail", show: "cam", speaker: "cam", text: "Você deve ser o {name}. Camila Torres, instrutora-chefe. A Val acabou de me avisar pelo rádio que você chegou. (Ela sorri.) Também disse que você corre mal.", next: "cam_3" },
  cam_3: { bg: "trail", show: "cam", expr: "oculos", speaker: "cam", text: "Regra número um da serra: ninguém sai da trilha sem avisar alguém. Amanhã tem orientação com bússola às sete. Posso contar com você?",
    choices: [
      { text: "\"Às sete em ponto. Pode me colocar na sua equipe.\"", aff: { cam: 8 }, flag: "joined_cam", next: "cam_4a" },
      { text: "\"Sete da manhã? Nas férias? Vou pensar.\"", aff: { cam: 1 }, next: "cam_4b" },
      { text: "\"Eu me viro bem sozinho, não precisa.\"", aff: { cam: -4 }, next: "cam_4c" }
    ] },
  cam_4a: { bg: "trail", show: "cam", expr: "sorriso", speaker: "cam", text: "Assim que eu gosto. Traz água e um casaco. E não conta pra Val que eu te dei vantagem.", next: "cam_5" },
  cam_4b: { bg: "trail", show: "cam", expr: "sorriso", speaker: "cam", text: "Pensa rápido. A serra é linda às sete. Depois disso, é só calor e mosquito.", next: "cam_5" },
  cam_4c: { bg: "trail", show: "cam", speaker: "cam", text: "Todo mundo diz isso até a primeira neblina. Meu rádio fica ligado a noite toda, caso você mude de ideia.", next: "cam_5" },
  cam_5: { bg: "trail", show: "cam", speaker: "cam", text: "Tua chave. O chuveiro demora pra esquentar, então tenha paciência. Bem-vindo ao Pinheiro Alto.",
    actions: [ { msg: "cam", from: "cam", text: "Meu número. Emergência, trilha, ou se se perder entre o chalé e o lago (acontece mais do que você imagina 😅)." } ], next: "lake_1" },

  lake_1: { bg: "lake", time: "Chegada · Pôr do sol", text: "Do chalé dá pra ver o lago. No píer, uma mulher de cabelo preto curto e jaqueta mostarda está de pé com a câmera apontada para a água, imóvel.", next: "lake_2" },
  lake_2: { bg: "lake", show: "luna", expr: "fotografando", text: "Eu me aproximo e as tábuas rangem. Ela não se vira.",
    choices: [
      { text: "Espero quieto até ela terminar o clique.", aff: { luna: 8 }, flag: "waited_luna", next: "lake_3a" },
      { text: "\"Que luz bonita, né?\"", aff: { luna: 2 }, next: "lake_3b" },
      { text: "Pego o celular e tiro uma foto dela fotografando.", aff: { luna: -6 }, next: "lake_3c" }
    ] },
  lake_3a: { expr: "timida", bg: "lake", show: "luna", speaker: "luna", text: "...Obrigada. Quase ninguém espera. Luna. Tô fazendo o ensaio final do mestrado aqui.", next: "lake_4" },
  lake_3b: { bg: "lake", show: "luna", speaker: "luna", text: "Era. Agora mudou. (Ela sorri sem graça.) Desculpa, sou Luna. Fotografia.", next: "lake_4" },
  lake_3c: { expr: "timida", bg: "lake", show: "luna", speaker: "luna", text: "Ei. Apaga isso, por favor. Eu não gosto de estar do outro lado da lente.", next: "lake_4" },
  lake_4: { bg: "lake", show: "luna", speaker: "luna", text: "Eu falo melhor por mensagem, juro. Me passa seu número?",
    actions: [ { msg: "luna", from: "luna", photo: "p_luna_lake", text: "O clique daquela hora. 17h48. Pra você ver que valeu a espera 🙂" } ], next: "lounge_1" },

  lounge_1: { bg: "lounge", time: "Chegada · Noite", text: "O lounge é o único lugar com sinal de verdade, então todo mundo acaba ali. No balcão, uma bartender de cabelo castanho ondulado e camisa vinho serve uma dose no ritmo da música.", next: "lounge_2" },
  lounge_2: { expr: "servindo", bg: "lounge", show: "mar", speaker: "mar", text: "Cara nova! Marina, rainha deste balcão. O primeiro drink é por conta da casa. O que vai ser?",
    choices: [
      { text: "Surpreende. Faz o que você faria pra você.", aff: { mar: 8 }, flag: "trusted_mar", next: "lounge_3a" },
      { text: "Uma água com gás. Dia longo.", aff: { mar: 2 }, next: "lounge_3b" },
      { text: "O mais forte da casa.", aff: { mar: 4 }, next: "lounge_3c" }
    ] },
  lounge_3a: { expr: "feliz", bg: "lounge", show: "mar", speaker: "mar", text: "Ah, gostei de você. Cachaça de jambu, limão-cravo e mel de pinheiro. Chamo de \"Serra\". Ainda não tá no cardápio.", next: "lounge_4" },
  lounge_3b: { bg: "lounge", show: "mar", speaker: "mar", text: "Responsável. Raro por aqui. Vou colocar uma rodela de laranja só pra não ficar triste.", next: "lounge_4" },
  lounge_3c: { expr: "servindo", bg: "lounge", show: "mar", speaker: "mar", text: "Corajoso. Ou só cansado mesmo. Vai devagar, a noite é longa.", next: "lounge_4" },
  lounge_4: { bg: "lounge", show: "mar", speaker: "mar", text: "Dica de quem tá aqui há três temporadas: a Isabela finge que não, mas tá preocupada com alguma coisa. E a Val sempre cumpre aposta.",
    choices: [
      { text: "\"E você? Tá preocupada com o quê?\"", aff: { mar: 6 }, next: "lounge_5a" },
      { text: "\"Preocupada com o quê, a Isabela?\"", aff: { mar: 2, isa: 2 }, flag: "asked_isa_secret", next: "lounge_5b" }
    ] },
  lounge_5a: { bg: "lounge", show: "mar", speaker: "mar", text: "(Ela para por um segundo.) Ninguém me pergunta isso daqui do balcão. Depois eu te conto. Talvez.", next: "lounge_6" },
  lounge_5b: { bg: "lounge", show: "mar", speaker: "mar", text: "Se eu soubesse, cobrava pela informação. Mas tem gente de terno vindo aqui toda semana.", next: "lounge_6" },
  lounge_6: { bg: "lounge", show: null, text: "Ela vai atender outro hóspede e desliza um guardanapo com um número.",
    actions: [ { msg: "mar", from: "mar", photo: "p_mar_drink", text: "Foto oficial do Serra. Você foi o primeiro a provar. Não conta pra ninguém 🤫" } ], next: "phone_1" },

  phone_1: { bg: "cabin", time: "Chegada · Noite", text: "De volta ao chalé, o celular pega o wi-fi e começa a vibrar sem parar.", next: "phone_2",
    actions: [
      { msg: "val", from: "val", text: "Fogueira no mirante em 1h. Guardei um lugar. Vem ou tá com medo da revanche?" },
      { replies: { char: "val", options: [
        { text: "Tô indo. E dessa vez eu ganho.", aff: { val: 6 }, answer: "Vou cobrar. Sobe pela trilha da esquerda 🔥", flag: "invite", goto: "night_val_1" },
        { text: "Hoje não, tô morto. Amanhã?", aff: { val: -2 }, answer: "Fraco 😂 Amanhã então." }
      ] } },
      { msg: "luna", from: "luna", text: "Vai ter chuva de meteoros hoje. Vou no píer às 23h com tripé. Se quiser vir... sem câmera de celular, ok? 😅" },
      { replies: { char: "luna", options: [
        { text: "Vou sim. Prometo celular no bolso.", aff: { luna: 6 }, answer: "Combinado. Leva casaco ✨", flag: "invite", goto: "night_luna_1" },
        { text: "Hoje não dá, mas me manda as fotos?", aff: { luna: 1 }, answer: "Mando sim. Boa noite, {name}." }
      ] } },
      { msg: "mar", from: "mar", text: "Fecho o bar à meia-noite. Se ainda estiver acordado, tem um drink novo pra testar. Só pra convidados 😉" },
      { replies: { char: "mar", options: [
        { text: "Acordado e com sede. Chego à meia-noite.", aff: { mar: 6 }, answer: "Bate na porta dos fundos. Três vezes.", flag: "invite", goto: "night_mar_1" },
        { text: "Melhor eu dormir. Guarda pra amanhã?", aff: { mar: 1 }, answer: "Guardo. Mas só um gole 😏" }
      ] } },
      { msg: "isa", from: "isa", text: "{name}, preciso de alguém que não seja da equipe pra revisar o cronograma da semana. Escritório, 22h. É rápido." },
      { replies: { char: "isa", options: [
        { text: "Pode contar comigo. 22h em ponto.", aff: { isa: 7 }, answer: "Em ponto. Vou cronometrar.", flag: "invite", goto: "night_isa_1" },
        { text: "Hoje não rola, desculpa.", aff: { isa: -1 }, answer: "Entendido." }
      ] } }
    ] },
  phone_2: { bg: "cabin", text: "Quatro convites para a mesma noite. Abra o celular (botão 📱 ou tecla C), leia as Mensagens e aceite um deles.", wait: "invite", next: "phone_none" },
  phone_none: { bg: "cabin", text: "Fico no chalé ouvindo os grilos. Amanhã tem mais.", next: "end_prologue" },

  /* Noites: cada uma vira uma cena especial na Galeria */
  night_val_1: { bg: "fire", time: "Chegada · Noite", show: "val", speaker: "val", actions: [ { flag: "seen_night_val" } ], text: "Achei que ia amarelar. Senta aí, guardei o lugar mais quente.", next: "night_val_2" },
  night_val_2: { expr: "concentrada", bg: "fire", show: "val", speaker: "val", text: "(Ela esfrega o joelho direito sem perceber.) Velha lesão. Não conta pra Isabela, senão ela me tira da parede.",
    choices: [
      { text: "\"Seu segredo tá seguro. Mas cuida disso.\"", aff: { val: 8 }, next: "night_val_3" },
      { text: "\"Talvez ela tenha razão.\"", aff: { val: -2 }, next: "night_val_3" }
    ] },
  night_val_3: { cg: "sc_val_fire", bg: "fire", show: "val", text: "A fogueira estala. Val encosta o ombro no meu e fica ali, olhando o fogo, por muito tempo.", endScene: true, next: "end_prologue" },

  night_luna_1: { bg: "dock", time: "Chegada · Noite", show: "luna", speaker: "luna", actions: [ { flag: "seen_night_luna" } ], text: "Você veio. E sem celular na mão. Ponto pra você.", next: "night_luna_2" },
  night_luna_2: { expr: "timida", bg: "dock", show: "luna", speaker: "luna", text: "Meu ensaio é sobre pessoas sozinhas em lugares lindos. Só que... eu nunca me fotografo.",
    choices: [
      { text: "\"Talvez o ensaio esteja faltando você.\"", aff: { luna: 8 }, next: "night_luna_3" },
      { text: "\"Faz sentido, quem fotografa não aparece.\"", aff: { luna: 2 }, next: "night_luna_3" }
    ] },
  night_luna_3: { cg: "sc_luna_dock", bg: "dock", show: "luna", text: "Um meteoro risca o céu. Luna aperta o disparador e, sem dizer nada, vira a câmera para nós dois.", endScene: true, next: "end_prologue" },

  night_mar_1: { bg: "bar", time: "Chegada · Meia-noite", show: "mar", speaker: "mar", actions: [ { flag: "seen_night_mar" } ], text: "Três batidas. Pontual. Entra, as cadeiras já tão de pernas pro ar mas o balcão é todo nosso.", next: "night_mar_2" },
  night_mar_2: { bg: "bar", show: "mar", speaker: "mar", text: "Esse aqui vai no cardápio do meu bar. Na praia. Um dia. (Ela ri.) Ninguém sabe disso, tá?",
    choices: [
      { text: "\"Eu seria cliente fixo.\"", aff: { mar: 8 }, next: "night_mar_3" },
      { text: "\"E por que ainda não foi?\"", aff: { mar: 4 }, next: "night_mar_3" }
    ] },
  night_mar_3: { cg: "sc_mar_bar", bg: "bar", show: "mar", text: "Ela apoia o queixo na mão e me olha como quem decide se vale a pena contar o resto. Hoje, ainda não.", endScene: true, next: "end_prologue" },

  night_isa_1: { bg: "office", time: "Chegada · 22h", show: "isa", speaker: "isa", actions: [ { flag: "seen_night_isa" } ], text: "22h00. Impressionante. Senta. Tem vinho, se quiser. É do estoque pessoal.", next: "night_isa_2" },
  night_isa_2: { expr: "seria", bg: "office", show: "isa", speaker: "isa", text: "(Entre as páginas do cronograma, uma carta do banco escorrega para a mesa.) ...Isso não é da sua conta.",
    choices: [
      { text: "Devolvo a carta sem ler e volto ao cronograma.", aff: { isa: 8 }, next: "night_isa_3" },
      { text: "\"O resort tá com problemas?\"", aff: { isa: 3 }, flag: "knows_isa_secret", next: "night_isa_3" }
    ] },
  night_isa_3: { cg: "sc_isa_office", bg: "office", show: "isa", text: "Isabela solta o coque, serve a segunda taça e, pela primeira vez no dia, parece cansada de verdade. Ficamos até a vela acabar.", endScene: true, next: "end_prologue" },

  /* Placeholders das cenas +18 (para substituir pelo conteúdo final) */
  x_placeholder_val: { cg: "x_val", bg: "fire",   show: "val",  text: "[CENA +18 — Val] Espaço reservado para arte e roteiro da cena explícita. Requisito: afinidade Íntima.", endScene: true, next: "end_prologue" },
  x_placeholder_luna: { cg: "x_luna", bg: "dock",   show: "luna", text: "[CENA +18 — Luna] Espaço reservado para arte e roteiro da cena explícita. Requisito: afinidade Íntima.", endScene: true, next: "end_prologue" },
  x_placeholder_mar: { cg: "x_mar", bg: "bar",    show: "mar",  text: "[CENA +18 — Marina] Espaço reservado para arte e roteiro da cena explícita. Requisito: afinidade Íntima.", endScene: true, next: "end_prologue" },
  x_placeholder_hel: { cg: "x_hel", bg: "office", show: "hel", text: "[CENA +18 — Helena] Espaço reservado para arte e roteiro da cena explícita. Requisito: afinidade Íntima.", endScene: true, next: "end_prologue" },
  x_placeholder_cam: { cg: "x_cam", bg: "trail", show: "cam", text: "[CENA +18 — Camila] Espaço reservado para arte e roteiro da cena explícita. Requisito: afinidade Íntima.", endScene: true, next: "end_prologue" },
  x_placeholder_isa: { cg: "x_isa", bg: "office", show: "isa",  text: "[CENA +18 — Isabela] Espaço reservado para arte e roteiro da cena explícita. Requisito: afinidade Íntima.", endScene: true, next: "end_prologue" },

  end_prologue: { bg: "black", time: "Fim da chegada", text: "Fim da chegada. Dica: salve o jogo em Configurações antes de seguir.",
    alt: [ { if: { any: [ { flag: "seen_night_val" }, { flag: "seen_night_luna" }, { flag: "seen_night_mar" }, { flag: "seen_night_isa" } ] }, text: "Fim da chegada. Sua noite foi salva na Galeria. Dica: salve o jogo em Configurações antes de seguir." } ], choices: [ { text: "Continuar para o Dia 1", next: "d1_wake" }, { text: "Voltar ao início", next: "__title" } ] }
};
