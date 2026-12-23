/* =========================================================
   Camp Temptation — motor do protótipo
   Diálogo em 1ª pessoa, escolhas, afinidade e celular (HUD).
   ========================================================= */
(() => {
  const $ = (id) => document.getElementById(id);
  const game = $("game");
  const SAVE_KEY = "campTemptation.save.";
  const SETTINGS_KEY = "campTemptation.settings";

  /* ---------- Armazenamento ----------
     Se o navegador bloquear ou encher o localStorage, o jogo segue na memória e avisa uma vez. */
  const memory = {};
  let storageWarned = false;
  const storage = {
    getItem(k) {
      if (k in memory) return memory[k];
      try { return localStorage.getItem(k); } catch (e) { return null; }
    },
    setItem(k, v) {
      try { localStorage.setItem(k, v); delete memory[k]; }
      catch (e) {
        memory[k] = v;
        if (storageWarned) return;
        storageWarned = true;
        setTimeout(() => toast(null, "Este navegador não está guardando o progresso. Ele se perde ao fechar a página."));
      }
    }
  };

  /* ---------- Estado ---------- */
  const newState = () => ({
    bonds: Object.fromEntries(Object.keys(RELATIONS).map(k => [k, { trust:0, attraction:0, jealousy:0 }])),
    afternoon: null,
    node: "start", name: "Você", time: "",
    aff: Object.fromEntries(Object.keys(CHARACTERS).map((k) => [k, 0])),
    flags: {}, threads: {}, unread: {}, pending: {}, photos: [], music: null,
    queued: null // resposta enviada cuja continuação (answer/goto) ainda não chegou
  });
  let S = newState();
  let replay = null; // { snapshot } quando revendo uma cena pela Galeria

  const settings = Object.assign(
    { volume: 60, ambient: 70, sfx: true, mood: true, speed: 35, side: "right", dlgAlpha: 82 },
    JSON.parse(storage.getItem(SETTINGS_KEY) || "{}")
  );
  const saveSettings = () => storage.setItem(SETTINGS_KEY, JSON.stringify(settings));

  /* ---------- Áudio (beeps gerados, sem arquivos) ---------- */
  let actx = null;
  function beep(freq = 660, dur = 0.06, type = "sine", gain = 0.15) {
    if (!settings.volume) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.value = gain * (settings.volume / 100);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + dur);
      o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + dur);
    } catch (e) { /* áudio indisponível */ }
  }
  const sfxNotify = () => { beep(880, 0.09); setTimeout(() => beep(1320, 0.12), 90); };
  const sfxText = () => settings.sfx && beep(420 + Math.random() * 80, 0.025, "square", 0.04);
  const sfxClick = () => beep(520, 0.05, "triangle");

  /* ---------- Utilidades ---------- */
  const fmt = (t) => (t || "").replace(/\{name\}/g, S.name);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const clamp = (v) => Math.max(0, Math.min(100, v));
  const level = (v) => AFFINITY_LEVELS.filter((l) => v >= l.min).pop();
  const nextLevel = (v) => AFFINITY_LEVELS.find((l) => l.min > v);

  // Condição: flag, notFlag, aff, trust, attraction, jealousy, any e not (formato em story.js)
  function test(cond) {
    if (!cond) return true;
    if (cond.any && !cond.any.some(test)) return false;
    if (cond.not && test(cond.not)) return false;
    if (cond.flag && !S.flags[cond.flag]) return false;
    if (cond.notFlag && S.flags[cond.notFlag]) return false;
    if (cond.aff) for (const [k, v] of Object.entries(cond.aff)) if ((S.aff[k] || 0) < v) return false;
    for (const bond of ["trust", "attraction", "jealousy"])
      for (const [k, v] of Object.entries(cond[bond] || {})) if (S.bonds[k][bond] < v) return false;
    return true;
  }

  // Texto do nó: a primeira variação de 'alt' cuja condição valer, ou o 'text' padrão
  const nodeText = (node) => ((node.alt || []).find((a) => test(a.if)) || node).text;

  function addAff(map) {
    if (!map || replay) return; // na revisita nada conta para a partida
    for (const [k, d] of Object.entries(map)) {
      const before = level(S.aff[k]).label;
      S.aff[k] = clamp(S.aff[k] + d);
      const after = level(S.aff[k]).label;
      if (d > 0 && before !== after) toast(CHARACTERS[k], `Afinidade com ${CHARACTERS[k].name}: ${after}`);
    }
    if (phone.screen === "contacts" || phone.screen === "contact" || phone.screen === "gallery") renderPhone();
  }

  /* ---------- Diálogo ---------- */
  let typing = null, fullText = "", waitingInput = false;

  function goto(id, restore = false) {
    if (id === "__title") return showTitle();
    const node = SCRIPT[id];
    if (!node) return console.warn("Nó inexistente:", id);
    S.node = id;
    if (!restore && !replay) {
      const sc = SCENES.find((x) => x.start === id);
      if (sc) S.sceneStart = { id: sc.id, context: sceneContext(S) };
    }
    if (!restore && !replay && /^d\d_end$/.test(id) && S.followUp) {
      const k = S.followUp, lines = dayLines(k, id);
      S.followUp = null;
      runAction({msg:k, text:S.bonds[k].trust >= 13 ? lines.close : lines.warm});
    }
    waitingInput = false;
    if (node.bg) $("bg").style.background = (node.bg === "black" ? "" : `url("${ART.bg(node.bg)}") center/cover no-repeat, `) + BACKGROUNDS[node.bg];

    // Ilustração de tela cheia (CG). Enquanto o arquivo não existir, ficam o cenário e a personagem
    const cg = $("cg"), cgImg = $("cgImg");
    cg.classList.add("hidden");
    cgImg.onload = cgImg.onerror = null;
    if (node.cg) {
      cgImg.onload = () => cg.classList.remove("hidden");
      cgImg.src = ART.cg(node.cg);
    }
    if (node.time) { S.time = node.time; }
    $("timeTag").textContent = S.time;
    $("clock").textContent = storyClock();
    if (node.music !== undefined && !restore) S.music = node.music;
    playScene();
    game.classList.remove("fx-flicker", "fx-shake", "fx-dark");
    if (node.fx) { void game.offsetWidth; node.fx.split(" ").forEach((f) => game.classList.add("fx-" + f)); }
    $("timeTag").classList.toggle("hidden", !S.time);

    // Retrato: mostra a personagem indicada em 'show'; sem 'show', ninguém em cena
    const p = $("portrait");
    if (node.show) {
      const c = CHARACTERS[node.show];
      p.style.setProperty("--c", c.color);
      p.querySelector(".p-initial").textContent = c.initial;
      p.querySelector(".p-name").textContent = `${c.full} · ${c.age}`;
      const key = node.show + "/" + (node.expr || "neutro");
      if (p.dataset.who !== key) {
        p.classList.add("hidden"); void p.offsetWidth;
        const sp = $("sprite");
        sp.onload = () => p.classList.add("has-art");
        // Se a expressão não existir, tenta a "neutro"; se nem ela existir, fica a silhueta
        sp.onerror = () => {
          const neutral = ART.sprite(node.show, "neutro");
          if (!sp.src.endsWith(neutral)) sp.src = neutral; else p.classList.remove("has-art");
        };
        sp.src = ART.sprite(node.show, node.expr || "neutro");
      }
      p.dataset.who = key; p.classList.remove("hidden");
    } else { p.classList.add("hidden"); p.dataset.who = ""; }

    // Falante
    const sp = $("speaker");
    if (node.speaker && node.speaker !== "me") {
      sp.textContent = CHARACTERS[node.speaker].name;
      sp.style.setProperty("--sc", CHARACTERS[node.speaker].color);
    } else if (node.speaker === "me") {
      sp.textContent = S.name; sp.style.setProperty("--sc", "#555");
    } else sp.textContent = "";
    $("text").scrollTop = 0;
    $("text").classList.toggle("narration", !node.speaker);

    if (node.flag && !restore) S.flags[node.flag] = true;
    // Ao carregar um save, as ações do nó já rodaram; na revisita, não chegam mensagens novas
    if (!restore) (node.actions || []).filter((a) => !replay || !(a.msg || a.replies)).forEach(runAction);

    $("choices").innerHTML = "";
    $("nameInput").classList.add("hidden");
    phone.pin = null;
    if (!replay) collectDiscoveries(S);
    typeText(fmt(nodeText(node)));
    if (["map", "home", "gallery"].includes(phone.screen)) renderPhone();
    autosave();
  }

  function typeText(t) {
    clearInterval(typing);
    fullText = t;
    const el = $("text");
    el.scrollTop = 0;
    $("dialogue").classList.remove("ready");
    if (settings.speed >= 100) { el.textContent = t; return finishTyping(); }
    let i = 0;
    el.textContent = "";
    const delay = Math.max(4, 70 - settings.speed * 0.66);
    typing = setInterval(() => {
      i++; el.textContent = t.slice(0, i);
      if (i % 3 === 0 && t[i] !== " ") sfxText();
      if (i >= t.length) finishTyping();
    }, delay);
  }

  function finishTyping() {
    clearInterval(typing); typing = null;
    $("text").textContent = fullText;
    const node = SCRIPT[S.node];
    if (node.input === "name") {
      waitingInput = true;
      $("nameInput").classList.remove("hidden");
      $("nameField").value = S.name === "Você" ? "" : S.name;
      setTimeout(() => $("nameField").focus(), 30);
      return;
    }
    if (node.choices) return showChoices(node.choices);
    if (node.wait && !S.flags[node.wait]) checkWaitDone();
    $("dialogue").classList.add("ready");
  }

  function showChoices(list) {
    const box = $("choices");
    box.innerHTML = "";
    if (!replay && excursions[S.node]) {
      const map = document.createElement("button");
      map.className = "map-link";
      map.textContent = "◇  Abrir mapa do retiro";
      map.onclick = () => { openPhone(); phoneGo("map"); };
      box.appendChild(map);
      renderPhone();
    }
    // O clique que termina a fala pode ser duplo; o segundo não deve escolher nada
    const shownAt = performance.now();
    list.filter((c) => test(c.if)).forEach((c, i) => {
      const b = document.createElement("button");
      b.innerHTML = `<span class="k">${i + 1}</span>${esc(fmt(c.text))}${c.if?.trust ? '<span class="bond-tag">Confiança</span>' : c.if?.attraction ? '<span class="bond-tag">Atração</span>' : ""}`;
      b.onclick = (e) => {
        e.stopPropagation();
        if (e.detail && performance.now() - shownAt < 400) return; // detail 0 = teclado
        choose(c);
      };
      box.appendChild(b);
    });
  }

  function adjustBond(k, trust, attraction, jealousy = 0) {
    const b = S.bonds[k];
    b.trust = clamp(b.trust + trust);
    b.attraction = clamp(b.attraction + attraction);
    b.jealousy = clamp(b.jealousy + jealousy);
  }

  // Mensagens de ciúme e de boa-noite: as do dia em que o nó está, ou as do Dia 1
  const dayLines = (k, id) => RELATIONS[k][id.slice(0, 2)] || RELATIONS[k];

  function relationshipChoice(c) {
    const i = SCRIPT[S.node].choices.indexOf(c);
    for (const [k, data] of Object.entries(RELATIONS)) {
      const delta = data.choices[S.node]?.[i];
      if (delta) adjustBond(k, ...delta);
    }
    if (lastNight[S.node]) {
      S.afternoon = excursions[S.node][i][0];
      adjustBond(S.afternoon, 2, 7, S.node === "d1_afternoon" ? 0 : -6); // a visita também acalma mágoa antiga
      // Quem passou a noite anterior comigo sente se a tarde for de outra
      const last = Object.keys(RELATIONS).find((k) => S.flags[lastNight[S.node] + k]);
      if (last && last !== S.afternoon && S.bonds[last].attraction >= 10) adjustBond(last, 0, 0, 12);
    }
    if (!isWalk(S.node)) return;
    const k = excursions[S.node][i][0], prev = S.afternoon;
    if (!k) return;
    adjustBond(k, 3, 8, -5);
    if (prev && prev !== k && S.bonds[prev].attraction >= 10) {
      adjustBond(prev, 0, 0, 12);
      runAction({msg:prev, text:dayLines(prev, S.node).jealous});
      if (!S.pending[prev]) runAction({replies:{char:prev, options:[
        {text:"Gostei da nossa tarde. Vamos conversar amanhã?", answer:"Vamos. Obrigada por falar comigo.", bond:[5,2,-10]},
        {text:"Gosto da sua companhia, mas prefiro manter a amizade.", answer:"Entendi. Obrigada pela sinceridade.", bond:[4,-8,-12]}
      ]}});
    }
    const b = S.bonds[k];
    if (b.trust >= 13 || b.attraction >= 15) S.followUp = k;
  }

  /* ---------- Reação às escolhas ----------
     Soma afinidade, confiança e atração da escolha. Mudanças pequenas não geram aviso. */
  const MOOD_MIN = 5;
  function moodText(aff = {}, bonds = {}) {
    const liked = [], disliked = [];
    for (const k of Object.keys(RELATIONS)) {
      const [trust = 0, attraction = 0] = bonds[k] || [];
      const total = (aff[k] || 0) + trust + attraction;
      if (total >= MOOD_MIN) liked.push(CHARACTERS[k].name);
      else if (total < 0) disliked.push(CHARACTERS[k].name);
    }
    const line = (names, one, many) => names.length ? `${new Intl.ListFormat("pt-BR").format(names)} ${names.length > 1 ? many : one} disso` : "";
    return [line(liked, "gostou", "gostaram"), line(disliked, "não gostou", "não gostaram")].filter(Boolean).join(" · ");
  }
  let moodTimer = null;
  function showMood(text) {
    const el = $("mood");
    clearTimeout(moodTimer);
    el.textContent = text;
    el.classList.toggle("hidden", !text);
    if (text) moodTimer = setTimeout(() => el.classList.add("hidden"), 2800);
  }
  function choiceMood(c) {
    if (replay || !settings.mood) return "";
    const i = SCRIPT[S.node].choices.indexOf(c);
    return moodText(c.aff, Object.fromEntries(Object.entries(RELATIONS).map(([k, r]) => [k, r.choices[S.node]?.[i]])));
  }

  function choose(c) {
    showMood(choiceMood(c));
    if (!replay) relationshipChoice(c);
    sfxClick();
    $("choices").innerHTML = "";
    addAff(c.aff);
    if (c.flag) S.flags[c.flag] = true;
    goto(c.next);
  }

  function advance() {
    if (waitingInput || (S.queued && S.queued.goto)) return; // convite aceito: a cena já vai trocar
    if (typing) return finishTyping();
    const node = SCRIPT[S.node];
    if (node.choices) return;
    if (node.endScene && replay) return endReplay();
    if (node.wait && !S.flags[node.wait]) {
      if (checkWaitDone()) return;
      openPhone(); phoneGo("messages");
      return toast(null, "Responda uma mensagem no celular para continuar.");
    }
    // 'branch': [{ if, next }] escolhe o próximo nó conforme flags/afinidade
    const br = (node.branch || []).find((b) => test(b.if));
    const nxt = br ? br.next : node.next;
    if (nxt) { sfxClick(); goto(nxt); }
  }

  // Se não resta nenhuma resposta pendente, a espera termina e segue o 'next'.
  function checkWaitDone() {
    const node = SCRIPT[S.node];
    if (!node.wait || S.flags[node.wait]) return false;
    if (Object.keys(S.pending).length === 0) { goto(node.next); return true; }
    return false;
  }

  function confirmName() {
    const v = $("nameField").value.trim();
    S.name = v || "Você";
    waitingInput = false;
    sfxClick();
    goto(SCRIPT[S.node].next);
  }

  /* ---------- Ações de roteiro ---------- */
  function runAction(a) {
    if (a.flag && !a.msg && !a.replies) S.flags[a.flag] = true;
    if (a.aff && !a.replies) addAff(a.aff);
    if (a.msg) {
      const msg = { from: a.from || a.msg, text: fmt(a.text) };
      if (a.photo) { msg.photo = a.photo; if (!S.photos.includes(a.photo)) S.photos.push(a.photo); }
      (S.threads[a.msg] = S.threads[a.msg] || []).push(msg);
      if (!(phone.screen === "chat" && phone.chat === a.msg && phoneIsOpen())) {
        S.unread[a.msg] = (S.unread[a.msg] || 0) + 1;
        toast(CHARACTERS[a.msg], a.photo ? "📷 Enviou uma foto" : msg.text);
      }
      sfxNotify();
    }
    if (a.replies) S.pending[a.replies.char] = a.replies.options;
    updateBadge(); renderPhone();
  }

  let replyTimer = null;
  function reply(char, opt) {
    if (S.queued && S.queued.goto) return;
    flushQueued(); // resposta anterior ainda a caminho
    sfxClick();
    delete S.pending[char];
    const mood = replay ? "" : moodText(opt.aff, { [char]: opt.bond });
    S.threads[char].push({ from: "me", text: fmt(opt.text), mood });
    if (!replay && opt.goto) adjustBond(char, 1, 5);
    if (!replay && opt.bond) adjustBond(char, ...opt.bond);
    addAff(opt.aff);
    if (opt.flag) S.flags[opt.flag] = true;
    // Um convite aceito cancela os outros convites da mesma noite
    if (opt.goto) for (const [k, opts] of Object.entries(S.pending)) if (opts.some((o) => o.goto)) delete S.pending[k];
    if (!replay) collectDiscoveries(S);
    S.queued = { char, answer: opt.answer, goto: opt.goto };
    updateBadge(); renderPhone(); autosave();
    replyTimer = setTimeout(() => {
      deliverAnswer(); autosave();
      if (S.queued.goto) replyTimer = setTimeout(flushQueued, 900);
      else flushQueued();
    }, 650);
  }

  function deliverAnswer() {
    const q = S.queued;
    if (!q.answer) return;
    S.threads[q.char].push({ from: q.char, text: fmt(q.answer) });
    q.answer = null;
    sfxNotify(); renderPhone();
  }

  // Conclui na hora a resposta que estava a caminho (também ao carregar um save feito nesse instante)
  function flushQueued() {
    clearTimeout(replyTimer);
    const q = S.queued;
    if (!q) return;
    deliverAnswer();
    S.queued = null;
    if (q.goto) { closePhone(); goto(q.goto); }
    else if (SCRIPT[S.node].wait) checkWaitDone();
  }

  /* ---------- Celular ---------- */
  const phone = { screen: "home", chat: null, contact: null, tab: "photos", view: null };
  const phoneIsOpen = () => !game.classList.contains("phone-closed");
  function openPhone() {
    if (!phoneIsOpen()) $("toast").classList.add("hidden"); // o aviso cobriria o topo do celular
    game.classList.remove("phone-closed"); renderPhone();
  }
  function closePhone() { game.classList.add("phone-closed"); }
  function togglePhone() { sfxClick(); phoneIsOpen() ? closePhone() : openPhone(); }

  const TITLES = { map: "Mapa do retiro", home: "Início", messages: "Mensagens", chat: "", gallery: "Galeria", viewer: "Foto", contacts: "Contatos", contact: "", settings: "Configurações" };
  const PARENT = { map: "home", messages: "home", chat: "messages", gallery: "home", viewer: "gallery", contacts: "home", contact: "contacts", settings: "home" };

  function phoneGo(screen, arg) {
    phone.screen = screen;
    $("phoneScreen").scrollTop = 0;
    if (screen === "chat") { phone.chat = arg; delete S.unread[arg]; updateBadge(); }
    if (screen === "contact") phone.contact = arg;
    if (screen === "viewer") phone.view = arg;
    renderPhone();
  }

  // Mensagens não lidas, mais as conversas já lidas que ainda esperam resposta
  const badgeCount = () => Object.values(S.unread).reduce((a, b) => a + b, 0) + Object.keys(S.pending).filter((k) => !S.unread[k]).length;

  // Relógio do celular segue a hora da história
  function storyClock() {
    const m = /(\d{1,2})h(\d{2})?/.exec(S.time);
    if (m) return `${m[1].padStart(2, "0")}:${m[2] || "00"}`;
    return { "Chegada · Tarde": "15:40", "Chegada · Fim de tarde": "16:30", "Chegada · Pôr do sol": "17:48", "Chegada · Noite": "20:30", "Chegada · Meia-noite": "00:00" }[S.time] || "23:59";
  }

  // Som ambiente e música do nó atual
  function playScene() {
    const h = +storyClock().slice(0, 2);
    Ambience.scene(SCRIPT[S.node].bg, h >= 19 || h < 5, S.music);
  }

  function updateBadge() {
    const n = badgeCount();
    const b = $("phoneBadge");
    b.textContent = n; b.classList.toggle("hidden", !n);
    return n;
  }

  const img = (src, cls = "") => `<img class="${cls}" src="${src}" alt="" onerror="this.remove()">`;
  const avatar = (k) => `<div class="avatar" style="--c:${CHARACTERS[k].color}">${CHARACTERS[k].initial}${CHARACTERS[k].hidden ? "" : img(ART.avatar(k))}</div>`;
  const photoTile = (id, cls = "") => { const p = PHOTOS[id]; return `<div class="ph ${cls}" style="background:${p.grad}" data-photo="${id}">${p.icon}${img(ART.photo(id), "art")}<div class="ph-cap">${esc(p.title)}</div></div>`; };
  const collectionKey = "campTemptation.collection";
  const collection = new Set(JSON.parse(storage.getItem(collectionKey) || "[]"));

  // O que muda as falas de uma cena. Fica guardado por cena, para a Galeria
  // repetir a partida em que ela foi vivida e não a partida atual.
  const memoryKey = "campTemptation.sceneMemory";
  const sceneMemory = JSON.parse(storage.getItem(memoryKey) || "{}");
  const sceneContext = ({ name, flags, aff, bonds }) =>
    JSON.parse(JSON.stringify({ name, flags, aff, bonds: bonds || newState().bonds }));

  function collectDiscoveries(state) {
    const before = collection.size;
    for (const id of state.photos) if (PHOTOS[id]) collection.add(id);
    for (const sc of SCENES) {
      // Saves antigos marcavam a noite do Dia 1 já na entrada
      const entering = ["d1n_" + sc.char + "_1", "d1n_" + sc.char + "_2"].includes(state.node);
      if (!state.flags[sc.req] || (sc.req.startsWith("seen_d1_") && entering)) continue;
      collection.add(sc.id);
      if (sc.adult) continue;
      const start = state.sceneStart?.id === sc.id ? state.sceneStart.context : null;
      const finishing = start && SCRIPT[state.node]?.endScene;
      if (finishing || !sceneMemory[sc.id]) {
        sceneMemory[sc.id] = start || sceneContext(state);
        storage.setItem(memoryKey, JSON.stringify(sceneMemory));
      }
    }
    if (collection.size !== before) storage.setItem(collectionKey, JSON.stringify([...collection]));
  }

  function sceneUnlocked(sc) {
    return collection.has(sc.id) && (!sc.adult || $("ageCheck").checked);
  }

  const adultDialog = $("adultScene");
  function openAdultScene(sc) {
    let frame = 1;
    function display(index) {
      if (index < 1 || index > sc.frames) return;
      frame = index;
      const suffix = frame === 1 ? "" : "_" + frame;
      $("adultFrame").src = "assets/cg/" + sc.id + suffix + ".png";
      $("adultFrame").alt = sc.title;
      $("adultCount").textContent = CHARACTERS[sc.char].name + " · " + frame + "/" + sc.frames;
      $("adultPrev").disabled = frame === 1;
      $("adultNext").disabled = frame === sc.frames;
      $("adultPrev").hidden = $("adultNext").hidden = sc.frames === 1;
    }
    $("adultPrev").onclick = () => display(frame - 1);
    $("adultNext").onclick = () => display(frame + 1);
    adultDialog.onkeydown = e => {
      e.stopPropagation();
      if (e.key === "ArrowRight") display(frame + 1);
      if (e.key === "ArrowLeft") display(frame - 1);
    };
    display(1);
    adultDialog.showModal();
  }
  $("adultClose").onclick = () => adultDialog.close();
  adultDialog.onclose = () => {
    if (!adultDialog.open) $("adultFrame").removeAttribute("src");
  };

  // Os pontos são ilustrativos. As rotas e os requisitos vêm do roteiro.
  const excursions = {
    d1_afternoon: [
      ["val", "Escalada", 19, 34], ["luna", "Lago", 52, 85],
      ["isa", "Arquivo", 41, 44], ["mar", "Bar", 73, 58],
      ["hel", "Adega", 45, 61], ["cam", "Cerca norte", 52, 22]
    ],
    d1_walk: [
      ["val", "Trilha"], ["luna", "Chalé"], ["isa", "Escritório"],
      ["mar", "Bar"], ["hel", "Varanda"], ["cam", "Ronda"], [null, "Voltar sozinho"]
    ],
    d2_afternoon: [
      ["val", "Crista", 19, 34], ["luna", "Laboratório", 28, 66],
      ["isa", "Arquivo", 41, 44], ["mar", "Bar", 73, 58],
      ["hel", "Adega", 45, 61], ["cam", "Cerca norte", 52, 22]
    ],
    d2_walk: [
      ["val", "Mirante"], ["luna", "Figueira"], ["isa", "Escritório"],
      ["mar", "Bar"], ["hel", "Varanda"], ["cam", "Píer"], [null, "Voltar sozinho"]
    ]
  };
  const isWalk = (id) => /^d\d_walk$/.test(id);
  // Tarde livre -> flag da noite anterior (o ciúme compara as duas)
  const lastNight = { d1_afternoon: "seen_night_", d2_afternoon: "seen_d1_" };
  function canTravel(i) {
    const node = SCRIPT[S.node];
    return !replay && !typing && !S.queued?.goto && excursions[S.node]?.[i]
      && node.choices[i] && test(node.choices[i].if);
  }
  function mapView() {
    const night = isWalk(S.node);
    const day = S.node.startsWith("d2") ? 2 : 1, visits = `d${day}_afternoon`;
    const stops = excursions[S.node] || excursions[visits];
    const selected = phone.pin ?? Math.max(0, stops.findIndex((_, i) => canTravel(i)));
    const [who, place] = stops[selected];
    const available = canTravel(selected);
    const prompt = replay ? "Revisita em andamento" : !excursions[S.node] ? `Visitas às 13h do Dia ${day}` :
      typing ? "Aguarde o fim da fala" : night ? "Escolha sua companhia" : "Uma visita nesta tarde";
    const markers = stops.map(([id, name, x, y], i) =>
      `<button class="pin" data-pin="${i}" aria-pressed="${selected === i}"
        aria-label="${name}${id ? ' · '+CHARACTERS[id].name : ''}"
        style="${night ? '' : 'left:'+x+'%;top:'+y+'%'}">
        ${id ? '<img alt="" src="'+ART.avatar(id)+'">' : '↗'}
        ${night ? (id ? CHARACTERS[id].name : name) : ''}</button>`).join("");
    return `<div class="atlas"><small>${prompt}</small>
      <div class="${night ? 'companions' : 'grounds'}">${markers}</div>
      <strong>${place}${who ? " · "+CHARACTERS[who].name : ""}</strong>
      <p>${available ? esc(SCRIPT[S.node].choices[selected].text) :
        night ? "A companhia depende das suas escolhas, da afinidade e do ciúme." : esc(SCRIPT[visits].choices[selected].text)}</p>
      <button class="btn" data-travel="${selected}" ${available ? "" : "disabled"}>
        ${available ? (night ? "Confirmar volta" : "Visitar agora") : "Indisponível agora"}</button>
      <button class="resume" data-resume="1">Voltar à história</button></div>`;
  }

  function renderPhone() {
    const scr = $("phoneScreen");
    const s = phone.screen;
    $("phoneBack").classList.toggle("hidden", s === "home");
    $("phoneTitle").textContent = s === "chat" ? CHARACTERS[phone.chat].full : s === "contact" ? CHARACTERS[phone.contact].name : TITLES[s];
    $("clock").textContent = storyClock();
    let h = "";

    if (s === "home") {
      const unreadMsgs = badgeCount();
      const apps = [
        ["messages", "💬", "Mensagens", unreadMsgs],
        ["gallery", "🖼️", "Galeria", 0],
        ["contacts", "👥", "Contatos", 0],
        ["settings", "⚙️", "Configurações", 0]
      ];
      h = `<div class="home-greet">Retiro Pinheiro Alto · ${esc(S.time || "")}</div><div class="apps">` +
        apps.map(([id, ico, lbl, n]) => `<button class="app" data-go="${id}"><span class="ico">${ico}</span>${lbl}${n ? `<span class="badge">${n}</span>` : ""}</button>`).join("") + `</div>`;
    }

    if (s === "home") h = `<button class="map-card" data-go="map">Mapa do retiro
      <small>${!replay && excursions[S.node] ? "Escolher destino  →" : "Explorar Pinheiro Alto  →"}</small></button>` + h;
    if (s === "map") h = mapView();
    if (s === "messages") {
      const ks = Object.keys(S.threads);
      if (!ks.length) h = `<p style="opacity:.6;padding:10px">Nenhuma conversa ainda.</p>`;
      ks.forEach((k) => {
        const last = S.threads[k][S.threads[k].length - 1];
        const hasNew = S.unread[k] || S.pending[k];
        h += `<div class="list-item" data-chat="${k}">${avatar(k)}<div class="li-body"><div class="li-name">${CHARACTERS[k].full}</div>
          <div class="li-sub">${last.from === "me" ? "Você: " : ""}${last.photo ? "📷 " : ""}${esc(last.text)}</div></div>${hasNew ? '<div class="dot"></div>' : ""}</div>`;
      });
    }

    if (s === "chat") {
      const k = phone.chat;
      h = `<div class="chat">` + (S.threads[k] || []).map((m) =>
        `<div class="bubble ${m.from === "me" ? "me" : "them"}">${m.photo ? photoTile(m.photo, "thumb") : ""}${esc(m.text)}</div>${m.mood && settings.mood ? `<small class="mood-note">${esc(m.mood)}</small>` : ""}`).join("") + `</div>`;
      if (S.pending[k] && replay) h += `<p class="replay-note">Termine de rever a cena para responder.</p>`;
      else if (S.pending[k]) h += `<div class="replies">` + S.pending[k].map((o, i) => `<button data-reply="${i}">${esc(fmt(o.text))}</button>`).join("") + `</div>`;
    }

    if (s === "gallery") {
      const photos = [...collection].filter(id => PHOTOS[id]);
      const tabs = [
        ["photos", "Fotos", photos.length, Object.keys(PHOTOS).length],
        ["scenes", "Cenas", SCENES.filter(sceneUnlocked).length, SCENES.length]
      ];
      h = '<div class="tabs">' + tabs.map(([id, label, count, total]) =>
        `<button data-tab="${id}" aria-pressed="${phone.tab === id}" class="${phone.tab === id ? "on" : ""}">${label} <small>${count}/${total}</small></button>`
      ).join("") + "</div>";
      if (phone.tab === "photos") {
        h += photos.length ? `<div class="grid">${photos.map(id => photoTile(id, "thumb")).join("")}</div>` :
          '<p class="album-empty">As fotos das conversas ficam guardadas aqui entre partidas.</p>';
      } else {
        const scenes = [...SCENES].sort((a,b) => Number(sceneUnlocked(b)) - Number(sceneUnlocked(a)) || Number(a.adult) - Number(b.adult));
        h += scenes.map(sc => {
          const ok = sceneUnlocked(sc);
          const name = CHARACTERS[sc.char].name;
          const title = sc.adult ? name : sc.title;
          const day = /^seen_d(\d)_/.exec(sc.req)?.[1];
          const hint = day ? `Conclua a noite do Dia ${day} com ${name}.` : "Encontre " + name + " na noite da chegada.";
          const art = sc.adult ? avatar(sc.char) : ok ? `<img src="${ART.cg(sc.id)}" alt="" onerror="this.replaceWith('◇')">` : "◇";
          return `<div class="scene ${ok ? "" : "locked"}">
            <div class="thumbcg">${art}</div>
            <div><div class="st">${esc(title)}${sc.adult ? ' <span class="tag18">+18</span>' : ""}</div>
            ${ok ? `<button data-scene="${sc.id}">${sc.adult ? "Abrir +18" : "▶ Rever"}</button>` : `<div class="sr">${hint}</div>`}
            </div></div>`;
        }).join("");
      }
    }

    if (s === "viewer") {
      const p = PHOTOS[phone.view];
      h = `<div class="viewer">${photoTile(phone.view)}<p>De: ${CHARACTERS[p.char].full}</p></div>`;
    }

    if (s === "contacts") {
      Object.keys(CHARACTERS).filter((k) => !CHARACTERS[k].hidden).forEach((k) => {
        const c = CHARACTERS[k], v = S.aff[k];
        h += `<div class="list-item" data-contact="${k}">${avatar(k)}<div class="li-body"><div class="li-name">${c.full}</div>
          <div class="bar" style="--c:${c.color}"><div style="width:${v}%"></div></div><div class="lvl"><span>${level(v).label}</span><span>${v}/100</span></div></div></div>`;
      });
    }

    if (s === "contact") {
      const k = phone.contact, c = CHARACTERS[k], v = S.aff[k], nl = nextLevel(v);
      const meters = [["trust","Confiança","#80d9ca"],["attraction","Atração","#ff9da7"],["jealousy","Ciúmes","#ffc17e"]].map(([key,label,color]) => {
        const value = S.bonds[k][key];
        return `<div class="lvl"><span>${label}</span><span>${value}/100</span></div><div class="bar" style="--c:${color}"><div style="width:${value}%"></div></div>`;
      }).join("");
      h = `<div class="contact-card" style="--c:${c.color}">${avatar(k)}<h3>${c.full}</h3><div class="role">${c.age} anos · ${c.role}</div>
        <div class="bar"><div style="width:${v}%"></div></div><div class="lvl"><span>${level(v).label} (${v})</span><span>${nl ? `Próximo: ${nl.label} em ${nl.min}${nl.day ? ` (a partir do Dia ${nl.day})` : ""}` : "Máximo"}</span></div>
        <div class="bonds">${meters}<p>Confiança e atração abrem escolhas novas. Ciúme alto pode fechar outras.</p></div>
        <div class="facts"><p>${c.bio}</p><p style="margin-top:8px"><b>Gosta:</b> ${c.likes}</p><p><b>Não gosta:</b> ${c.dislikes}</p></div></div>`;
    }

    if (s === "settings") {
      const slots = [1, 2, 3].map((n) => {
        const raw = storage.getItem(SAVE_KEY + n);
        const info = raw ? JSON.parse(raw) : null;
        return `<div class="slot"><div class="si"><b>Slot ${n}</b><br>${info ? `${esc(info.state.time || "")} · ${new Date(info.at).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}` : "Vazio"}</div>
          <button data-save="${n}">Salvar</button><button data-load="${n}" ${info ? "" : "disabled"}>Carregar</button></div>`;
      }).join("");
      const seg = (key, opts) => `<div class="seg">${opts.map(([v, l]) => `<button data-set="${key}" data-val="${v}" class="${String(settings[key]) === String(v) ? "on" : ""}">${l}</button>`).join("")}</div>`;
      h = `<div class="set-row"><label>Volume <span>${settings.volume}%</span></label><input type="range" min="0" max="100" value="${settings.volume}" data-range="volume"></div>
        <div class="set-row"><label>Ambiente e música <span>${settings.ambient}%</span></label><input type="range" min="0" max="100" value="${settings.ambient}" data-range="ambient"></div>
        <div class="set-row"><label>Velocidade do texto <span>${settings.speed >= 100 ? "Instantâneo" : settings.speed}</span></label><input type="range" min="5" max="100" value="${settings.speed}" data-range="speed"></div>
        <div class="set-row"><label>Opacidade da caixa de diálogo <span>${settings.dlgAlpha}%</span></label><input type="range" min="30" max="100" value="${settings.dlgAlpha}" data-range="dlgAlpha"></div>
        <div class="set-row"><label>Som de digitação</label>${seg("sfx", [[true, "Ligado"], [false, "Desligado"]])}</div>
        <div class="set-row"><label>Aviso de reação às escolhas</label>${seg("mood", [[true, "Ligado"], [false, "Desligado"]])}</div>
        <div class="set-row"><label>Lado do celular</label>${seg("side", [["left", "Esquerda"], ["right", "Direita"]])}</div>
        <div class="set-row"><label>Salvar / carregar</label>${slots}</div>
        <button class="danger" data-title="1">Voltar à tela inicial</button>`;
    }

    scr.innerHTML = h;
    if (s === "chat") scr.scrollTop = scr.scrollHeight;
  }

  // Cliques dentro do celular (delegação)
  $("phoneScreen").addEventListener("click", (e) => {
    const t = e.target.closest("[data-pin],[data-travel],[data-resume],[data-go],[data-chat],[data-reply],[data-tab],[data-photo],[data-scene],[data-contact],[data-save],[data-load],[data-set],[data-title]");
    if (!t) return;
    const d = t.dataset;
    if (d.pin !== undefined) { phone.pin = +d.pin; renderPhone(); }
    else if (d.resume) closePhone();
    else if (d.travel !== undefined) {
      const i = +d.travel;
      if (!canTravel(i)) return;
      closePhone();
      phone.screen = "home";
      choose(SCRIPT[S.node].choices[i]);
    }
    else if (d.go) { sfxClick(); phoneGo(d.go); }
    else if (d.chat) { sfxClick(); phoneGo("chat", d.chat); }
    else if (d.reply !== undefined) reply(phone.chat, S.pending[phone.chat][+d.reply]);
    else if (d.tab) { phone.tab = d.tab; $("phoneScreen").scrollTop = 0; renderPhone(); }
    else if (d.photo) { sfxClick(); phoneGo("viewer", d.photo); }
    else if (d.scene) startReplay(SCENES.find((x) => x.id === d.scene));
    else if (d.contact) { sfxClick(); phoneGo("contact", d.contact); }
    else if (d.save) { saveSlot(d.save); }
    else if (d.load) { loadSlot(d.load); }
    else if (d.set) { settings[d.set] = d.val === "true" ? true : d.val === "false" ? false : d.val; applySettings(); renderPhone(); }
    else if (d.title) showTitle();
  });
  $("phoneScreen").addEventListener("input", (e) => {
    const k = e.target.dataset.range;
    if (!k) return;
    settings[k] = +e.target.value; applySettings();
    if (k === "volume" || k === "ambient") playScene();
    e.target.previousElementSibling.querySelector("span").textContent =
      k === "speed" ? (settings.speed >= 100 ? "Instantâneo" : settings.speed) : settings[k] + "%";
  });
  $("phoneScreen").addEventListener("change", (e) => { if (e.target.dataset.range === "volume") beep(660, 0.1); });

  $("phoneBack").onclick = () => { sfxClick(); phoneGo(PARENT[phone.screen] || "home"); };
  $("phoneHome").onclick = () => { sfxClick(); phoneGo("home"); };
  $("phoneMin").onclick = togglePhone;
  $("phoneToggle").onclick = togglePhone;

  function applySettings() {
    game.classList.toggle("phone-left", settings.side === "left");
    game.classList.toggle("phone-right", settings.side !== "left");
    game.style.setProperty("--dlg-alpha", settings.dlgAlpha / 100);
    Ambience.setLevel(1.4 * settings.volume * settings.ambient / 10000);
    saveSettings();
  }

  /* ---------- Revisitar cena (Galeria) ---------- */
  function startReplay(sc) {
    if (!sc || !sceneUnlocked(sc)) return;
    if (sc.adult) return openAdultScene(sc);
    sfxClick();
    clearTimeout(replyTimer);
    // Trocar de cena no meio de uma revisita mantém o progresso original guardado
    if (replay) S = JSON.parse(replay.snapshot);
    replay = { snapshot: JSON.stringify(S), scene: sc };
    // Sem registro da partida original, usa as falas neutras
    const { flags, aff, bonds } = newState();
    Object.assign(S, { name: S.name, flags, aff, bonds }, structuredClone(sceneMemory[sc.id] || {}));
    S.queued = null;
    S.music = null;
    closePhone();
    toast(CHARACTERS[sc.char], `Revendo: ${sc.title}`);
    goto(sc.start);
  }
  function endReplay() {
    S = JSON.parse(replay.snapshot);
    replay = null;
    goto(S.node, true);
    updateBadge();
    if (S.queued) return flushQueued();
    openPhone(); phone.tab = "scenes"; phoneGo("gallery");
  }

  /* ---------- Salvar / carregar ---------- */
  function autosave() { if (!replay) storage.setItem(SAVE_KEY + "auto", JSON.stringify({ at: Date.now(), state: S })); }
  function saveSlot(n) {
    const st = replay ? JSON.parse(replay.snapshot) : S;
    storage.setItem(SAVE_KEY + n, JSON.stringify({ at: Date.now(), state: st }));
    sfxNotify(); toast(null, `Jogo salvo no slot ${n}.`); renderPhone();
  }
  function loadSlot(n) {
    const raw = storage.getItem(SAVE_KEY + n);
    if (!raw) return;
    const loaded = JSON.parse(raw).state;
    // Saves antigos marcavam o encontro já na entrada.
    const night = /^d1n_(val|luna|isa|mar|hel|cam)_[12]$/.exec(loaded.node);
    if (night) delete loaded.flags["seen_d1_" + night[1]];
    S = Object.assign(newState(), loaded);
    S.aff = Object.assign(newState().aff, loaded.aff); // saves antigos não têm personagens novas
    clearTimeout(replyTimer);
    replay = null; hideTitle(); updateBadge();
    goto(S.node, true);
    flushQueued();
    toast(null, n === "auto" ? "Progresso retomado." : `Slot ${n} carregado.`);
    renderPhone();
  }

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function toast(char, text) {
    const t = $("toast");
    t.innerHTML = (char ? `<div class="avatar" style="--c:${char.color};width:28px;height:28px;font-size:13px">${char.initial}${char.hidden ? "" : img(ART.avatar(Object.keys(CHARACTERS).find((x) => CHARACTERS[x] === char)))}</div>` : "") +
      `<div>${char ? `<b>${esc(char.name)}</b><br>` : ""}${esc(text)}</div>`;
    t.classList.remove("hidden"); t.style.animation = "none"; void t.offsetWidth; t.style.animation = "";
    t.onclick = () => { t.classList.add("hidden"); if (char) { openPhone(); const k = Object.keys(CHARACTERS).find((x) => CHARACTERS[x] === char); if (S.threads[k]) phoneGo("chat", k); } };
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add("hidden"), 3200);
  }

  /* ---------- Tela de título ---------- */
  function showTitle() {
    clearInterval(typing); typing = null; replay = null; clearTimeout(replyTimer);
    clearTimeout(toastTimer);
    $("toast").classList.add("hidden");
    showMood("");
    $("toast").onclick = null;
    closePhone();
    phone.screen = "home";
    phone.tab = "photos";
    $("phoneScreen").scrollTop = 0;
    Ambience.scene(null);
    $("title").classList.remove("hidden");
    updateTitleButtons();
  }
  function hideTitle() { $("title").classList.add("hidden"); }
  function autosaved() {
    try { return JSON.parse(storage.getItem(SAVE_KEY + "auto"))?.state || null; } catch (e) { return null; }
  }
  // Sem a caixa marcada os botões ficam apagados, mas o clique explica o que falta
  function updateTitleButtons() {
    const save = autosaved(), locked = !$("ageCheck").checked;
    $("btnNew").classList.toggle("locked", locked);
    $("btnContinue").classList.toggle("locked", locked);
    $("btnContinue").disabled = !save;
    $("btnContinue").textContent = save?.time ? `Continuar · ${save.time}` : "Continuar";
    $("btnNew").firstChild.textContent = "Novo jogo ";
    confirmNew = false;
    $("titleHint").textContent = "";
  }
  let confirmNew = false;
  function ageOk() {
    if ($("ageCheck").checked) return true;
    $("titleHint").textContent = "Marque a caixa acima para entrar.";
    $("ageCheck").focus();
    return false;
  }
  $("ageCheck").onchange = updateTitleButtons;
  // Ao recarregar a página, o navegador pode restaurar a caixa marcada sem avisar
  window.addEventListener("pageshow", updateTitleButtons);
  $("btnNew").onclick = () => {
    if (!ageOk()) return;
    if (autosaved() && !confirmNew) {
      confirmNew = true;
      $("btnNew").firstChild.textContent = "Começar do zero mesmo assim ";
      $("titleHint").textContent = "Isso substitui o progresso automático. Os slots salvos e a Galeria continuam.";
      return;
    }
    S = newState(); replay = null; hideTitle(); updateBadge();
    phone.screen = "home"; phone.tab = "photos"; game.classList.add("phone-closed");
    goto("start");
  };
  $("btnContinue").onclick = () => { if (ageOk()) loadSlot("auto"); };

  /* ---------- Entrada ---------- */
  $("dialogue").addEventListener("click", (e) => { if (!e.target.closest("#nameInput")) advance(); });
  $("stage").addEventListener("click", advance);
  $("nameOk").onclick = confirmName;
  $("nameField").addEventListener("keydown", (e) => { if (e.key === "Enter") confirmName(); e.stopPropagation(); });
  document.addEventListener("keydown", (e) => {
    if (!$("title").classList.contains("hidden")) return;
    if (e.target.tagName === "INPUT") return;
    if (e.key === "c" || e.key === "C") return togglePhone();
    if (phoneIsOpen() && phone.screen === "map" && e.key !== "Escape") return;
    if (e.key === " " || e.key === "Enter") {
      // Quem navega com Tab aciona o botão em foco; fora das escolhas e do celular, a tecla avança a fala
      if (e.target.closest(phoneIsOpen() ? "#choices, #phone" : "#choices")) return;
      e.preventDefault(); return advance();
    }
    if (/^[1-9]$/.test(e.key)) { const b = $("choices").querySelectorAll("button:not(.map-link)")[+e.key - 1]; if (b) b.click(); }
    if (e.key === "Escape" && phoneIsOpen() && phone.screen !== "home") phoneGo(PARENT[phone.screen] || "home");
  });

  for (const slot of ["auto", 1, 2, 3]) {
    try {
      const save = JSON.parse(storage.getItem(SAVE_KEY + slot));
      if (save?.state) collectDiscoveries(Object.assign(newState(), save.state));
    } catch (error) {
      console.warn("Falha ao ler a coleção do slot", slot, error);
    }
  }
  applySettings();
  renderPhone();
  showTitle();
})();
