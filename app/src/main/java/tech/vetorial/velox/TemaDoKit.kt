package tech.vetorial.velox

import tech.vetorial.velox.vetorialkit.VkTema

/** As caixas do vetorial-kit com as cores do tema instalado do 15 Browser (edição, base, destaque e formato). */
object TemaDoKit {
    fun de(t: Tema): VkTema = VkTema(
        fundo = t.fundo,
        painel = t.superficie,
        texto = t.texto,
        suave = t.suave,
        borda = VkTema.comAlfa(t.destaque, if (t.pro) 60 else 90),
        destaque = t.destaque,
        destaque2 = if (t.pro) t.destaque else t.secundaria,
        sobreDestaque = t.sobreDestaque,
        novo = t.destaque,
        melhoria = t.secundaria,
        raioDp = if (t.redondo) 22 else 14,
    )
}
