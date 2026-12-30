// A cópia do vetorial-kit (CommonJS, pasta vetorial-kit/) não pode ser editada à mão, e as telas seguem o padrão dele.
const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const A = require("../apresentacao");
const U = require("../atualizador");
const kit = require("../vetorial-kit/nucleo.js");

const PASTA = path.join(__dirname, "..", "vetorial-kit");
const arquivos = (d) => fs.readdirSync(d).flatMap((n) => { const p = path.join(d, n); return fs.statSync(p).isDirectory() ? arquivos(p) : [p]; }).filter((p) => !p.endsWith("kit.json"));

test("a cópia do vetorial-kit não foi editada à mão (mude no repositório vetorial-kit e leve de novo)", () => {
  const info = JSON.parse(fs.readFileSync(path.join(PASTA, "kit.json"), "utf8"));
  const h = crypto.createHash("sha256");
  const rel = (p) => path.relative(PASTA, p).split(path.sep).join("/");
  for (const p of arquivos(PASTA).sort((a, b) => (rel(a) < rel(b) ? -1 : rel(a) > rel(b) ? 1 : 0))) { h.update(rel(p)); h.update("\0"); h.update(Buffer.from(fs.readFileSync(p, "latin1").replace(/\r\n/g, "\n"), "latin1")); h.update("\0"); }
  assert.equal(h.digest("hex"), info.sha256);
  assert.equal(info.tipo, "cjs");
});

test("novidades e apresentação no padrão do kit", () => {
  assert.deepEqual(kit.conferirLista(A.NOVIDADES), []);
  assert.deepEqual(kit.conferirGuia(A.GUIA), []);
  assert.ok(A.TOUR.every((p) => p.icone && !("id" in p)), "novidade misturada no tour");
  assert.ok(A.NOVIDADES.some((n) => n.titulo === "Telas no padrão da suíte"));
  assert.deepEqual(A.cartoesDasNovidades([{ id: 1, tipo: "correcao", titulo: "T", texto: "x" }]), [{ tipo: "correcao", rotulo: "Corrigido", titulo: "T", texto: "x" }]);
});

test("atualização: regras do kit + nome do instalador", () => {
  const sha = "a".repeat(64);
  assert.equal(U.urlPermitida("https://github.com/tonysantquees95-code/15-browser/releases/download/windows-1.9/Velox-Instalador-1.9.0.exe", "windows"), true);
  assert.equal(U.urlPermitida("https://github.com/tonysantquees95-code/15-browser/releases/download/windows-1.9/Velox.apk", "windows"), false);
  assert.equal(U.urlPermitida("https://github.com/tonysantquees95-code/15-browser/releases/download/windows-1.9/Velox-Instalador-1.9.0.exe?x=1", "windows"), false);
  assert.equal(U.shaValido(sha), true);
  assert.equal(U.decidir("1.8.0", { numero: 9, url: "https://github.com/tonysantquees95-code/15-browser/releases/download/windows-1.9/VeloxSetup.exe", sha256: sha }, "windows").acao, "instalar");
});
