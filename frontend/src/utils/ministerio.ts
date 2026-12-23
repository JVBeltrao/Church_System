import type { Categoria } from '@/types'

/**
 * Nome de uma função dentro do seu ministério, para quando ela aparece fora do grupo
 * (etiquetas da lista de membros, filtros ativos, planilha): "Oração · Dirigente das irmãs".
 * Necessário porque a mesma função pode existir em ministérios diferentes.
 * (No banco e na API, ministério = `grupo` e função = `nome` da tabela de categorias.)
 */
export function rotuloMinisterio(c: Pick<Categoria, 'nome' | 'grupo'>): string {
  return c.grupo && c.grupo !== c.nome ? `${c.grupo} · ${c.nome}` : c.nome
}
