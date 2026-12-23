import { useEffect } from 'react'
import { IGREJA } from '@/config/igreja'

/** Título da aba: "Membros · ADJCU". Ajuda a navegar entre abas e leitores de tela. */
export function usePageTitle(titulo: string) {
  useEffect(() => {
    document.title = `${titulo} · ${IGREJA.sigla}`
  }, [titulo])
}
