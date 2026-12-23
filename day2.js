/* =========================================================
   Camp Temptation — DIA 2
   Começa na manhã seguinte às doze batidas e termina com a 13ª.

   Fio da história:
     manhã ........ doze marcas na porta; reencontro com quem
                    passou a noite do Dia 1 comigo
     café ......... Otávio Prado quer comprar o terreno norte
     tarde ........ uma visita, e com ela uma pista (d2_<chave>)
     fim de tarde . ciúmes; Isabela atravessa a cerca norte
     noite ........ Chalé 13: a pista muda a conversa com a
                    Helena, que conta 1987 na ordem certa
     volta ........ uma das seis noites, ou sozinho
     madrugada .... a 13ª batida vem de dentro

   O que o Dia 2 responde: quem cortou a cerca (Helena), de quem
   era o terreno (Adèle) e que o fogo veio ANTES do lago.
   O que fica para o Dia 3: quem acendeu o fogo, quem carregava a
   lanterna azul, quem levou a chave do portão e quem escreve do
   ramal 13.
   ========================================================= */

Object.assign(PHOTOS, {
  p_val_lantern: { char: "val",  title: "A lanterna azul na crista",     grad: "linear-gradient(160deg,#cfe3ff,#3f6fd8 50%,#10182e)", icon: "🔦" },
  p_luna_watch:  { char: "luna", title: "Ampliação: o pulso dela",       grad: "linear-gradient(160deg,#e6dcff,#7a63c9 55%,#1c1536)", icon: "⌚" },
  p_isa_deed:    { char: "isa",  title: "Escritura da encosta norte",    grad: "linear-gradient(160deg,#f1e4c6,#b0305a 60%,#3a0d1d)", icon: "📄" },
  p_mar_ramal:   { char: "mar",  title: "Lista de ramais do casarão",    grad: "linear-gradient(160deg,#d6fff8,#2ec4b6 55%,#0b3b36)", icon: "☎️" },
  p_hel_key:     { char: "hel",  title: "O gancho sem a chave",          grad: "linear-gradient(160deg,#f7e7b4,#c9a227 55%,#3d2f08)", icon: "🗝️" },
  p_cam_wire:    { char: "cam",  title: "O arame puxado",                grad: "linear-gradient(160deg,#dfe8cf,#6b8e23 55%,#1f2a10)", icon: "🧷" },
  p_anon_door:   { char: "anon", title: "Chalé 7, agora",                grad: "linear-gradient(160deg,#6f7f92,#27313f 55%,#07090d)", icon: "🚪" }
});

SCENES.push(
  { id: "sc_d2_val",  char: "val",  title: "Dia 2 · O mirante, sem corrida",   adult: false, req: "seen_d2_val",  start: "d2n_val_1" },
  { id: "sc_d2_luna", char: "luna", title: "Dia 2 · A foto que ninguém tirou", adult: false, req: "seen_d2_luna", start: "d2n_luna_1" },
  { id: "sc_d2_isa",  char: "isa",  title: "Dia 2 · Fora do cronograma",       adult: false, req: "seen_d2_isa",  start: "d2n_isa_1" },
  { id: "sc_d2_mar",  char: "mar",  title: "Dia 2 · O telefone do balcão",     adult: false, req: "seen_d2_mar",  start: "d2n_mar_1" },
  { id: "sc_d2_hel",  char: "hel",  title: "Dia 2 · 21h41",                    adult: false, req: "seen_d2_hel",  start: "d2n_hel_1" },
  { id: "sc_d2_cam",  char: "cam",  title: "Dia 2 · Canal aberto",             adult: false, req: "seen_d2_cam",  start: "d2n_cam_1" }
);

/* O jogador já ouviu o nome da hóspede de 1987? */
const KNOWS_ADELE = { any: [ { flag: "isa_archive" }, { flag: "seen_d1_isa" }, { flag: "seen_d1_hel" } ] };
const ROUTES = ["val", "luna", "isa", "mar", "hel", "cam"];
/* Quem aceita voltar comigo: passou a tarde ou a noite anterior comigo,
   ou tem afinidade de sobra. Ciúme alto fecha a opção. */
const walksWithMe = (k) => ({ any: [ { flag: "d2_" + k }, { flag: "seen_d1_" + k }, { aff: { [k]: 25 } } ], not: { jealousy: { [k]: BOND.refuse } } });

Object.assign(SCRIPT, {

  /* ================= MANHÃ ================= */
  d2_wake: { music: null, bg: "cabin_day", time: "Dia 2 · 6h50", text: "Acordo antes do despertador e abro a porta. Do lado de fora, doze marcas de mão secam na madeira, em fila, pequenas, com cheiro de água de lago. Depois da última sobra espaço para mais uma.",
    actions: [
      { msg: "anon", from: "anon", text: "bom dia. hoje é dia 13." },
      { replies: { char: "anon", options: [
        { text: "Quem é você?", answer: "a que ninguém esperou.", flag: "anon_who" },
        { text: "O que você quer?", answer: "que contem na ordem certa.", flag: "anon_order" },
        { text: "Para com isso. Não tem graça.", answer: "eu também não ri.", flag: "anon_angry" }
      ] } }
    ],
    branch: ROUTES.map((k) => ({ if: { flag: "seen_d1_" + k }, next: `d2_m_${k}_1` })), next: "d2_m_solo_1" },

  /* — Val — */
  d2_m_val_1: { bg: "trail", time: "Dia 2 · 7h10", show: "val", speaker: "val", text: "Não faz essa cara. Hoje eu vim andando, e daí? (Val está encostada na minha varanda com dois cafés e nenhuma corda no ombro.)",
    alt: [
      { if: { flag: "val_surgery" }, text: "Dormi mal. Dizer \"cirurgia\" em voz alta fez a palavra ficar maior. (Val está encostada na minha varanda com dois cafés e nenhuma corda no ombro.) Então hoje eu vim andando." },
      { if: { flag: "val_moment" }, text: "Você pediu um minuto ontem. Eu contei uns quatro. (Val está encostada na minha varanda com dois cafés e nenhuma corda no ombro.) Vim cobrar o troco." }
    ], next: "d2_m_val_2" },
  d2_m_val_2: { bg: "trail", show: "val", expr: "concentrada", speaker: "val", text: "(Ela vê as marcas na porta e para de sorrir.) Isso é mão de gente pequena. Ou de gente que encolheu na água. ...Desculpa. Minha avó falava essas coisas no café também.",
    choices: [
      { text: "Desço a trilha no ritmo dela, sem comentar o joelho.", aff: { val: 2 }, next: "d2_m_val_3a" },
      { text: "\"Aposta nova: quem chegar por último no café ganha.\"", aff: { val: 2 }, next: "d2_m_val_3b" }
    ] },
  d2_m_val_3a: { bg: "trail", show: "val", speaker: "val", text: "(Na metade do caminho ela me olha de lado.) Você percebeu e não falou nada. Eu odeio que isso tenha funcionado.", next: "d2_breakfast" },
  d2_m_val_3b: { bg: "trail", show: "val", expr: "feliz", speaker: "val", text: "(Levamos vinte minutos num trecho de cinco. Ela para para amarrar a bota três vezes.) Trapaça? Eu? Isso é estratégia, novato.", next: "d2_breakfast" },

  /* — Luna — */
  d2_m_luna_1: { bg: "cabin_day", time: "Dia 2 · 7h10", show: "luna", expr: "timida", speaker: "luna", text: "Secou. (Luna está na minha varanda com um envelope.) Achei que ia sumir quando clareasse. Mas ainda é a figueira, e ainda somos nós dois.", next: "d2_m_luna_2" },
  d2_m_luna_2: { bg: "cabin_day", show: "luna", speaker: "luna", text: "Conferi tudo. A digital é pro mestrado, o filme é só pra mim. Ninguém mexe no filme. Eram vinte e quatro poses, e eu revelei vinte e cinco.",
    choices: [
      { text: "\"Posso ficar com ela?\" Guardo a foto na carteira.", aff: { luna: 2 }, flag: "luna_kept_photo", next: "d2_m_luna_3a" },
      { text: "\"Então vamos descobrir quem estava atrás da câmera.\"", aff: { luna: 2 }, next: "d2_m_luna_3b" }
    ] },
  d2_m_luna_3a: { bg: "cabin_day", show: "luna", expr: "timida", speaker: "luna", text: "Pode. (Ela olha para o chão, para a porta, para qualquer lugar menos para mim.) É a primeira foto minha que alguém pede. E nem fui eu que tirei.", next: "d2_breakfast" },
  d2_m_luna_3b: { bg: "cabin_day", show: "luna", speaker: "luna", text: "Eu esperava que você dissesse isso. Todo mundo me fala pra esquecer as coisas. (Ela fotografa as doze marcas na porta, uma por uma.)", next: "d2_breakfast" },

  /* — Isabela — */
  d2_m_isa_1: { bg: "manor", time: "Dia 2 · 7h10", show: "isa", expr: "seria", speaker: "isa", text: "Hoje, às dezessete e trinta, eu passo da cerca norte. (Isabela está no pátio de botas, com a prancheta debaixo do braço.) Não é um convite. É um aviso.",
    alt: [ { if: { flag: "isa_pact" }, text: "Dezessete e trinta, trilha da cerca norte. (Isabela está no pátio de botas, com a prancheta debaixo do braço.) Você disse que ia comigo. Vim confirmar antes que você acordasse com juízo." } ], next: "d2_m_isa_2" },
  d2_m_isa_2: { bg: "manor", show: "isa", speaker: "isa", text: "(Ela me mostra a lista de tarefas do dia. Entre \"lavanderia\" e \"jantar\", escreveu à mão: \"Adèle\".) Não ria.",
    choices: [
      { text: "\"Está no cronograma, então é sério. Eu vou.\"", aff: { isa: 2 }, flag: "isa_pact", next: "d2_m_isa_3a" },
      { text: "\"Deixa eu levar pelo menos a lavanderia.\"", aff: { isa: 2 }, next: "d2_m_isa_3b" }
    ] },
  d2_m_isa_3a: { bg: "manor", show: "isa", expr: "sorriso", speaker: "isa", text: "(Ela anota meu nome ao lado do da tia-avó e sublinha.) Leve lanterna. E um casaco que possa sujar.", next: "d2_breakfast" },
  d2_m_isa_3b: { bg: "manor", show: "isa", expr: "sorriso", speaker: "isa", text: "Você quer dividir a lavanderia comigo. (Ela risca a linha com um traço reto.) É a coisa mais íntima que alguém me ofereceu este ano.", next: "d2_breakfast" },

  /* — Marina — */
  d2_m_mar_1: { bg: "bar_day", time: "Dia 2 · 7h10", show: "mar", expr: "servindo", speaker: "mar", text: "Café forte e uma novidade: a dose do parapeito sumiu, e o copo estava lavado. (Marina ergue o copo contra a luz.) Fantasma que lava louça eu contrato.", next: "d2_m_mar_2" },
  d2_m_mar_2: { bg: "bar_day", show: "mar", speaker: "mar", text: "Aí não dormi e fiz conta. (Ela me passa um guardanapo coberto de números: aluguel, geladeira, licença.) É o bar da praia. Nunca tinha escrito.",
    alt: [ { if: { flag: "mar_promise" }, text: "Você disse que ia cobrar, então eu fiz conta. (Ela me passa um guardanapo coberto de números: aluguel, geladeira, licença.) É o bar da praia. Nunca tinha escrito." } ],
    choices: [
      { text: "\"Falta o principal. Como ele se chama?\"", aff: { mar: 2 }, flag: "mar_barname", next: "d2_m_mar_3a" },
      { text: "\"Me dá uma cópia. Alguém tem que guardar a prova.\"", aff: { mar: 2 }, flag: "mar_promise", next: "d2_m_mar_3b" }
    ] },
  d2_m_mar_3a: { bg: "bar_day", show: "mar", expr: "feliz", speaker: "mar", text: "\"Última Dose\". (Ela cobre o rosto com o pano de prato.) Meu avô ia odiar. Dizia que dose nenhuma devia ser a última.", next: "d2_breakfast" },
  d2_m_mar_3b: { bg: "bar_day", show: "mar", expr: "feliz", speaker: "mar", text: "(Ela copia tudo em outro guardanapo, assina embaixo e me faz assinar também.) Testemunha. Agora, se eu desistir, tenho que te olhar na cara.", next: "d2_breakfast" },

  /* — Helena — */
  d2_m_hel_1: { bg: "manor", time: "Dia 2 · 7h10", show: "hel", speaker: "hel", text: "Você também não dormiu. (Helena atravessa o pátio com um xale sobre o blazer de ontem.) É a idade. No meu caso, digo. No seu, deve ser o chalé 7.", next: "d2_m_hel_2" },
  d2_m_hel_2: { bg: "manor", show: "hel", text: "As botas dela têm barro vermelho até o tornozelo. No jardim, na trilha e no lago, a terra é preta.",
    choices: [
      { text: "\"Esse barro não é daqui de baixo, Helena.\"", aff: { hel: 2 }, flag: "hel_mud", next: "d2_m_hel_3a" },
      { text: "Limpo as botas dela com meu lenço antes que alguém veja.", aff: { hel: 2 }, flag: "hel_mud", next: "d2_m_hel_3b" }
    ] },
  d2_m_hel_3a: { bg: "manor", show: "hel", expr: "oculos", speaker: "hel", text: "(Ela olha para as botas como se fossem de outra pessoa.) Não. Não é. Obrigada por perguntar aqui, e não na frente dos outros.", next: "d2_breakfast" },
  d2_m_hel_3b: { bg: "manor", show: "hel", expr: "sorriso", speaker: "hel", text: "(Ela põe a mão no meu ombro para se equilibrar e deixa.) Você nem perguntou. Isso me assusta um pouco mais do que se tivesse perguntado.", next: "d2_breakfast" },

  /* — Camila — */
  d2_m_cam_1: { bg: "trail", time: "Dia 2 · 7h10", show: "cam", speaker: "cam", text: "Café de garrafa térmica, sem açúcar. (Camila está sentada na minha escada com o caderno de ronda no colo.) Faz uma hora que eu tento escrever o que a gente ouviu ontem.", next: "d2_m_cam_2" },
  d2_m_cam_2: { bg: "trail", show: "cam", expr: "oculos", speaker: "cam", text: "\"22h50. Voz feminina, direção norte.\" E aí eu travo. Porque ela disse o seu nome, {name}, e nome não cabe em relatório.",
    alt: [ { if: { flag: "cam_voice" }, text: "\"22h50. Voz feminina, direção norte.\" E aí eu travo, igual travei na Patagônia. Porque ela disse um nome. Primeiro o meu, agora o seu." } ],
    choices: [
      { text: "\"Escreve a verdade. Eu assino embaixo.\"", aff: { cam: 2 }, flag: "cam_report", next: "d2_m_cam_3a" },
      { text: "\"Escreve 'vento'. A gente sabe o que foi.\"", aff: { cam: 2 }, next: "d2_m_cam_3b" }
    ] },
  d2_m_cam_3a: { bg: "trail", show: "cam", expr: "sorriso", speaker: "cam", text: "(Ela escreve devagar, vira o caderno e me dá a caneta. As duas assinaturas ficam lado a lado.) Doze anos de relatório. Este é o primeiro inteiro.", next: "d2_breakfast" },
  d2_m_cam_3b: { bg: "trail", show: "cam", speaker: "cam", text: "\"Vento.\" (Ela fecha o caderno e me passa a tampa da garrafa cheia de café.) É a primeira mentira que eu divido com alguém. Fica mais leve.", next: "d2_breakfast" },

  /* — quem voltou sozinho — */
  d2_m_solo_1: { bg: "trail", time: "Dia 2 · 7h10", show: "cam", expr: "oculos", speaker: "cam", text: "Bom dia. Suas pegadas saem da trilha ontem, às dez da noite, e só voltam quarenta metros depois. Sozinhas. (Camila cruza os braços na minha varanda.) Explica.",
    choices: [
      { text: "Conto tudo: as ruínas, o número 13, a mulher de branco.", aff: { cam: 2 }, flag: "told_cam_13", next: "d2_m_solo_2a" },
      { text: "\"Me perdi na neblina. Só isso.\"", next: "d2_m_solo_2b" }
    ] },
  d2_m_solo_2a: { bg: "trail", show: "cam", speaker: "cam", text: "(Ela não ri. Olha as doze marcas na porta e conta com o dedo no ar.) Você atravessou a cerca norte sem ver cerca nenhuma. Isso quer dizer que tem um buraco nela.", next: "d2_breakfast" },
  d2_m_solo_2b: { bg: "trail", show: "cam", speaker: "cam", text: "Só isso. (Ela olha as doze marcas na porta por um bom tempo.) Quando quiser me contar o resto, meu canal é o três.", next: "d2_breakfast" },

  /* ================= CAFÉ ================= */
  d2_breakfast: { bg: "dining", time: "Dia 2 · 8h00", text: "A cadeira da Helena está vazia. \"Vinte anos, e ela nunca perdeu um café\", cochicha a cozinheira. No lugar dela, de pé, há um homem de terno cinza com um rolo de plantas debaixo do braço.", next: "d2_bf_2" },
  d2_bf_2: { bg: "dining", show: "isa", expr: "seria", speaker: "isa", text: "Senhor Prado, a visita estava marcada para sexta. (Ele responde alto, para o salão inteiro ouvir: \"O comprador tem pressa. Hoje eu quero ver o terreno norte.\")", next: "d2_bf_3" },
  d2_bf_3: { bg: "dining", show: "isa", expr: "seria", text: "Otávio Prado distribui cartões entre as mesas como quem dá cartas. O tablet treme de leve na mão da Isabela. Só eu estou perto o bastante para notar.",
    choices: [
      { text: "\"A coordenadora está em reunião comigo agora.\" Tiro Isabela dali.", aff: { isa: 1 }, next: "d2_bf_isa" },
      { text: "\"Por que comprar um terreno onde ninguém pode entrar?\"", aff: { cam: 1 }, flag: "prado_father", next: "d2_bf_prado" },
      { text: "Levo um café até a escada, onde alguém escuta escondida.", aff: { hel: 1 }, next: "d2_bf_hel" },
      { text: "Sento com Val, Luna e Marina, que já estão cochichando.", aff: { val: 1, luna: 1, mar: 1 }, next: "d2_bf_girls" }
    ] },
  d2_bf_isa: { bg: "dining", show: "isa", speaker: "isa", text: "(No corredor, ela solta o ar.) Reunião sobre o quê? (Pensa um pouco.) Tanto faz. Foi a melhor reunião do mês. Ele não pode entrar lá, {name}. Ninguém achou a escritura.", next: "d2_afternoon" },
  d2_bf_prado: { bg: "dining", show: "cam", text: "\"Meu pai quis comprar esta serra uma vez\", diz Prado, sorrindo só com a boca. \"Quase conseguiu. Eu gosto de terminar o que a família começa.\" Ao meu lado, Camila para de mastigar.", next: "d2_afternoon" },
  d2_bf_hel: { bg: "lobby", show: "hel", speaker: "hel", text: "(Helena está sentada no terceiro degrau, no escuro, com as mãos no colo.) Ele tem a voz do pai. (Ela aceita a xícara.) Vá. Se nos virem aqui, vão achar que eu me escondo.", flag: "prado_father", next: "d2_afternoon" },
  d2_bf_girls: { bg: "dining", show: "mar", speaker: "mar", text: "Esse aí bebe uísque sem gelo e pergunta da Helena toda semana. (Val: \"Os topógrafos dele acampam na crista.\" Luna fotografa o homem por baixo da mesa.) Sorri pra câmera, seu Prado.", next: "d2_afternoon" },

  /* ================= TARDE ================= */
  d2_afternoon: { bg: "manor", time: "Dia 2 · 13h00", text: "Prado passou a manhã andando em volta do casarão com uma trena. Tenho a tarde livre, doze marcas na porta e nenhuma resposta. Por onde eu começo?",
    choices: [
      { text: "Subir a crista das luzes azuis com a Val", next: "d2_val_1" },
      { text: "Ampliar a foto da mulher de branco com a Luna", next: "d2_luna_1" },
      { text: "Procurar a escritura no arquivo com a Isabela", next: "d2_isa_1" },
      { text: "Descobrir de quem é o número com a Marina", next: "d2_mar_1" },
      { text: "Encontrar a Helena na adega", next: "d2_hel_1" },
      { text: "Conferir a cerca norte com a Camila", next: "d2_cam_1" }
    ] },

  /* — Val: a lanterna azul — */
  d2_val_1: { bg: "trail", show: "val", speaker: "val", text: "Tem um caminho rápido e um caminho com vista. (Ela olha para o próprio joelho, depois para mim.) Hoje a gente vai pelo da vista. Sem piada.",
    alt: [ { if: { flag: "val_north" }, text: "Você falou que a mata tem medo do que está além da cerca. Fiquei com isso na cabeça a noite toda. (Ela olha para o próprio joelho.) Vamos pelo caminho da vista. É mais plano. Sem piada." } ],
    choices: [
      { text: "\"Me conta como você se machucou. A versão comprida.\"", aff: { val: 1 }, next: "d2_val_2a" },
      { text: "Ofereço a mão na primeira pedra e não solto na segunda.", aff: { val: 1 }, next: "d2_val_2b" }
    ] },
  d2_val_2a: { bg: "trail", show: "val", expr: "concentrada", speaker: "val", text: "Final de campeonato. Eu ouvi o estalo e subi mais quatro metros, porque estava ganhando. (Pausa.) Ganhei. É essa a parte que eu nunca conto. Eu faria de novo.", next: "d2_val_3" },
  d2_val_2b: { bg: "trail", show: "val", expr: "feliz", speaker: "val", text: "Eu escalo isso de olho fechado, sabia? (Mas a mão dela continua na minha até o alto, quente e áspera de magnésio.)", next: "d2_val_3" },
  d2_val_3: { bg: "wall", show: null, text: "Na crista, a estrada de serviço está marcada por estacas de topógrafo com fita nova. Atrás de uma delas, no mato, há uma lanterna com vidro azul. No cabo, uma etiqueta: PRADO.",
    actions: [ { msg: "val", from: "val", photo: "p_val_lantern", text: "Achamos o Boitatá. Ele tem pilha e etiqueta 😒" } ], flag: "d2_val", next: "d2_val_4" },
  d2_val_4: { bg: "wall", show: "val", speaker: "val", text: "Estão medindo o terreno de noite, escondidos. (Ela chuta uma pedrinha.) Era pra eu ficar aliviada, né? Mas eu vi essas luzes com sete anos, e queria que fosse ele.", next: "d2_val_5" },
  d2_val_5: { music: "suspense", bg: "wall", show: null, text: "Então o vento muda. O capim ao redor das estacas está queimado num traço único e curvo, que dá a volta em cada uma delas. As fitas continuam intactas. O chão ainda está morno.", fx: "flicker", next: "d2_val_6" },
  d2_val_6: { music: null, bg: "wall", show: "val", expr: "feliz", speaker: "val", text: "(Ela agacha, põe a palma na terra e começa a rir baixinho.) Pilha não faz isso. {name}, pilha não faz isso!",
    choices: [
      { text: "Ponho minha mão ao lado da dela, na terra quente.", aff: { val: 2 }, next: "d2_val_7a" },
      { text: "\"Seu avô tinha razão. Ele está protegendo a mata.\"", aff: { val: 2 }, next: "d2_val_7b" }
    ] },
  d2_val_7a: { bg: "wall", show: "val", speaker: "val", text: "(Os dedos dela encostam nos meus e ficam.) Se eu tiver que parar de escalar, ainda posso ser a doida que acredita nisso. Não parece tão ruim com companhia.", next: "d2_dusk" },
  d2_val_7b: { bg: "wall", show: "val", speaker: "val", text: "(Ela enxuga os olhos com o ombro e finge que é suor.) Fala isso de novo quando eu estiver na sala de espera do hospital, tá? Ele ia gostar de você.", next: "d2_dusk" },

  /* — Luna: o relógio — */
  d2_luna_1: { bg: "cabin", show: "luna", speaker: "luna", text: "Cortina fechada, celular desligado. (O laboratório da Luna cheira a vinagre.) Ontem, na margem, eu disparei sem olhar. Hoje eu quero olhar.",
    alt: [ { if: { flag: "luna_evidence" }, text: "Você disse que queria ver tudo. Então vamos ver tudo. (O laboratório da Luna cheira a vinagre. Ela fecha a cortina.) A da margem, na hora do grito. Ampliada até onde o grão aguentar." } ],
    choices: [
      { text: "\"Está com medo?\"", aff: { luna: 1 }, next: "d2_luna_2a" },
      { text: "Fico atrás dela, perto, e apago a luz branca.", aff: { luna: 1 }, next: "d2_luna_2b" }
    ] },
  d2_luna_2a: { bg: "cabin", show: "luna", expr: "timida", speaker: "luna", text: "Estou. Mas é um medo bom, sabe? De quem está quase vendo. (Ela respira fundo.) O medo ruim é de não acreditarem em mim depois. Esse eu conheço.", next: "d2_luna_3" },
  d2_luna_2b: { bg: "cabin", show: "luna", expr: "timida", speaker: "luna", text: "(Na luz vermelha, ela mexe a bandeja devagar. As costas dela encostam no meu peito por um segundo e não se afastam.) ...Trinta segundos no revelador. Conta comigo.", next: "d2_luna_3" },
  d2_luna_3: { music: "suspense", bg: "cabin", show: null, text: "A imagem sobe do papel branco: a barra do vestido, a mão, o pulso fino. No pulso, um relógio pequeno, de homem, com a pulseira frouxa. Os ponteiros marcam nove e quarenta.",
    actions: [ { msg: "luna", from: "luna", photo: "p_luna_watch", text: "Fotografei a ampliação. 21h40. Foi a hora do grito, {name}. A hora EXATA." } ], flag: "d2_luna", next: "d2_luna_4" },
  d2_luna_4: { bg: "cabin", show: "luna", speaker: "luna", text: "Eu já vi esse relógio. (Ela procura nas fotos da fogueira, passando depressa, e para numa.) Aqui. No braço da Helena.",
    alt: [ { if: { flag: "watched_hel" }, text: "Eu já vi esse relógio. (Nem preciso procurar: ontem, na fogueira, Helena olhava para ele e o escondeu na manga. Luna acha a foto.) Aqui. É o mesmo. No braço da Helena." } ], next: "d2_luna_5" },
  d2_luna_5: { music: null, bg: "cabin", show: "luna", expr: "timida", speaker: "luna", text: "O mesmo relógio em duas pessoas, na mesma noite. (Ela se senta no chão, abraçada aos joelhos.) Meu ensaio era sobre gente sozinha. Acho que ela é a pessoa mais sozinha que eu já fotografei.",
    choices: [
      { text: "Sento no chão ao lado dela e divido meu casaco.", aff: { luna: 2 }, next: "d2_luna_6a" },
      { text: "\"Então o ensaio não terminou. Você achou o final.\"", aff: { luna: 2 }, next: "d2_luna_6b" }
    ] },
  d2_luna_6a: { bg: "cabin", show: "luna", speaker: "luna", text: "(Ela encosta a cabeça no meu ombro. O timer do laboratório toca, e nenhum dos dois levanta.) Queimou a segunda cópia. Tudo bem. Essa eu não troco.", next: "d2_dusk" },
  d2_luna_6b: { bg: "cabin", show: "luna", expr: "neutro", speaker: "luna", text: "(Ela me olha como se eu tivesse acendido a luz.) Com o meu nome assinado embaixo. Bem grande. Desta vez ninguém tira.", next: "d2_dusk" },

  /* — Isabela: a escritura — */
  d2_isa_1: { bg: "archive", show: "isa", expr: "seria", speaker: "isa", text: "Achei uma coisa no registro de 1987. O chalé 13 foi pago por uma hóspede chamada Adèle Moreau. Minha tia-avó. (Ela me deixa digerir isso.) E eu preciso da escritura do terreno norte antes do Prado.",
    alt: [
      { if: { flag: "isa_bank" }, text: "O banco quer a escritura do terreno norte até o fim da semana. O Prado quer que ela nunca apareça. (Isabela já está com as mangas dobradas.) Você sabe disso e veio assim mesmo. Pega a escada." },
      { if: KNOWS_ADELE, text: "Se a escritura do terreno norte existe, está aqui. Se eu não achar antes do Prado, o retiro acaba. (Isabela já está com as mangas dobradas.) Pega a escada, por favor." }
    ],
    choices: [
      { text: "\"Há quanto tempo você procura isso sem dizer a ninguém?\"", aff: { isa: 1 }, next: "d2_isa_2a" },
      { text: "Tiro a teia de aranha do coque dela.", aff: { isa: 1 }, next: "d2_isa_2b" }
    ] },
  d2_isa_2a: { bg: "archive", show: "isa", speaker: "isa", text: "Oito meses. (A resposta sai rápida demais para quem não estava contando.) Eu dizia que era inventário. Ninguém pergunta nada quando você diz \"inventário\".", next: "d2_isa_3" },
  d2_isa_2b: { bg: "archive", show: "isa", expr: "sorriso", speaker: "isa", text: "(Ela fica imóvel, com os olhos na minha boca por um segundo a mais que o necessário.) Era só uma? (Limpa a garganta.) Caixa quatro. Vamos.", next: "d2_isa_3" },
  d2_isa_3: { bg: "archive", show: null, text: "A caixa quatro tem fundo falso. Embaixo dele, um envelope de cartório: ESCRITURA DA ENCOSTA NORTE. PROPRIETÁRIA: ADÈLE MOREAU. Preso com um clipe, um contrato de venda para um certo Augusto Prado. Sem assinatura.",
    actions: [ { msg: "isa", from: "isa", photo: "p_isa_deed", text: "Cópia de segurança. A venda nunca foi assinada. NUNCA." } ], flag: "d2_isa", fx: "flicker", next: "d2_isa_4" },
  d2_isa_4: { bg: "archive", show: "isa", speaker: "isa", text: "O terreno era dela. (Isabela lê a data do contrato: 13 de julho de 1987.) Ela veio aqui para vender e não vendeu. Na mesma noite, o chalé queimou. {name}, isso não é lenda. É motivo.", next: "d2_isa_5" },
  d2_isa_5: { bg: "archive", show: "isa", expr: "seria", speaker: "isa", text: "E o envelope está limpo. Sem poeira. A Helena sabia que ele estava aqui. Ela me viu procurar por oito meses.",
    choices: [
      { text: "\"Pergunta a ela. Eu fico do seu lado quando você perguntar.\"", aff: { isa: 2 }, next: "d2_isa_6a" },
      { text: "Abraço Isabela, com envelope e tudo.", aff: { isa: 2 }, next: "d2_isa_6b" }
    ] },
  d2_isa_6a: { bg: "archive", show: "isa", speaker: "isa", text: "Do meu lado. (Ela repete como quem testa uma palavra em outra língua.) Está bem. Mas primeiro eu quero ver o lugar com os meus olhos.", next: "d2_dusk" },
  d2_isa_6b: { bg: "archive", show: "isa", text: "Ela fica dura por três segundos, eu conto. Depois a testa dela desce até o meu ombro, e o envelope se amassa um pouco entre nós dois. Ela não reclama do envelope.", next: "d2_dusk" },

  /* — Marina: o ramal 13 — */
  d2_mar_1: { bg: "bar_day", show: "mar", speaker: "mar", text: "Batidas na porta e mensagem de número estranho? (Marina estende a mão.) Me dá esse celular. Bartender conhece todo telefone num raio de trinta quilômetros.",
    choices: [
      { text: "Entrego o celular desbloqueado, sem pensar duas vezes.", aff: { mar: 1 }, next: "d2_mar_2a" },
      { text: "\"E o seu, eu ganho quando?\" \"Você já tem, bobo.\"", aff: { mar: 1 }, next: "d2_mar_2b" }
    ] },
  d2_mar_2a: { bg: "bar_day", show: "mar", speaker: "mar", text: "Sem senha, sem medo? (Ela vira a tela para baixo no balcão por um instante.) A última pessoa que confiou em mim assim foi meu avô. Ele me deu a chave do caixa. Eu tinha doze anos.", next: "d2_mar_3" },
  d2_mar_2b: { bg: "bar_day", show: "mar", expr: "feliz", speaker: "mar", text: "(Ela pega o celular da minha mão sem pressa, com os dedos passando pelos meus.) Concentra, cliente número um. Primeiro o fantasma, depois o charme.", next: "d2_mar_3" },
  d2_mar_3: { bg: "bar_day", show: "mar", text: "Ela lê o número em voz alta, franze a testa e afasta o espelho do bar. Atrás dele há um telefone de disco e um papel amarelado: LISTA DE RAMAIS. Seis algarismos iguais em todas as linhas. Só os dois últimos mudam.",
    actions: [ { msg: "mar", from: "mar", photo: "p_mar_ramal", text: "Olha a última linha. OLHA A ÚLTIMA LINHA." } ], next: "d2_mar_4" },
  d2_mar_4: { music: "suspense", bg: "bar_day", show: "mar", expr: "neutro", speaker: "mar", text: "Final treze. Chalé 13. (Ela puxa o fio do telefone, e a ponta sai da parede, cortada, coberta de poeira.) {name}, essa linha não existe há quase quarenta anos.", flag: "d2_mar", fx: "dark", next: "d2_mar_5" },
  d2_mar_5: { music: null, bg: "bar_day", show: "mar", speaker: "mar", text: "Tá. Explicação de gente sã: alguém comprou o número velho e está te assustando. (Ela serve duas doses, olha para o telefone e serve uma terceira.) Explicação da minha família: ela quer falar.",
    choices: [
      { text: "\"E se a gente só escutar? Ninguém deve ter feito isso.\"", aff: { mar: 2 }, next: "d2_mar_6a" },
      { text: "Brindo com ela. \"Às ligações que a gente devia atender.\"", aff: { mar: 2 }, next: "d2_mar_6b" }
    ] },
  d2_mar_6a: { bg: "bar_day", show: "mar", speaker: "mar", text: "(Ela me olha por cima do copo, sem brincadeira nenhuma.) Eu passo a vida escutando os outros deste lado do balcão. É a primeira vez que alguém fala disso como se fosse importante.", next: "d2_dusk" },
  d2_mar_6b: { bg: "bar_day", show: "mar", expr: "feliz", speaker: "mar", text: "Às ligações. (Ela bebe, dá a volta no balcão e me limpa o canto da boca com o polegar.) E a quem atende.", next: "d2_dusk" },

  /* — Helena: a última garrafa — */
  d2_hel_1: { bg: "archive", show: "hel", speaker: "hel", text: "Feche a porta. Se aquele homem perguntar, eu fui à cidade. (Helena está sentada num caixote da adega, em frente ao espaço vazio de 1987.)",
    alt: [ { if: { flag: "hel_mud" }, text: "Você viu o barro e veio mesmo assim. (Helena está sentada num caixote da adega, em frente ao espaço vazio de 1987.) Feche a porta. Se aquele homem perguntar, eu fui à cidade." } ],
    choices: [
      { text: "\"Eu não vim perguntar nada. Vim fazer companhia.\"", aff: { hel: 1 }, next: "d2_hel_2a" },
      { text: "Puxo outro caixote e sento perto, joelho com joelho.", aff: { hel: 1 }, next: "d2_hel_2b" }
    ] },
  d2_hel_2a: { bg: "archive", show: "hel", speaker: "hel", text: "Companhia. (Ela experimenta a palavra.) Tenho quarenta hóspedes e doze funcionários, e não lembro a última vez que alguém me ofereceu isso.", next: "d2_hel_3" },
  d2_hel_2b: { bg: "archive", show: "hel", expr: "sorriso", speaker: "hel", text: "A diretoria não costuma receber em caixotes. (Ela não afasta o joelho.) Mas você também não costuma marcar hora.", next: "d2_hel_3" },
  d2_hel_3: { bg: "archive", show: "hel", speaker: "hel", text: "Aqui ficavam as garrafas de 1987. Todo dia 13 eu levava uma até o chalé que queimou. Restava uma. Hoje é dia 13, e eu queria me despedir direito.",
    alt: [ { if: { flag: "seen_d1_hel" }, text: "Eu contei que vi a Adèle entrar no lago. Não contei que volto lá. Todo dia 13 eu levo uma garrafa de 1987 até o que sobrou do chalé. Restava uma. Hoje é dia 13." } ], flag: "d2_hel", next: "d2_hel_4" },
  d2_hel_4: { bg: "archive", show: "hel", expr: "oculos", speaker: "hel", text: "Na terça, a chave do portão velho sumiu deste gancho. Então eu cortei a cerca. Eu, com um alicate emprestado, de blazer, às onze da noite. Pode rir.",
    alt: [ { if: { flag: "cam_fence" }, text: "Na terça, a chave do portão velho sumiu deste gancho. Então eu cortei a cerca. A Camila me contou que você ajudou a emendar o arame. (Ela quase sorri.) Fui eu, de blazer, às onze da noite. Pode rir." } ],
    actions: [ { msg: "hel", from: "hel", photo: "p_hel_key", text: "Para que fique registrado: o gancho, sem a chave. Só três pessoas entram nesta adega. — H." } ], next: "d2_hel_5" },
  d2_hel_5: { bg: "archive", show: "hel", speaker: "hel", text: "O que me tira o sono não é a cerca. É a chave. Alguém daqui de dentro a levou, e só há uma coisa atrás daquele portão.",
    choices: [
      { text: "\"Conta para a Isabela antes que outra pessoa conte.\"", aff: { hel: 2 }, flag: "hel_urged", next: "d2_hel_6a" },
      { text: "Seguro as duas mãos dela até pararem de tremer.", aff: { hel: 2 }, next: "d2_hel_6b" }
    ] },
  d2_hel_6a: { bg: "archive", show: "hel", speaker: "hel", text: "Você tem o péssimo hábito de ter razão com delicadeza. (Ela se levanta e alisa o blazer.) Esta noite. Eu conto esta noite.", next: "d2_dusk" },
  d2_hel_6b: { bg: "archive", show: "hel", expr: "sorriso", speaker: "hel", text: "Eu assino demissões com estas mãos sem piscar. (Ela olha para elas dentro das minhas.) Não conte a ninguém que elas tremem. E não solte ainda.", next: "d2_dusk" },

  /* — Camila: o arame puxado — */
  d2_cam_1: { bg: "forest_mist", show: "cam", speaker: "cam", text: "Fui conferir a cerca ontem à noite e achei três fios cortados por dentro. (Ela me passa um rádio.) Hoje eu quero ver isso com luz e com testemunha. Canal três.",
    alt: [
      { if: { flag: "cam_fence" }, text: "Nosso remendo aguentou. (Ela passa o dedo no nó de ontem e me entrega um rádio.) O problema é dez metros adiante. Vem ver. Canal três." },
      { if: { flag: "told_cam_13" }, text: "Achei o buraco por onde você passou ontem: três fios cortados por dentro. (Ela me entrega um rádio.) Mas tem outro, dez metros adiante, e é esse que eu quero que você veja. Canal três." }
    ],
    choices: [
      { text: "Testo o rádio: \"Dupla pronta, chefe.\"", aff: { cam: 1 }, next: "d2_cam_2a" },
      { text: "Prendo o rádio no colete dela, que tinha soltado.", aff: { cam: 1 }, next: "d2_cam_2b" }
    ] },
  d2_cam_2a: { bg: "forest_mist", show: "cam", expr: "sorriso", speaker: "cam", text: "(A voz dela sai do meu rádio e da boca dela ao mesmo tempo.) Dupla pronta. Faz tempo que eu não digo essa palavra no rádio. Digo \"equipe\". É mais seguro.", next: "d2_cam_3" },
  d2_cam_2b: { bg: "forest_mist", show: "cam", expr: "sorriso", speaker: "cam", text: "(Ela fica parada, com os braços um pouco abertos, me deixando terminar.) Normalmente sou eu que confiro o equipamento dos outros. ...Está firme?", next: "d2_cam_3" },
  d2_cam_3: { music: "suspense", bg: "forest_mist", show: null, text: "O segundo buraco é diferente. O arame não foi cortado. Foi esticado até arrebentar, com os três fios dobrados para o nosso lado. O que passou por ali veio de lá para cá.",
    actions: [ { msg: "cam", from: "cam", photo: "p_cam_wire", text: "Arquivo da ronda. Se eu não atender à noite, mostra pra Val." } ], fx: "shake", flag: "d2_cam", next: "d2_cam_4" },
  d2_cam_4: { bg: "forest_mist", show: "cam", expr: "oculos", speaker: "cam", text: "O corte limpo eu já entendi. Numerei todos os alicates, e o sete está fora do lugar desde terça. (Ela abre o caderno na folha de retirada.) Assinado: H. Vasconcelos.", next: "d2_cam_5" },
  d2_cam_5: { music: null, bg: "forest_mist", show: "cam", speaker: "cam", text: "Minha chefe cortou a minha cerca e me deixou procurar o culpado. (Ela ri sem humor.) Eu devia ir atrás dela. Só que quem eu quero do meu lado agora é você. Isso é um problema de protocolo.",
    choices: [
      { text: "\"Então muda o protocolo.\"", aff: { cam: 2 }, next: "d2_cam_6a" },
      { text: "\"Você não precisa resolver isso sozinha. Nem isso, nem a Patagônia.\"", if: { any: [ { flag: "cam_past" }, { flag: "seen_d1_cam" } ] }, aff: { cam: 2 }, next: "d2_cam_6b" },
      { text: "\"Ela deve ter um motivo. Vamos ouvir antes.\"", aff: { cam: 2 }, next: "d2_cam_6c" }
    ] },
  d2_cam_6a: { bg: "forest_mist", show: "cam", expr: "sorriso", speaker: "cam", text: "(Ela tira a caneta do bolso, escreve algo no caderno e me mostra: \"Regra nº 1-B: exceto ele.\") Revogável a qualquer momento.", next: "d2_dusk" },
  d2_cam_6b: { bg: "forest_mist", show: "cam", speaker: "cam", text: "(Ela olha para a neblina além da cerca por muito tempo.) Ninguém junta essas duas coisas na mesma frase. Você juntou. (E segura a minha manga até a gente voltar para a trilha.)", next: "d2_dusk" },
  d2_cam_6c: { bg: "forest_mist", show: "cam", speaker: "cam", text: "Ouvir antes. (Ela guarda o caderno.) É o que eu diria pra Val. Tá certo, {name}. Mas eu vou ouvir de braço cruzado.", next: "d2_dusk" },

  /* ================= FIM DE TARDE ================= */
  d2_dusk: { music: null, bg: "trail", time: "Dia 2 · 17h30", text: "A neblina desce mais cedo hoje. Às cinco e meia a trilha já perdeu as beiradas, e as lâmpadas do casarão parecem estar debaixo d'água.",
    // Primeiro quem passou a noite de ontem comigo; depois quem já vinha magoada
    branch: [
      ...ROUTES.map((k) => ({ if: { flag: "seen_d1_" + k, jealousy: { [k]: BOND.hurt } }, next: `d2_hurt_${k}` })),
      ...ROUTES.map((k) => ({ if: { jealousy: { [k]: BOND.hurt } }, next: `d2_hurt_${k}` }))
    ], next: "d2_call" },

  /* — Ciúme — */
  d2_hurt_val: { bg: "trail", show: "val", speaker: "val", text: "(Val me alcança na trilha.) Eu fico sabendo de você pelos outros, sabia? É uma droga descobrir que eu ligo pra isso.",
    alt: [ { if: { flag: "seen_d1_val" }, text: "(Val me alcança na trilha.) Ontem você enrolou meu joelho como se fosse de vidro. Hoje passou a tarde com outra. Não estou brava. Estou... tá, estou brava." } ],
    choices: [
      { text: "\"Então fica brava comigo, mas fica perto.\"", next: "d2_hurt_val_a" },
      { text: "\"A gente não combinou nada, Val.\"", aff: { val: -4 }, next: "d2_hurt_val_b" }
    ] },
  d2_hurt_val_a: { bg: "trail", show: "val", expr: "feliz", speaker: "val", text: "Isso foi golpe baixo. (Ela me dá um soco leve no braço e continua andando ao meu lado.) Funcionou. Não acostuma.", next: "d2_call" },
  d2_hurt_val_b: { bg: "trail", show: "val", speaker: "val", text: "Verdade. (Ela aperta o passo, mesmo mancando, até sumir na neblina.)", next: "d2_call" },
  d2_hurt_luna: { bg: "trail", show: "luna", expr: "timida", speaker: "luna", text: "(Luna fala sem levantar os olhos da câmera.) Eu apago as fotos em que você está de costas, indo embora. Já são várias.",
    alt: [ { if: { flag: "seen_d1_luna" }, text: "(Luna fala sem levantar os olhos da câmera.) Ontem apareceu uma foto de nós dois. Hoje eu fotografei você entrando em outro lugar, com outra pessoa. Não sei qual das duas é a de mentira." } ],
    choices: [
      { text: "\"A primeira. Me desculpa por fazer você duvidar.\"", if: { flag: "seen_d1_luna" }, next: "d2_hurt_luna_c" },
      { text: "\"Me desculpa. Tira uma de frente, agora.\"", if: { notFlag: "seen_d1_luna" }, next: "d2_hurt_luna_a" },
      { text: "\"São só fotos, Luna.\"", aff: { luna: -4 }, next: "d2_hurt_luna_b" }
    ] },
  d2_hurt_luna_c: { bg: "trail", show: "luna", expr: "timida", speaker: "luna", text: "A primeira é a de mentira? (Ela vê minha cara e, pela primeira vez hoje, ri.) Eu entendi, bobo. Só queria ver você se enrolar.", next: "d2_call" },
  d2_hurt_luna_a: { bg: "trail", show: "luna", expr: "fotografando", speaker: "luna", text: "(Clique. Ela confere o visor e a boca amolece um pouco.) Essa eu guardo. Mas é a última chance das de costas.", next: "d2_call" },
  d2_hurt_luna_b: { bg: "trail", show: "luna", speaker: "luna", text: "São. (Ela aperta um botão, e eu vejo a tela ficar preta.) Agora não são mais.", next: "d2_call" },
  d2_hurt_isa: { bg: "trail", show: "isa", expr: "seria", speaker: "isa", text: "Não precisa me explicar a sua agenda. (Isabela passa por mim, para e volta.) Mas eu notei. E detesto ter notado.",
    alt: [ { if: { flag: "seen_d1_isa" }, text: "Ontem você ficou até o chá esfriar. (Isabela consulta o tablet, que está apagado.) Hoje eu deixei uma hora livre à tarde. Ela continuou livre." } ],
    choices: [
      { text: "\"Marca outra. Eu apareço dez minutos antes.\"", next: "d2_hurt_isa_a" },
      { text: "\"Eu não sou um item da sua planilha.\"", aff: { isa: -4 }, next: "d2_hurt_isa_b" }
    ] },
  d2_hurt_isa_a: { bg: "trail", show: "isa", expr: "sorriso", speaker: "isa", text: "Cinco minutos bastam. Dez é ansiedade. (Ela disfarça o sorriso ajeitando o colete.) Anotado.", next: "d2_call" },
  d2_hurt_isa_b: { bg: "trail", show: "isa", expr: "seria", speaker: "isa", text: "Não. Itens da planilha comparecem. (Ela se vira, e o som das botas some na neblina.)", next: "d2_call" },
  d2_hurt_mar: { bg: "trail", show: "mar", speaker: "mar", text: "Sabe o que bartender faz? Vê todo mundo chegar junto e ir embora trocado. (Marina sorri torto.) Nunca me incomodou. Até esta semana.",
    alt: [ { if: { flag: "seen_d1_mar" }, text: "Ontem a cadeira arrastou sozinha e eu nem tive medo, porque você estava lá. (Marina sorri torto.) Hoje o bar ficou vazio a tarde toda. Aí eu tive." } ],
    choices: [
      { text: "\"Eu devia ter passado lá. Fiz falta e você também fez.\"", next: "d2_hurt_mar_a" },
      { text: "\"Achei que você era do tipo tranquila.\"", aff: { mar: -4 }, next: "d2_hurt_mar_b" }
    ] },
  d2_hurt_mar_a: { bg: "trail", show: "mar", expr: "feliz", speaker: "mar", text: "Olha só, sem desconto e sem desculpa. (Ela engancha o braço no meu por alguns passos.) Tá perdoado. Metade.", next: "d2_call" },
  d2_hurt_mar_b: { bg: "trail", show: "mar", speaker: "mar", text: "Eu sou. É o uniforme. (Ela tira o braço do caminho quando passa por mim.)", next: "d2_call" },
  d2_hurt_hel: { bg: "trail", show: "hel", speaker: "hel", text: "Não tenho idade para cenas. (Helena fala olhando a neblina.) Então direi uma vez só: senti sua falta, e não gostei de saber onde você estava.",
    alt: [ { if: { flag: "seen_d1_hel" }, text: "Ontem eu lhe contei uma coisa que não conto a ninguém. (Helena fala olhando a neblina.) Hoje o vi passar com outra pessoa e me perguntei se tinha sido um erro." } ],
    choices: [
      { text: "\"Não foi. E eu também senti a sua.\"", next: "d2_hurt_hel_a" },
      { text: "\"A senhora está com ciúmes?\"", aff: { hel: -4 }, next: "d2_hurt_hel_b" }
    ] },
  d2_hurt_hel_a: { bg: "trail", show: "hel", expr: "sorriso", speaker: "hel", text: "Cuidado. Na minha idade a gente acredita. (Ela toca meu rosto com as costas da mão, um segundo, e segue para o casarão.)", next: "d2_call" },
  d2_hurt_hel_b: { bg: "trail", show: "hel", expr: "oculos", speaker: "hel", text: "\"Senhora.\" (Ela ajusta os óculos.) Obrigada pela resposta. Foi bastante clara.", next: "d2_call" },
  d2_hurt_cam: { bg: "trail", show: "cam", speaker: "cam", text: "Canal três ficou mudo hoje. (Camila bate o rádio na palma da mão.) Eu sei que não é obrigação sua. Só achei que você ia chamar.",
    alt: [ { if: { flag: "seen_d1_cam" }, text: "Ontem eu segurei seu pulso até a porta do chalé. Hoje saí na ronda e a dupla não apareceu. (Camila bate o rádio na palma da mão.) Quebrei minha própria regra. Fui sozinha." } ],
    choices: [
      { text: "\"Não vai acontecer de novo. Me chama que eu vou.\"", next: "d2_hurt_cam_a" },
      { text: "\"Você tem uma equipe inteira pra isso.\"", aff: { cam: -4 }, next: "d2_hurt_cam_b" }
    ] },
  d2_hurt_cam_a: { bg: "trail", show: "cam", expr: "sorriso", speaker: "cam", text: "Eu cobro promessa, hein. (Ela sobe o volume do rádio e prende no meu cinto.) Agora você não tem desculpa.", next: "d2_call" },
  d2_hurt_cam_b: { bg: "trail", show: "cam", speaker: "cam", text: "Tenho. (Ela aperta o botão do rádio.) \"Val, você é minha dupla hoje.\" (E vai, sem olhar para trás.)", next: "d2_call" },

  /* ================= A CERCA NORTE ================= */
  d2_call: { bg: "trail", show: null, text: "Então o celular vibra. É o número desconhecido.",
    actions: [ { msg: "anon", from: "anon", text: "ela já está indo. não deixe que vá sozinha. eu fui." } ],
    branch: [ { if: { flag: "isa_pact", not: { jealousy: { isa: BOND.refuse } } }, next: "d2_pact_1" } ], next: "d2_miss_1" },

  /* — combinei de ir com a Isabela — */
  d2_pact_1: { bg: "trail", show: "isa", speaker: "isa", text: "Dezessete e quarenta. (Isabela me espera na curva da trilha, com duas lanternas.) Eu tinha preparado um discurso para o caso de você não vir. Era muito bom.", next: "d2_pact_2" },
  d2_pact_2: { bg: "forest_mist", show: "cam", expr: "oculos", speaker: "cam", text: "Duas pessoas, uma cerca proibida e nenhum aviso no rádio. (Camila está sentada num mourão, com Val, Luna e Marina atrás dela.) Achou mesmo que a bota limpa da Isabela não ia chamar atenção?", next: "d2_pact_3" },
  d2_pact_3: { bg: "forest_mist", show: "cam", speaker: "cam", text: "Eu não vou impedir. Tem alguém mexendo na minha cerca e batendo nas portas, e eu cansei de fingir que é vento. Mas vamos todos. Em duplas. Quem ouvir o próprio nome não responde.", next: "d2_cross" },

  /* — a Isabela foi sozinha — */
  d2_miss_1: { bg: "lobby", show: "cam", expr: "oculos", speaker: "cam", text: "A Isabela não atende o rádio. (Camila aponta o balcão da recepção. O tablet está ali, ligado, sozinho.) Em três temporadas, eu nunca vi essa mulher largar esse tablet.", next: "d2_miss_2" },
  d2_miss_2: { bg: "lobby", show: "cam", speaker: "cam", text: "(Na tela, a lista de tarefas do dia. A última linha diz \"17h30, cerca norte\".) Val, corda. Marina, lanternas. Luna, esse flash. {name}, você vem comigo na frente. Em duplas. Quem ouvir o próprio nome não responde.", next: "d2_cross" },

  d2_cross: { music: "suspense", bg: "forest_mist", time: "Dia 2 · 18h20", show: null, text: "Passamos pela cerca um de cada vez. Do outro lado não há grilo, nem vento, nem sapo. Só a nossa respiração e, muito longe, água pingando em algum lugar onde não existe água.", fx: "dark", next: "d2_cross_2" },
  d2_cross_2: { bg: "forest_mist", show: "val", expr: "concentrada", speaker: "val", text: "Pegada. (Val ilumina o chão: pés pequenos, com os dedos para trás, em volta de nós, em círculo.) Meu avô dizia que o Curupira só confunde quem vem fazer mal. A gente não veio fazer mal, né? (Ela fala isso para a mata.)", next: "d2_cross_3" },
  d2_cross_3: { bg: "forest_mist", show: null, text: "Ninguém responde. Mas, quando baixamos as lanternas, as pegadas seguem em linha reta. Camila olha a bússola, que gira à toa, guarda no bolso e vai atrás delas.", next: "d2_ruin_1" },

  /* ================= CHALÉ 13 ================= */
  d2_ruin_1: { bg: "cabin13", time: "Dia 2 · 19h10", show: null, text: "As ruínas aparecem de repente: uma chaminé de pedra, uma figueira debruçada sobre o que foi um telhado e, no chão, uma porta caída com o número 13. No meio do que era a sala, uma vela acesa.",
    alt: [ { if: { flag: "saw_lady" }, text: "É o lugar de ontem. A chaminé de pedra, a figueira debruçada sobre o que foi um telhado, a porta caída com o número 13. Só que hoje há uma vela acesa no meio do que era a sala." } ],
    branch: [ { if: { flag: "isa_pact", not: { jealousy: { isa: BOND.refuse } } }, next: "d2_ruin_3" } ], next: "d2_ruin_2" },
  d2_ruin_2: { bg: "cabin13", show: "isa", expr: "seria", speaker: "isa", text: "(Isabela está de joelhos diante da vela, inteira, com barro até os cotovelos.) Eu ia avisar. Aí pensei que, se eu avisasse, alguém ia ter bom senso e me impedir.", next: "d2_ruin_3" },
  d2_ruin_3: { bg: "cabin13", show: "mar", speaker: "mar", text: "Minhas garrafas! (Três garrafas de cachaça vazias, em fila, com um nó de pano de prato em cada gargalo. Ao lado, uma de vinho fechada, safra 1987, e duas taças limpas.) O vinho não é meu. Nem as taças.", next: "d2_ruin_4" },
  d2_ruin_4: { bg: "cabin13", show: "hel", speaker: "hel", text: "O vinho é meu. A cachaça, não. (Helena sai de trás da chaminé com um lampião, botas sujas, o blazer impecável.) Boa noite. Cuidado com o degrau, ele ainda esquenta às vezes.", fx: "flicker", next: "d2_ruin_5" },
  d2_ruin_5: { bg: "cabin13", show: "isa", expr: "seria", speaker: "isa", text: "Você proibiu todo mundo de vir aqui. (A voz da Isabela sai baixa e perfeita, o que é pior que um grito.) E tem duas taças.",
    choices: [
      { text: "Mostro a lanterna azul com a etiqueta PRADO.", if: { flag: "d2_val" }, aff: { val: 1 }, next: "d2_clue_val" },
      { text: "Mostro a ampliação: o relógio no pulso da mulher de branco.", if: { flag: "d2_luna" }, aff: { luna: 1 }, next: "d2_clue_luna" },
      { text: "Faço um sinal para Isabela abrir o envelope da escritura.", if: { flag: "d2_isa" }, aff: { isa: 1 }, next: "d2_clue_isa" },
      { text: "Mostro as mensagens que vêm do ramal do chalé 13.", if: { flag: "d2_mar" }, aff: { mar: 1 }, next: "d2_clue_mar" },
      { text: "Olho para Helena. \"Hoje é dia 13. Conta para ela.\"", if: { flag: "d2_hel" }, aff: { hel: 1 }, next: "d2_clue_hel" },
      { text: "Passo a palavra para Camila e o alicate número sete.", if: { flag: "d2_cam" }, aff: { cam: 1 }, next: "d2_clue_cam" },
      { text: "Pego as duas taças e entrego uma a cada uma.", next: "d2_clue_none" }
    ] },
  d2_clue_val: { bg: "cabin13", show: "hel", speaker: "hel", text: "(Helena não toca na lanterna. O rosto dela perde a cor.) Vidro azul. Onde você achou isso? (Val: \"Na crista. É dos topógrafos.\") ...Então o filho usa as lanternas do pai.", flag: "d2_blue", next: "d2_truth_1" },
  d2_clue_luna: { bg: "cabin13", show: "hel", expr: "oculos", speaker: "hel", text: "(Helena compara a foto com o próprio pulso. É o mesmo relógio, parado em 21h40.) Ela me deu este relógio naquela noite. Ele parou quando ela entrou na água. Eu olho todo dia para ver se voltou a andar.", next: "d2_truth_1" },
  d2_clue_isa: { bg: "cabin13", show: "isa", speaker: "isa", text: "Escritura da encosta norte. Proprietária, Adèle Moreau. (Isabela segura o papel perto da vela.) Você me viu procurar isto por oito meses, Helena. Você me levava café.", next: "d2_truth_1" },
  d2_clue_mar: { bg: "cabin13", show: "hel", speaker: "hel", text: "(Helena lê a tela e se apoia na chaminé.) Era daqui que ela ligava para a cozinha pedindo o jantar. Ramal 13. Eu atendia. (Marina, baixinho: \"Então ela ligou para quem atende.\")", next: "d2_truth_1" },
  d2_clue_hel: { bg: "cabin13", show: "hel", speaker: "hel", text: "Conto. (Ela tira os óculos e guarda no bolso, como quem não quer ver bem o que vem depois.) Cortei a cerca na terça para vir até aqui. Isabela, senta. Você não vai gostar de ouvir de pé.", next: "d2_truth_1" },
  d2_clue_cam: { bg: "cabin13", show: "cam", expr: "oculos", speaker: "cam", text: "Alicate sete, retirado na terça, assinado por você. (Camila cumpre a promessa: fala de braço cruzado.) Eu só quero saber uma coisa. O que tem aqui que vale mais do que me contar?", next: "d2_truth_1" },
  d2_clue_none: { bg: "cabin13", show: "hel", speaker: "hel", text: "(Helena olha as duas taças vazias por muito tempo.) Faz anos que eu sirvo a segunda e ninguém bebe. (Para a Isabela:) Essa sempre foi sua. Eu é que não sabia como dizer.", flag: "d2_shared_wine", next: "d2_truth_1" },

  /* — 1987, na ordem certa — */
  d2_truth_1: { bg: "cabin13", show: "hel", speaker: "hel", text: "A hóspede de 1987 se chamava Adèle Moreau. Moreau, sim. Era sua tia-avó, Isabela. E não era só hóspede: esta encosta era dela. Veio assinar a venda para um homem chamado Augusto Prado. Na última noite, desistiu.",
    alt: [ { if: { flag: "d2_isa" }, text: "Porque eu sabia o que vinha depois da escritura: a pergunta. (Helena se senta no degrau.) A Adèle veio assinar a venda desta encosta. Na última noite, desistiu." },
      { if: KNOWS_ADELE, text: "A Adèle não era só hóspede. Esta encosta era dela, Isabela. Da sua família. Ela veio assinar a venda para um homem chamado Augusto Prado. Na última noite, desistiu." } ], next: "d2_truth_2" },
  d2_truth_2: { bg: "cabin13", show: "hel", speaker: "hel", text: "Eu tinha dezessete anos e trazia o jantar dela. Ela me tratava como irmã mais nova. Me ensinava francês, dizia que um dia eu ia ser dona de alguma coisa. Naquela noite pôs o relógio dela na minha mão e me mandou correr para o casarão.", next: "d2_truth_3" },
  d2_truth_3: { bg: "cabin13", show: "hel", expr: "oculos", speaker: "hel", text: "Eu sempre contei assim: ela entrou no lago, e o chalé pegou fogo. (Ela olha a vela.) Contei na ordem errada. O fogo veio antes. Quando ela desceu para a água, isto já queimava, e alguém vinha atrás dela.", fx: "flicker", next: "d2_truth_4" },
  d2_truth_4: { bg: "cabin13", show: "isa", expr: "seria", speaker: "isa", text: "Ela não foi para o lago por tristeza. (A voz da Isabela falha pela primeira vez.) Ela estava fugindo. E você deixou a minha família achar que ela nos abandonou.",
    alt: [ { if: { flag: "anon_order" }, text: "(\"Que contem na ordem certa.\" A mensagem de hoje cedo me volta inteira. Isabela fala, e a voz dela falha pela primeira vez.) Ela não foi para o lago por tristeza. Ela estava fugindo. E você deixou a minha família achar que ela nos abandonou." } ], next: "d2_truth_5" },
  d2_truth_5: { bg: "cabin13", show: "hel", speaker: "hel", text: "Me mandaram dizer que foi acidente. Eu disse. Depois passei a vida juntando dinheiro para comprar este lugar e não deixar ninguém construir em cima dela. Não é desculpa. É só o que eu fiz.",
    choices: [
      { text: "Fico ao lado da Isabela. \"Ela tinha o direito de saber.\"", aff: { isa: 1 }, flag: "sided_isa", next: "d2_truth_6a" },
      { text: "Fico ao lado da Helena. \"Era uma menina, Isabela. E voltou todo dia 13.\"", aff: { hel: 1 }, flag: "sided_hel", next: "d2_truth_6b" },
      { text: "Protejo a vela do vento e deixo as duas em silêncio.", flag: "sided_none", next: "d2_truth_6c" }
    ] },
  d2_truth_6a: { bg: "cabin13", show: "isa", speaker: "isa", text: "(Ela procura minha mão sem olhar e acha.) Tinha. (Para Helena:) Eu não te perdoo hoje. Mas amanhã você vai me contar tudo de novo, devagar, e eu vou anotar.", next: "d2_blue_1" },
  d2_truth_6b: { bg: "cabin13", show: "hel", text: "Isabela não responde. Mas tira o próprio casaco e põe nos ombros da Helena, com um gesto seco, quase irritado. Helena fecha os olhos e puxa o casaco com as duas mãos.", next: "d2_blue_1" },
  d2_truth_6c: { bg: "cabin13", show: null, text: "A chama se endireita entre as minhas mãos. Isabela se senta no degrau, longe da Helena. Depois de um tempo, um pouco menos longe. Ninguém pede desculpa. Ninguém vai embora.", next: "d2_blue_1" },

  d2_blue_1: { bg: "cabin13", show: "hel", speaker: "hel", text: "Nunca vi o rosto de quem vinha atrás dela. Só a lanterna. (Helena para, olhando por cima do meu ombro, para a crista.) A luz era azul.",
    alt: [ { if: { flag: "d2_blue" }, text: "Por isso a lanterna que você achou me gelou. Nunca vi o rosto de quem vinha atrás dela, só a luz. Azul, igual a essa. (Helena para, olhando por cima do meu ombro, para a crista.) Igual àquelas." } ], next: "d2_blue_2" },
  d2_blue_2: { bg: "cabin13", show: null, text: "Todos nos viramos. Na crista, uma fileira de luzes azuis desce em nossa direção. E, atrás delas, uma outra luz, comprida, sem intervalos, que não é carregada por ninguém. A primeira lanterna se apaga. Depois a segunda.", fx: "flicker", next: "d2_blue_3" },
  d2_blue_3: { bg: "cabin13", show: "luna", expr: "timida", speaker: "luna", text: "{name}... a porta. (Luna aponta o chão. A porta do chalé 13, caída na terra, sem nada embaixo além de raiz.) Alguém está batendo. Do lado de baixo.", fx: "shake", next: "d2_blue_4" },
  d2_blue_4: { bg: "cabin13", show: "cam", speaker: "cam", text: "(Doze batidas. Nem eu nem ela respiramos até a última.) Chega. Apaga a vela, todo mundo junto até a cerca. Depois dela, duplas. Vai, vai, vai!", fx: "shake dark", next: "d2_walk" },

  d2_walk: { bg: "forest_mist", time: "Dia 2 · 21h00", show: null, text: "Do lado de cá da cerca, os grilos voltam de uma vez, como se alguém tivesse ligado o som. Camila conta as cabeças duas vezes. Ninguém quer dormir sozinho. Quem vai comigo?",
    choices: [
      { text: "Val, que ainda olha para a crista", if: walksWithMe("val"), aff: { val: 1 }, next: "d2n_val_1" },
      { text: "Luna, que aponta com a cabeça para a figueira do casarão", if: walksWithMe("luna"), aff: { luna: 1 }, next: "d2n_luna_1" },
      { text: "Isabela, com barro no colete e o cabelo se soltando", if: walksWithMe("isa"), aff: { isa: 1 }, next: "d2n_isa_1" },
      { text: "Marina, abraçada às três garrafas vazias", if: walksWithMe("mar"), aff: { mar: 1 }, next: "d2n_mar_1" },
      { text: "Helena, parada junto à cerca que ela mesma cortou", if: walksWithMe("hel"), aff: { hel: 1 }, next: "d2n_hel_1" },
      { text: "Camila, que vai vigiar o lago da torre do rádio", if: walksWithMe("cam"), aff: { cam: 1 }, next: "d2n_cam_1" },
      { text: "Volto sozinho. Preciso pensar.", next: "d2n_solo_1" }
    ] },

  /* ================= NOITES ================= */
  d2n_val_1: { music: null, bg: "fire", time: "Dia 2 · 22h00", show: "val", speaker: "val", text: "Primeira noite aqui, eu disse que você precisava chegar antes de mim pra escolher o lugar. (Val se senta no tronco do mirante e bate a mão do lado dela.) Hoje eu guardei os dois.", next: "d2n_val_2" },
  d2n_val_2: { bg: "fire", show: "val", expr: "concentrada", speaker: "val", text: "A Helena passou a vida inteira subindo aquela encosta pra não ter que falar. Eu olhei pra ela e pensei: é isso que eu faço com o joelho. (Ela joga um graveto no fogo.) Só que eu subo mais rápido.",
    choices: [
      { text: "\"Amanhã a gente conta pra Camila. Juntos.\"", aff: { val: 3 }, flag: "val_tellcam", next: "d2n_val_3a" },
      { text: "\"Você é boa demais pra caber só numa parede.\"", aff: { val: 3 }, next: "d2n_val_3b" },
      { text: "\"Do que você tem medo quando para?\"", if: { trust: { val: BOND.deepTrust } }, aff: { val: 3 }, flag: "val_stop", next: "d2n_val_3t" },
      { text: "Viro o rosto dela para mim, devagar, e beijo Val.", if: { attraction: { val: BOND.deepAttraction } }, aff: { val: 3 }, flag: "val_kiss", next: "d2n_val_3k" }
    ] },
  d2n_val_3a: { bg: "fire", show: "val", speaker: "val", text: "Juntos. (Ela fica um tempo com essa palavra.) Ela vai gritar, depois vai me abraçar, depois vai gritar de novo. Tá. Mas você segura minha mão na parte do meio.", next: "d2n_val_4" },
  d2n_val_3b: { bg: "fire", show: "val", expr: "feliz", speaker: "val", text: "Para. Eu não sei receber elogio sentada. (Mas ela continua sentada, e o sorriso dela dura mais que o graveto.)", next: "d2n_val_4" },
  d2n_val_3t: { bg: "fire", show: "val", expr: "concentrada", speaker: "val", text: "De ninguém ficar. (Ela diz isso para o fogo.) As pessoas gostam da Val que corre na frente. Ninguém nunca me conheceu parada. ...Só você, hoje de tarde. Agora. Aqui.",
    alt: [ { if: { notFlag: "d2_val" }, text: "De ninguém ficar. (Ela diz isso para o fogo.) As pessoas gostam da Val que corre na frente. Ninguém nunca me conheceu parada. ...Só você. Agora. Aqui." } ], next: "d2n_val_4" },
  d2n_val_3k: { bg: "fire", show: "val", expr: "feliz", speaker: "val", text: "(Ela me beija de volta rindo, com gosto de café e fumaça, e segura minha camisa como se segurasse a corda.) Ganhei. (Outro beijo, mais lento.) ...Tá, empate.", next: "d2n_val_4" },
  d2n_val_4: { flag: "seen_d2_val", cg: "sc_d2_val", bg: "fire", show: "val", expr: "feliz", text: "Lá embaixo, uma luz azul e comprida atravessa a mata, sem pressa, em volta do retiro, como um cachorro que dá a última volta na casa antes de deitar. Val mostra a luz com o queixo, apoia o rosto na mão e volta a olhar para mim, sorrindo, com o joelho encostado no meu. Nenhum de nós corre.", endScene: true, next: "d2_end" },

  d2n_luna_1: { music: null, bg: "bonfire", time: "Dia 2 · 22h00", show: "luna", expr: "timida", speaker: "luna", text: "Foi aqui. (Atrás do casarão, a fogueira grande ainda tem brasa. Luna põe a mão no tronco da figueira.) O galho torto, a pedra, a luz vindo de baixo. É o lugar da foto que eu não tirei.",
    alt: [ { if: { notFlag: "seen_d1_luna" }, text: "Preciso te mostrar uma coisa. (Atrás do casarão, a fogueira grande ainda tem brasa. Luna me dá uma foto: esta figueira, à noite, e um casal se beijando embaixo dela.) Apareceu no meu filme ontem. Eu nunca tirei. E são... olha direito quem são." } ], next: "d2n_luna_2" },
  d2n_luna_2: { bg: "bonfire", show: "luna", speaker: "luna", text: "Fiquei pensando se é aviso ou lembrança. (Ela põe a câmera no chão, com a lente para baixo.) Aí hoje, naquelas ruínas, eu pensei: e se ela só gostar de ver alguém que não está sozinho?",
    alt: [ { if: { flag: "luna_kept_photo" }, text: "Você ainda está com ela? (Tiro a foto da carteira. Ela põe a câmera no chão, com a lente para baixo.) Achei que era aviso. Hoje, naquelas ruínas, eu pensei: e se ela só gostar de ver alguém que não está sozinho?" } ],
    choices: [
      { text: "\"Então vamos ficar aqui um pouco. Por ela.\"", aff: { luna: 3 }, next: "d2n_luna_3a" },
      { text: "Paro no lugar exato em que estou na foto e estendo a mão.", aff: { luna: 3 }, next: "d2n_luna_3b" },
      { text: "\"O que você quer que as pessoas vejam em você?\"", if: { trust: { luna: BOND.deepTrust } }, aff: { luna: 3 }, flag: "luna_seen", next: "d2n_luna_3t" },
      { text: "\"Falta uma coisa para ficar igual.\" Espero que ela decida.", if: { attraction: { luna: BOND.deepAttraction } }, aff: { luna: 3 }, flag: "luna_kiss", next: "d2n_luna_3k" }
    ] },
  d2n_luna_3a: { bg: "bonfire", show: "luna", speaker: "luna", text: "Por ela. (Ela se senta entre as raízes e puxa minha manga para eu sentar também.) E um pouquinho por mim. Pode ser?", next: "d2n_luna_4" },
  d2n_luna_3b: { bg: "bonfire", show: "luna", expr: "timida", speaker: "luna", text: "(Ela confere o ângulo por reflexo, ri de si mesma e segura minha mão.) Um pouco mais pra esquerda. ...Pronto. Enquadrou.", next: "d2n_luna_4" },
  d2n_luna_3t: { bg: "bonfire", show: "luna", speaker: "luna", text: "(Ela demora tanto que uma brasa inteira se apaga.) Que eu estava lá. Só isso. Que em algum momento eu também estava no lugar bonito, e não só olhando. (Ela me encara.) Agora, por exemplo.", next: "d2n_luna_4" },
  d2n_luna_3k: { bg: "bonfire", show: "luna", expr: "timida", speaker: "luna", text: "(Ela decide. Fica na ponta dos pés, segura meu rosto com as duas mãos geladas e me beija como quem prende a respiração antes do clique.) ...Não treme. Vai sair borrado.", next: "d2n_luna_4" },
  d2n_luna_4: { flag: "seen_d2_luna", cg: "sc_d2_luna", bg: "bonfire", show: "luna", expr: "timida", text: "Embaixo da figueira, com as brasas acesas e a mão dela na minha, escutamos um clique. A câmera está no chão, com a lente para baixo, e não há mais ninguém no pátio. Luna não se assusta. Só deita o rosto no próprio ombro, sorri para mim e diz: \"Essa ela pode ficar.\"", endScene: true, next: "d2_end" },

  d2n_isa_1: { music: null, bg: "office", time: "Dia 2 · 22h00", show: "isa", speaker: "isa", text: "Eu tinha uma lista para hoje à noite. (Isabela tranca o escritório, desliga o tablet e o guarda na gaveta. Depois fecha a gaveta à chave.) Não consigo lembrar de nenhum item.", next: "d2n_isa_2" },
  d2n_isa_2: { bg: "office", show: "isa", expr: "seria", speaker: "isa", text: "Ela não nos abandonou, {name}. Quarenta anos de jantar de família com aquela cadeira vazia, e ninguém disse que ela estava fugindo. (Ela solta o coque, e o cabelo cai com folhas dentro.)",
    choices: [
      { text: "Tiro as folhas do cabelo dela, uma por uma.", aff: { isa: 3 }, next: "d2n_isa_3a" },
      { text: "\"Escreve. Para a sua família. Eu fico aqui até você terminar.\"", aff: { isa: 3 }, flag: "isa_letter", next: "d2n_isa_3b" },
      { text: "\"E você? Já quis fugir daqui?\"", if: { trust: { isa: BOND.deepTrust } }, aff: { isa: 3 }, flag: "isa_escape", next: "d2n_isa_3t" },
      { text: "\"Posso improvisar?\" E espero a resposta bem perto dela.", if: { attraction: { isa: BOND.deepAttraction } }, aff: { isa: 3 }, flag: "isa_kiss", next: "d2n_isa_3k" }
    ] },
  d2n_isa_3a: { bg: "office", show: "isa", speaker: "isa", text: "Sete. (Ela contou as folhas de olhos fechados.) Você está fazendo isso devagar de propósito. (Pausa.) Continue.", next: "d2n_isa_4" },
  d2n_isa_3b: { bg: "office", show: "isa", speaker: "isa", text: "(Ela escreve três linhas, risca duas e me mostra a que sobrou: \"A tia Adèle disse não.\") É suficiente. Meu Deus, é mais do que suficiente.", next: "d2n_isa_4" },
  d2n_isa_3t: { bg: "office", show: "isa", expr: "seria", speaker: "isa", text: "Tem uma mala pronta embaixo da minha cama há dois anos. (Ela fala como se lesse a ficha de outra pessoa.) Eu refaço a mala a cada estação. Este mês eu esqueci. Acho que foi no dia em que você chegou atrasado.", next: "d2n_isa_4" },
  d2n_isa_3k: { bg: "office", show: "isa", expr: "sorriso", speaker: "isa", text: "Pode. (Ela me puxa pela gola antes que eu me mova e me beija com a precisão de quem planejou isso e a pressa de quem desistiu do plano.) ...Eu tinha reservado às vinte e três horas. Adiantamos.", next: "d2n_isa_4" },
  d2n_isa_4: { flag: "seen_d2_isa", cg: "sc_d2_isa", bg: "office", show: "isa", expr: "sorriso", text: "A vela vai até o fim e ela não acende outra. Isabela adormece no sofá do escritório com os pés no meu colo e as botas sujas de barro em cima da prancheta. Na parede, o mapa do retiro. Entre o 12 e o 14, a caneta dela escreveu um número.", endScene: true, next: "d2_end" },

  d2n_mar_1: { music: null, bg: "bar", time: "Dia 2 · 22h00", show: "mar", expr: "servindo", speaker: "mar", text: "Três garrafas vazias com nó no gargalo. (Marina põe as três no balcão, como troféus.) Vou deixar assim. Se o Saci pagou com nó, nó é moeda corrente.", next: "d2n_mar_2" },
  d2n_mar_2: { bg: "bar", show: "mar", speaker: "mar", text: "Sabe o que mexeu comigo? A segunda taça. A mulher serviu duas todo mês, a vida inteira. (Ela liga o rádio baixinho. Toca um samba-canção velho.) Eu não quero servir pra cadeira vazia, {name}.",
    choices: [
      { text: "Estendo a mão. \"Então dança com quem está aqui.\"", aff: { mar: 3 }, next: "d2n_mar_3a" },
      { text: "\"No seu bar vai ter fila. E eu na ponta do balcão.\"", aff: { mar: 3 }, next: "d2n_mar_3b" },
      { text: "\"O que o seu avô diria se te visse agora?\"", if: { trust: { mar: BOND.deepTrust } }, aff: { mar: 3 }, flag: "mar_grandpa", next: "d2n_mar_3t" },
      { text: "Tiro o copo da mão dela e beijo Marina.", if: { attraction: { mar: BOND.deepAttraction } }, aff: { mar: 3 }, flag: "mar_kiss", next: "d2n_mar_3k" }
    ] },
  d2n_mar_3a: { bg: "bar", show: "mar", expr: "feliz", speaker: "mar", text: "(Ela dança descalça, com a bochecha na minha, cantando a letra errada de propósito.) Você pisa no pé com muita educação, sabia?", next: "d2n_mar_4" },
  d2n_mar_3b: { bg: "bar", show: "mar", expr: "feliz", speaker: "mar", text: "Na ponta não. Na ponta senta quem vai embora cedo. (Ela bate no banco bem em frente a ela.) Aqui. Com o nome gravado embaixo.",
    alt: [ { if: { flag: "mar_barname" }, text: "No Última Dose, a ponta é de quem vai embora cedo. (Ela bate no banco bem em frente a ela.) Você senta aqui. Com o nome gravado embaixo." } ], next: "d2n_mar_4" },
  d2n_mar_3t: { bg: "bar", show: "mar", speaker: "mar", text: "Que eu estou regando a planta errada. (Ela ri, e a risada quebra no meio.) No hospital ele me fez prometer que eu ia embora daqui. Eu prometi. Faz dois anos que eu minto pra ele toda sexta, junto com a dose.", next: "d2n_mar_4" },
  d2n_mar_3k: { bg: "bar", show: "mar", expr: "feliz", speaker: "mar", text: "(Ela sorri no meio do beijo, me puxa pelo colarinho por cima do balcão e uma das garrafas do Saci rola até o chão sem quebrar.) Demorou, cliente número um. Eu já estava fechando a conta.", next: "d2n_mar_4" },
  d2n_mar_4: { flag: "seen_d2_mar", cg: "sc_d2_mar", bg: "bar", show: "mar", text: "O telefone de disco atrás do espelho toca. O telefone sem fio, sem linha, sem nada. Marina aperta minha mão, atende e escuta. Depois diz, com a voz mais gentil que eu já ouvi: \"Tem gente aqui, sim. Pode falar.\" Do outro lado, alguém respira. E começa, baixinho, a cantarolar o samba do rádio.", fx: "flicker", endScene: true, next: "d2_end" },

  d2n_hel_1: { music: null, bg: "office", time: "Dia 2 · 22h00", show: "hel", speaker: "hel", text: "Trouxe a garrafa de volta. (Na varanda da diretora, Helena abre o vinho de 1987. O perfume é de fruta madura e madeira.) Ela não ia querer que virasse vinagre por minha causa.", next: "d2n_hel_2" },
  d2n_hel_2: { bg: "office", show: "hel", speaker: "hel", text: "Eu achei que, quando contasse, o teto cairia. (Ela olha para cima.) Continua no lugar. Estou com uma sensação esquisita, {name}. Acho que é leveza. Não tenho prática.",
    choices: [
      { text: "\"À Adèle. E à menina que levava o jantar.\"", aff: { hel: 3 }, next: "d2n_hel_3a" },
      { text: "\"Me deixa cuidar de você hoje. Só hoje, se preferir.\"", aff: { hel: 3 }, next: "d2n_hel_3b" },
      { text: "\"Quem você teria sido, se não tivesse ficado?\"", if: { trust: { hel: BOND.deepTrust } }, aff: { hel: 3 }, flag: "hel_dream", next: "d2n_hel_3t" },
      { text: "Tiro os óculos dela com cuidado e me inclino.", if: { attraction: { hel: BOND.deepAttraction } }, aff: { hel: 3 }, flag: "hel_kiss", next: "d2n_hel_3k" }
    ] },
  d2n_hel_3a: { bg: "office", show: "hel", expr: "sorriso", speaker: "hel", text: "(A taça dela para no ar.) Ninguém nunca brindou à menina. (Ela bebe, e desta vez não disfarça os olhos molhados.) Ela teria gostado de você. Era muito impertinente.", next: "d2n_hel_4" },
  d2n_hel_3b: { bg: "office", show: "hel", speaker: "hel", text: "Só hoje. (Ela me deixa pôr a manta nos ombros dela e segura minha mão ali, antes que eu a tire.) Pergunte de novo amanhã. Posso mudar de ideia sobre o \"só\".", next: "d2n_hel_4" },
  d2n_hel_3t: { bg: "office", show: "hel", expr: "sorriso", speaker: "hel", text: "Cantora de jazz. Péssima. (Ela ri com o corpo inteiro.) Num bar pequeno, em Lyon, com um francês cheio de erros. Adèle tinha me dado o endereço. Eu ainda sei de cor. Você é a primeira pessoa a quem eu digo o nome da rua.", next: "d2n_hel_4" },
  d2n_hel_3k: { bg: "office", show: "hel", expr: "sorriso", speaker: "hel", text: "(Ela não fecha os olhos até o último instante. O beijo é calmo, com gosto de vinho velho, e a mão dela sobe pela minha nuca sem pressa nenhuma.) Sem os óculos eu não enxergo as consequências. Que alívio.", next: "d2n_hel_4" },
  d2n_hel_4: { flag: "seen_d2_hel", cg: "sc_d2_hel", bg: "office", show: "hel", expr: "sorriso", text: "Na balaustrada, Helena leva a taça à boca e para no meio do gesto. Depois levanta o pulso e aproxima do meu ouvido. Fraco, irregular, teimoso: tique. Tique. Tique. O relógio marca 21h41. Ela não chora. Só me abraça, forte, como quem finalmente chegou em casa.", endScene: true, next: "d2_end" },

  d2n_cam_1: { music: null, bg: "dock", time: "Dia 2 · 22h00", show: "cam", speaker: "cam", text: "A torre fica em cima do píer. É o melhor sinal do retiro e a pior cadeira. (Camila estende um cobertor nas tábuas e põe o rádio entre nós dois.) Então a gente senta no chão. Vigília até meia-noite.", next: "d2n_cam_2" },
  d2n_cam_2: { bg: "dock", show: "cam", expr: "oculos", speaker: "cam", text: "Eu contei as cabeças duas vezes na cerca. Depois contei de novo, no caminho, sem ninguém ver. Sete. Todas. (Ela solta o ar.) Faz dez anos que eu não trago todo mundo de volta de uma neblina.",
    choices: [
      { text: "\"Foi você que trouxe. Anota isso no caderno.\"", aff: { cam: 3 }, flag: "cam_saved", next: "d2n_cam_3a" },
      { text: "Abro o cobertor e ponho metade nos ombros dela.", aff: { cam: 3 }, next: "d2n_cam_3b" },
      { text: "\"E se um dia a pessoa perdida for você?\"", if: { trust: { cam: BOND.deepTrust } }, aff: { cam: 3 }, flag: "cam_lost", next: "d2n_cam_3t" },
      { text: "Desligo o rádio dela e a beijo.", if: { attraction: { cam: BOND.deepAttraction } }, aff: { cam: 3 }, flag: "cam_kiss", next: "d2n_cam_3k" }
    ] },
  d2n_cam_3a: { bg: "dock", show: "cam", expr: "sorriso", speaker: "cam", text: "(Ela escreve \"21h00. Todos de volta.\" e fica olhando a frase até a tinta secar.) Nunca achei que quatro palavras pesassem tanto. Pra cima, eu digo.", next: "d2n_cam_4" },
  d2n_cam_3b: { bg: "dock", show: "cam", expr: "sorriso", speaker: "cam", text: "Técnica de conservação de calor. (Ela se encaixa debaixo do meu braço como se medisse o espaço.) Funciona melhor sem folga. É... técnico.", next: "d2n_cam_4" },
  d2n_cam_3t: { bg: "dock", show: "cam", speaker: "cam", text: "Ninguém sabe onde eu guardo o meu plano B. Nem a Val. (Ela tira uma bússola pequena do pescoço e fecha na minha mão.) Agora você sabe. Se eu não responder, me procura com isso.", next: "d2n_cam_4" },
  d2n_cam_3k: { bg: "dock", show: "cam", expr: "sorriso", speaker: "cam", text: "(Ela me beija de volta com a mão ainda no botão, liga o rádio, diz \"central em silêncio por dez minutos\", desliga e me beija de novo.) Não se abandona o posto sem avisar. Dez minutos. Aproveita.", next: "d2n_cam_4" },
  d2n_cam_4: { flag: "seen_d2_cam", cg: "sc_d2_cam", bg: "dock", show: "cam", expr: "sorriso", text: "O rádio chia na mão da Camila, no canal treze, que não existe. Uma voz de mulher conta devagar: \"...cinco. Seis. Sete.\" E para. Camila encosta a testa na minha têmpora e sussurra: \"Ela também contou a gente.\" O lago está liso como vidro. Ficamos ali, de mãos dadas, até a neblina cobrir o píer.", fx: "flicker", endScene: true, next: "d2_end" },

  d2n_solo_1: { bg: "forest_mist", time: "Dia 2 · 22h00", show: null, text: "Escolho a trilha mais longa. A neblina abre um corredor na minha frente e fecha atrás. Desta vez eu não me perco. Tenho a impressão de que alguém não deixa.", next: "d2n_solo_2" },
  d2n_solo_2: { bg: "shore_night", show: null, text: "O corredor termina no lago. Ela está de pé na água rasa, de branco, de costas. Não aponta para nada. Levanta as mãos e mostra dez dedos. Depois dois. Depois um, que ela segura no ar, esperando.", fx: "flicker",
    alt: [ { if: { flag: "saw_lady" }, text: "O corredor termina no lago. É a mulher de ontem, de pé na água rasa, de costas. Desta vez não aponta para o norte. Levanta as mãos e mostra dez dedos. Depois dois. Depois um, que ela segura no ar, esperando." } ],
    choices: [
      { text: "\"Adèle?\"", flag: "called_adele", next: "d2n_solo_3a" },
      { text: "Levanto um dedo também.", flag: "answered_lady", next: "d2n_solo_3b" }
    ] },
  d2n_solo_3a: { bg: "shore_night", show: null, text: "Ela vira o rosto só o bastante para eu ver que está sorrindo, como alguém que ouve o próprio nome depois de muito tempo. Então o lago está vazio, e a água nem se mexeu.", flag: "saw_lady", next: "d2_end" },
  d2n_solo_3b: { bg: "shore_night", show: null, text: "Ela inclina a cabeça. Devagar, aponta para mim, para o chalé 7, para o chão. Então o lago está vazio, e a água nem se mexeu.", flag: "saw_lady", next: "d2_end" },

  /* ================= MADRUGADA: A 13ª ================= */
  d2_end: { music: "suspense", bg: "cabin", time: "Dia 2 · 23h57", show: null, text: "De volta ao chalé 7, eu não tranco a porta. Sento na cama, com a luz acesa, e espero. À meia-noite menos três, elas começam.", next: "d2_end_2" },
  d2_end_2: { bg: "cabin", text: "Uma. Duas. Três. Conto em voz alta, junto com ela. Dez. Onze. Doze. Vou até a porta e abro. A varanda está vazia, a neblina parada, as doze marcas brilhando de molhadas.", fx: "shake", next: "d2_end_3" },
  d2_end_3: { bg: "cabin", text: "A décima terceira vem de trás de mim. De dentro do quarto. Embaixo do chão.", fx: "shake dark", next: "d2_end_4" },
  d2_end_4: { bg: "cabin", text: "Uma tábua ao pé da cama está solta. Embaixo dela há uma lata de biscoitos coberta de poeira seca e, dentro, uma foto: uma mulher de branco e uma menina de avental, rindo na porta do chalé 13. No verso: \"Para H., se eu não voltar. Se houver fogo, não fui eu.\"", next: "d2_end_5" },
  d2_end_5: { bg: "cabin", text: "Há mais uma coisa no fundo da lata. Uma chave antiga, com o número 13 gravado. A lata está seca. A foto está seca. A chave está pingando.", fx: "flicker", flag: "has_key13",
    alt: [ { if: { flag: "d2_hel" }, text: "Há mais uma coisa no fundo da lata. Uma chave antiga, com o número 13 gravado. A chave que sumiu do gancho da Helena na terça. A lata está seca. A foto está seca. A chave está pingando." } ], next: "d2_end_6" },
  d2_end_6: { bg: "cabin", text: "O celular acende em cima da cama.",
    actions: [
      { msg: "anon", from: "anon", text: "treze. obrigada por contar até o fim." },
      { msg: "anon", from: "anon", photo: "p_anon_door", text: "esta não fui eu que tirei. tem alguém na sua varanda." }
    ], next: "d2_end_7" },
  d2_end_7: { bg: "cabin", text: "Na foto está o meu quarto, visto da porta aberta. A cama, a janela e, bem perto, desfocada, a minha nuca. A luz que entra pela porta é azul.", fx: "dark", next: "d2_fin" },
  d2_fin: { music: null, bg: "black", time: "Fim do Dia 2", text: "Fim do Dia 2. Continua no Dia 3.",
    alt: [ { if: { any: ROUTES.map((k) => ({ flag: "seen_d2_" + k })) }, text: "Fim do Dia 2. A cena desta noite foi salva na Galeria. Continua no Dia 3." } ],
    choices: [ { text: "Voltar ao início", next: "__title" } ] }
});
