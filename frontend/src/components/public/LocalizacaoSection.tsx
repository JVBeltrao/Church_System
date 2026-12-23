import { MapPin, Navigation, ExternalLink, Clock } from 'lucide-react'
import { IGREJA } from '@/config/igreja'

const consulta = encodeURIComponent(IGREJA.enderecoMapa)

/** Links do Google Maps: não precisam de chave de API. */
export const LINKS_MAPA = {
  incorporado: `https://www.google.com/maps?q=${consulta}&output=embed&hl=pt-BR`,
  abrir: `https://www.google.com/maps/search/?api=1&query=${consulta}`,
  comoChegar: `https://www.google.com/maps/dir/?api=1&destination=${consulta}`,
}

export default function LocalizacaoSection() {
  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-5 items-stretch">
      <div className="md:col-span-2 bg-white rounded-2xl border border-destaque-600/60 p-6 flex flex-col">
        <span className="w-11 h-11 rounded-full bg-primary-500 text-destaque-500 flex items-center justify-center">
          <MapPin size={22} aria-hidden />
        </span>
        <h3 className="mt-4 font-semibold text-primary-500 text-lg">{IGREJA.nome} — {IGREJA.complemento}</h3>
        <p className="mt-1 text-gray-700">{IGREJA.endereco}</p>
        {IGREJA.horarios && (
          <p className="mt-3 text-sm text-gray-600 inline-flex items-start gap-2">
            <Clock size={16} className="mt-0.5 text-primary-500 flex-shrink-0" aria-hidden /> {IGREJA.horarios}
          </p>
        )}
        <div className="mt-6 md:mt-auto pt-2 flex flex-col sm:flex-row md:flex-col gap-2">
          <a
            href={LINKS_MAPA.comoChegar}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary-500 text-white font-medium hover:bg-primary-600 transition-colors"
          >
            <Navigation size={16} aria-hidden /> Como chegar
          </a>
          <a
            href={LINKS_MAPA.abrir}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-primary-500 text-primary-500 font-medium hover:bg-primary-50 transition-colors"
          >
            <ExternalLink size={16} aria-hidden /> Abrir no Google Maps
          </a>
        </div>
      </div>

      <div className="md:col-span-3 rounded-2xl overflow-hidden border border-destaque-600/60 bg-white min-h-[300px]">
        <iframe
          title={`Mapa: localização da ${IGREJA.nome} ${IGREJA.complemento}`}
          src={LINKS_MAPA.incorporado}
          className="w-full h-full min-h-[300px] md:min-h-[360px] border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  )
}
