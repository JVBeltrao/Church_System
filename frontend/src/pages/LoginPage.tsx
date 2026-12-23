import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { IGREJA, SISTEMA } from '@/config/igreja'
import LogoIgreja from '@/components/marca/LogoIgreja'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErro('')
    setLoading(true)
    try {
      await login(email, senha)
      navigate('/dashboard')
    } catch {
      setErro('E-mail ou senha incorretos.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 to-primary-700 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} /> Voltar à página pública
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-8">
        <div className="text-center mb-8">
          <LogoIgreja tamanho={72} className="mx-auto mb-3" />
          <h1 className="text-xl font-bold text-gray-900">{SISTEMA.nome}</h1>
          <p className="text-sm text-gray-500 mt-1">Login administrativo · {IGREJA.nomeCurto}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@igreja.com" required />
          <Input label="Senha" type="password" autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="••••••••" required />
          <div className="text-right -mt-2">
            <Link to="/esqueci-senha" className="text-xs font-medium text-primary-600 hover:underline">Esqueci minha senha</Link>
          </div>
          {erro && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{erro}</p>}
          <Button type="submit" loading={loading} className="w-full justify-center mt-2">
            Entrar
          </Button>
        </form>
      </div>
    </div>
  )
}
