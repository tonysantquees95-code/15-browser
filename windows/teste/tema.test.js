const test = require("node:test");
const assert = require("node:assert/strict");
const { normalizar, doTexto, PADRAO } = require("../tema");

test("texto vazio ou estranho vira o tema padrão", () => {
  assert.deepEqual(doTexto(""), PADRAO);
  assert.deepEqual(doTexto("c1=zzz&pk=xx&fu=grade&lixo=1"), { ...PADRAO, fu: "grade" });
});

test("tema válido passa e fica completo e igual nos dois aparelhos", () => {
  const t = normalizar("c1=ff2a3d&c2=b0001a&base=vinho&pk=neon&an=0");
  assert.equal(doTexto(t).c1, "ff2a3d");
  assert.equal(doTexto(t).an, "0");
  assert.equal(normalizar(t), t);
  assert.equal(t.split("&").length, 20);
});

test("luz (LED) do logo: modos e cor válidos passam, o resto volta ao padrão", () => {
  assert.equal(doTexto("lz=rgb").lz, "rgb");
  assert.equal(doTexto("lz=cor&lc=ff00aa").lc, "ff00aa");
  assert.equal(doTexto("lz=laser&lc=zzz").lz, "padrao");
  assert.equal(doTexto("lz=laser&lc=zzz").lc, "fa1f3d");
});

test("edição: padrão é gaming, valor estranho volta a gaming e a base grafite é aceita", () => {
  assert.equal(doTexto("").ed, "gaming");
  assert.equal(doTexto("ed=outra").ed, "gaming");
  assert.equal(doTexto("ed=pro&base=grafite").base, "grafite");
});

test("trocar de edição aplica o visual dela e trocar de volta restaura o gaming", () => {
  const { aplicarEdicao } = require("../tema");
  const pro = doTexto(aplicarEdicao("c1=ff2a3d&fu=grade&dim=60", "pro"));
  assert.equal(pro.ed, "pro");
  assert.equal(pro.fu, "marca");
  assert.equal(pro.fo, "redondo");
  assert.equal(pro.an, "0");
  assert.equal(pro.dim, "60", "o escurecer da foto não muda");
  assert.equal(doTexto(aplicarEdicao(normalizar("ed=pro"), "gaming")).c1, PADRAO.c1);
  assert.equal(aplicarEdicao(aplicarEdicao("", "pro"), "gaming"), normalizar(""));
});

test("visual Brasa: é o padrão e o tema de fábrica antigo passa para ele uma vez", () => {
  assert.equal(doTexto("").base, "brasa");
  assert.equal(doTexto("").c1, "fa1f3d");
  const antigo = "c1=22d3ee&c2=a78bfa&bg=070b14&sup=0d1530&campo=141e40&su=8fa0cf&tx=ffffff&br=70&base=noite&fu=grade&dim=50";
  const novo = doTexto(antigo);
  assert.equal(novo.c1, "fa1f3d");
  assert.equal(novo.base, "brasa");
  assert.equal(novo.fu, "grade", "o resto do que a pessoa escolheu fica");
  assert.equal(novo.dim, "50");
  assert.equal(novo.tv, "2");
  // depois de salvo com tv=2, quem escolher Noite de novo continua na Noite
  const escolhido = doTexto("c1=22d3ee&c2=a78bfa&bg=070b14&base=noite&tv=2");
  assert.equal(escolhido.c1, "22d3ee");
  assert.equal(escolhido.base, "noite");
  // outras cores salvas não mudam
  assert.equal(doTexto("c1=ff2a3d&c2=b0001a&bg=12060b&base=vinho").c1, "ff2a3d");
});
