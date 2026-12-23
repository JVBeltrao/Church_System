import { IGREJA } from '@/config/igreja'

/** Logo da igreja (arquivo definido em config/igreja.ts). Decorativa: o nome aparece ao lado. */
export default function LogoIgreja({ tamanho = 32, className = '' }: { tamanho?: number; className?: string }) {
  return (
    <img
      src={IGREJA.logo}
      alt=""
      aria-hidden
      width={tamanho}
      height={tamanho}
      className={`rounded-full flex-shrink-0 object-cover ${className}`}
    />
  )
}
