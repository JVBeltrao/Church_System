/**
 * Catálogo da igreja: cargos, ministérios (com suas funções) e conjuntos musicais.
 * Fonte única para os scripts de preparação (seed-admin, seed-demo e seed).
 *
 * No banco, cada função é uma linha da tabela `categorias`: `grupo` = ministério, `nome` = função.
 * A mesma função pode existir em ministérios diferentes (ex.: "Dirigente das irmãs" no Louvor e na Oração).
 */
import type { PrismaClient } from '@prisma/client'

export const CARGOS: [nome: string, descricao: string][] = [
  ['Pastor', 'Líder pastoral da igreja'],
  ['Evangelista', 'Evangelista da congregação'],
  ['Presbítero', 'Ancião da congregação'],
  ['Diácono', 'Servo da congregação'],
  ['Coordenador', 'Coordenador da congregação'],
  ['Auxiliar', 'Auxiliar da congregação'],
  ['Secretário', 'Secretaria da igreja'],
]

export const MINISTERIOS: Record<string, string[]> = {
  EBD: [
    'Professor(a) — Crianças',
    'Professor(a) — Juvenis',
    'Professor(a) — Jovens',
    'Professor(a) — Irmãs',
    'Professor(a) — Irmãos',
  ],
  Louvor: ['Músico', 'Vocal', 'Dirigente das crianças', 'Dirigente de jovens', 'Dirigente das irmãs'],
  Mídia: ['Mídia', 'Som'],
  Oração: ['Círculo de oração', 'Dirigente das irmãs', 'Dirigente dos jovens'],
}

export const CONJUNTOS = ['Lírios dos Vales', 'Colunas de Prata', 'Filhas de Jerusalém', 'Oráculos de Deus']

/** Lista plana [função, ministério] na ordem do catálogo. */
export const FUNCOES: [nome: string, grupo: string][] = Object.entries(MINISTERIOS).flatMap(([grupo, funcoes]) =>
  funcoes.map((nome) => [nome, grupo] as [string, string])
)

/** Chave única de uma função: o mesmo nome pode existir em ministérios diferentes. */
export const chaveFuncao = (grupo: string, nome: string) => `${grupo} · ${nome}`

/**
 * Cria o que faltar do catálogo, sem duplicar nem apagar nada.
 * Devolve os ids por nome (cargos e conjuntos) e por chaveFuncao (funções).
 */
export async function garantirCatalogo(prisma: PrismaClient) {
  const cargos = new Map<string, string>()
  for (const [nome, descricao] of CARGOS) {
    const c = await prisma.cargo.upsert({ where: { nome }, update: {}, create: { nome, descricao } })
    cargos.set(nome, c.id)
  }

  const funcoes = new Map<string, string>()
  for (const [nome, grupo] of FUNCOES) {
    const c =
      (await prisma.categoria.findFirst({ where: { grupo, nome } })) ??
      (await prisma.categoria.create({ data: { nome, grupo } }))
    funcoes.set(chaveFuncao(grupo, nome), c.id)
  }

  const conjuntos = new Map<string, string>()
  for (const nome of CONJUNTOS) {
    const c = await prisma.conjuntoMusical.upsert({ where: { nome }, update: {}, create: { nome } })
    conjuntos.set(nome, c.id)
  }

  return { cargos, funcoes, conjuntos }
}
