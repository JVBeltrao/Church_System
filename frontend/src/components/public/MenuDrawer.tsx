import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { Lock, Menu, X } from 'lucide-react'

const LINKS = [
  { href: '#redes-sociais', label: 'Redes sociais' },
  { href: '#eventos', label: 'Eventos' },
  { href: '#campanha', label: 'Campanha' },
  { href: '#mao-amiga', label: 'Mão Amiga' },
  { href: '#localizacao', label: 'Localização' },
]

export default function MenuDrawer() {
  const [aberto, setAberto] = useState(false)

  // Trava a rolagem da página e permite fechar com Esc enquanto o menu está aberto
  useEffect(() => {
    if (!aberto) return
    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const aoTeclar = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    document.addEventListener('keydown', aoTeclar)
    return () => {
      document.body.style.overflow = overflowAnterior
      document.removeEventListener('keydown', aoTeclar)
    }
  }, [aberto])

  return (
    <>
      <button onClick={() => setAberto(true)} aria-label="Abrir menu" className="md:hidden p-2 text-destaque-500">
        <Menu size={26} />
      </button>

      <nav className="hidden md:flex items-center gap-6 text-sm text-destaque-200">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className="hover:text-destaque-500 transition-colors">
            {link.label}
          </a>
        ))}
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-destaque-500 text-primary-500 font-semibold hover:bg-destaque-400 transition-colors"
        >
          <Lock size={14} /> Login ADM
        </Link>
      </nav>

      {aberto && createPortal(
        <div className="fixed inset-0 z-50 flex md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="w-72 max-w-[85vw] bg-white h-full overflow-y-auto p-6 flex flex-col gap-5 shadow-xl">
            <button onClick={() => setAberto(false)} aria-label="Fechar menu" className="self-end p-1">
              <X size={22} />
            </button>
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setAberto(false)} className="text-primary-500 text-lg font-medium">
                {link.label}
              </a>
            ))}
            <hr />
            <Link
              to="/login"
              onClick={() => setAberto(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary-500 text-white font-semibold"
            >
              <Lock size={16} /> Login ADM
            </Link>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setAberto(false)} />
        </div>,
        document.body,
      )}
    </>
  )
}
