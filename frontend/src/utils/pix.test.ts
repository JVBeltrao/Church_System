import { describe, it, expect } from 'vitest'
import { crc16, gerarPixCopiaECola } from './pix'

describe('Pix copia e cola', () => {
  it('calcula o CRC do exemplo do manual do Banco Central', () => {
    const semCrc =
      '00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-426655440000' +
      '5204000053039865802BR5913Fulano de Tal6008BRASILIA62070503***6304'
    expect(crc16(semCrc)).toBe('1D3D')
  })

  it('monta o código com chave, valor, recebedor e cidade', () => {
    const codigo = gerarPixCopiaECola({ chave: '+5583900000000', recebedor: 'Mão Amiga ADJCU', cidade: 'João Pessoa', valor: 50 })
    expect(codigo).toContain('0014br.gov.bcb.pix0114+5583900000000')
    expect(codigo).toContain('540550.00')
    expect(codigo).toContain('5915Mao Amiga ADJCU')
    expect(codigo).toContain('6011Joao Pessoa')
    expect(codigo.slice(-4)).toBe(crc16(codigo.slice(0, -4)))
  })

  it('sem valor, deixa o campo de valor de fora', () => {
    expect(gerarPixCopiaECola({ chave: '+5583900000000', recebedor: 'X', cidade: 'Y' })).not.toContain('5405')
  })
})
