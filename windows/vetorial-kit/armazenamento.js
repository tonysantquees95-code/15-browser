"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.guardaLocal = void 0;
exports.guardaEmMemoria = guardaEmMemoria;
exports.guardaLocal = {
    ler(chave) {
        try {
            return globalThis.localStorage?.getItem(chave) ?? null;
        }
        catch {
            return null;
        }
    },
    gravar(chave, valor) {
        try {
            globalThis.localStorage?.setItem(chave, valor);
        }
        catch {
            /* sem armazenamento: mostra de novo na próxima vez */
        }
    },
};
/** Guarda em memória, para testes. */
function guardaEmMemoria(inicial = {}) {
    const m = new Map(Object.entries(inicial));
    return { ler: (c) => (m.has(c) ? m.get(c) : null), gravar: (c, v) => void m.set(c, v) };
}
