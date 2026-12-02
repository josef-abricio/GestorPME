import { useState } from 'react'
import {
  BellIcon,
  BoxIcon,
  BrandLogoIcon,
  CartIcon,
  HomeIcon,
  LogOutIcon,
  MenuIcon,
  ReportIcon,
  SearchIcon,
  ShieldIcon,
  UsersIcon,
  WalletIcon,
} from './Icons'

/**
 * Mapeamento das rotas do menu lateral ligadas às chaves de permissão (RBAC).
 * [BACKEND TODO]: O back-end pode validar essas mesmas chaves de módulo no JWT/sessão.
 */
const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', Icon: HomeIcon },
  { id: 'clientes', label: 'Clientes e Funcionários', Icon: UsersIcon },
  { id: 'produtos', label: 'Produtos e Estoque', Icon: BoxIcon },
  { id: 'vendas', label: 'Vendas e Pedidos', Icon: CartIcon },
  { id: 'financeiro', label: 'Contas a Pagar/Receber', Icon: WalletIcon },
  { id: 'relatorios', label: 'Relatórios', Icon: ReportIcon },
  { id: 'acesso', label: 'Níveis de Acesso', Icon: ShieldIcon },
]

export default function Layout({
  activePage,
  onNavigate,
  pageTitle,
  pageSubtitle,
  usuario,
  permissoes,
  onLogout,
  globalSearch,
  onGlobalSearchChange,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const initials = (usuario?.nome || 'CS')
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  // Filtra os módulos que o perfil atual tem permissão `visualizar === true`
  const visibleMenu = MENU_ITEMS.filter(
    (item) => permissoes?.[item.id]?.visualizar !== false,
  )

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">
            <BrandLogoIcon />
          </div>
          <div className="brand-name">
            Gestor<span>PME</span>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Menu principal">
          {visibleMenu.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav-item ${activePage === id ? 'active' : ''}`}
              onClick={() => {
                onNavigate(id)
                setSidebarOpen(false)
              }}
            >
              <Icon />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <strong>Loja &amp; Oficina Central</strong>
          <span>CNPJ: 12.345.678/0001-90</span>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Abrir menu"
            >
              <MenuIcon />
            </button>
            <div>
              <h1 className="page-title">{pageTitle}</h1>
              {pageSubtitle && <p className="page-subtitle">{pageSubtitle}</p>}
            </div>
          </div>

          <div className="topbar-right">
            <div className="search-box" style={{ width: '220px' }}>
              <SearchIcon />
              <input
                type="text"
                placeholder="Buscar no sistema..."
                value={globalSearch}
                onChange={(e) => onGlobalSearchChange(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="icon-btn"
              title="Notificações (estoque baixo / contas vencendo)"
              onClick={() => onNavigate('produtos')}
            >
              <BellIcon />
              <span className="notif-dot" />
            </button>

            <div className="user-pill">
              <div className="avatar-circle">{initials}</div>
              <div className="user-meta">
                <div className="name">{usuario?.nome || 'Carlos Silva'}</div>
                <div className="role">{usuario?.perfilNome || 'Administrador'}</div>
              </div>
            </div>

            <button
              type="button"
              className="icon-btn"
              title="Sair do sistema"
              onClick={onLogout}
            >
              <LogOutIcon />
            </button>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  )
}
