import { describe, it, expect } from 'vitest'
import { rotuloMinisterio } from './ministerio'

describe('rotuloMinisterio', () => {
  it('junta o ministério e a função', () => {
    expect(rotuloMinisterio({ nome: 'Dirigente das irmãs', grupo: 'Oração' })).toBe('Oração · Dirigente das irmãs')
  })
  it('não repete quando a função tem o nome do ministério', () => {
    expect(rotuloMinisterio({ nome: 'Mídia', grupo: 'Mídia' })).toBe('Mídia')
  })
  it('usa só a função quando não há ministério', () => {
    expect(rotuloMinisterio({ nome: 'Avulsa', grupo: null })).toBe('Avulsa')
  })
})
