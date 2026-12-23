import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Lock, MapPin } from 'lucide-react'
import api from '@/services/api'
import { FOTOS_IGREJA, IGREJA, REDES_FALLBACK } from '@/config/igreja'
import LogoIgreja from '@/components/marca/LogoIgreja'
import MenuDrawer from '@/components/public/MenuDrawer'
import EventosPublicosSection from '@/components/public/EventosPublicosSection'
import RedesSociaisSection from '@/components/public/RedesSociaisSection'
import LocalizacaoSection from '@/components/public/LocalizacaoSection'
import GaleriaFotos from '@/components/public/GaleriaFotos'
import CampanhaPublicaPage from './CampanhaPublicaPage'
import MaoAmigaPublicaPage from './MaoAmigaPublicaPage'

interface ConfiguracaoIgreja {
  sobre: string | null
  endereco: string | null
  instagramUrl: string | null
  facebookUrl: string | null
  whatsappContato: string | null
}

function Secao({
  id,
  titulo,
  subtitulo,
  fundo = 'bg-white',
  children,
}: {
  id: string
  titulo: string
  subtitulo?: string
  fundo?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className={`scroll-mt-16 px-4 py-14 ${fundo}`}>
      <div className="text-center mb-8 max-w-2xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-primary-500">{titulo}</h2>
        <span className="block mx-auto mt-3 h-1 w-12 rounded-full bg-primary-500" aria-hidden />
        {subtitulo && <p className="mt-3 text-sm text-gray-600">{subtitulo}</p>}
      </div>
      {children}
    </section>
  )
}

export default function LandingPage() {
  const [config, setConfig] = useState<ConfiguracaoIgreja | null>(null)

  useEffect(() => {
    api
      .get('/publico/config')
      .then((r) => setConfig(r.data))
      .catch(() => setConfig(null))
  }, [])

  // Valores cadastrados no sistema têm prioridade; senão usa o plano B de config/igreja.ts
  const redes = {
    instagramUrl: config?.instagramUrl || REDES_FALLBACK.instagramUrl,
    facebookUrl: config?.facebookUrl || REDES_FALLBACK.facebookUrl,
    youtubeUrl: REDES_FALLBACK.youtubeUrl,
    whatsappContato: config?.whatsappContato || REDES_FALLBACK.whatsappContato,
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 bg-primary-500 flex items-center justify-between px-4 md:px-8 h-16 shadow-md">
        <Link to="/" className="flex items-center gap-2 min-w-0">
          <LogoIgreja tamanho={36} />
          <span className="font-semibold text-destaque-500 text-sm md:text-base truncate">
            {IGREJA.nome} — {IGREJA.complemento}
          </span>
        </Link>
        <MenuDrawer />
      </header>

      <GaleriaFotos
        fotos={FOTOS_IGREJA}
        titulo="Bem-vindo(a) à nossa igreja"
        texto={config?.sobre || IGREJA.lema}
      />

      <Secao
        id="redes-sociais"
        titulo="Siga a nossa igreja"
        subtitulo="Acompanhe avisos, cultos e novidades pelas nossas redes."
        fundo="bg-destaque-500"
      >
        <RedesSociaisSection redes={redes} />
      </Secao>

      <Secao id="eventos" titulo="Programação" subtitulo="Próximos cultos, reuniões e eventos especiais.">
        <EventosPublicosSection />
      </Secao>

      <Secao
        id="campanha"
        titulo={IGREJA.campanha}
        subtitulo="Cada contribuição ajuda a equipar nossa igreja. Escolha um item e colabore com o valor que puder."
        fundo="bg-destaque-500"
      >
        <CampanhaPublicaPage embedded />
      </Secao>

      <Secao
        id="mao-amiga"
        titulo="Projeto Mão Amiga"
        subtitulo="Ajudamos famílias em situação de vulnerabilidade com doações de alimentos."
      >
        <MaoAmigaPublicaPage embedded />
      </Secao>

      <Secao id="localizacao" titulo="Onde estamos" subtitulo="Venha nos visitar. Será uma alegria receber você." fundo="bg-destaque-500">
        <LocalizacaoSection />
      </Secao>

      <footer id="contato" className="px-4 py-10 bg-primary-700 text-destaque-200 text-sm text-center">
        <p className="font-semibold text-destaque-500">
          {IGREJA.nome} — {IGREJA.complemento}
        </p>
        <p className="mt-1 inline-flex items-center gap-1">
          <MapPin size={14} aria-hidden /> {config?.endereco || IGREJA.endereco}
        </p>
        <div className="mt-6">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-destaque-500/50 text-destaque-500 hover:bg-primary-600 transition-colors"
          >
            <Lock size={14} /> Login ADM
          </Link>
        </div>
        <p className="mt-6 text-xs text-destaque-300/80">
          <Link to="/privacidade" className="underline hover:text-destaque-500">Aviso de privacidade (LGPD)</Link>
        </p>
      </footer>
    </div>
  )
}
