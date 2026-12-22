/* =========================================================
   Camp Temptation — som ambiente e música
   Tudo é gerado por código, sem arquivos de áudio. Cada som é
   um trecho curto que se repete sem emenda audível.
     fire      fogueira        lake   água do lago
     forest    mata de dia     night  grilos e vento à noite
     suspense  música de suspense
   O cenário escolhe o ambiente (AMBIENCE). A música é ligada no
   roteiro com o campo music: "suspense" e desligada com music: null.
   ========================================================= */
const SOUNDS = (() => {
  // Aleatório com semente: o som sai igual em toda partida
  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const TAU = Math.PI * 2;

  // Ruído filtrado (passa-baixa em 'low', passa-alta em 'high') que emenda no próprio começo
  function noise(sr, n, r, low, high = 0) {
    const fade = Math.floor(sr * 1), raw = new Float32Array(n + fade), out = new Float32Array(n);
    const a = 1 - Math.exp(-TAU * low / sr), b = high ? 1 - Math.exp(-TAU * high / sr) : 0;
    let l1 = 0, l2 = 0, h = 0, sum = 0;
    for (let i = -sr; i < raw.length; i++) { // 1 s de aquecimento dos filtros
      l1 += a * (r() * 2 - 1 - l1); l2 += a * (l1 - l2);
      h += b * (l2 - h);
      if (i >= 0) raw[i] = l2 - h;
    }
    for (let i = 0; i < n; i++) {
      const k = i / fade;
      out[i] = i < fade ? raw[i] * Math.sqrt(k) + raw[n + i] * Math.sqrt(1 - k) : raw[i];
      sum += out[i] * out[i];
    }
    const g = 1 / Math.sqrt(sum / n);
    for (let i = 0; i < n; i++) out[i] *= g;
    return out;
  }
  // Soma um evento curto; o que passa do fim volta para o começo
  function add(ch, at, len, f) {
    for (let i = 0; i < len; i++) ch[(at + i) % ch.length] += f(i);
  }
  const stereo = (sr, secs) => [new Float32Array(sr * secs), new Float32Array(sr * secs)];
  const swell = (i, n, cycles, phase = 0) => 0.5 + 0.5 * Math.sin(TAU * (cycles * i / n + phase));

  const make = {
    fire(sr) {
      const out = stereo(sr, 12), n = out[0].length, r = rng(11);
      out.forEach((ch, c) => {
        const low = noise(sr, n, r, 180), hiss = noise(sr, n, r, 4000, 900);
        for (let i = 0; i < n; i++) ch[i] = low[i] * 0.05 * (0.7 + 0.3 * swell(i, n, 5, c / 4)) + hiss[i] * 0.008;
      });
      for (let k = 0; k < 130; k++) { // estalos
        const at = Math.floor(r() * n), big = r() < 0.12, amp = big ? 0.25 + r() * 0.2 : 0.03 + r() * 0.1;
        const d = sr * (big ? 0.012 : 0.004), pan = r();
        const burst = Float32Array.from({ length: Math.floor(d * 6) }, (_, i) => (r() * 2 - 1) * Math.exp(-i / d));
        out.forEach((ch, c) => add(ch, at, burst.length, (i) => burst[i] * amp * (c ? pan : 1 - pan)));
      }
      return out;
    },
    lake(sr) {
      const out = stereo(sr, 14), n = out[0].length, r = rng(22);
      out.forEach((ch, c) => {
        const wave = noise(sr, n, r, 700, 120), foam = noise(sr, n, r, 2600, 700);
        for (let i = 0; i < n; i++) {
          const s = swell(i, n, 3, c * 0.12), t = swell(i, n, 5, 0.3 + c * 0.1);
          ch[i] = wave[i] * (0.02 + 0.045 * s * t) + foam[i] * 0.02 * s * s * t;
        }
      });
      for (let k = 0; k < 9; k++) { // gotas
        const at = Math.floor(r() * n), f = 500 + r() * 500, amp = 0.02 + r() * 0.03, pan = r();
        out.forEach((ch, c) => add(ch, at, Math.floor(sr * 0.12), (i) => Math.sin(TAU * f * (1 + i / sr * 4) * i / sr) * Math.exp(-i / (sr * 0.025)) * Math.min(1, i / 40) * amp * (c ? pan : 1 - pan)));
      }
      return out;
    },
    forest(sr) {
      const out = stereo(sr, 18), n = out[0].length, r = rng(33);
      out.forEach((ch, c) => {
        const wind = noise(sr, n, r, 500, 90), leaves = noise(sr, n, r, 5000, 1800);
        for (let i = 0; i < n; i++) {
          const s = swell(i, n, 2, c * 0.1) * swell(i, n, 3, 0.4);
          ch[i] = wind[i] * (0.015 + 0.035 * s) + leaves[i] * (0.003 + 0.012 * s);
        }
      });
      for (let k = 0; k < 7; k++) { // pássaros: frases de 2 a 5 pios
        let at = Math.floor(r() * n);
        const base = 2300 + r() * 1800, pan = 0.15 + r() * 0.7, amp = 0.015 + r() * 0.035, dir = r() < 0.5 ? -1 : 1;
        for (let j = 0, m = 2 + Math.floor(r() * 4); j < m; j++) {
          const len = Math.floor(sr * (0.06 + r() * 0.08)), bend = dir * (300 + r() * 700);
          out.forEach((ch, c) => add(ch, at, len, (i) => Math.sin(TAU * (base + bend * i / len / 2) * i / sr) * Math.sin(Math.PI * i / len) ** 2 * amp * (c ? pan : 1 - pan)));
          at += len + Math.floor(sr * (0.05 + r() * 0.12));
        }
      }
      return out;
    },
    night(sr) {
      const out = stereo(sr, 16), n = out[0].length, r = rng(44);
      out.forEach((ch) => {
        const wind = noise(sr, n, r, 350, 60);
        for (let i = 0; i < n; i++) ch[i] = wind[i] * (0.012 + 0.02 * swell(i, n, 2));
      });
      // grilos: cada um repete um trinado de pulsos curtos no próprio ritmo
      [[4150, 20, 3, 0.2, 0.014], [4420, 16, 4, 0.8, 0.012], [3900, 25, 3, 0.55, 0.007]].forEach(([f, reps, pulses, pan, amp], q) => {
        for (let k = 0; k < reps; k++) for (let p = 0; p < pulses; p++) {
          const at = Math.floor(n * (k + q * 0.31) / reps + p * sr * 0.045), len = Math.floor(sr * 0.032);
          out.forEach((ch, c) => add(ch, at % n, len, (i) => Math.sin(TAU * f * i / sr) * Math.sin(Math.PI * i / len) ** 2 * amp * (c ? pan : 1 - pan)));
        }
      });
      return out;
    },
    suspense(sr) {
      const secs = 32, out = stereo(sr, secs), n = out[0].length, r = rng(55);
      const whole = (f) => Math.round(f * secs) / secs; // ciclos inteiros no trecho, para emendar
      // base grave em ré, com duas notas quase iguais que batem devagar
      [[36.71, 0.05], [73.42, 0.06], [73.7, 0.05], [110, 0.022]].forEach(([f, amp], q) => out.forEach((ch, c) => {
        const w = TAU * whole(f) / sr;
        for (let i = 0; i < n; i++) ch[i] += (Math.sin(w * i + c * 0.6) + 0.3 * Math.sin(2 * w * i)) * amp * (0.55 + 0.45 * swell(i, n, 2 + q, q / 5));
      }));
      // acordes longos e tensos: ré menor, depois com mi bemol, sol menor e lá com si bemol
      [[146.83, 174.61, 220], [146.83, 155.56, 233.08], [146.83, 196, 233.08], [138.59, 220, 233.08]].forEach((notes, k) => {
        const len = Math.floor(n / 4 * 1.35), at = Math.floor(n * k / 4);
        notes.forEach((f, j) => out.forEach((ch, c) => add(ch, at, len, (i) => {
          const t = i / sr, env = Math.sin(Math.PI * i / len) ** 2, vib = 0.8 * Math.sin(TAU * (4.2 + j * 0.3) * t);
          return (Math.sin(TAU * f * t + vib * 0.25 + c * j) + 0.35 * Math.sin(TAU * f * 2.003 * t) + 0.12 * Math.sin(TAU * f * 3 * t)) * env * 0.02;
        })));
      });
      // notas de sino espaçadas
      [[1.5, 587.33], [7, 622.25], [13.2, 440], [17.5, 587.33], [22.8, 466.16], [28.4, 554.37]].forEach(([t0, f]) => {
        const pan = 0.25 + r() * 0.5;
        out.forEach((ch, c) => add(ch, Math.floor(t0 * sr), Math.floor(sr * 5), (i) => {
          const t = i / sr;
          return (Math.sin(TAU * f * t) * Math.exp(-t / 1.1) + 0.4 * Math.sin(TAU * f * 2.76 * t) * Math.exp(-t / 0.35)) * Math.min(1, i / 60) * 0.035 * (c ? pan : 1 - pan) * 2;
        }));
      });
      return out;
    }
  };
  // A música só tem notas graves e médias, então uma taxa menor basta e é mais rápida de gerar
  const rate = (id) => id === "suspense" ? 11025 : 22050;
  return { make, rate };
})();

/* Ambiente de cada cenário. 'forest' vira 'night' quando já é noite na história. */
const AMBIENCE = {
  road: { forest: 0.7 }, trail: { forest: 1 }, manor: { forest: 0.7 }, wall: { forest: 0.8 },
  forest_mist: { forest: 0.8 }, stones: { forest: 0.6 }, cabin_day: { forest: 0.35 },
  lake: { lake: 1, forest: 0.3 }, dock: { lake: 0.9, night: 0.6 }, shore_night: { lake: 0.8, night: 0.7 },
  fire: { fire: 1, night: 0.4 }, bonfire: { fire: 1, night: 0.35 },
  cabin: { night: 0.45 }, cabin13: { night: 0.8 }
};

const Ambience = (() => {
  let ctx = null, master = null, level = 0;
  const buffers = {}, playing = {};

  function init() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = level; master.connect(ctx.destination);
    return true;
  }
  // Gera os sons aos poucos na tela inicial, para não travar a história depois
  const samples = {};
  const sample = (id) => samples[id] || (samples[id] = SOUNDS.make[id](SOUNDS.rate(id)));
  if (typeof document !== "undefined") Object.keys(SOUNDS.make).forEach((id, i) => setTimeout(() => sample(id), 400 + i * 300));

  function buffer(id) {
    if (!buffers[id]) {
      const [l, r] = sample(id);
      const b = ctx.createBuffer(2, l.length, SOUNDS.rate(id));
      b.getChannelData(0).set(l); b.getChannelData(1).set(r);
      buffers[id] = b;
    }
    return buffers[id];
  }
  const ramp = (param, v, secs) => param.setTargetAtTime(v, ctx.currentTime, secs / 3);

  function fadeTo(id, vol) {
    let p = playing[id];
    if (!p) {
      if (!vol) return;
      const src = ctx.createBufferSource(), gain = ctx.createGain();
      src.buffer = buffer(id); src.loop = true; gain.gain.value = 0;
      src.connect(gain).connect(master); src.start();
      p = playing[id] = { src, gain, vol: 0 };
    }
    if (p.vol === vol) return;
    p.vol = vol; ramp(p.gain.gain, vol, id === "suspense" ? 3 : 1.5);
    clearTimeout(p.stop);
    if (!vol) p.stop = setTimeout(() => { p.src.stop(); delete playing[id]; }, 5000);
  }

  // Deixa tocando só o que o cenário e a música pedem
  function scene(bg, night, music) {
    const want = {};
    if (level > 0) {
      for (const [k, v] of Object.entries(AMBIENCE[bg] || {})) want[k === "forest" && night ? "night" : k] = v;
      if (music) want[music] = 1;
    }
    if (!ctx && !Object.keys(want).length) return;
    try {
      if (!init()) return;
      if (ctx.state === "suspended" && !document.hidden) ctx.resume();
      for (const id of new Set([...Object.keys(want), ...Object.keys(playing)])) fadeTo(id, want[id] || 0);
    } catch (e) { /* áudio indisponível: o jogo segue mudo */ }
  }
  function setLevel(v) { level = v; if (ctx) ramp(master.gain, v, 0.2); }

  // Sem som com a aba em segundo plano
  if (typeof document !== "undefined") document.addEventListener("visibilitychange", () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume(); });

  return { scene, setLevel, playing: () => Object.fromEntries(Object.entries(playing).filter(([, p]) => p.vol).map(([k, p]) => [k, p.vol])), context: () => ctx };
})();
