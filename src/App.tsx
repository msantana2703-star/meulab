import { useState } from 'react'
import {
  Atom,
  BookOpen,
  ChevronRight,
  FlaskConical,
  Heart,
  Home,
  Menu,
  Plus,
  Search,
  Shapes,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react'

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

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')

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

        <button className="profile-button" type="button" disabled>
          <div className="profile-avatar"><UserRound size={18} /></div>
          <div>
            <strong>Meu perfil</strong>
            <small>Autenticação ainda não configurada</small>
          </div>
        </button>
      </aside>

      {menuOpen && <button className="overlay" type="button" aria-label="Fechar menu" onClick={() => setMenuOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <button className="menu-button" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className="search-box">
            <Search size={19} aria-hidden="true" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Pesquisar simulações ou conteúdos"
              aria-label="Pesquisar simulações ou conteúdos"
              disabled
              title="A pesquisa será habilitada quando o catálogo estiver implementado."
            />
          </div>

          <button className="new-plan-button" type="button" disabled title="O módulo de planejamentos ainda não está implementado.">
            <Plus size={18} />
            <span>Novo planejamento</span>
          </button>
        </header>

        <div className="dashboard">
          <section className="welcome-section">
            <div>
              <p className="eyebrow">PAINEL PEDAGÓGICO</p>
              <h1>Olá, Professor!</h1>
              <p>Organize seus recursos e planeje suas próximas aulas.</p>
            </div>
            <div className="welcome-visual" aria-hidden="true"><Sparkles size={32} /></div>
          </section>

          <section className="stats-grid" aria-label="Resumo">
            <article className="stat-card">
              <span>Simulações cadastradas</span>
              <strong>—</strong>
              <small>Catálogo ainda não conectado</small>
            </article>
            <article className="stat-card">
              <span>Favoritos</span>
              <strong>—</strong>
              <small>Faça login para sincronizar</small>
            </article>
            <article className="stat-card">
              <span>Planejamentos</span>
              <strong>—</strong>
              <small>Não há dados locais ou remotos</small>
            </article>
          </section>

          <section>
            <div className="section-heading">
              <div>
                <p className="eyebrow">COMEÇAR POR DISCIPLINA</p>
                <h2>Explore o laboratório</h2>
              </div>
            </div>
            <div className="subject-grid">
              {subjects.map(({ name, count, icon: Icon, tone }) => (
                <button className="subject-card" type="button" key={name} disabled>
                  <div className={`subject-icon ${tone}`}><Icon size={28} /></div>
                  <div>
                    <strong>{name}</strong>
                    <span>{count}</span>
                  </div>
                  <ChevronRight className="subject-arrow" size={20} />
                </button>
              ))}
            </div>
          </section>

          <section className="content-grid">
            <article className="panel">
              <div className="panel-heading">
                <h2>Últimos acessos</h2>
                <button type="button" disabled>Ver catálogo</button>
              </div>
              <div className="empty-state">
                <Atom size={30} />
                <p>Nenhuma simulação acessada</p>
              </div>
            </article>

            <article className="panel">
              <div className="panel-heading">
                <h2>Planejamentos recentes</h2>
                <button type="button" disabled>Ver todos</button>
              </div>
              <div className="empty-state">
                <BookOpen size={30} />
                <p>Nenhum planejamento salvo</p>
              </div>
            </article>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
