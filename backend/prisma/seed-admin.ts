/**
 * Preparação para PRODUÇÃO: cria o administrador e o catálogo básico (cargos, ministérios,
 * conjuntos — ver prisma/catalogo.ts). Pode rodar várias vezes — não duplica nada e não troca a senha de quem já existe.
 *
 *   ADMIN_EMAIL=pastor@igreja.org ADMIN_PASSWORD='uma-senha-forte-123' npm run db:seed:admin
 */
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { garantirCatalogo } from './catalogo'

const prisma = new PrismaClient()

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const senha = process.env.ADMIN_PASSWORD
  if (!email || !senha) {
    console.error('Defina ADMIN_EMAIL e ADMIN_PASSWORD (a senha não fica salva em lugar nenhum além do hash no banco).')
    process.exit(1)
  }
  if (senha.length < 10 || !/[a-zA-Z]/.test(senha) || !/\d/.test(senha)) {
    console.error('ADMIN_PASSWORD precisa ter 10+ caracteres, com letras e números.')
    process.exit(1)
  }

  const existente = await prisma.usuario.findUnique({ where: { email } })
  if (existente) {
    console.log(`ℹ️  ${email} já existe — senha mantida.`)
  } else {
    await prisma.usuario.create({
      data: { nome: process.env.ADMIN_NOME ?? 'Administrador', email, senhaHash: await bcrypt.hash(senha, 12) },
    })
    console.log(`✅ Administrador criado: ${email}`)
  }

  await garantirCatalogo(prisma)
  console.log('✅ Catálogo (cargos, ministérios e conjuntos) em dia.')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
