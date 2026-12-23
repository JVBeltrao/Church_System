import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MultiSelectFilter from './MultiSelectFilter'

const opcoes = [
  { id: 'm1', label: 'Mídia', grupo: 'Mídia' },
  { id: 'm2', label: 'Som', grupo: 'Mídia' },
  { id: 'l1', label: 'Músico', grupo: 'Louvor' },
]

async function abrir(selected: string[], onChange = vi.fn()) {
  render(<MultiSelectFilter label="Ministérios" options={opcoes} selected={selected} onChange={onChange} />)
  await userEvent.click(screen.getByRole('button', { name: /Ministérios/ }))
  return onChange
}

describe('MultiSelectFilter — ministério inteiro', () => {
  it('marca todas as funções do ministério de uma vez', async () => {
    const onChange = await abrir(['l1'])
    await userEvent.click(screen.getByLabelText('Mídia: marcar todos'))
    expect(onChange).toHaveBeenCalledWith(['l1', 'm1', 'm2'])
  })

  it('completa o ministério quando só parte está marcada', async () => {
    const onChange = await abrir(['m1'])
    expect(screen.getByLabelText<HTMLInputElement>('Mídia: marcar todos').indeterminate).toBe(true)
    await userEvent.click(screen.getByLabelText('Mídia: marcar todos'))
    expect(onChange).toHaveBeenCalledWith(['m1', 'm2'])
  })

  it('desmarca o ministério inteiro quando já está todo marcado', async () => {
    const onChange = await abrir(['m1', 'm2', 'l1'])
    await userEvent.click(screen.getByLabelText('Mídia: marcar todos'))
    expect(onChange).toHaveBeenCalledWith(['l1'])
  })
})
