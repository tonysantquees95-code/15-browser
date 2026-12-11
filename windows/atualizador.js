// Atualização do 15 Browser no Windows: consulta a versão mais nova, baixa o instalador, confere o SHA-256 e instala em silêncio.
// A parte de decisão fica aqui (sem Electron) para poder testar.
const crypto = require("crypto");

const SERVIDOR = "https://venus-servidor.tonysantquees95.workers.dev";
const ENDERECO = SERVIDOR + "/atualizacao?app=velox-windows";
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
function urlPermitida(url) {
  if (typeof url !== "string" || /[\s"'`$<>^&|]/.test(url)) return false;
  return /^https:\/\/github\.com\/tonysantquees95-code\/(?:15-browser|velox-gaming-search)\/releases\/download\/[^/]+\/(?:Velox|15-?Browser)(?:-Instalador-[^/]+|Setup)\.exe$/i.test(url);
}

const shaValido = (s) => typeof s === "string" && /^[0-9a-f]{64}$/i.test(s);

/**
 * Decide o que fazer com a resposta do servidor.
 * - "nada": está em dia (ou a resposta não serve)
 * - "instalar": dá para baixar e instalar sozinho (tem link seguro e SHA-256)
 * - "avisar": há versão nova, mas sem como conferir o arquivo; só avisa e leva para a página de download
 */
function decidir(versaoAtual, resposta) {
  if (!resposta || typeof resposta !== "object") return { acao: "nada" };
  const atual = numeroDaVersao(versaoAtual);
  const nova = Number(resposta.numero) || 0;
  if (!atual || nova <= atual) return { acao: "nada" };
  if (urlPermitida(resposta.url) && shaValido(resposta.sha256)) return { acao: "instalar", numero: nova, url: resposta.url, sha256: resposta.sha256.toLowerCase(), tamanho: Number(resposta.tamanho) || 0 };
  return { acao: "avisar", numero: nova };
}

const sha256DoArquivo = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

module.exports = { SERVIDOR, ENDERECO, DOWNLOAD, numeroDaVersao, urlPermitida, shaValido, decidir, sha256DoArquivo };
