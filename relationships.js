/* Relações do primeiro dia. Em 'choices', cada item segue a ordem das escolhas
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
