import { useEffect } from 'react'
import { SISTEMA } from '@/config/igreja'

/** Título da aba: "Membros · NEEMIAS". Ajuda a navegar entre abas e leitores de tela. */
export function usePageTitle(titulo: string) {
  useEffect(() => {
    document.title = `${titulo} · ${SISTEMA.nome}`
  }, [titulo])
}
