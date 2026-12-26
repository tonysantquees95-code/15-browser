package tech.vetorial.velox

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class TemaTest {
    @Test fun textoVazioDaOPadraoBrasa() {
        val t = Tema.daString("")
        assertEquals(0xFFFA1F3D.toInt(), t.destaque)
        assertEquals(0xFFFF7A45.toInt(), t.secundaria)
        assertEquals(0xFF0B0A0E.toInt(), t.fundo)
        assertEquals(45, t.brilho)
        assertFalse(t.redondo)
        assertTrue(t.animacoes)
    }

    @Test fun leOQueOPainelMandou() {
        val t = Tema.daString("c1=ff2a3d&c2=b0001a&bg=12060b&br=40&fo=redondo&an=0&fu=grade")
        assertEquals(0xFFFF2A3D.toInt(), t.destaque)
        assertEquals(0xFFB0001A.toInt(), t.secundaria)
        assertEquals(0xFF12060B.toInt(), t.fundo)
        assertEquals(40, t.brilho)
        assertTrue(t.redondo)
        assertFalse(t.animacoes)
        assertTrue(t.params().contains("fu=grade"))
    }

    @Test fun valorEstranhoVoltaAoPadrao() {
        val t = Tema.daString("c1=<script>&c2=12&br=999&fo=xyz&fu=qualquer&an=2&x=1")
        assertEquals(0xFFFA1F3D.toInt(), t.destaque)
        assertEquals(0xFFFF7A45.toInt(), t.secundaria)
        assertEquals(100, t.brilho)
        assertFalse(t.redondo)
        assertTrue(t.params().contains("fu=marca"))
        assertFalse(t.params().contains("script"))
    }

    @Test fun leEstiloPacoteEEscurecimento() {
        val t = Tema.daString("ti=neon&pk=duo&dim=60")
        assertEquals("neon", t.atalhos)
        assertEquals("duo", t.pacote)
        assertEquals(60, t.escurecer)
        assertTrue(t.params().contains("pk=duo"))
        val ruim = Tema.daString("ti=x&pk=<b>&dim=abc")
        assertEquals("marca", ruim.atalhos)
        assertEquals("linha", ruim.pacote)
        assertEquals(35, ruim.escurecer)
        assertEquals(80, Tema.daString("dim=500").escurecer)
    }

    @Test fun textoLegivelSobreDestaque() {
        assertEquals(0xFF06090F.toInt(), Tema.daString("c1=ffc21a").sobreDestaque) // dourado claro: texto escuro
        assertEquals(0xFFFFFFFF.toInt(), Tema.daString("c1=1b3dbd").sobreDestaque) // azul escuro: texto branco
    }
}

class AtualizadorTest {
    @Test fun soBaixaDaPublicacaoOficialPorHttps() {
        // repo e arquivo, nomes antigo e novo (transição da renomeação)
        assertTrue(Atualizador.enderecoPermitido("https://github.com/tonysantquees95-code/15-browser/releases/download/v1.2/Velox.apk"))
        assertTrue(Atualizador.enderecoPermitido("https://github.com/tonysantquees95-code/velox-gaming-search/releases/download/v1.2/Velox.apk"))
        assertTrue(Atualizador.enderecoPermitido("https://github.com/tonysantquees95-code/15-browser/releases/download/v1.2/15Browser.apk"))
        assertFalse(Atualizador.enderecoPermitido("https://github.com/x/y/releases/download/v1.2/Velox.apk"))
        assertFalse(Atualizador.enderecoPermitido("https://github.com/tonysantquees95-code/outro/releases/download/v1.2/Velox.apk"))
        assertFalse(Atualizador.enderecoPermitido("https://github.com/tonysantquees95-code/15-browser/releases/download/v1.2/Outro.apk"))
        assertFalse(Atualizador.enderecoPermitido("https://objects.githubusercontent.com/abc"))
        assertFalse(Atualizador.enderecoPermitido("http://github.com/tonysantquees95-code/15-browser/releases/download/v1.2/Velox.apk"))
        assertFalse(Atualizador.enderecoPermitido("https://github.com.mal.com/x"))
        assertFalse(Atualizador.enderecoPermitido("https://exemplo.com/Velox.apk"))
        assertTrue(Atualizador.shaValido("a".repeat(64)))
        assertFalse(Atualizador.shaValido(""))
    }

    @Test fun comparaVersoes() {
        assertTrue(Atualizador.haNova(5, 6))
        assertFalse(Atualizador.haNova(6, 6))
        assertFalse(Atualizador.haNova(0, 9)) // versão de desenvolvimento não se atualiza
        assertFalse(Atualizador.haNova(5, null))
    }

    @Test fun conferePeloIntervalo() {
        val h = 3_600_000L
        assertTrue(Atualizador.precisaConferir(0, 1000))
        assertFalse(Atualizador.precisaConferir(10 * h, 12 * h))
        assertTrue(Atualizador.precisaConferir(10 * h, 17 * h))
        assertTrue(Atualizador.precisaConferir(10 * h, 9 * h)) // relógio voltou
    }
}

class ImagensTest {
    @Test fun soAceitaHttps() {
        assertTrue(Imagens.enderecoPermitido("https://exemplo.com/foto.jpg"))
        assertFalse(Imagens.enderecoPermitido("http://exemplo.com/foto.jpg"))
        assertFalse(Imagens.enderecoPermitido("file:///sdcard/x.jpg"))
        assertFalse(Imagens.enderecoPermitido("javascript:alert(1)"))
        assertFalse(Imagens.enderecoPermitido(""))
        assertFalse(Imagens.enderecoPermitido(null))
    }

    @Test fun reduzSemPassarDoAlvo() {
        assertEquals(1, Imagens.reducao(800, 600, 1600))
        assertEquals(2, Imagens.reducao(4000, 3000, 1600))
        assertEquals(4, Imagens.reducao(8000, 6000, 1600))
    }

    @Test fun slotsConhecidos() {
        assertTrue(Imagens.slotValido("voltar"))
        assertFalse(Imagens.slotValido("../x"))
        assertFalse(Imagens.slotValido(null))
    }

    @Test fun luzDoLogo() {
        val t = Tema.daString("lz=cor&lc=ff00aa")
        assertEquals("cor", t.luz)
        assertEquals(0xFFFF00AA.toInt(), t.luzCor)
        val ruim = Tema.daString("lz=laser&lc=zzz")
        assertEquals("padrao", ruim.luz)
        assertEquals(0xFFFA1F3D.toInt(), ruim.luzCor)
        assertTrue(Tema.daString("lz=rgb").params().contains("lz=rgb"))
    }

    @Test fun edicaoPadraoEGamingEValorEstranhoVoltaAEla() {
        assertEquals("gaming", Tema.daString("").edicao)
        assertEquals("gaming", Tema.daString("ed=outra").edicao)
        assertTrue(Tema.daString("ed=pro").pro)
    }

    @Test fun trocarParaProAplicaOVisualLimpoETrocarDeVoltaRestauraOGaming() {
        val pro = Tema.daString(Tema.aplicarEdicao("c1=ff2a3d&fu=grade", "pro"))
        assertTrue(pro.pro)
        assertTrue(pro.redondo)
        assertFalse(pro.animacoes)
        assertEquals("marca", pro.params().split('&').first { it.startsWith("fu=") }.substringAfter('='))
        assertEquals(0xFF5B9DFF.toInt(), pro.destaque)
        val volta = Tema.daString(Tema.aplicarEdicao(pro.params(), "gaming"))
        assertFalse(volta.pro)
        assertEquals(Tema.PADRAO_TEMA.params(), volta.params())
    }

    @Test fun osDoisTemasCompletosTemOMesmoNumeroDeCampos() {
        assertEquals(20, Tema.PADRAO_TEMA.params().split('&').size)
        assertEquals(20, Tema.aplicarEdicao("", "pro").split('&').size)
    }

    @Test fun temaDeFabricaAntigoPassaParaABrasaUmaVez() {
        val novo = Tema.daString("c1=22d3ee&c2=a78bfa&bg=070b14&sup=0d1530&base=noite&fu=grade&dim=50")
        assertEquals(0xFFFA1F3D.toInt(), novo.destaque)
        assertTrue(novo.params().contains("base=brasa"))
        assertTrue(novo.params().contains("fu=grade"))
        assertTrue(novo.params().contains("tv=2"))
        val escolhido = Tema.daString("c1=22d3ee&c2=a78bfa&bg=070b14&base=noite&tv=2")
        assertEquals(0xFF22D3EE.toInt(), escolhido.destaque)
        assertTrue(escolhido.params().contains("base=noite"))
    }
}
