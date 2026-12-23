/**
 * Código Pix "copia e cola" (BR Code estático, padrão EMV do Banco Central), também usado no QR code.
 * Assim o doador paga sem a chave aparecer escrita na página.
 */

function campo(id: string, valor: string): string {
  return `${id}${String(valor.length).padStart(2, '0')}${valor}`
}

/** CRC16-CCITT (polinômio 0x1021, início 0xFFFF), como exige o padrão do Pix. */
export function crc16(texto: string): string {
  let crc = 0xffff
  for (const byte of new TextEncoder().encode(texto)) {
    crc ^= byte << 8
    for (let i = 0; i < 8; i++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff
  }
  return crc.toString(16).toUpperCase().padStart(4, '0')
}

/** Sem acentos e só os caracteres aceitos nos campos de nome e cidade. */
function limpar(texto: string, max: number): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9 ]/g, '').trim().slice(0, max)
}

export interface DadosPix {
  /** Chave Pix já no formato do banco (telefone: +55DDDNUMERO). */
  chave: string
  /** Nome exibido no código (até 25 caracteres). O app do banco mostra o titular real da conta. */
  recebedor: string
  /** Cidade (até 15 caracteres). */
  cidade: string
  /** Valor em reais; sem valor, quem paga digita no app. */
  valor?: number
}

export function gerarPixCopiaECola({ chave, recebedor, cidade, valor }: DadosPix): string {
  const conta = campo('00', 'br.gov.bcb.pix') + campo('01', chave)
  const corpo =
    campo('00', '01') +
    campo('26', conta) +
    campo('52', '0000') +
    campo('53', '986') +
    (valor && valor > 0 ? campo('54', valor.toFixed(2)) : '') +
    campo('58', 'BR') +
    campo('59', limpar(recebedor, 25)) +
    campo('60', limpar(cidade, 15)) +
    campo('62', campo('05', '***')) +
    '6304'
  return corpo + crc16(corpo)
}
