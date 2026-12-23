/* Relações do Dia 1; as do Dia 2 vêm no fim do arquivo. Em 'choices', cada item segue a ordem das escolhas
   do nó e indica [confiança, atração, ciúmes]; ciúmes é opcional.
   Os limites que abrem ou fecham escolhas estão em BOND (story.js). */
const RELATIONS = {
  val: {
    choices: { trail_3:[[3,6],[4,8],[0,0]], night_val_2:[[10,3],[2,0]], d1_solo_3:[[6,0],[0,0]], d1_val_5:[[10,7],[5,0]], d1n_val_2:[[6,0],[5,8],[9,2],[2,9]], d1_hurt_val:[[3,2,-10],[-4,-3,8]] },
    jealous:"Achei que a última trilha do dia ia ser nossa. Perdi a largada, hein?",
    close:"Amanhã eu te mostro um atalho. E dessa vez sou eu que carrego a mochila.",
    warm:"Admito. Hoje eu teria ido um pouco mais devagar só pra esticar o caminho."
  },
  luna: {
    choices: { lake_2:[[8,2],[2,4],[-8,0]], night_luna_2:[[3,7],[2,0]], d1_luna_3:[[8,6],[10,3]], d1n_luna_2:[[9,6],[2,0],[9,2],[2,9]], d1_hurt_luna:[[3,2,-10],[-4,-3,8]] },
    jealous:"Vi vocês saindo juntos. Fiquei um tempão com a câmera na mão, sem tirar foto nenhuma.",
    close:"Tem uma foto que eu não mostrei pra ninguém. Amanhã eu te mostro, se você quiser.",
    warm:"Hoje eu gostei mais da companhia do que da luz. E olha que a luz tava linda."
  },
  isa: {
    choices: { lobby_3:[[6,0],[1,5],[-2,0]], night_isa_2:[[10,0],[0,0]], d1_isa_5:[[8,7],[-3,0]], d1n_isa_2:[[8,4],[4,0],[9,2],[2,9]], d1_hurt_isa:[[3,2,-10],[-4,-3,8]] },
    jealous:"Reservei um tempo pra gente depois da fogueira. Vi que você já tinha companhia. Devia ter perguntado antes.",
    close:"Amanhã, antes do café, passa no escritório. Quero sua opinião sobre uma coisa. Sem prancheta, prometo.",
    warm:"Acabei de perceber que deixei um horário livre amanhã. De propósito."
  },
  mar: {
    choices: { lounge_2:[[4,6],[1,0],[0,0]], lounge_4:[[4,4],[0,0]], night_mar_2:[[3,8],[4,0]], d1_mar_4:[[9,6],[-2,0]], d1n_mar_2:[[4,4],[6,3],[9,2],[2,9]], d1_hurt_mar:[[3,2,-10],[-4,-3,8]] },
    jealous:"Separei dois copos e vi você indo embora com outra pessoa. Tá, bateu um ciuminho.",
    close:"É raro alguém ficar até o fim e me ouvir de verdade. Obrigada por hoje.",
    warm:"Já inventei um drinque com o seu nome. Falta você aprovar."
  },
  hel: {
    choices: { hel_3:[[2,4],[3,8],[0,0]], d1_hel_3:[[4,5],[0,1]], d1_hel_6:[[10,6],[0,0]], d1n_hel_2:[[2,0],[10,3],[9,2],[2,9]] },
    jealous:"Da varanda dá pra ver quem volta com quem. Hoje eu preferia uma vista um pouco pior.",
    close:"Obrigada pela discrição. Há coisas que eu não dizia em voz alta há muito tempo.",
    warm:"A varanda ficou grande demais depois que você saiu."
  },
  cam: {
    choices: { cam_3:[[6,3],[0,2],[-2,0]], d1_cam_6:[[2,0],[5,0],[0,3]], d1_fence_2:[[6,3],[0,0]], d1_fence_6:[[9,5],[-5,0]], d1n_cam_2:[[8,4],[5,0],[9,2],[2,9]] },
    jealous:"Fui te procurar pra ronda e vi vocês dois. Pela primeira vez eu queria ter esquecido a regra das duplas.",
    close:"Na próxima ronda, o rádio fica com você. Eu confio no seu ouvido.",
    warm:"Amanhã, café antes da ronda? Sem apito, sem equipe. Só nós dois."
  }
};

/* Dia 2. 'jealous', 'close' e 'warm' são as mensagens da noite. */
const RELATIONS_D2 = {
  val: {
    choices: { d2_m_val_2:[[4,1],[1,4]], d2_val_1:[[4,0],[1,4]], d2_val_6:[[2,5],[5,2]], d2n_val_2:[[6,3],[3,5],[10,3],[3,12]], d2_hurt_val:[[3,2,-12],[-4,-3,8]] },
    jealous:"Vi a luz do mirante apagada quando passei. Achei que hoje a gente ia subir junto. Tá doendo mais que o joelho, e isso me irrita.",
    close:"Não fui correr hoje. Fiquei parada e ninguém foi embora. Obrigada por isso.",
    warm:"Tô deitada olhando pro teto e rindo sozinha. A culpa é sua, novato."
  },
  luna: {
    choices: { d2_m_luna_2:[[2,4],[5,1]], d2_luna_1:[[4,0],[1,4]], d2_luna_5:[[3,4],[5,2]], d2n_luna_2:[[6,3],[3,5],[10,3],[3,12]], d2_hurt_luna:[[3,2,-12],[3,2,-12],[-4,-3,8]] },
    jealous:"Esperei você na porta do laboratório com duas canecas. Tomei as duas. Agora não durmo e a culpa é metade sua.",
    close:"Escrevi meu nome no verso de uma foto hoje. Caneta permanente. Queria que você fosse o primeiro a saber.",
    warm:"Tem uma foto sua secando em cima da minha cama. É só isso. Boa noite 🙈"
  },
  isa: {
    choices: { d2_m_isa_2:[[5,1],[3,3]], d2_isa_1:[[4,0],[1,4]], d2_isa_5:[[5,2],[3,5]], d2n_isa_2:[[4,5],[6,2],[10,3],[3,12]], d2_hurt_isa:[[3,2,-12],[-4,-3,8]], d2_bf_3:[[3,1]], d2_truth_5:[[4,1],[0,0],[1,0]] },
    jealous:"Pensei que você viria comigo depois da cerca. Não estava combinado. Eu deveria ter combinado.",
    close:"Dormi quatro horas seguidas. Não acontecia desde março. Atribuo a você.",
    warm:"Encontrei uma folha no meu cabelo agora. Você deixou uma de propósito?"
  },
  mar: {
    choices: { d2_m_mar_2:[[3,3],[5,1]], d2_mar_1:[[4,0],[1,4]], d2_mar_5:[[5,2],[2,5]], d2n_mar_2:[[3,5],[5,3],[10,3],[3,12]], d2_hurt_mar:[[3,2,-12],[-4,-3,8]] },
    jealous:"Enchi dois copos por costume. Você já tinha ido com outra pessoa. O Saci bebeu o seu.",
    close:"Tirei o guardanapo das contas da gaveta e colei no espelho. Agora eu tenho que olhar pra ele todo dia.",
    warm:"Aquela música não sai da minha cabeça. Nem você. Mais você."
  },
  hel: {
    choices: { d2_m_hel_2:[[3,3],[5,2]], d2_hel_1:[[5,1],[1,5]], d2_hel_5:[[6,1],[3,6]], d2n_hel_2:[[6,3],[4,5],[10,3],[3,12]], d2_hurt_hel:[[3,2,-12],[-4,-3,8]], d2_bf_3:[[0,0],[0,0],[3,1]], d2_truth_5:[[0,0],[4,1],[1,0]] },
    jealous:"Abri o vinho sozinha, afinal. Estava muito bom. Teria sido melhor com você. — H.",
    close:"Dormi sem o relógio esta noite. Pela primeira vez. Obrigada. — H.",
    warm:"A sua taça ainda está na varanda. Não tive vontade de recolher. — H."
  },
  cam: {
    choices: { d2_m_cam_2:[[5,2],[3,3]], d2_cam_1:[[4,0],[1,4]], d2_cam_5:[[2,5],[6,2],[5,1]], d2n_cam_2:[[6,3],[3,5],[10,3],[3,12]], d2_hurt_cam:[[3,2,-12],[-4,-3,8]] },
    jealous:"Fiz a vigília sozinha na torre. Tudo calmo. Eu é que não estava muito.",
    close:"Todos de volta. Reli a frase três vezes. Obrigada por estar na contagem.",
    warm:"Canal três, só pra dizer boa noite. Câmbio. ...Não desliga ainda."
  }
};
for (const [k, day] of Object.entries(RELATIONS_D2)) {
  Object.assign(RELATIONS[k].choices, day.choices);
  RELATIONS[k].d2 = day;
}
