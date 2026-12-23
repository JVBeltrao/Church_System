import { useEffect, useState } from 'react'
import api from '@/services/api'
import type { ItemCampanha } from '@/types'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Spinner from '@/components/ui/Spinner'
import { formatarMoeda } from '@/utils/data'
import { IGREJA } from '@/config/igreja'

const valoresSugeridos = [50, 100, 250, 500]

interface Props {
  /** Quando true, a página é exibida como seção da landing (sem cabeçalho próprio nem altura de tela cheia). */
  embedded?: boolean
}

export default function CampanhaPublicaPage({ embedded = false }: Props) {
  const [itens, setItens] = useState<ItemCampanha[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<ItemCampanha | null>(null)
  const [valor, setValor] = useState<number | null>(null)
  const [valorCustom, setValorCustom] = useState('')
  const [nome, setNome] = useState('')
  const [etapa, setEtapa] = useState<'selecao' | 'pix'>('selecao')
  const [saving, setSaving] = useState(false)
  const [erro, setErro] = useState('')

  // RN-05: só dá para contribuir até o que ainda falta para completar o item
  const restante = selected ? Math.max(Number(selected.valorTotal) - Number(selected.valorArrecadado), 0) : 0
  const sugeridos = valoresSugeridos.filter((v) => v < restante)

  useEffect(() => {
    // Rota pública (a /campanha/itens exige login e derrubaria o visitante na tela de admin)
    api
      .get('/publico/campanha')
      .then((r) => setItens(Array.isArray(r.data) ? r.data : []))
      .catch(() => setItens([]))
      .finally(() => setLoading(false))
  }, [])

  // Atualização dinâmica: o backend emite um evento sempre que uma contribuição
  // é confirmada, então o valor arrecadado atualiza sem precisar recarregar a página.
  useEffect(() => {
    const baseURL = (api.defaults.baseURL ?? '/api').replace(/\/$/, '')
    const eventSource = new EventSource(`${baseURL}/publico/campanha/eventos`)

    eventSource.onmessage = (evento) => {
      try {
        const { itemId, valorArrecadado } = JSON.parse(evento.data)
        setItens((atual) => atual.map((item) => (item.id === itemId ? { ...item, valorArrecadado } : item)))
      } catch {
        // ignora mensagens mal formadas
      }
    }

    return () => eventSource.close()
  }, [])

  function selectItem(item: ItemCampanha) {
    setSelected(item)
    setValor(null)
    setValorCustom('')
    setNome('')
    setErro('')
    setEtapa('selecao')
  }

  async function handleContribuir() {
    if (!selected) return
    const v = valor ?? Number(valorCustom)
    if (!v || !nome) return
    if (v > restante) {
      setErro(`Faltam ${formatarMoeda(restante)} para completar este item. Ajuste o valor.`)
      return
    }
    setSaving(true)
    setErro('')
    try {
      await api.post(`/publico/campanha/${selected.id}/contribuir`, { nomeContribuidor: nome, valor: v })
      setEtapa('pix')
    } catch (e) {
      setErro((e as { response?: { data?: { error?: string } } }).response?.data?.error ?? 'Não foi possível registrar a contribuição. Tente novamente.')
    } finally {
      setSaving(false)
    }
  }

  function abrirWhatsApp(item: ItemCampanha) {
    const msg = encodeURIComponent(`Olá! Quero enviar o comprovante da minha contribuição para o item "${item.nome}" da ${IGREJA.campanha}.`)
    window.open(`https://wa.me/${item.whatsappTesoureiro}?text=${msg}`, '_blank')
  }

  if (loading) return (
    <div className={`${embedded ? 'py-12' : 'min-h-screen'} flex items-center justify-center`}>
      <Spinner />
    </div>
  )

  return (
    <div className={embedded ? '' : 'min-h-screen bg-gray-50'}>
      {!embedded && (
        <div className="bg-primary-600 text-white py-10 px-4 text-center">
          <div className="text-4xl mb-3">⛪</div>
          <h1 className="text-2xl font-bold">{IGREJA.campanha}</h1>
          <p className="text-primary-200 mt-2 max-w-md mx-auto text-sm">Cada contribuição ajuda a equipar nossa igreja. Escolha um item e colabore com o valor que puder.</p>
        </div>
      )}

      <div className={`max-w-3xl mx-auto px-4 ${embedded ? 'py-2' : 'py-8'}`}>
        {itens.length === 0 && (
          <p className="text-center text-sm text-gray-400 py-8">Nenhum item de campanha ativo no momento.</p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {itens.map((item) => {
            const pct = Math.min(100, (item.valorArrecadado / item.valorTotal) * 100)
            const done = pct >= 100
            return (
              <div key={item.id} onClick={() => !done && selectItem(item)}
                className={`bg-white rounded-2xl border-2 p-5 transition-all ${done ? 'opacity-60 cursor-not-allowed border-gray-200' : 'border-gray-200 hover:border-primary-400 cursor-pointer'}`}>
                <p className="font-semibold text-gray-900 mb-1">{item.nome}</p>
                {item.descricao && <p className="text-xs text-gray-500 mb-3">{item.descricao}</p>}
                <div className="flex items-center gap-1 text-sm mb-2">
                  <span className="font-semibold text-gray-900">{formatarMoeda(item.valorArrecadado)}</span>
                  <span className="text-gray-400">de {formatarMoeda(item.valorTotal)}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                  <div className={`h-2 rounded-full ${done ? 'bg-green-500' : 'bg-primary-500'}`} style={{ width: `${pct}%` }} />
                </div>
                <span className={`text-xs font-medium ${done ? 'text-green-600' : 'text-primary-600'}`}>
                  {done ? '✓ Concluído' : `${pct.toFixed(0)}% arrecadado`}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.nome ?? ''}>
        {etapa === 'selecao' ? (
          <div className="space-y-4">
            <Input label="Seu nome *" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como você quer ser identificado" />
            <div>
              <p className="text-xs font-medium text-gray-600 mb-1">Quanto você quer contribuir?</p>
              <p className="text-xs text-gray-500 mb-2">Faltam {formatarMoeda(restante)} para completar este item.</p>
              <div className="grid grid-cols-2 gap-2 mb-2">
                {sugeridos.map((v) => (
                  <button key={v} type="button" onClick={() => { setValor(v); setValorCustom('') }}
                    className={`py-2.5 rounded-lg text-sm border transition-colors ${valor === v ? 'bg-primary-500 text-white border-primary-500' : 'border-gray-300 text-gray-700 hover:border-primary-400'}`}>
                    R$ {v}
                  </button>
                ))}
                <button type="button" onClick={() => { setValor(restante); setValorCustom('') }}
                  className={`col-span-2 py-2.5 rounded-lg text-sm border transition-colors ${valor === restante ? 'bg-primary-500 text-white border-primary-500' : 'border-gray-300 text-gray-700 hover:border-primary-400'}`}>
                  Completar o item — {formatarMoeda(restante)}
                </button>
              </div>
              <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 h-10">
                <span className="text-sm text-gray-500">R$</span>
                <input type="number" placeholder="Outro valor" value={valorCustom} min={1} max={restante} step="0.01" aria-label="Outro valor"
                  onChange={(e) => { setValorCustom(e.target.value); setValor(null) }}
                  className="flex-1 text-sm outline-none bg-transparent" />
              </div>
            </div>
            {erro && <p role="alert" className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{erro}</p>}
            <Button className="w-full justify-center" onClick={handleContribuir} loading={saving}
              disabled={!nome || (!valor && !valorCustom)}>
              Ver chave Pix →
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-primary-50 rounded-xl p-4 flex items-center gap-3">
              <span className="text-2xl">💳</span>
              <div className="flex-1">
                <p className="text-xs text-gray-500">Chave Pix</p>
                <p className="font-semibold text-gray-900">{selected?.chavePix}</p>
              </div>
              <button onClick={() => navigator.clipboard.writeText(selected?.chavePix ?? '')}
                className="text-xs text-primary-600 border border-primary-300 rounded-lg px-2 py-1 hover:bg-primary-100">
                Copiar
              </button>
            </div>
            <p className="text-sm text-gray-500">Após realizar o Pix, envie o comprovante pelo WhatsApp para confirmar sua contribuição.</p>
            <Button className="w-full justify-center bg-green-600 hover:bg-green-700" onClick={() => selected && abrirWhatsApp(selected)}>
              📱 Enviar comprovante no WhatsApp
            </Button>
            <Button variant="secondary" className="w-full justify-center" onClick={() => setSelected(null)}>
              Voltar aos itens
            </Button>
          </div>
        )}
      </Modal>
    </div>
  )
}
