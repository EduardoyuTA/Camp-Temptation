/* =========================================================
   Camp Temptation — DIA 1
   Primeiro dia inteiro no retiro. Começa depois da chegada
   (story.js) e termina na madrugada do Dia 2.

   Lendas usadas (cada uma ligada a uma rota):
     Curupira ........ pegadas ao contrário na mata (Camila)
     Boitatá ......... luzes azuis na crista da serra (Val)
     Iara ............ a mulher dentro do lago (Luna)
     Saci ............ sumiços e redemoinhos no bar (Marina)
     Dama do Chalé 13  hóspede desaparecida em 1987 (Isabela e Helena)
   Tudo começa ambíguo: cada aparição tem uma explicação
   "racional" possível, que vai ficando difícil de sustentar.
   ========================================================= */

/* Remetente misterioso: não aparece em Contatos nem na Galeria */
CHARACTERS.anon = {
  name: "Desconhecido", full: "Número desconhecido", age: 0, color: "#3d4a5c", initial: "?", hidden: true,
  role: "", bio: "", likes: "", dislikes: ""
};

Object.assign(BACKGROUNDS, {
  cabin_day:   "linear-gradient(180deg,#f6d9a8 0%,#b98a5a 55%,#5a3d26 100%)",
  manor:       "linear-gradient(180deg,#bfe0f5 0%,#8aa66a 50%,#4a3a22 100%)",
  forest_mist: "linear-gradient(180deg,#c9d3cf 0%,#7f978c 45%,#2c3d35 100%)",
  stones:      "radial-gradient(ellipse at 50% 70%,#9aa88f 0%,#4f6249 45%,#1d2a1c 100%)",
  dining:      "linear-gradient(180deg,#f3c98b 0%,#a8683a 55%,#4a2c18 100%)",
  wall:        "linear-gradient(180deg,#a9c9e8 0%,#b9b2a6 40%,#6d665c 75%,#2f2b26 100%)",
  archive:     "linear-gradient(180deg,#5b4a36 0%,#2f251b 60%,#140f0a 100%)",
  bar_day:     "linear-gradient(180deg,#f0d6a6 0%,#8a5a3a 55%,#3a2418 100%)",
  bonfire:     "radial-gradient(ellipse at 50% 80%,#ffcf6b 0%,#e0601f 15%,#3a1a10 40%,#06050a 100%)",
  shore_night: "linear-gradient(180deg,#0a1024 0%,#16233f 50%,#2a2a22 80%,#141410 100%)",
  cabin13:     "linear-gradient(180deg,#0b0f14 0%,#1c2420 55%,#0a0c0a 100%)"
});

Object.assign(PHOTOS, {
  p_luna_iara:     { char: "luna", title: "Lago, 6h12 (o que é aquilo?)", grad: "linear-gradient(160deg,#d7e3ea,#6f8fa5 55%,#1d2f3d)", icon: "🌫️" },
  p_luna_portrait: { char: "luna", title: "Autorretrato que você tirou",  grad: "linear-gradient(160deg,#ffd6a5,#a98bff 55%,#2b2050)", icon: "📷" },
  p_isa_register:  { char: "isa",  title: "Registro de hóspedes, 1987",   grad: "linear-gradient(160deg,#efe2c4,#a08a5c 55%,#3b2f1c)", icon: "📜" },
  p_mar_cap:       { char: "mar",  title: "O gorro vermelho",             grad: "linear-gradient(160deg,#ffb3a7,#c2412f 55%,#3a120c)", icon: "🧢" },
  p_val_burn:      { char: "val",  title: "Marca queimada na rocha",      grad: "linear-gradient(160deg,#cfe3ff,#4a6fd1 50%,#141d3a)", icon: "🔥" },
  p_cam_tracks:    { char: "cam",  title: "Pegadas na clareira",          grad: "linear-gradient(160deg,#d6e2c8,#6b8e23 55%,#1f2a10)", icon: "👣" }
});

SCENES.push(
  { id: "sc_d1_val",  char: "val",  title: "Dia 1 · Joelho e estrelas",       adult: false, req: "seen_d1_val", start: "d1n_val_1" },
  { id: "sc_d1_luna", char: "luna", title: "Dia 1 · Revelação no escuro",     adult: false, req: "seen_d1_luna", start: "d1n_luna_1" },
  { id: "sc_d1_isa",  char: "isa",  title: "Dia 1 · O nome no registro",      adult: false, req: "seen_d1_isa", start: "d1n_isa_1" },
  { id: "sc_d1_mar",  char: "mar",  title: "Dia 1 · Uma dose para o Saci",    adult: false, req: "seen_d1_mar", start: "d1n_mar_1" },
  { id: "sc_d1_hel",  char: "hel",  title: "Dia 1 · A varanda da diretora",   adult: false, req: "seen_d1_hel", start: "d1n_hel_1" },
  { id: "sc_d1_cam",  char: "cam",  title: "Dia 1 · Ronda noturna",           adult: false, req: "seen_d1_cam", start: "d1n_cam_1" }
);

Object.assign(SCRIPT, {

  /* ================= MANHÃ ================= */
  d1_wake: { music: null, bg: "cabin_day", time: "Dia 1 · 6h40", text: "Acordo com o celular vibrando em cima do criado-mudo. O sol já atravessa a figueira na janela e desenha folhas na colcha. Lá embaixo, no vale, a neblina ainda não se desfez.",
    actions: [
      { msg: "luna", from: "luna", photo: "p_luna_iara", text: "Acordei cedo pra pegar a neblina no lago. Olha a foto das 6h12. Tem alguém dentro da água?? Eu tava SOZINHA lá." },
      { replies: { char: "luna", options: [
        { text: "Parece uma pessoa mesmo. Você tá bem?", aff: { luna: 5 }, answer: "Tô. Acho. Deve ser reflexo do tronco... né?", flag: "luna_believed" },
        { text: "É um tronco. A neblina engana.", aff: { luna: 1 }, answer: "É... provavelmente. Mas tronco não tem cabelo 😶" }
      ] } }
    ], branch: [ { if: { flag: "joined_cam" }, next: "d1_cam_1" } ], next: "d1_solo_1" },

  /* — com a Camila (aceitou a orientação) — */
  d1_cam_1: { bg: "forest_mist", time: "Dia 1 · 7h00", show: "cam", expr: "sorriso", speaker: "cam", text: "Pontual. Gostei. O resto do grupo desistiu, então é aula particular. Bússola na mão, {name}: norte magnético é pra lá.", next: "d1_cam_2" },
  d1_cam_2: { bg: "forest_mist", show: "cam", text: "Andamos meia hora em silêncio. A trilha passa entre figueiras enormes, com raízes que se enroscam nas pedras como dedos. A neblina abafa até o barulho dos nossos passos. Camila para de repente numa clareira.", next: "d1_cam_3" },
  d1_cam_3: { music: "suspense", bg: "stones", show: null, text: "No meio da clareira há um círculo de pedras cobertas de musgo. Treze pedras. Quando entro no círculo, a agulha da minha bússola começa a girar sozinha.", fx: "shake", next: "d1_cam_4" },
  d1_cam_4: { bg: "stones", show: "cam", expr: "oculos", speaker: "cam", text: "Minério de ferro no solo. Acontece. (Ela olha para o chão e fica séria.) ...Isso aqui não acontece.", next: "d1_cam_5" },
  d1_cam_5: { bg: "stones", show: "cam", text: "Na terra úmida há pegadas de pés descalços, pequenos. Elas saem da mata e entram no círculo, só que os dedos apontam para trás, como se quem passou andasse de costas.",
    actions: [ { msg: "cam", from: "cam", photo: "p_cam_tracks", text: "Pra registro. Não posta isso em lugar nenhum." } ], next: "d1_cam_6" },
  d1_cam_6: { bg: "stones", show: "cam", speaker: "cam", text: "Os guias mais velhos diziam que o Curupira mora no oco das figueiras velhas. Pé virado pra confundir quem segue o rastro. Eu chamo de criança da vila pregando peça.",
    choices: [
      { text: "\"Criança descalça, às sete da manhã, no meio da serra?\"", aff: { cam: 4 }, flag: "cam_doubt", next: "d1_cam_7a" },
      { text: "\"Concordo. Alguém quer assustar os hóspedes.\"", aff: { cam: 6 }, next: "d1_cam_7b" },
      { text: "\"E se a gente seguir as pegadas?\"", aff: { cam: 2 }, flag: "followed_tracks", next: "d1_cam_7c" }
    ] },
  d1_cam_7a: { bg: "stones", show: "cam", speaker: "cam", text: "(Ela demora para responder.) Eu já perdi gente numa trilha, {name}. Não vou ser eu a dizer que a mata é assombrada. Vamos.", flag: "cam_past", next: "d1_breakfast" },
  d1_cam_7b: { bg: "stones", show: "cam", expr: "sorriso", speaker: "cam", text: "Finalmente alguém com a cabeça no lugar. Café?", next: "d1_breakfast" },
  d1_cam_7c: { bg: "stones", show: "cam", speaker: "cam", text: "As pegadas vão para o norte, além da cerca. Regra número um, lembra? (Ela guarda a bússola.) Hoje não.", next: "d1_breakfast" },

  /* — sozinho (recusou a orientação) — */
  d1_solo_1: { music: "suspense", bg: "cabin_day", time: "Dia 1 · 7h30", text: "Volto a dormir. Algum tempo depois, acordo com passos na varanda. Passos leves, de alguém descalço, dando voltas no chalé.", fx: "dark", next: "d1_solo_2" },
  d1_solo_2: { bg: "cabin_day", text: "Abro a porta. Ninguém. No orvalho das tábuas há pegadas pequenas, com os dedos virados para trás. Elas descem a escada e somem na neblina.", next: "d1_solo_3" },
  d1_solo_3: { music: null, bg: "trail", show: "val", expr: "feliz", speaker: "val", text: "Bom dia, dorminhoco! (Val vem correndo pela trilha e para.) Que cara é essa? Viu fantasma?",
    choices: [
      { text: "Mostro as pegadas para ela.", aff: { val: 4 }, flag: "val_saw_tracks", next: "d1_solo_4a" },
      { text: "\"Nada. Só fome.\"", aff: { val: 2 }, next: "d1_solo_4b" }
    ] },
  d1_solo_4a: { bg: "trail", show: "val", speaker: "val", text: "(Ela agacha e para de sorrir.) Minha avó dizia que isso é coisa do Curupira. Ele confunde quem anda sozinho na mata. (Levanta rápido.) Bobagem. Bora tomar café.", next: "d1_breakfast" },
  d1_solo_4b: { bg: "trail", show: "val", expr: "feliz", speaker: "val", text: "Então corre, que o pão de queijo acaba às oito!", next: "d1_breakfast" },

  /* — café da manhã — */
  d1_breakfast: { music: null, bg: "dining", time: "Dia 1 · 8h00", text: "O refeitório cheira a café coado e pão de queijo. Helena bate uma colher no copo e o salão fica em silêncio.", next: "d1_bf_2" },
  d1_bf_2: { bg: "dining", show: "hel", speaker: "hel", text: "Bom dia. Hoje à noite temos a tradicional Noite das Lendas na fogueira grande. Presença opcional, mas quem faltar perde as melhores histórias da serra.", next: "d1_bf_3" },
  d1_bf_3: { bg: "dining", show: "hel", expr: "oculos", speaker: "hel", text: "E uma regra só, a mais importante do retiro: ninguém passa da cerca norte. Nem de dia, nem de noite. (Ela olha de relance para a Isabela, que desvia o olhar.)", next: "d1_bf_4" },
  d1_bf_4: { bg: "dining", show: null, text: "As conversas voltam. Pego minha bandeja e procuro onde sentar.",
    choices: [
      { text: "Com a Luna, sozinha num canto com a câmera.", aff: { luna: 5 }, next: "d1_bf_luna" },
      { text: "Na mesa dos instrutores, com a Val e a Camila.", aff: { val: 3, cam: 3 }, next: "d1_bf_inst" },
      { text: "Com a Isabela, que come em pé olhando o tablet.", aff: { isa: 5 }, next: "d1_bf_isa" },
      { text: "No balcão, onde a Marina passa café para a equipe.", aff: { mar: 5 }, next: "d1_bf_mar" }
    ] },
  d1_bf_luna: { bg: "dining", show: "luna", expr: "timida", speaker: "luna", text: "Ninguém nunca senta aqui. (Ela vira o visor da câmera para mim, mostrando a foto do lago.) Ampliei. Tem cabelo, {name}. Comprido. Boiando.", next: "d1_afternoon" },
  d1_bf_inst: { bg: "dining", show: "cam", expr: "sorriso", speaker: "cam", text: "Olha quem resolveu socializar. (Val rouba meu pão de queijo.) Val, devolve. ...Tá, a gente divide.", next: "d1_afternoon" },
  d1_bf_isa: { bg: "dining", show: "isa", expr: "seria", speaker: "isa", text: "Se veio perguntar da cerca norte, não sei de nada. (Pausa.) ...Preciso de ajuda no arquivo hoje à tarde. Se você não tiver nada melhor pra fazer.", next: "d1_afternoon" },
  d1_bf_mar: { bg: "dining", show: "mar", expr: "servindo", speaker: "mar", text: "Café pro cliente número um. Dica: sumiram três garrafas do meu estoque essa noite, e a porta tava trancada. Passa no bar à tarde que eu te conto.", next: "d1_afternoon" },

  /* ================= TARDE ================= */
  d1_afternoon: { bg: "manor", time: "Dia 1 · 13h00", text: "Saio para o pátio em frente ao casarão principal. Torres de pedra, telhado de ardósia e, no canto do jardim, uma figueira tão velha que as raízes levantaram as lajes do caminho. A tarde é livre. Onde eu vou?",
    choices: [
      { text: "Parede de escalada com a Val", next: "d1_val_1" },
      { text: "Ensaio no lago com a Luna", next: "d1_luna_1" },
      { text: "Arquivo antigo com a Isabela", next: "d1_isa_1" },
      { text: "Bar fechado com a Marina", next: "d1_mar_1" },
      { text: "Adega com a Helena", next: "d1_hel_1" },
      { text: "Ronda até a cerca norte com a Camila", next: "d1_fence_1" }
    ] },

  /* — Val: Boitatá — */
  d1_val_1: { bg: "wall", show: "val", expr: "concentrada", speaker: "val", text: "Confere o nó. Oito duplo, assim. Se eu cair, é você que me segura. Sem pressão.", next: "d1_val_2" },
  d1_val_2: { bg: "wall", show: null, text: "Val sobe rápido, mas na metade da parede a perna direita falha. Ela fica pendurada um segundo, respira fundo e termina a via devagar.", fx: "shake", next: "d1_val_3" },
  d1_val_3: { bg: "wall", show: "val", speaker: "val", text: "(Lá de cima, gritando.) {name}! Tem uma marca queimada aqui na rocha, logo acima da parede. Comprida, tipo uma cobra. E a pedra tá morna.",
    actions: [ { msg: "val", from: "val", photo: "p_val_burn", text: "Foto lá de cima. Isso não tava aqui semana passada." } ], next: "d1_val_4" },
  d1_val_4: { bg: "wall", show: "val", speaker: "val", text: "Quando eu era pequena, via umas luzes azuis andando na crista. Meu avô dizia que era o Boitatá, a cobra de fogo que protege a mata de quem faz mal a ela. Eu achava lindo.", next: "d1_val_5" },
  d1_val_5: { bg: "wall", show: "val", speaker: "val", text: "(Ela desce e se senta, massageando o joelho.) Não conta pra ninguém que eu quase caí.",
    choices: [
      { text: "Ofereço a fita da minha mochila para enfaixar o joelho dela.", aff: { val: 8 }, flag: "val_knee", next: "d1_val_6a" },
      { text: "\"Você devia falar com a Camila sobre isso.\"", aff: { val: -2, cam: 2 }, next: "d1_val_6b" }
    ] },
  d1_val_6a: { bg: "wall", show: "val", expr: "feliz", speaker: "val", text: "(Ela estende a perna, meio sem graça.) Você tem mão leve, hein. ...Valeu. Sério.", next: "d1_dusk" },
  d1_val_6b: { bg: "wall", show: "val", speaker: "val", text: "A Camila me tira da parede no mesmo dia. Esquece que eu falei.", next: "d1_dusk" },

  /* — Luna: Iara — */
  d1_luna_1: { bg: "lake", show: "luna", expr: "fotografando", speaker: "luna", text: "Fica parado aí. A luz tá batendo no seu rosto exatamente como eu queria. (Clique.) Pronto. Agora você é parte do ensaio.", next: "d1_luna_2" },
  d1_luna_2: { bg: "lake", show: "luna", speaker: "luna", text: "Voltei aqui três vezes depois da foto das 6h12. Nada. Mas toda vez que eu chego perto da água, escuto alguém cantarolando. Bem baixinho.", next: "d1_luna_3" },
  d1_luna_3: { bg: "lake", show: "luna", expr: "timida", speaker: "luna", text: "(Ela me estende a câmera.) Posso te pedir uma coisa estranha? Tira uma foto minha. Eu nunca deixo ninguém fazer isso.",
    choices: [
      { text: "Pego a câmera com cuidado e tiro a foto.", aff: { luna: 9 }, flag: "luna_portrait", next: "d1_luna_4a" },
      { text: "\"Tem certeza? Você disse que odeia.\"", aff: { luna: 4 }, next: "d1_luna_4b" }
    ] },
  d1_luna_4a: { bg: "lake", show: "luna", expr: "neutro", speaker: "luna", text: "(Ela olha o visor e sorri.) Eu pareço... feliz. Que estranho. (O sorriso some.) {name}. Olha atrás de mim, na água.",
    actions: [ { msg: "luna", from: "luna", photo: "p_luna_portrait", text: "Te mandei a foto. No visor tinha uma mão saindo da água atrás de mim, eu juro. Na foto, nada. Como assim?" } ], next: "d1_luna_5" },
  d1_luna_4b: { bg: "lake", show: "luna", expr: "timida", speaker: "luna", text: "Tenho. É por isso que eu pedi pra você. (Ela mesma aperta o disparador, virando a câmera para nós dois.) Pronto. Dividimos a culpa.", next: "d1_luna_5" },
  d1_luna_5: { music: "suspense", bg: "lake", show: null, text: "Um canto baixo atravessa o lago, sem palavras, vindo de lugar nenhum. A água, parada até então, faz um círculo perfeito perto do píer.", fx: "dark", flag: "luna_lake", next: "d1_luna_6" },
  d1_luna_6: { bg: "lake", show: "luna", speaker: "luna", text: "Iara. A mãe-d'água. Ela canta pra quem se aproxima sozinho. (Ela segura a manga da minha camisa.) Que bom que eu não tô sozinha.", next: "d1_dusk" },

  /* — Isabela: Dama do Chalé 13 — */
  d1_isa_1: { bg: "archive", show: "isa", expr: "seria", speaker: "isa", text: "Caixas de 1980 a 1995. Preciso dos contratos de terreno. A Helena diz que estão aqui. Eu acho que a Helena não quer que eu encontre.", next: "d1_isa_2" },
  d1_isa_2: { bg: "archive", show: null, text: "Uma hora de poeira depois, encontro um livro de capa de couro: o registro de hóspedes de 1987. A última página é de 13 de julho.", next: "d1_isa_3" },
  d1_isa_3: { bg: "archive", show: "isa", text: "\"Chalé 13 — Adèle Moreau — check-in 10/07. Check-out:\" O espaço está em branco. Isabela fica imóvel ao ler o sobrenome.",
    actions: [ { msg: "isa", from: "isa", photo: "p_isa_register", text: "Mandei pra mim mesma e pra você. Caso o livro suma." } ], fx: "flicker", next: "d1_isa_4" },
  d1_isa_4: { bg: "archive", show: "isa", speaker: "isa", text: "Minha tia-avó. Minha família sempre disse que ela 'foi embora para a França'. E o mapa atual pula do chalé 12 para o 14. Sempre achei que era superstição.", next: "d1_isa_5" },
  d1_isa_5: { music: "suspense", bg: "archive", show: "isa", speaker: "isa", text: "(A lâmpada pisca de novo. Lá fora, alguém bate na porta do depósito. Treze vezes. Quando abro, não há ninguém.) ...Você contou?",
    choices: [
      { text: "\"Contei. Treze.\" Seguro a mão dela.", aff: { isa: 9 }, flag: "isa_hand", next: "d1_isa_6a" },
      { text: "\"Deve ter sido o vento.\"", aff: { isa: 3 }, next: "d1_isa_6b" }
    ] },
  d1_isa_6a: { bg: "archive", show: "isa", speaker: "isa", text: "(Ela não solta.) Não conta isso pra Helena. Ainda não. Eu preciso entender o que aconteceu primeiro.", flag: "isa_archive", next: "d1_dusk" },
  d1_isa_6b: { bg: "archive", show: "isa", expr: "seria", speaker: "isa", text: "Vento não conta até treze, {name}. (Ela guarda o livro na bolsa.) Vamos sair daqui.", flag: "isa_archive", next: "d1_dusk" },

  /* — Marina: Saci — */
  d1_mar_1: { bg: "bar_day", show: "mar", speaker: "mar", text: "Entra, fecha a porta. Olha isso: três garrafas sumiram, as cadeiras amanheceram viradas pro lado contrário e tinha um nó em TODOS os panos de prato.", next: "d1_mar_2" },
  d1_mar_2: { bg: "bar_day", show: "mar", expr: "servindo", speaker: "mar", text: "Meu avô tinha um bar em Minas e deixava uma dose de cachaça no balcão toda sexta. 'Pro Saci não bagunçar.' Eu sempre ri disso.", next: "d1_mar_3" },
  d1_mar_3: { music: "suspense", bg: "bar_day", show: null, text: "Um redemoinho de guardanapos se levanta do chão, sem janela aberta, e gira até se desfazer em cima do balcão. Onde ele some, ficou um gorrinho vermelho de tricô.",
    actions: [ { msg: "mar", from: "mar", photo: "p_mar_cap", text: "Fotografei antes que ele sumisse também. Não é de ninguém da equipe." } ], fx: "shake", flag: "mar_bar", next: "d1_mar_4" },
  d1_mar_4: { bg: "bar_day", show: "mar", speaker: "mar", text: "...Tá. Isso eu não consigo explicar. (Ela ri, nervosa.) Você acha que eu deixo a dose?",
    choices: [
      { text: "\"Deixa. E serve uma pra gente também.\"", aff: { mar: 9 }, flag: "mar_saci", next: "d1_mar_5a" },
      { text: "\"Alguém da equipe tá te zoando.\"", aff: { mar: 2 }, next: "d1_mar_5b" }
    ] },
  d1_mar_5a: { bg: "bar_day", show: "mar", expr: "feliz", speaker: "mar", text: "Ah, eu sabia que ia gostar de você. Uma pro Saci, uma pra mim, uma pro cliente número um. Saúde.", next: "d1_dusk" },
  d1_mar_5b: { bg: "bar_day", show: "mar", speaker: "mar", text: "Pode ser. (Mas ela deixa a dose no balcão mesmo assim, quando acha que eu não estou olhando.)", next: "d1_dusk" },

  /* — Helena: a adega e o ano que falta — */
  d1_hel_1: { bg: "manor", show: "hel", speaker: "hel", text: "Você aí, com cara de quem não decidiu nada. Preciso escolher o vinho de hoje à noite e não confio no paladar de ninguém da casa. Vem comigo.",
    alt: [ { if: { flag: "intrigued_hel" }, text: "E então, já descobriu o que veio procurar? (Ela não espera a resposta.) Não tem pressa. Preciso escolher o vinho de hoje à noite. Vem comigo." } ], next: "d1_hel_2" },
  d1_hel_2: { bg: "archive", show: null, text: "A adega velha divide o depósito com caixotes e livros-caixa. Helena passa a mão pelas garrafas sem ler os rótulos, como quem conhece cada uma pelo lugar.", next: "d1_hel_3" },
  d1_hel_3: { bg: "archive", show: "hel", expr: "oculos", speaker: "hel", text: "Dois tintos. Um é caro, o outro é bom. Qual deles vai para a fogueira?",
    choices: [
      { text: "\"O bom. O caro a senhora guarda pra quem se impressiona.\"", aff: { hel: 6 }, next: "d1_hel_4a" },
      { text: "\"O caro. Hóspede gosta de rótulo.\"", aff: { hel: 3 }, next: "d1_hel_4b" }
    ] },
  d1_hel_4a: { bg: "archive", show: "hel", expr: "sorriso", speaker: "hel", text: "Resposta certa. E se me chamar de senhora de novo, eu sirvo água.", next: "d1_hel_5" },
  d1_hel_4b: { bg: "archive", show: "hel", expr: "sorriso", speaker: "hel", text: "Que cínico. (Ela ri, e a risada dela é mais jovem que o resto.) Você daria um ótimo hoteleiro.", next: "d1_hel_5" },
  d1_hel_5: { music: "suspense", bg: "archive", show: null, text: "As prateleiras do fundo são marcadas por ano: 1985, 1986, 1988. Entre as duas últimas há um espaço vazio, sem um grão de poeira. Alguém limpa aquele lugar todos os dias. A lâmpada pisca.", fx: "flicker", flag: "hel_cellar", next: "d1_hel_6" },
  d1_hel_6: { bg: "archive", show: "hel", speaker: "hel", text: "Essa lâmpada já fazia isso quando eu descia aqui de avental. (Ela para, com a garrafa na mão.) Quando eu comprei a casa, quero dizer.",
    choices: [
      { text: "Finjo que não ouvi e ofereço o braço para a volta.", aff: { hel: 9 }, next: "d1_hel_7a" },
      { text: "\"De avental?\"", aff: { hel: 4 }, flag: "asked_apron", next: "d1_hel_7b" }
    ] },
  d1_hel_7a: { bg: "archive", show: "hel", expr: "sorriso", speaker: "hel", text: "Discreto. Isso é mais raro que qualquer garrafa daqui. (Ela aceita meu braço e só o solta no meio do pátio, com todo mundo olhando.)", next: "d1_dusk" },
  d1_hel_7b: { bg: "archive", show: "hel", speaker: "hel", text: "Toda dona de hotel já lavou prato, {name}. (O sorriso chega um segundo atrasado.) Leva a caixa, por favor. E cuidado com o degrau.", next: "d1_dusk" },

  /* — Camila: a cerca norte — */
  d1_fence_1: { bg: "trail", show: "cam", speaker: "cam", text: "Vou conferir a cerca norte, do lado de cá. Meia hora andando, e a minha regra vale pra mim também: ninguém vai sozinho. Você leva o alicate, eu levo o rádio.",
    alt: [
      { if: { flag: "followed_tracks" }, text: "Você queria seguir as pegadas hoje cedo, não queria? Elas iam para a cerca norte. A gente vai até lá, do lado de cá. Você leva o alicate, eu levo o rádio." },
      { if: { flag: "joined_cam" }, text: "Aquelas pegadas não saíram da minha cabeça. Vou conferir a cerca norte, do lado de cá, e a regra vale pra mim também: ninguém vai sozinho. Você leva o alicate." },
      { if: { flag: "val_saw_tracks" }, text: "A Val me contou das pegadas na sua varanda. Vou conferir a cerca norte, do lado de cá, e a regra vale pra mim também: ninguém vai sozinho. Você leva o alicate." }
    ], next: "d1_fence_2" },
  d1_fence_2: { bg: "trail", show: "cam", text: "Camila anda na frente, contando os passos baixinho. A cada cem, para e amarra uma fita laranja num galho.",
    choices: [
      { text: "Amarro a próxima fita antes que ela peça.", aff: { cam: 6 }, next: "d1_fence_3a" },
      { text: "\"Pra que fita, se você conhece o caminho?\"", aff: { cam: 4 }, next: "d1_fence_3b" }
    ] },
  d1_fence_3a: { bg: "trail", show: "cam", expr: "sorriso", speaker: "cam", text: "Cem passos certinhos. A Val levou uma temporada inteira pra aprender isso. Não conta pra ela que eu elogiei você.", next: "d1_fence_4" },
  d1_fence_3b: { bg: "trail", show: "cam", speaker: "cam", text: "Eu conheço o caminho. O problema é quando o caminho muda. (Ela não ri depois de dizer isso.)", next: "d1_fence_4" },
  d1_fence_4: { bg: "forest_mist", show: null, text: "A neblina daqui nunca foi embora, mesmo à tarde. A cerca é velha, de mourões de madeira e três fios de arame. Numa placa enferrujada ainda se lê: PROIBIDO PASSAR. AGOSTO DE 1987.", next: "d1_fence_5" },
  d1_fence_5: { music: "suspense", bg: "forest_mist", show: "cam", expr: "oculos", text: "Alguns metros adiante, os três fios estão cortados. As pontas se curvam para o lado de lá. Quem abriu essa passagem estava do lado de cá, dentro do retiro.", fx: "shake", flag: "cam_fence", next: "d1_fence_6" },
  d1_fence_6: { bg: "forest_mist", show: "cam", speaker: "cam", text: "Eu revisei este trecho na segunda e estava inteiro. (Ela leva o rádio à boca e desiste.) Só a equipe tem alicate, {name}. Fui eu que distribuí.",
    choices: [
      { text: "Seguro os fios juntos para ela emendar.", aff: { cam: 9 }, next: "d1_fence_7a" },
      { text: "\"E se a gente der só uma olhada do outro lado?\"", aff: { cam: 3 }, flag: "cam_other_side", next: "d1_fence_7b" }
    ] },
  d1_fence_7a: { bg: "forest_mist", show: "cam", expr: "sorriso", speaker: "cam", text: "Mão firme. (Ela torce o último nó com as mãos por cima das minhas e demora um pouco para tirar.) Se eu ainda guiasse expedição, você ia comigo.", next: "d1_fence_8" },
  d1_fence_7b: { bg: "forest_mist", show: "cam", speaker: "cam", text: "Não. (Ela emenda os fios sozinha, rápido.) Eu também quero saber o que tem lá. É por isso que a gente vai embora agora.", next: "d1_fence_8" },
  d1_fence_8: { bg: "forest_mist", show: null, text: "Já de costas para a cerca, ouço o arame vibrar, como uma corda de violão que alguém puxou e soltou. Camila também ouve. Ela pega minha mão e aperta o passo.", fx: "dark", next: "d1_dusk" },

  /* ================= FIM DE TARDE ================= */
  d1_dusk: { music: null, bg: "cabin", time: "Dia 1 · 18h30", text: "Volto ao chalé para trocar de roupa. O sol cai atrás da serra e, por um segundo, juro que vejo uma luz azul correndo pela crista.",
    actions: [
      { msg: "hel", from: "hel", text: "A Noite das Lendas começa às 20h. Guardei um lugar perto de mim. Não se atrase de novo. — H." },
      { msg: "cam", from: "cam", text: "Hoje eu faço a ronda depois da fogueira. Se vir qualquer coisa estranha, me chama no rádio. Ou no celular. Qualquer coisa mesmo." }
    ], next: "d1_legends_1" },

  /* ================= NOITE DAS LENDAS ================= */
  d1_legends_1: { bg: "bonfire", time: "Dia 1 · 20h00", text: "A fogueira grande estala no meio de uma roda de troncos, embaixo da figueira centenária que fica atrás do casarão. Todo mundo está ali: hóspedes, equipe, até a Isabela, de braços cruzados no fundo.",
    branch: ["val", "luna", "isa", "mar"].map((k) => ({ if: { jealousy: { [k]: BOND.hurt } }, next: `d1_hurt_${k}` })), next: "d1_legends_2" },

  /* — Ciúme: quem passou a noite da Chegada comigo e me viu com outra pessoa à tarde — */
  d1_hurt_val: { bg: "bonfire", show: "val", speaker: "val", text: "Ontem, na fogueira, achei que a gente tinha combinado sem combinar. (Ela quebra um graveto e joga no fogo.) Aí hoje eu passei uma hora na parede olhando pra trilha.",
    choices: [
      { text: "\"Eu devia ter te avisado. Ontem não foi qualquer coisa pra mim.\"", aff: { val: 3 }, next: "d1_hurt_val_a" },
      { text: "\"A tarde era livre, Val. Eu não te prometi nada.\"", aff: { val: -4 }, next: "d1_hurt_val_b" }
    ] },
  d1_hurt_val_a: { bg: "bonfire", show: "val", expr: "feliz", speaker: "val", text: "(Ela me dá um empurrãozinho com o ombro.) Tá. Avisar já resolve metade. A outra metade você paga em trilha.", next: "d1_legends_2" },
  d1_hurt_val_b: { bg: "bonfire", show: "val", speaker: "val", text: "É. Não prometeu. (Ela volta os olhos para o fogo e não fala mais comigo.)", next: "d1_legends_2" },
  d1_hurt_luna: { bg: "bonfire", show: "luna", expr: "timida", speaker: "luna", text: "(Ela gira a tampa da lente entre os dedos.) Voltei no píer hoje à tarde. O mesmo lugar de ontem. Achei que você talvez aparecesse. Bobagem minha.",
    choices: [
      { text: "\"Não é bobagem. Ontem foi a melhor parte da minha chegada.\"", aff: { luna: 3 }, next: "d1_hurt_luna_a" },
      { text: "\"Eu não sabia que precisava avisar.\"", aff: { luna: -4 }, next: "d1_hurt_luna_b" }
    ] },
  d1_hurt_luna_a: { bg: "bonfire", show: "luna", speaker: "luna", text: "...Da minha também. (Ela guarda a tampa no bolso e quase sorri.) Da próxima vez eu mando mensagem, em vez de esperar quieta.", next: "d1_legends_2" },
  d1_hurt_luna_b: { bg: "bonfire", show: "luna", expr: "fotografando", speaker: "luna", text: "Não precisava. (Ela levanta a câmera na frente do rosto, e eu não sei se é para fotografar ou para se esconder.)", next: "d1_legends_2" },
  d1_hurt_isa: { bg: "bonfire", show: "isa", expr: "seria", speaker: "isa", text: "(Ela não descruza os braços quando eu chego perto.) Precisei de ajuda no arquivo hoje. Fiz sozinha. Vi que você já tinha companhia.",
    choices: [
      { text: "\"Eu queria ter ido. A noite de ontem não saiu da minha cabeça.\"", aff: { isa: 3 }, next: "d1_hurt_isa_a" },
      { text: "\"Você podia ter pedido pra alguém da equipe.\"", aff: { isa: -4 }, next: "d1_hurt_isa_b" }
    ] },
  d1_hurt_isa_a: { bg: "bonfire", show: "isa", expr: "sorriso", speaker: "isa", text: "(Ela confere se alguém ouviu.) Nem da minha. E isso não sai daqui.", next: "d1_legends_2" },
  d1_hurt_isa_b: { bg: "bonfire", show: "isa", expr: "seria", speaker: "isa", text: "Podia. (Ela ajeita o colete e olha para a fogueira.) Vou me lembrar disso.", next: "d1_legends_2" },
  d1_hurt_mar: { bg: "bonfire", show: "mar", speaker: "mar", text: "Separei um drink pra você provar hoje à tarde. Ficou aguado. (Ela ri, mas não muito.) Gelo não espera ninguém.",
    choices: [
      { text: "\"Faz outro. Dessa vez eu não te deixo esperando.\"", aff: { mar: 3 }, next: "d1_hurt_mar_a" },
      { text: "\"É só um drink, Marina.\"", aff: { mar: -4 }, next: "d1_hurt_mar_b" }
    ] },
  d1_hurt_mar_a: { bg: "bonfire", show: "mar", expr: "feliz", speaker: "mar", text: "Olha que eu cobro. (O sorriso volta inteiro.) E a conta do gelo também é sua.", next: "d1_legends_2" },
  d1_hurt_mar_b: { bg: "bonfire", show: "mar", speaker: "mar", text: "É. Só um drink. (Ela pega a bandeja de canecas e vai servir o outro lado da roda.)", next: "d1_legends_2" },

  d1_legends_2: { bg: "bonfire", show: "cam", speaker: "cam", text: "Eu começo, que a minha é curta. Na mata tem um menino de cabelo de fogo e pés virados pra trás. Ele faz quem caça demais andar em círculo até cansar. Moral: respeite a trilha.", next: "d1_legends_3" },
  d1_legends_3: { bg: "bonfire", show: "val", expr: "feliz", speaker: "val", text: "A minha é melhor! O Boitatá é uma cobra de fogo azul, com olhos enormes. Ele queima quem põe fogo na mata. E dizem que dá pra ver na crista em noite sem lua... tipo hoje.", next: "d1_legends_4" },
  d1_legends_4: { music: "suspense", bg: "bonfire", show: null, text: "Todo mundo olha para a crista ao mesmo tempo. Lá em cima, uma fileira de luzes azuis se move devagar, como uma coisa comprida se arrastando entre as árvores.", fx: "flicker", next: "d1_legends_5" },
  d1_legends_5: { bg: "bonfire", show: "cam", speaker: "cam", text: "(Baixinho, para mim.) Tem uma estrada de serviço lá em cima. São lanternas. ...Eu acho.",
    choices: [
      { text: "\"Lanterna não anda em fila desse jeito.\"", aff: { val: 4 }, next: "d1_legends_5a" },
      { text: "\"Então são lanternas. Respira, chefe.\"", aff: { cam: 4 }, next: "d1_legends_5b" },
      { text: "Paro de olhar a crista e olho para a Helena.", aff: { hel: 4 }, flag: "watched_hel", next: "d1_legends_5c" },
      { text: "Aceito a caneca que a Marina me estende.", aff: { mar: 4 }, next: "d1_legends_5d" }
    ] },
  d1_legends_5a: { bg: "bonfire", show: "val", speaker: "val", text: "(Val me ouve e chega mais perto no tronco.) Obrigada. Pela primeira vez na vida alguém vê a mesma coisa que eu.", next: "d1_legends_6" },
  d1_legends_5b: { bg: "bonfire", show: "cam", expr: "sorriso", speaker: "cam", text: "(Ela solta o ar, que estava prendendo.) Chefe. Gostei. Se elas descerem de lá, você corre comigo, combinado?", next: "d1_legends_6" },
  d1_legends_5c: { bg: "bonfire", show: "hel", text: "Helena é a única que não olha para as luzes. Ela olha para o relógio de pulso, como quem espera uma visita. Quando percebe que eu vi, puxa a manga do blazer e sorri.", next: "d1_legends_6" },
  d1_legends_5d: { bg: "bonfire", show: "mar", expr: "servindo", speaker: "mar", text: "Quentão. Cura susto, frio e amor mal resolvido. (Ela olha para a crista e enche a própria caneca até a borda.) Hoje é pelo susto.", next: "d1_legends_6" },
  d1_legends_6: { bg: "bonfire", show: "hel", expr: "oculos", speaker: "hel", text: "Minha vez. Em julho de 1987, uma hóspede ficou no chalé 13. Sempre de branco. Na última noite, ela atravessou o salão descalça, desceu até o lago e entrou na água. O chalé pegou fogo naquela mesma noite.", next: "d1_legends_7" },
  d1_legends_7: { bg: "bonfire", show: "hel", speaker: "hel", text: "Nunca acharam o corpo. Desde então, em noites de neblina, alguém bate treze vezes nas portas dos chalés procurando o caminho de volta. Por isso não existe mais chalé 13.", next: "d1_legends_8" },
  d1_legends_8: { bg: "bonfire", show: null, text: "Isabela se levanta e sai da roda sem dizer nada. Antes que alguém comente, um grito longo vem do lago, agudo e humano demais para ser uma garça.", fx: "shake", next: "d1_shore_1" },
  d1_shore_1: { bg: "shore_night", time: "Dia 1 · 21h40", text: "Corremos todos até a margem, com as lanternas tremendo. Não há ninguém. Na lama há pegadas de pés descalços, de mulher, saindo da água e entrando na mata, em direção à cerca norte.", fx: "dark",
    choices: [
      { text: "Sigo as pegadas com a Camila até onde a lanterna alcança.", aff: { cam: 4 }, next: "d1_shore_1a" },
      { text: "Vou até a Luna, que está parada na beira da água.", aff: { luna: 4 }, next: "d1_shore_1b" },
      { text: "Procuro a Isabela, que saiu da roda antes do grito.", aff: { isa: 4 }, next: "d1_shore_1c" }
    ] },
  d1_shore_1a: { bg: "shore_night", show: "cam", speaker: "cam", text: "(As pegadas somem dez passos mata adentro, no meio do barro liso. Camila ilumina em volta, duas vezes.) Ninguém pula tão longe. Volta. Agora. Atrás de mim.", next: "d1_shore_2" },
  d1_shore_1b: { bg: "shore_night", show: "luna", expr: "timida", speaker: "luna", text: "(Ela só percebe que está tremendo quando eu coloco meu casaco nos ombros dela.) Era a mesma voz, {name}. A que cantarola. Só que agora ela gritou.",
    alt: [ { if: { notFlag: "luna_lake" }, text: "(Ela só percebe que está tremendo quando eu coloco meu casaco nos ombros dela.) Passei o dia ouvindo alguém cantarolar perto da água, {name}. Era essa voz. Só que agora ela gritou." } ], next: "d1_shore_2" },
  d1_shore_1c: { bg: "shore_night", show: "isa", expr: "seria", speaker: "isa", text: "(Encontro Isabela perto da trilha, sozinha, com os sapatos secos.) Não fui eu. Eu vim ver o lago, e a água já estava se mexendo. (Ela demora a soltar meu braço.)", next: "d1_shore_2" },
  d1_shore_2: { bg: "shore_night", show: "luna", expr: "timida", speaker: "luna", text: "Eu fotografei. Na hora do grito, disparei sem pensar. (Ela olha o visor e empalidece.) Tem uma mulher de branco no meio das árvores.", next: "d1_shore_3" },
  d1_shore_3: { bg: "shore_night", show: "hel", speaker: "hel", text: "Foi uma garça. Todo mundo de volta para os chalés, agora. (A voz dela não treme, mas as mãos sim.) Ninguém anda sozinho hoje.", next: "d1_walk" },
  d1_walk: { bg: "shore_night", show: null, text: "O grupo se desfaz em duplas. Quem me acompanha de volta?",
    alt: [
      { if: { jealousy: { val: BOND.refuse } }, text: "O grupo se desfaz em duplas. Val passa por mim mancando de leve e pede a lanterna de outra pessoa. Quem me acompanha de volta?" },
      { if: { jealousy: { luna: BOND.refuse } }, text: "O grupo se desfaz em duplas. Luna guarda a câmera e vai embora com um casal de hóspedes, sem olhar para mim. Quem me acompanha de volta?" },
      { if: { jealousy: { isa: BOND.refuse } }, text: "O grupo se desfaz em duplas. Isabela distribui as lanternas, me entrega a minha sem dizer nada e segue na frente. Quem me acompanha de volta?" },
      { if: { jealousy: { mar: BOND.refuse } }, text: "O grupo se desfaz em duplas. Marina sai de braço dado com a cozinheira e só acena de longe. Quem me acompanha de volta?" }
    ],
    choices: [
      { text: "Val, que segura uma lanterna e finge não mancar", if: { any: [ { flag: "val_knee" }, { aff: { val: 20 } } ], not: { jealousy: { val: BOND.refuse } } }, aff: { val: 3 }, next: "d1n_val_1" },
      { text: "Luna, que não larga a câmera", if: { any: [ { flag: "luna_portrait" }, { aff: { luna: 15 } } ], not: { jealousy: { luna: BOND.refuse } } }, aff: { luna: 3 }, next: "d1n_luna_1" },
      { text: "Isabela, sozinha perto da trilha do chalé 12", if: { any: [ { flag: "isa_archive" }, { aff: { isa: 15 } } ], not: { jealousy: { isa: BOND.refuse } } }, aff: { isa: 3 }, next: "d1n_isa_1" },
      { text: "Marina, que vai fechar o bar", if: { any: [ { flag: "mar_saci" }, { aff: { mar: 18 } } ], not: { jealousy: { mar: BOND.refuse } } }, aff: { mar: 3 }, next: "d1n_mar_1" },
      { text: "Helena, que me chama com um gesto", if: { any: [ { flag: "intrigued_hel" }, { flag: "hel_cellar" }, { aff: { hel: 8 } } ] }, aff: { hel: 4 }, next: "d1n_hel_1" },
      { text: "Camila, que vai começar a ronda", if: { any: [ { flag: "joined_cam" }, { flag: "cam_fence" }, { aff: { cam: 12 } } ] }, aff: { cam: 3 }, next: "d1n_cam_1" },
      { text: "Volto sozinho.", next: "d1n_solo_1" }
    ] },

  /* ================= NOITES (espaço para as rotas) ================= */
  d1n_val_1: { music: null, bg: "trail", time: "Dia 1 · 22h00", show: "val", speaker: "val", text: "Eu não tenho medo de fantasma, tá? Tenho medo de escada no escuro com esse joelho. (Ela apoia o braço no meu ombro.)", next: "d1n_val_2" },
  d1n_val_2: { bg: "trail", show: "val", expr: "concentrada", speaker: "val", text: "Aquelas luzes... eu vi igualzinho com sete anos. Meu avô me levou pra ver e disse que o Boitatá só aparece quando a mata está com medo. Do que será que ela tem medo agora?",
    choices: [
      { text: "\"Do que tem além da cerca norte, talvez.\"", aff: { val: 4 }, flag: "val_north", next: "d1n_val_3" },
      { text: "\"Agora, de você subir aquela parede de novo.\"", aff: { val: 6 }, next: "d1n_val_3" },
      { text: "\"O joelho é mais sério do que você conta, não é?\"", if: { trust: { val: BOND.trust } }, aff: { val: 6 }, flag: "val_surgery", next: "d1n_val_2t" },
      { text: "Paro de andar. \"Fica mais um minuto aqui comigo.\"", if: { attraction: { val: BOND.attraction } }, aff: { val: 6 }, flag: "val_moment", next: "d1n_val_2a" }
    ] },
  d1n_val_2t: { bg: "trail", show: "val", expr: "concentrada", speaker: "val", text: "(Ela demora três passos para responder.) O médico falou em cirurgia. Seis meses sem parede. Você é a primeira pessoa pra quem eu digo isso em voz alta.", next: "d1n_val_3" },
  d1n_val_2a: { bg: "trail", show: "val", expr: "feliz", speaker: "val", text: "(Ela não faz piada nenhuma. Só encosta a testa na minha, de olhos fechados, com a lanterna apagada entre nós dois.) Um minuto. Depois você me ajuda com o degrau.", next: "d1n_val_3" },
  d1n_val_3: { flag: "seen_d1_val", cg: "sc_d1_val", bg: "trail", show: "val", text: "Na porta do chalé dela, Val senta na mureta embaixo da figueira e estica a perna. \"Refaz a faixa? A sua ficou melhor que a minha.\" Enquanto enrolo a faixa no joelho dela, Val apoia o rosto no outro joelho e não tira os olhos de mim.",
    alt: [ { if: { notFlag: "val_knee" }, text: "Na porta do chalé dela, Val senta na mureta embaixo da figueira e estica a perna. \"Enrola a faixa pra mim? Sozinha nunca fica firme.\" Enquanto enrolo a faixa no joelho dela, Val apoia o rosto no outro joelho e não tira os olhos de mim." } ], endScene: true, next: "d1_end" },

  d1n_luna_1: { music: "suspense", bg: "cabin", time: "Dia 1 · 22h00", show: "luna", expr: "timida", speaker: "luna", text: "Eu montei um laboratório de revelação no meu chalé. Preciso revelar o filme de hoje, e não quero fazer isso sozinha. Vem comigo?", next: "d1n_luna_2" },
  d1n_luna_2: { bg: "cabin", show: "luna", speaker: "luna", text: "(Sob a luz vermelha, as fotos vão aparecendo no banho de revelação.) Em todas que eu tirei hoje ela tá mais perto. Na primeira, no meio do lago. Na última, na margem.",
    choices: [
      { text: "Seguro a mão dela. \"A gente olha o resto amanhã.\"", aff: { luna: 6 }, next: "d1n_luna_3" },
      { text: "\"Me mostra. Quero ver tudo.\"", aff: { luna: 3 }, flag: "luna_evidence", next: "d1n_luna_3" },
      { text: "\"Por que você nunca se fotografa? De verdade.\"", if: { trust: { luna: BOND.trust } }, aff: { luna: 6 }, flag: "luna_past", next: "d1n_luna_2t" },
      { text: "Chego mais perto, até nossos ombros se encostarem.", if: { attraction: { luna: BOND.attraction } }, aff: { luna: 6 }, flag: "luna_moment", next: "d1n_luna_2a" }
    ] },
  d1n_luna_2t: { bg: "cabin", show: "luna", expr: "timida", speaker: "luna", text: "(Ela mexe na bandeja antes de responder.) Uma professora assinou um ensaio meu como se fosse dela. Depois disso eu parei de aparecer em qualquer coisa. Com você, eu esqueci de me esconder.", next: "d1n_luna_3" },
  d1n_luna_2a: { bg: "cabin", show: "luna", expr: "timida", speaker: "luna", text: "(Ela não recua. Na luz vermelha, vira o rosto devagar, e a ponta do nariz dela roça no meu.) ...Se a última foto queimar, a culpa é sua.", next: "d1n_luna_3" },
  d1n_luna_3: { flag: "seen_d1_luna", cg: "sc_d1_luna", bg: "cabin", show: "luna", text: "A última foto surge devagar no banho: a figueira do casarão, à noite, e um casal se beijando embaixo dela. Somos nós dois. Luna levanta o papel molhado, de boca aberta. \"{name}... eu nunca tirei essa foto.\"", endScene: true, next: "d1_end" },

  d1n_isa_1: { music: null, bg: "office", time: "Dia 1 · 22h00", show: "isa", expr: "seria", speaker: "isa", text: "A Helena contou a história da minha tia-avó como se fosse lenda. Na frente de todo mundo. Ela sabia, {name}. Sempre soube.",
    alt: [ { if: { notFlag: "isa_archive" }, text: "A mulher da história tem nome: Adèle Moreau. Minha tia-avó. E a Helena contou como se fosse lenda, na frente de todo mundo. Ela sabia, {name}. Sempre soube." } ], next: "d1n_isa_2" },
  d1n_isa_2: { bg: "office", show: "isa", speaker: "isa", text: "(Ela solta o coque e esfrega os olhos.) Amanhã eu vou atrás do que sobrou do chalé 13. Com ou sem regra da cerca norte.",
    choices: [
      { text: "\"Então eu vou com você.\"", aff: { isa: 8 }, flag: "isa_pact", next: "d1n_isa_3" },
      { text: "\"Fala com a Helena primeiro.\"", aff: { isa: 2, hel: 2 }, next: "d1n_isa_3" },
      { text: "\"Me conta o resto. O que você não disse pra ninguém.\"", if: { trust: { isa: BOND.trust } }, aff: { isa: 8 }, flag: "isa_bank", next: "d1n_isa_2t" },
      { text: "Afasto com cuidado a mecha que caiu no rosto dela.", if: { attraction: { isa: BOND.attraction } }, aff: { isa: 8 }, flag: "isa_moment", next: "d1n_isa_2a" }
    ] },
  d1n_isa_2t: { bg: "office", show: "isa", expr: "seria", speaker: "isa", text: "(Ela confere se a porta está trancada.) O banco deu prazo até o fim da semana. Sem os contratos do terreno, o retiro fecha. Eu carrego isso sozinha há meses, {name}.", next: "d1n_isa_3" },
  d1n_isa_2a: { bg: "office", show: "isa", expr: "sorriso", speaker: "isa", text: "(Ela segura meu pulso e, em vez de afastar, deixa minha mão onde está.) Isso não estava no cronograma. (Pausa.) Pode ficar.", next: "d1n_isa_3" },
  d1n_isa_3: { flag: "seen_d1_isa", cg: "sc_d1_isa", bg: "office", show: "isa", expr: "sorriso", text: "Pela primeira vez, Isabela sorri sem ironia nenhuma. Ela abre o registro de novo à luz do lampião, apoia o rosto na mão e lê em voz alta o nome da tia-avó, como quem apresenta alguém. Ficamos ali até o chá esfriar.",
    alt: [ { if: { notFlag: "isa_archive" }, text: "Pela primeira vez, Isabela sorri sem ironia nenhuma. Ela abre à luz do lampião o registro de hóspedes de 1987, que achou hoje no arquivo, apoia o rosto na mão e lê em voz alta o nome da tia-avó, como quem apresenta alguém. Ficamos ali até o chá esfriar." } ], endScene: true, next: "d1_end" },

  d1n_mar_1: { music: null, bg: "bar", time: "Dia 1 · 22h00", show: "mar", expr: "servindo", speaker: "mar", text: "Fecho a porta, ligo a luz do balcão e pronto: nenhuma lenda entra aqui. (Ela serve duas doses.) A do Saci continua lá, viu? Intacta.",
    alt: [ { if: { notFlag: "mar_bar" }, text: "Fecho a porta, ligo a luz do balcão e pronto: nenhuma lenda entra aqui. (Ela serve três doses e afasta uma.) Essa é do Saci. Meu avô fazia isso no bar dele, e hoje sumiu garrafa demais pra eu continuar rindo." } ], next: "d1n_mar_2" },
  d1n_mar_2: { bg: "bar", show: "mar", speaker: "mar", text: "Sabe o que me assusta de verdade? Não é fantasma. É ficar mais uma temporada aqui e nunca abrir meu bar. (Ela gira o copo.) Isso sim é assombração.",
    choices: [
      { text: "\"Então esse é o último verão. Eu cobro.\"", aff: { mar: 6 }, flag: "mar_promise", next: "d1n_mar_3" },
      { text: "\"E se o bar fosse aqui?\"", aff: { mar: 3 }, next: "d1n_mar_3" },
      { text: "\"O que te segura aqui, de verdade?\"", if: { trust: { mar: BOND.trust } }, aff: { mar: 6 }, flag: "mar_past", next: "d1n_mar_2t" },
      { text: "Dou a volta no balcão e paro ao lado dela.", if: { attraction: { mar: BOND.attraction } }, aff: { mar: 6 }, flag: "mar_moment", next: "d1n_mar_2a" }
    ] },
  d1n_mar_2t: { bg: "bar", show: "mar", expr: "neutro", speaker: "mar", text: "(Ela para de girar o copo.) Eu já tive o dinheiro, há dois anos. Foi todo pro hospital do meu avô, e eu faria de novo. Só não conto porque não quero ninguém com pena de mim.", next: "d1n_mar_3" },
  d1n_mar_2a: { bg: "bar", show: "mar", expr: "feliz", speaker: "mar", text: "(Ela apaga metade das luzes sem tirar os olhos de mim e arruma a gola da minha camisa, que não precisava de arrumação.) Do lado de cá do balcão ninguém finge que veio só pela bebida.", next: "d1n_mar_3" },
  d1n_mar_3: { flag: "seen_d1_mar", cg: "sc_d1_mar", bg: "bar", show: "mar", expr: "feliz", text: "Marina vai até a janela e serve a dose do Saci no parapeito, ao lado do gorro vermelho e de um cachimbo que nenhum de nós lembra de ter visto antes. Ela me passa a garrafa. Em algum lugar do salão, uma cadeira se arrasta sozinha. Nenhum de nós olha.",
    alt: [ { if: { notFlag: "mar_bar" }, text: "Marina vai até a janela e serve a dose do Saci no parapeito, ao lado de um gorro vermelho e de um cachimbo que nenhum de nós lembra de ter visto antes. Ela me passa a garrafa. Em algum lugar do salão, uma cadeira se arrasta sozinha. Nenhum de nós olha." } ], endScene: true, next: "d1_end" },

  d1n_hel_1: { music: null, bg: "office", time: "Dia 1 · 22h00", show: "hel", speaker: "hel", text: "Senta. Varanda da diretora, o único lugar do retiro com vista pro vale inteiro. E com o melhor vinho da adega.",
    alt: [ { if: { flag: "watched_hel" }, text: "Senta. Varanda da diretora, o único lugar do retiro com vista pro vale inteiro. (Ela me serve uma taça.) Todo mundo olhava para a crista, e você olhava para mim. Isso merece o melhor vinho da adega." },
      { if: { flag: "hel_cellar" }, text: "Senta. Varanda da diretora, o único lugar do retiro com vista pro vale inteiro. (Ela abre a garrafa cara da adega.) Eu disse que era para impressionar. Não disse quem." } ], next: "d1n_hel_2" },
  d1n_hel_2: { bg: "office", show: "hel", expr: "oculos", speaker: "hel", text: "Você quer perguntar se a história é verdade. Todo mundo quer. (Ela tira os óculos.) Eu tinha dezessete anos e trabalhava na cozinha naquele julho. Eu vi a Adèle entrar no lago.",
    alt: [ { if: { flag: "hel_cellar" }, text: "O avental era de verdade. Você percebeu, eu vi. (Ela tira os óculos.) Eu tinha dezessete anos e trabalhava na cozinha naquele julho. Eu vi a hóspede entrar no lago. Adèle Moreau. Sim, Moreau, como a Isabela." },
      { if: { notFlag: "isa_archive" }, text: "Você quer perguntar se a história é verdade. Todo mundo quer. (Ela tira os óculos.) Eu tinha dezessete anos e trabalhava na cozinha naquele julho. Eu vi a hóspede entrar no lago. Adèle Moreau. Sim, Moreau, como a Isabela." } ],
    choices: [
      { text: "\"Por que você nunca contou isso pra Isabela?\"", aff: { hel: 4 }, flag: "hel_truth", next: "d1n_hel_3" },
      { text: "Fico em silêncio e deixo ela continuar.", aff: { hel: 7 }, next: "d1n_hel_3" },
      { text: "\"E o que você nunca contou à polícia?\"", if: { trust: { hel: BOND.trust } }, aff: { hel: 7 }, flag: "hel_silence", next: "d1n_hel_2t" },
      { text: "Ofereço a mão a ela, por cima da mesa.", if: { attraction: { hel: BOND.attraction } }, aff: { hel: 7 }, flag: "hel_moment", next: "d1n_hel_2a" }
    ] },
  d1n_hel_2t: { bg: "office", show: "hel", expr: "neutro", speaker: "hel", text: "(Ela gira a taça até o vinho parar.) Que ela olhou para trás. Para mim. E que eu não gritei. Faz quase quarenta anos que eu ensaio esse grito.", next: "d1n_hel_3" },
  d1n_hel_2a: { bg: "office", show: "hel", expr: "sorriso", speaker: "hel", text: "Fazia tempo que ninguém me oferecia a mão sem querer alguma coisa. (Os dedos dela se fecham nos meus.) Você quer. Mas pelo menos não esconde.", next: "d1n_hel_3" },
  d1n_hel_3: { flag: "seen_d1_hel", cg: "sc_d1_hel", bg: "office", show: "hel", expr: "sorriso", text: "\"Algumas histórias a gente conta na fogueira para não ter que contar de verdade\", diz Helena. Ela gira o vinho na taça, encosta na balaustrada ao meu lado e, quando nossos braços se tocam, não tem pressa nenhuma de se afastar.", endScene: true, next: "d1_end" },

  d1n_cam_1: { music: "suspense", bg: "forest_mist", time: "Dia 1 · 22h00", show: "cam", speaker: "cam", text: "Regra é regra: ninguém anda sozinho. Nem eu. Então você vem na ronda comigo. Lanterna na mão.",
    alt: [ { if: { flag: "cam_fence" }, text: "Regra é regra: ninguém anda sozinho. E eu quero saber se o nosso remendo na cerca aguentou. (Ela me entrega a lanterna.) Só até onde der pra ver. Nem um passo a mais." } ], next: "d1n_cam_2" },
  d1n_cam_2: { bg: "forest_mist", show: "cam", expr: "oculos", speaker: "cam", text: "Na Patagônia, eu perdi um cliente na neblina. Ele seguiu uma luz achando que era o acampamento. Achamos ele três dias depois, vivo, jurando que uma mulher tinha chamado o nome dele.",
    choices: [
      { text: "\"Não foi culpa sua.\"", aff: { cam: 6 }, next: "d1n_cam_3" },
      { text: "\"Por isso a regra número um.\"", aff: { cam: 4 }, flag: "cam_trust", next: "d1n_cam_3" },
      { text: "\"E você? Também ouviu a voz?\"", if: { trust: { cam: BOND.trust } }, aff: { cam: 6 }, flag: "cam_voice", next: "d1n_cam_2t" },
      { text: "Seguro a mão dela, a que não está com a lanterna.", if: { attraction: { cam: BOND.attraction } }, aff: { cam: 6 }, flag: "cam_moment", next: "d1n_cam_2a" }
    ] },
  d1n_cam_2t: { bg: "forest_mist", show: "cam", expr: "oculos", speaker: "cam", text: "(O rádio chia, e ela abaixa o volume até o fim.) Ouvi. Ela disse o meu nome também. Eu nunca coloquei isso no relatório. Você é o primeiro a saber.", next: "d1n_cam_3" },
  d1n_cam_2a: { bg: "forest_mist", show: "cam", expr: "sorriso", speaker: "cam", text: "(Ela entrelaça os dedos nos meus e continua andando, no mesmo passo.) Isso é pela segurança da dupla. (Meio sorriso.) Se alguém perguntar, está no protocolo.", next: "d1n_cam_3" },
  d1n_cam_3: { flag: "seen_d1_cam", cg: "sc_d1_cam", bg: "forest_mist", show: "cam", expr: "sorriso", text: "Uma voz de mulher chama \"{name}\" da direção da cerca norte. Camila segura meu pulso com força e não deixa eu me virar. Só me solta na porta do chalé, e mesmo assim devagar.", endScene: true, next: "d1_end" },

  d1n_solo_1: { music: "suspense", bg: "forest_mist", time: "Dia 1 · 22h00", show: null, text: "Volto sozinho. A neblina engole a lanterna depois de dois metros. A trilha que eu fiz três vezes hoje parece outra.", fx: "dark", next: "d1n_solo_2" },
  d1n_solo_2: { bg: "cabin13", show: null, text: "Saio da trilha sem perceber. Na minha frente estão as ruínas de um chalé queimado, com a chaminé de pedra ainda de pé e uma figueira enorme debruçada sobre o que sobrou do telhado. Numa porta caída, ainda dá para ler o número: 13.", fx: "flicker", next: "d1n_solo_3" },
  d1n_solo_3: { bg: "cabin13", show: null, text: "Entre as árvores, uma mulher de vestido branco, encharcada, aponta para o norte. Pisco e ela some. Corro até ver as luzes do chalé 7.", flag: "saw_lady", next: "d1_end" },

  /* ================= MADRUGADA ================= */
  d1_end: { music: "suspense", bg: "cabin", time: "Dia 1 · 23h57", text: "Tranco a porta. O celular vibra com uma mensagem de um número que não está salvo.",
    actions: [ { msg: "anon", from: "anon", text: "você contou as batidas?" } ], next: "d1_end_2" },
  d1_end_2: { bg: "cabin", text: "Então começam as batidas na porta. Lentas. Uma. Duas. Três... Conto até doze, e o silêncio que fica depois é pior que o barulho.", fx: "shake dark", next: "d1_end_3" },
  d1_end_3: { bg: "cabin", text: "A décima terceira não vem. Em vez dela, o celular vibra de novo.",
    actions: [ { msg: "anon", from: "anon", text: "falta uma. amanhã eu volto. não passe da cerca." } ], next: "d1_fin" },
  d1_fin: { music: null, bg: "black", time: "Fim do Dia 1", text: "Fim do Dia 1. A cena desta noite foi salva na Galeria. Dica: salve o jogo em Configurações antes de seguir.",
    alt: [ { if: { flag: "saw_lady" }, text: "Fim do Dia 1. Dica: salve o jogo em Configurações antes de seguir." } ], choices: [ { text: "Continuar para o Dia 2", next: "d2_wake" }, { text: "Voltar ao início", next: "__title" } ] }
});
