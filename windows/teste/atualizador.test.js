const test = require("node:test");
const assert = require("node:assert/strict");
const A = require("../atualizador");
const { numeroDaVersao, sha256DoArquivo } = A;
// os testes daqui para baixo são do instalador do Windows, em qualquer sistema que os rode
const urlPermitida = (u) => A.urlPermitida(u, "windows");
const decidir = (v, r) => A.decidir(v, r, "windows");

const SHA = "a".repeat(64);
const U = "https://github.com/tonysantquees95-code/velox-gaming-search/releases/download/windows-1.9/Velox-Instalador-1.9.0.exe";

test("o número da versão vem do segundo pedaço", () => {
  assert.equal(numeroDaVersao("1.23.0"), 23);
  assert.equal(numeroDaVersao("1.5"), 5);
  assert.equal(numeroDaVersao("1.0.0"), 0);
  assert.equal(numeroDaVersao("lixo"), 0);
  assert.equal(numeroDaVersao(undefined), 0);
});

test("só link da publicação deste app (repo e instalador, nomes antigo e novo), sem caracteres perigosos", () => {
  assert.ok(urlPermitida(U));
  assert.ok(urlPermitida("https://github.com/tonysantquees95-code/15-browser/releases/download/windows-1.9/Velox-Instalador-1.9.0.exe"));
  assert.ok(urlPermitida("https://github.com/tonysantquees95-code/15-browser/releases/download/windows-1.9/15Browser-Instalador-1.9.0.exe"));
  assert.ok(!urlPermitida("https://github.com/outro/15-browser/releases/download/windows-1.9/Velox-Instalador-1.9.0.exe"), "outro dono não vale");
  assert.ok(!urlPermitida("https://github.com/tonysantquees95-code/outro/releases/download/windows-1.9/Velox-Instalador-1.9.0.exe"), "outro repositório não vale");
  assert.ok(!urlPermitida("https://github.com/tonysantquees95-code/15-browser/releases/download/windows-1.9/Outro.exe"), "outro arquivo não vale");
  assert.ok(!urlPermitida("https://objects.githubusercontent.com/x/y"));
  assert.ok(!urlPermitida("http://github.com/x/y.exe"));
  assert.ok(!urlPermitida("https://evil.com/github.com/x.exe"));
  assert.ok(!urlPermitida("https://github.com.evil.com/x.exe"));
  assert.ok(!urlPermitida(U + " & calc"));
  assert.ok(!urlPermitida(U + '"'));
  assert.ok(!urlPermitida(null));
});

test("decide entre nada, instalar sozinho e só avisar", () => {
  assert.equal(decidir("1.9.0", { numero: 9, url: U, sha256: SHA }).acao, "nada");
  assert.equal(decidir("1.9.0", { numero: 8, url: U, sha256: SHA }).acao, "nada");
  assert.equal(decidir("1.0.0", { numero: 9, url: U, sha256: SHA }).acao, "nada", "versão de desenvolvimento não se atualiza");
  assert.equal(decidir("1.9.0", null).acao, "nada");
  const r = decidir("1.9.0", { numero: 10, url: U, sha256: SHA.toUpperCase(), tamanho: 5 });
  assert.equal(r.acao, "instalar");
  assert.equal(r.sha256, SHA);
  assert.equal(r.numero, 10);
  assert.equal(decidir("1.9.0", { numero: 10, url: U, sha256: "" }).acao, "avisar", "sem SHA-256 não instala sozinho");
  assert.equal(decidir("1.9.0", { numero: 10, url: "https://evil.com/x.exe", sha256: SHA }).acao, "avisar");
});

test("calcula o SHA-256 de um arquivo", () => {
  assert.equal(sha256DoArquivo(Buffer.from("abc")), "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
});

test("cada sistema consulta a sua publicação e só aceita o seu arquivo", () => {
  assert.equal(A.pacoteDe("win32", {}), "windows");
  assert.equal(A.pacoteDe("linux", {}), "deb");
  assert.equal(A.pacoteDe("linux", { APPIMAGE: "/home/x/15.AppImage" }), "appimage");
  assert.match(A.enderecoDe("windows"), /app=velox-windows$/);
  assert.match(A.enderecoDe("deb"), /app=velox-linux$/);
  assert.match(A.enderecoDe("appimage"), /app=velox-appimage$/);
  const base = "https://github.com/tonysantquees95-code/15-browser/releases/download/linux-1.12/Velox-Linux-1.12.0";
  assert.ok(A.urlPermitida(base + ".deb", "deb"));
  assert.ok(A.urlPermitida(base + ".AppImage", "appimage"));
  assert.ok(!A.urlPermitida(base + ".AppImage", "deb"));
  assert.ok(!A.urlPermitida(U, "deb"), "o Linux nunca baixa o .exe");
  assert.ok(!A.urlPermitida(base + ".deb", "windows"));
  assert.ok(!A.urlPermitida(base.replace("tonysantquees95-code", "outro") + ".deb", "deb"));
  assert.equal(A.decidir("1.11.0", { numero: 12, url: base + ".deb", sha256: SHA }, "deb").acao, "instalar");
  assert.equal(A.decidir("1.12.0", { numero: 12, url: base + ".deb", sha256: SHA }, "deb").acao, "nada");
});
