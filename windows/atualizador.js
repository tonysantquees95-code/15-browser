// Atualização do 15 Browser no computador (Windows e Linux): consulta a versão mais nova, baixa o instalador, confere o SHA-256 e instala.
// A parte de decisão fica aqui (sem Electron) para poder testar.
const crypto = require("crypto");
const kit = require("./vetorial-kit/nucleo.js");

const SERVIDOR = "https://venus-servidor.tonysantquees95.workers.dev";

/**
 * Cada sistema tem a sua publicação (windows-1.N e linux-1.N, com números próprios) e o seu arquivo.
 * Sem isto o Linux consultava a versão do Windows e baixava um .exe.
 */
const PACOTES = {
  windows: { app: "velox-windows", arquivo: /^(?:Velox|15-?Browser)(?:-Instalador-[^/]+|Setup)\.exe$/i, salvar: "VeloxSetup-atualizacao.exe" },
  deb: { app: "velox-linux", arquivo: /^(?:Velox|15-?Browser)-Linux-[^/]+\.deb$/i, salvar: "15browser-atualizacao.deb" },
  appimage: { app: "velox-appimage", arquivo: /^(?:Velox|15-?Browser)-Linux-[^/]+\.AppImage$/i, salvar: "15browser-atualizacao.AppImage" },
};
/** Qual pacote este 15 Browser usa: o AppImage se identifica pela variável APPIMAGE. */
function pacoteDe(plataforma = process.platform, env = process.env) {
  if (plataforma !== "linux") return "windows";
  return env.APPIMAGE ? "appimage" : "deb";
}
const enderecoDe = (pacote) => SERVIDOR + "/atualizacao?app=" + PACOTES[pacote].app;
const PACOTE = pacoteDe();
const ENDERECO = enderecoDe(PACOTE);
const DOWNLOAD = ENDERECO + "&baixar=1";

/** "1.23.0" → 23 (o número da publicação é o segundo pedaço da versão). */
function numeroDaVersao(versao) {
  const m = /^1\.(\d+)(?:\.\d+)?$/.exec(String(versao || "").trim());
  return m ? Number(m[1]) : 0;
}

/**
 * Só aceita a publicação deste app no GitHub (nunca outro repositório), sem espaços nem aspas.
 * Aceita o nome antigo e o novo do repositório e do instalador durante a transição da renomeação
 * (Velox → 15 Browser); quando a transição fechar, tirar os nomes antigos daqui.
 */
const REGRAS = { repos: ["15-browser", "velox-gaming-search"] };
function urlPermitida(url, pacote = PACOTE) {
  if (typeof url !== "string" || /[\s"'`$<>^&|]/.test(url)) return false;
  // regras do vetorial-kit (só a publicação do próprio app, por https) + o nome do arquivo deste sistema
  return kit.enderecoAceito(url, REGRAS) && PACOTES[pacote].arquivo.test(decodeURIComponent(url.split("/").pop() || ""));
}

const shaValido = (s) => kit.shaValido(s);

/**
 * Decide o que fazer com a resposta do servidor.
 * - "nada": está em dia (ou a resposta não serve)
 * - "instalar": dá para baixar e instalar sozinho (tem link seguro e SHA-256)
 * - "avisar": há versão nova, mas sem como conferir o arquivo; só avisa e leva para a página de download
 */
function decidir(versaoAtual, resposta, pacote = PACOTE) {
  if (!resposta || typeof resposta !== "object") return { acao: "nada" };
  const atual = numeroDaVersao(versaoAtual);
  const nova = Number(resposta.numero) || 0;
  if (!atual || nova <= atual) return { acao: "nada" };
  if (urlPermitida(resposta.url, pacote) && shaValido(resposta.sha256)) return { acao: "instalar", numero: nova, url: resposta.url, sha256: resposta.sha256.toLowerCase(), tamanho: Number(resposta.tamanho) || 0 };
  return { acao: "avisar", numero: nova };
}

const sha256DoArquivo = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

module.exports = { SERVIDOR, PACOTES, PACOTE, pacoteDe, enderecoDe, ENDERECO, DOWNLOAD, numeroDaVersao, urlPermitida, shaValido, decidir, sha256DoArquivo };
