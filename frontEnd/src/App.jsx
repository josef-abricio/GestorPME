import { useState } from 'react'
import Layout from './components/Layout'
import ClientesFuncionariosPage from './pages/ClientesFuncionariosPage'
import ContasPagarReceberPage from './pages/ContasPagarReceberPage'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import NiveisAcessoPage from './pages/NiveisAcessoPage'
import ProdutosEstoquePage from './pages/ProdutosEstoquePage'
import RelatoriosFaturamentoPage from './pages/RelatoriosFaturamentoPage'
import VendasPedidosPage from './pages/VendasPedidosPage'

const PAGE_META = {
  dashboard: {
    title: 'Dashboard / Indicadores',
    subtitle: 'Visão geral de faturamento, pedidos, estoque e financeiro',
  },
  clientes: {
    title: 'Cadastro de Clientes e Funcionários',
    subtitle: 'Gerencie sua base de clientes e a equipe com níveis de acesso',
  },
  produtos: {
    title: 'Produtos e Controle de Estoque',
    subtitle: 'Acompanhe quantidades, preços de custo/venda e alertas de reposição',
  },
  vendas: {
    title: 'Registro de Vendas e Pedidos',
    subtitle: 'Registre vendas de balcão, pedidos e acompanhe pagamentos',
  },
  financeiro: {
    title: 'Contas a Pagar e Receber',
    subtitle: 'Controle vencimentos, lançamentos financeiros e previsão de caixa',
  },
  relatorios: {
    title: 'Relatórios de Faturamento',
    subtitle: 'Analise receita bruta, despesas, lucro líquido e desempenho',
  },
  acesso: {
    title: 'Níveis de Acesso e Permissões',
    subtitle: 'Configure o que cada perfil pode visualizar, editar ou exportar',
  },
}

const PERMISSOES_PADRAO_FRONT = {
  dashboard: { visualizar: true, editar: true, excluir: true, exportar: true },
  clientes: { visualizar: true, editar: true, excluir: true, exportar: true },
  produtos: { visualizar: true, editar: true, excluir: true, exportar: true },
  vendas: { visualizar: true, editar: true, excluir: true, exportar: true },
  financeiro: { visualizar: true, editar: true, excluir: true, exportar: true },
  relatorios: { visualizar: true, editar: true, excluir: true, exportar: true },
  acesso: { visualizar: true, editar: true, excluir: true, exportar: true },
}

export default function App() {
  const [usuario, setUsuario] = useState(null)
  const [activePage, setActivePage] = useState('dashboard')
  const [globalSearch, setGlobalSearch] = useState('')

  const [perfis, setPerfis] = useState([])
  const [clientes, setClientes] = useState([])
  const [funcionarios, setFuncionarios] = useState([])
  const [produtos, setProdutos] = useState([])
  const [pedidos, setPedidos] = useState([])
  const [contas, setContas] = useState([])

  if (!usuario) {
    return (
      <LoginPage
        onLoginSuccess={(dadosLogin) => {
          setUsuario({
            nome: dadosLogin.email?.split('@')[0] || 'Usuário',
            email: dadosLogin.email || '',
            perfilId: perfis[0]?.id || '',
            perfilNome: perfis[0]?.nome || 'Administrador',
          })
          setActivePage('dashboard')
        }}
      />
    )
  }

  const perfilDoUsuario =
    perfis.find((p) => String(p.id) === String(usuario.perfilId)) || perfis[0]
  const permissoes = perfilDoUsuario?.permissoes || PERMISSOES_PADRAO_FRONT
  const permAtual = permissoes[activePage] || {
    visualizar: true,
    editar: true,
    excluir: true,
    exportar: true,
  }

  function handleLogout() {
    setUsuario(null)
    setGlobalSearch('')
  }

  const meta = PAGE_META[activePage] || PAGE_META.dashboard

  function renderPage() {
    if (permAtual.visualizar === false) {
      return (
        <div className="card" style={{ padding: 28, textAlign: 'center' }}>
          <h2 style={{ marginTop: 0 }}>Acesso restrito</h2>
          <p className="muted" style={{ fontSize: 14 }}>
            O perfil <strong>{usuario.perfilNome}</strong> não possui permissão para visualizar este módulo.
          </p>
        </div>
      )
    }

    switch (activePage) {
      case 'dashboard':
        return (
          <DashboardPage
            produtos={produtos}
            pedidos={pedidos}
            contas={contas}
            onNavigate={setActivePage}
          />
        )
      case 'clientes':
        return (
          <ClientesFuncionariosPage
            clientes={clientes}
            setClientes={setClientes}
            funcionarios={funcionarios}
            setFuncionarios={setFuncionarios}
            perfis={perfis}
            podeEditar={Boolean(permAtual.editar)}
            globalSearch={globalSearch}
          />
        )
      case 'produtos':
        return (
          <ProdutosEstoquePage
            produtos={produtos}
            setProdutos={setProdutos}
            podeEditar={Boolean(permAtual.editar)}
            podeExcluir={Boolean(permAtual.excluir)}
            globalSearch={globalSearch}
          />
        )
      case 'vendas':
        return (
          <VendasPedidosPage
            pedidos={pedidos}
            setPedidos={setPedidos}
            clientes={clientes}
            funcionarios={funcionarios}
            produtos={produtos}
            setProdutos={setProdutos}
            podeEditar={Boolean(permAtual.editar)}
            globalSearch={globalSearch}
          />
        )
      case 'financeiro':
        return (
          <ContasPagarReceberPage
            contas={contas}
            setContas={setContas}
            podeEditar={Boolean(permAtual.editar)}
            globalSearch={globalSearch}
          />
        )
      case 'relatorios':
        return (
          <RelatoriosFaturamentoPage
            funcionarios={funcionarios}
            podeExportar={Boolean(permAtual.exportar)}
          />
        )
      case 'acesso':
        return (
          <NiveisAcessoPage
            perfis={perfis}
            setPerfis={setPerfis}
            podeEditar={Boolean(permAtual.editar)}
          />
        )
      default:
        return null
    }
  }

  return (
    <Layout
      activePage={activePage}
      onNavigate={setActivePage}
      pageTitle={meta.title}
      pageSubtitle={meta.subtitle}
      usuario={usuario}
      permissoes={permissoes}
      onLogout={handleLogout}
      globalSearch={globalSearch}
      onGlobalSearchChange={setGlobalSearch}
    >
      {renderPage()}
    </Layout>
  )
}