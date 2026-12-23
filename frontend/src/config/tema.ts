// Gera as paletas de cor a partir das cores da marca (config/igreja.ts) e as aplica como
// variáveis CSS. O Tailwind lê essas variáveis (tailwind.config.js), então trocar a cor da
// igreja é só editar CORES em config/igreja.ts.
import { CORES } from './igreja'

type RGB = [number, number, number]

function hexParaRgb(hex: string): RGB {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function misturar(a: RGB, b: RGB, peso: number): RGB {
  return a.map((v, i) => Math.round(v + (b[i] - v) * peso)) as RGB
}

const BRANCO: RGB = [255, 255, 255]
const PRETO: RGB = [0, 0, 0]

/**
 * Tons de 50 a 900. A cor da marca é o tom 500 (o mais usado em botões, títulos e destaques);
 * os mais claros puxam para o branco, os mais escuros para o preto.
 */
export function gerarPaleta(hex: string): Record<number, RGB> {
  const base = hexParaRgb(hex)
  return {
    50: misturar(base, BRANCO, 0.93),
    100: misturar(base, BRANCO, 0.85),
    200: misturar(base, BRANCO, 0.7),
    300: misturar(base, BRANCO, 0.5),
    400: misturar(base, BRANCO, 0.25),
    500: base,
    600: misturar(base, PRETO, 0.15),
    700: misturar(base, PRETO, 0.3),
    800: misturar(base, PRETO, 0.45),
    900: misturar(base, PRETO, 0.6),
  }
}

/** Escreve as variáveis --cor-primaria-N e --cor-destaque-N no :root (formato "r g b"). */
export function aplicarTema(cores = CORES, raiz: HTMLElement = document.documentElement) {
  for (const [nome, hex] of [['primaria', cores.primaria], ['destaque', cores.destaque]] as const) {
    for (const [tom, rgb] of Object.entries(gerarPaleta(hex))) {
      raiz.style.setProperty(`--cor-${nome}-${tom}`, rgb.join(' '))
    }
  }
}
