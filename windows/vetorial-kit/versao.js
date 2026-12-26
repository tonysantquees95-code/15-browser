"use strict";
// Atualização interna (padrão da suíte): o app pergunta ao servidor qual é a versão mais nova,
// confere o endereço e o SHA-256, mostra a barra do download e a pessoa toca para instalar.
// Este arquivo só decide se uma versão é confiável e se é mais nova; baixar e instalar é com cada plataforma.
Object.defineProperty(exports, "__esModule", { value: true });
exports.porcentagem = exports.shaValido = exports.HOSTS_ASSINADOS = exports.precisaConferir = exports.haNovaVersao = exports.DONO = void 0;
exports.enderecoAceito = enderecoAceito;
exports.validarVersao = validarVersao;
exports.versaoDaRelease = versaoDaRelease;
exports.tamanhoLegivel = tamanhoLegivel;
exports.DONO = "tonysantquees95-code";
/** Só é nova se a instalada for conhecida (build > 0) e a do servidor for maior. */
const haNovaVersao = (instalada, nova) => instalada > 0 && typeof nova === "number" && nova > instalada;
exports.haNovaVersao = haNovaVersao;
/** Confere de novo a cada `horas` (padrão 6) ou se o relógio voltou para trás. */
const precisaConferir = (ultimo, agora, horas = 6) => !ultimo || agora < ultimo || agora - ultimo >= horas * 3600000;
exports.precisaConferir = precisaConferir;
const ARQUIVO_PADRAO = /\.(apk|exe|deb|msi|appimage)$/i;
/** Únicos endereços assinados que o GitHub usa para entregar arquivo de release. */
exports.HOSTS_ASSINADOS = ["objects.githubusercontent.com", "release-assets.githubusercontent.com"];
const decodificar = (x) => {
    try {
        return decodeURIComponent(x);
    }
    catch {
        return x;
    }
};
/**
 * O endereço é de confiança? Só aceita
 * https://github.com/tonysantquees95-code/<repo aceito>/releases/download/<tag>/<arquivo aceito>
 * ou, quando permitido, o endereço assinado do GitHub (objects/release-assets.githubusercontent.com).
 * No endereço assinado o nome do arquivo vem no parâmetro do download (response-content-disposition ou rscd);
 * quando vem, precisa ser um arquivo aceito. Quem amarra o conteúdo é o SHA-256 obrigatório.
 */
function enderecoAceito(url, regras) {
    if (typeof url !== "string" || !url.trim())
        return false;
    let u;
    try {
        u = new URL(url.trim());
    }
    catch {
        return false;
    }
    if (u.protocol !== "https:" || u.username || u.password || u.port)
        return false;
    const partes = u.pathname.split("/").filter(Boolean).map(decodificar);
    const ultimo = partes[partes.length - 1] ?? "";
    const aceito = (arquivo) => regras.arquivos
        ? regras.arquivos.some((a) => a.toLowerCase() === arquivo.toLowerCase())
        : (regras.soApk ? /\.apk$/i : ARQUIVO_PADRAO).test(arquivo);
    const host = u.hostname.toLowerCase();
    if (regras.enderecoAssinado && exports.HOSTS_ASSINADOS.includes(host)) {
        if (u.hash)
            return false;
        const nome = /filename\*?=(?:UTF-8'')?"?([^";&]+)/i.exec(decodificar(u.search.replace(/\+/g, "%20")))?.[1]?.trim();
        if (nome)
            return aceito(nome);
        return ultimo.includes(".") ? aceito(ultimo) : true;
    }
    const [dono, repo, releases, download, tag] = partes;
    const repos = regras.repos.map((r) => r.toLowerCase());
    if (host !== "github.com" || u.search || u.hash || partes.length !== 6)
        return false;
    if (dono !== exports.DONO || !repos.includes((repo ?? "").toLowerCase()))
        return false;
    if (releases !== "releases" || download !== "download" || !tag)
        return false;
    return aceito(ultimo);
}
/** SHA-256 em hexadecimal (64 letras). Sem isso, nada instala. */
const shaValido = (sha) => typeof sha === "string" && /^[0-9a-f]{64}$/i.test(sha.trim());
exports.shaValido = shaValido;
/** Valida o que veio do servidor antes de usar. Sem SHA-256, recusa. */
function validarVersao(v, regras) {
    if (!v || typeof v !== "object")
        return null;
    const o = v;
    if (typeof o.numero !== "number" || !Number.isInteger(o.numero) || o.numero <= 0)
        return null;
    if (typeof o.url !== "string" || typeof o.sha256 !== "string" || !(0, exports.shaValido)(o.sha256))
        return null;
    if (!enderecoAceito(o.url, regras))
        return null;
    return {
        numero: o.numero,
        tag: String(o.tag ?? ""),
        notas: String(o.notas ?? "").slice(0, 600),
        tamanho: Math.max(0, Number(o.tamanho) || 0),
        sha256: o.sha256.trim().toLowerCase(),
        url: o.url.trim(),
    };
}
/** Lê a resposta de /releases/latest do GitHub (plano B quando o servidor não responde). Tag no formato v1.N ou 1.N. */
function versaoDaRelease(release, arquivosAceitos, regras) {
    if (!release || typeof release !== "object")
        return null;
    const r = release;
    const m = /^v?1\.(\d+)$/.exec(r.tag_name ?? "");
    const arq = (r.assets ?? []).find((a) => arquivosAceitos.includes(a.name ?? ""));
    if (!m || !arq)
        return null;
    const dig = String(arq.digest ?? "");
    return validarVersao({ numero: Number(m[1]), tag: r.tag_name, notas: r.body, tamanho: arq.size, sha256: dig.toLowerCase().startsWith("sha256:") ? dig.slice(7) : "", url: arq.browser_download_url }, regras);
}
/** Porcentagem para a barra (null = tamanho desconhecido, a barra fica em movimento). */
const porcentagem = (feitos, total, pronta = false) => pronta ? 100 : total > 0 ? Math.min(100, Math.max(0, Math.round((feitos / total) * 100))) : null;
exports.porcentagem = porcentagem;
/** 1536000 → "1,5 MB" */
function tamanhoLegivel(bytes) {
    if (!(bytes > 0))
        return "0 B";
    const u = ["B", "KB", "MB", "GB"];
    let i = 0;
    let n = bytes;
    while (n >= 1024 && i < u.length - 1) {
        n /= 1024;
        i++;
    }
    return `${i === 0 ? n : n.toFixed(1).replace(".", ",")} ${u[i]}`;
}
