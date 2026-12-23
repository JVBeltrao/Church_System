import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { CORES, IGREJA, SISTEMA } from './src/config/igreja'

// Preenche o index.html (título da aba, descrição, cor do navegador) com a identidade da igreja,
// para que tudo venha de um único lugar: src/config/igreja.ts.
function identidadeNoHtml(): Plugin {
  const valores: Record<string, string> = {
    SISTEMA_NOME: SISTEMA.nome,
    IGREJA_NOME: IGREJA.nome,
    IGREJA_COMPLEMENTO: IGREJA.complemento,
    IGREJA_NOME_CURTO: IGREJA.nomeCurto,
    COR_PRIMARIA: CORES.primaria,
  }
  return {
    name: 'identidade-da-igreja',
    transformIndexHtml: (html) => html.replace(/%([A-Z_]+)%/g, (trecho, chave: string) => valores[chave] ?? trecho),
  }
}

export default defineConfig({
  plugins: [react(), identidadeNoHtml()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  server: {
    proxy: { '/api': { target: 'http://localhost:3333', changeOrigin: true } },
    // Libera o acesso pelo túnel temporário do Cloudflare (`npm run dev:tunel`), usado para testar
    // no celular antes de publicar. Endereços de IP da rede local já são aceitos por padrão.
    allowedHosts: ['.trycloudflare.com'],
  },
})
