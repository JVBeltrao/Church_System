import { Navigation, Clock } from 'lucide-react'
import { IGREJA } from '@/config/igreja'

const consulta = encodeURIComponent(IGREJA.enderecoMapa)

/** Links do Google Maps: não precisam de chave de API. */
export const LINKS_MAPA = {
  incorporado: `https://www.google.com/maps?q=${consulta}&output=embed&hl=pt-BR`,
  comoChegar: `https://www.google.com/maps/dir/?api=1&destination=${consulta}`,
}

/**
 * Mapa da igreja. O próprio mapa já mostra o endereço e o atalho "Abrir no Maps";
 * fora dele fica só o "Como chegar", que abre a rota no celular.
 */
export default function LocalizacaoSection() {
  return (
    <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-destaque-600/60 bg-white shadow-sm">
      <iframe
        title={`Mapa: localização da ${IGREJA.nome} ${IGREJA.complemento}`}
        src={LINKS_MAPA.incorporado}
        className="block w-full h-[320px] md:h-[400px] border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-4">
        {IGREJA.horarios ? (
          <p className="text-sm text-gray-700 inline-flex items-center gap-2">
            <Clock size={16} className="text-primary-500 flex-shrink-0" aria-hidden /> {IGREJA.horarios}
          </p>
        ) : (
          <span className="hidden sm:block" />
        )}
        <a
          href={LINKS_MAPA.comoChegar}
          target="_blank"
          rel="noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-500 text-white font-medium hover:bg-primary-600 transition-colors"
        >
          <Navigation size={16} aria-hidden /> Como chegar
        </a>
      </div>
    </div>
  )
}
