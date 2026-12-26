// Tema do 15 Browser: um texto "c1=fa1f3d&c2=ff7a45&..." igual ao do celular. Valores estranhos são descartados.
const HEX = /^[0-9a-fA-F]{6}$/;
const CHAVES = ["c1", "c2", "bg", "sup", "campo", "su", "tx", "br", "fu", "fo", "an", "base", "ti", "pk", "dim", "tr", "lz", "lc", "ed", "tv"];
/** Cores do visual de fábrica antigo (Noite com neon ciano e lilás). Tema salvo assim e sem "tv" passa para a Brasa uma vez. */
const CORES_ANTIGAS = { c1: "22d3ee", c2: "a78bfa", bg: "070b14" };
const CORES_DA_BASE = ["c1", "c2", "bg", "sup", "campo", "su", "tx", "base", "lc", "br"];
const PADRAO = { c1: "fa1f3d", c2: "ff7a45", bg: "0b0a0e", sup: "16131b", campo: "1f1a24", su: "a39dab", tx: "f5f3f7", br: "45", fu: "marca", fo: "futurista", an: "1", base: "brasa", ti: "marca", pk: "linha", dim: "35", tr: "30", lz: "padrao", lc: "fa1f3d", ed: "gaming", tv: "2" };
const em = (lista) => (v) => lista.includes(v);
const VALIDOS = {
  c1: (v) => HEX.test(v), c2: (v) => HEX.test(v), bg: (v) => HEX.test(v), sup: (v) => HEX.test(v), campo: (v) => HEX.test(v), su: (v) => HEX.test(v), tx: (v) => HEX.test(v),
  br: (v) => /^\d{1,3}$/.test(v), dim: (v) => /^\d{1,3}$/.test(v), tr: (v) => /^\d{1,3}$/.test(v),
  ed: em(["gaming", "pro"]), tv: (v) => v === "2", lc: (v) => HEX.test(v), lz: em(["padrao", "rgb", "branca", "cor"]),
  fu: em(["marca", "aurora", "grade", "circuito", "pontos", "liso"]), fo: em(["futurista", "redondo"]), an: em(["0", "1"]),
  base: em(["brasa", "noite", "carvao", "vinho", "floresta", "grafite", "claro"]), ti: em(["marca", "neon", "mono"]), pk: em(["linha", "fino", "grossa", "duo", "aurora", "cor", "neon", "reto", "sombra"]),
};

/** Lê o texto e devolve o tema completo (o que faltar ou vier errado fica no padrão). */
function normalizar(texto) {
  const lido = {};
  for (const par of String(texto || "").split("&")) {
    const i = par.indexOf("=");
    if (i <= 0) continue;
    const k = par.slice(0, i), v = par.slice(i + 1);
    if (CHAVES.includes(k) && VALIDOS[k](v)) lido[k] = v;
  }
  // visual de fábrica antigo, salvo antes da Brasa: passa para as cores novas (só uma vez; depois o tema já leva tv=2)
  if (!lido.tv && Object.keys(CORES_ANTIGAS).every((k) => lido[k] === CORES_ANTIGAS[k])) for (const k of CORES_DA_BASE) delete lido[k];
  const m = { ...PADRAO, ...lido, tv: "2" };
  return CHAVES.map((k) => `${k}=${m[k]}`).join("&");
}

/** Cores e estilo de cada edição. Escolher uma edição aplica tudo isto (depois a pessoa ajusta o que quiser). */
const EDICOES = {
  gaming: { c1: "fa1f3d", c2: "ff7a45", bg: "0b0a0e", sup: "16131b", campo: "1f1a24", su: "a39dab", tx: "f5f3f7", br: "45", fu: "marca", fo: "futurista", an: "1", base: "brasa", ti: "marca", pk: "linha", tr: "30", lz: "padrao", lc: "fa1f3d", ed: "gaming" },
  pro: { c1: "5b9dff", c2: "4a7fd6", bg: "0f1115", sup: "171a21", campo: "20242d", su: "9aa3b2", tx: "ffffff", br: "0", fu: "marca", fo: "redondo", an: "0", base: "grafite", ti: "mono", pk: "fino", tr: "20", lz: "branca", lc: "5b9dff", ed: "pro" },
};

/** Troca de edição: aplica o visual dela por cima do tema atual (a foto de fundo e o brilho de escurecer ficam como estão). */
function aplicarEdicao(texto, ed) {
  const base = doTexto(texto);
  const preset = EDICOES[ed] || EDICOES.gaming;
  return normalizar(Object.entries({ ...base, ...preset }).map(([k, v]) => `${k}=${v}`).join("&"));
}

const doTexto = (texto) => Object.fromEntries(normalizar(texto).split("&").map((p) => p.split("=")));

module.exports = { normalizar, doTexto, aplicarEdicao, EDICOES, PADRAO, CHAVES };
