"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.novasDesde = exports.ultimoId = exports.ROTULO_NOVIDADE = void 0;
exports.conferirLista = conferirLista;
exports.registroDeNovidades = registroDeNovidades;
// "O que há de novo": a tela que aparece depois de uma atualização.
// REGRA: toda mudança que altere o que o app faz ganha uma linha na lista do app, com id = maior id + 1.
// A tela mostra só o que a pessoa ainda não viu, então não depende do número da versão.
const armazenamento_ts_1 = require("./armazenamento.js");
exports.ROTULO_NOVIDADE = { novo: "Novo", melhoria: "Melhorou", correcao: "Corrigido" };
const ultimoId = (lista) => lista.reduce((m, n) => Math.max(m, n.id), 0);
exports.ultimoId = ultimoId;
/** O que a pessoa ainda não viu, da mais nova para a mais antiga. */
const novasDesde = (visto, lista) => lista.filter((n) => n.id > visto).sort((a, b) => b.id - a.id);
exports.novasDesde = novasDesde;
/** Confere a lista do app: ids únicos e positivos, datas AAAA-MM-DD, título e texto preenchidos. Devolve os problemas. */
function conferirLista(lista) {
    const erros = [];
    const vistos = new Set();
    for (const n of lista) {
        if (!Number.isInteger(n.id) || n.id <= 0)
            erros.push(`id inválido: ${n.id}`);
        if (vistos.has(n.id))
            erros.push(`id repetido: ${n.id}`);
        vistos.add(n.id);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(n.data))
            erros.push(`data inválida no id ${n.id}`);
        if (!n.titulo?.trim() || !n.texto?.trim())
            erros.push(`título ou texto vazio no id ${n.id}`);
        if (!(n.tipo in exports.ROTULO_NOVIDADE))
            erros.push(`tipo inválido no id ${n.id}`);
    }
    return erros;
}
/**
 * Registro do que já foi visto, por app (`chave`, ex.: "vlop.novidades.vistas").
 * Primeira instalação (nada guardado): não mostra o histórico, porque o guia de boas-vindas já explica o app.
 */
function registroDeNovidades(chave, lista, guarda = armazenamento_ts_1.guardaLocal) {
    const lerVisto = () => {
        const v = guarda.ler(chave);
        if (v === null)
            return null;
        const n = Number(v);
        return Number.isInteger(n) && n >= 0 ? n : null;
    };
    const marcarVisto = (id = (0, exports.ultimoId)(lista)) => guarda.gravar(chave, String(id));
    /** O que mostrar agora. Na primeira vez marca tudo como visto e devolve []. */
    const aMostrar = () => {
        const visto = lerVisto();
        if (visto === null) {
            marcarVisto();
            return [];
        }
        return (0, exports.novasDesde)(visto, lista);
    };
    return { lerVisto, marcarVisto, aMostrar };
}
