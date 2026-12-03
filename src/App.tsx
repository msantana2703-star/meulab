import { FormEvent, useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import {
  Atom,
  BookOpen,
  ChevronRight,
  FlaskConical,
  Heart,
  Home,
  LogOut,
  LockKeyhole,
  Mail,
  Menu,
  Plus,
  Search,
  Shapes,
  Sparkles,
  UserRound,
  UserPlus,
  X,
} from 'lucide-react'
import { isSupabaseConfigured, supabase } from './lib/supabase'

const navigation = [
  { label: 'Início', icon: Home, active: true },
  { label: 'Simulações', icon: Atom },
  { label: 'Favoritos', icon: Heart },
  { label: 'Planejamentos', icon: BookOpen },
]

const subjects = [
  { name: 'Matemática', count: 'Explorar recursos', icon: Shapes, tone: 'blue' },
  { name: 'Física', count: 'Explorar recursos', icon: Atom, tone: 'violet' },
  { name: 'Química', count: 'Explorar recursos', icon: FlaskConical, tone: 'orange' },
]

type AuthMode = 'login' | 'signup' | 'recovery' | 'update'

function AuthScreen({ initialMode = 'login' }: { initialMode?: AuthMode }) {
  const [mode, setMode] = useState<AuthMode>(initialMode)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode)
    setMessage('')
    setError('')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!supabase) return

    setLoading(true)
    setMessage('')
    setError('')

    try {
      if (mode === 'signup') {
        const { data, error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: name.trim() },
            emailRedirectTo: window.location.origin,
          },
        })
        if (authError) throw authError
        if (data.session) {
          setMessage('Cadastro concluído. Sua conta já está conectada.')
        } else {
          setMessage('Cadastro recebido. Verifique seu e-mail para confirmar a conta antes de entrar.')
        }
      } else if (mode === 'recovery') {
        const { error: authError } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin,
        })
        if (authError) throw authError
        setMessage('Se o e-mail estiver cadastrado, você receberá um link para redefinir a senha.')
      } else if (mode === 'update') {
        const { error: authError } = await supabase.auth.updateUser({ password })
        if (authError) throw authError
        setMessage('Senha atualizada. Você já pode entrar com a nova senha.')
        setPassword('')
        setMode('login')
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
        if (authError) throw authError
      }
    } catch (err) {
      const text = err instanceof Error ? err.message : 'Não foi possível concluir a operação.'
      setError(text)
    } finally {
      setLoading(false)
    }
  }

  const title = mode === 'signup' ? 'Criar sua conta' : mode === 'recovery' ? 'Recuperar senha' : mode === 'update' ? 'Definir nova senha' : 'Acesse sua conta'
  const description = mode === 'signup'
    ? 'Crie seu acesso pessoal ao Meu Laboratório.'
    : mode === 'recovery'
      ? 'Informe seu e-mail para receber o link de recuperação.'
      : mode === 'update'
        ? 'Escolha uma nova senha para sua conta.'
        : 'Entre para organizar seus recursos e planejamentos.'

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark"><FlaskConical size={23} /></div>
          <span>Meu Laboratório</span>
        </div>
        <div className="auth-heading">
          <p className="eyebrow">SEU ESPAÇO PEDAGÓGICO</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        {!isSupabaseConfigured && (
          <div className="auth-alert error" role="alert">
            A conexão com o Supabase não está configurada. Verifique as variáveis de ambiente na Vercel.
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <label>
              Nome
              <span className="auth-input"><UserRound size={18} /><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Seu nome" autoComplete="name" required /></span>
            </label>
          )}
          <label>
            E-mail
            <span className="auth-input"><Mail size={18} /><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@exemplo.com" autoComplete="email" required /></span>
          </label>
          {mode !== 'recovery' && (
            <label>
              Senha
              <span className="auth-input"><LockKeyhole size={18} /><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo de 6 caracteres" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength={6} required /></span>
            </label>
          )}

          {error && <div className="auth-alert error" role="alert">{error}</div>}
          {message && <div className="auth-alert success" role="status">{message}</div>}

          <button className="auth-submit" type="submit" disabled={loading || !isSupabaseConfigured}>
            {loading ? 'Aguarde...' : mode === 'signup' ? <><UserPlus size={18} /> Criar conta</> : mode === 'recovery' ? 'Enviar link de recuperação' : 'Entrar'}
          </button>
        </form>

        <div className="auth-links">
          {mode === 'login' && (
            <>
              <button type="button" onClick={() => changeMode('recovery')}>Esqueci minha senha</button>
              <p>Não tem uma conta? <button type="button" onClick={() => changeMode('signup')}>Criar cadastro</button></p>
            </>
          )}
          {mode === 'signup' && <p>Já tem uma conta? <button type="button" onClick={() => changeMode('login')}>Fazer login</button></p>}
          {(mode === 'recovery' || mode === 'update') && <p><button type="button" onClick={() => changeMode('login')}>Voltar para o login</button></p>}
        </div>
      </section>
      <p className="auth-footnote">Seus dados ficam associados à sua conta.</p>
    </main>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [session, setSession] = useState<Session | null>(null)
  const [checkingSession, setCheckingSession] = useState(Boolean(supabase))
  const [passwordRecovery, setPasswordRecovery] = useState(false)

  useEffect(() => {
    if (!supabase) return

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setCheckingSession(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession)
      setPasswordRecovery(event === 'PASSWORD_RECOVERY')
      setCheckingSession(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    if (supabase) await supabase.auth.signOut()
  }

  if (checkingSession) {
    return <main className="auth-page"><div className="auth-loading">Carregando sua sessão...</div></main>
  }

  if (passwordRecovery) return <AuthScreen initialMode="update" />
  if (!session) return <AuthScreen />

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark" aria-hidden="true"><FlaskConical size={22} /></div>
          <span>Meu Laboratório</span>
        </div>

        <nav className="main-nav" aria-label="Navegação principal">
          {navigation.map(({ label, icon: Icon, active }) => (
            <button className={`nav-item ${active ? 'active' : ''}`} type="button" key={label} disabled={!active}>
              <Icon size={20} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="profile-area">
          <div className="profile-button">
            <div className="profile-avatar"><UserRound size={18} /></div>
            <div><strong>{session.user.user_metadata.display_name || 'Meu perfil'}</strong><small>{session.user.email}</small></div>
          </div>
          <button className="signout-button" type="button" onClick={handleSignOut}><LogOut size={16} /> Sair da conta</button>
        </div>
      </aside>

      {menuOpen && <button className="overlay" type="button" aria-label="Fechar menu" onClick={() => setMenuOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <button className="menu-button" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className="search-box">
            <Search size={19} aria-hidden="true" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Pesquisar simulações ou conteúdos" aria-label="Pesquisar simulações ou conteúdos" disabled title="A pesquisa será habilitada quando o catálogo estiver implementado." />
          </div>
          <button className="new-plan-button" type="button" disabled title="O módulo de planejamentos ainda não está implementado."><Plus size={18} /><span>Novo planejamento</span></button>
        </header>

        <div className="dashboard">
          <section className="welcome-section">
            <div><p className="eyebrow">PAINEL PEDAGÓGICO</p><h1>Olá, {session.user.user_metadata.display_name || 'Professor'}!</h1><p>Organize seus recursos e planeje suas próximas aulas.</p></div>
            <div className="welcome-visual" aria-hidden="true"><Sparkles size={32} /></div>
          </section>

          <section className="stats-grid" aria-label="Resumo">
            <article className="stat-card"><span>Simulações cadastradas</span><strong>—</strong><small>Catálogo ainda não conectado</small></article>
            <article className="stat-card"><span>Favoritos</span><strong>—</strong><small>Em breve</small></article>
            <article className="stat-card"><span>Planejamentos</span><strong>—</strong><small>Em breve</small></article>
          </section>

          <section>
            <div className="section-heading"><div><p className="eyebrow">COMEÇAR POR DISCIPLINA</p><h2>Explore o laboratório</h2></div></div>
            <div className="subject-grid">
              {subjects.map(({ name, count, icon: Icon, tone }) => (
                <button className="subject-card" type="button" key={name} disabled><div className={`subject-icon ${tone}`}><Icon size={28} /></div><div><strong>{name}</strong><span>{count}</span></div><ChevronRight className="subject-arrow" size={20} /></button>
              ))}
            </div>
          </section>

          <section className="content-grid">
            <article className="panel"><div className="panel-heading"><h2>Últimos acessos</h2><button type="button" disabled>Ver catálogo</button></div><div className="empty-state"><Atom size={30} /><p>Nenhuma simulação acessada</p></div></article>
            <article className="panel"><div className="panel-heading"><h2>Planejamentos recentes</h2><button type="button" disabled>Ver todos</button></div><div className="empty-state"><BookOpen size={30} /><p>Nenhum planejamento salvo</p></div></article>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
