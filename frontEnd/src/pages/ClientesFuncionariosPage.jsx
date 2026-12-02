import { useState } from 'react'
import { SearchIcon } from '../components/Icons'
import Modal from '../components/Modal'
import StatusBadge from '../components/StatusBadge'

export default function ClientesFuncionariosPage({
  clientes = [],
  setClientes,
  funcionarios = [],
  setFuncionarios,
  perfis = [],
  podeEditar,
  globalSearch,
}) {
  const [aba, setAba] = useState('clientes')
  const [busca, setBusca] = useState('')
  const [statusFiltro, setStatusFiltro] = useState('Todos')
  const [modalClienteOpen, setModalClienteOpen] = useState(false)
  const [modalFuncOpen, setModalFuncOpen] = useState(false)

  const [novoCliente, setNovoCliente] = useState({
    nome: '',
    tipo: 'Pessoa Física',
    documento: '',
    telefone: '',
    email: '',
  })

  const [novoFunc, setNovoFunc] = useState({
    nome: '',
    cargo: '',
    email: '',
    telefone: '',
    perfilId: perfis[0]?.id || '',
  })

  const termo = (busca || globalSearch || '').toLowerCase()

  const clientesFiltrados = clientes.filter((c) => {
    const matchBusca =
      (c.nome || '').toLowerCase().includes(termo) ||
      (c.documento || '').toLowerCase().includes(termo) ||
      (c.email || '').toLowerCase().includes(termo)
    const matchStatus = statusFiltro === 'Todos' || c.status === statusFiltro
    return matchBusca && matchStatus
  })

  const funcionariosFiltrados = funcionarios.filter(
    (f) =>
      (f.nome || '').toLowerCase().includes(termo) ||
      (f.cargo || '').toLowerCase().includes(termo) ||
      (f.email || '').toLowerCase().includes(termo),
  )

  function handleSalvarCliente(e) {
    e.preventDefault()
    if (!novoCliente.nome.trim()) return

    const criado = {
      id: Date.now(),
      ...novoCliente,
      ultimoPedido: '-',
      status: 'Ativo',
    }

    setClientes?.((prev) => [criado, ...prev])
    setNovoCliente({ nome: '', tipo: 'Pessoa Física', documento: '', telefone: '', email: '' })
    setModalClienteOpen(false)
  }

  function handleSalvarFuncionario(e) {
    e.preventDefault()
    if (!novoFunc.nome.trim()) return

    const perfilSelecionado = perfis.find((p) => String(p.id) === String(novoFunc.perfilId))
    const criado = {
      id: Date.now(),
      ...novoFunc,
      perfilNome: perfilSelecionado?.nome || 'Padrão',
      status: 'Ativo',
    }

    setFuncionarios?.((prev) => [criado, ...prev])
    setNovoFunc({ nome: '', cargo: '', email: '', telefone: '', perfilId: perfis[0]?.id || '' })
    setModalFuncOpen(false)
  }

  return (
    <>
      <div className="toolbar">
        <div className="tabs">
          <button
            type="button"
            className={`tab-btn ${aba === 'clientes' ? 'active' : ''}`}
            onClick={() => setAba('clientes')}
          >
            Clientes ({clientes.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${aba === 'funcionarios' ? 'active' : ''}`}
            onClick={() => setAba('funcionarios')}
          >
            Funcionários ({funcionarios.length})
          </button>
        </div>

        <div className="actions-row">
          <button
            type="button"
            className="btn btn-outline"
            disabled={!podeEditar}
            onClick={() => setModalFuncOpen(true)}
          >
            + Novo Funcionário
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!podeEditar}
            onClick={() => setModalClienteOpen(true)}
          >
            + Novo Cliente
          </button>
        </div>
      </div>

      <div className="kpi-grid kpi-3">
        <div className="card kpi-card">
          <div>
            <div className="kpi-label">Clientes Ativos</div>
            <div className="kpi-value">
              {clientes.filter((c) => c.status === 'Ativo').length}
            </div>
            <div className="kpi-sub" style={{ color: 'var(--green)' }}>
              Base cadastrada
            </div>
          </div>
          <span className="badge tone-blue">Clientes</span>
        </div>

        <div className="card kpi-card">
          <div>
            <div className="kpi-label">Funcionários Cadastrados</div>
            <div className="kpi-value">{funcionarios.length}</div>
            <div className="kpi-sub">{perfis.length} perfis de acesso disponíveis</div>
          </div>
          <span className="badge tone-green">Equipe</span>
        </div>

        <div className="card kpi-card">
          <div>
            <div className="kpi-label">Total de Registros</div>
            <div className="kpi-value">{clientes.length + funcionarios.length}</div>
            <div className="kpi-sub">Clientes e equipe</div>
          </div>
          <span className="badge tone-amber">Geral</span>
        </div>
      </div>

      <div className="grid-clients">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div className="filter-bar">
            <div className="search-box">
              <SearchIcon />
              <input
                type="text"
                placeholder={
                  aba === 'clientes'
                    ? 'Buscar cliente por nome, CPF/CNPJ ou e-mail...'
                    : 'Buscar funcionário por nome, cargo ou e-mail...'
                }
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
            </div>
            {aba === 'clientes' && (
              <select
                className="select-input"
                value={statusFiltro}
                onChange={(e) => setStatusFiltro(e.target.value)}
              >
                <option value="Todos">Status: Todos</option>
                <option value="Ativo">Ativo</option>
                <option value="Inativo">Inativo</option>
              </select>
            )}
          </div>

          <div className="table-wrap">
            {aba === 'clientes' ? (
              <table>
                <thead>
                  <tr>
                    <th>Cliente / Razão Social</th>
                    <th>CPF / CNPJ</th>
                    <th>Contato</th>
                    <th>Último Pedido</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {clientesFiltrados.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <strong>{c.nome}</strong>
                        <div className="muted">{c.tipo}</div>
                      </td>
                      <td>{c.documento || '-'}</td>
                      <td>
                        <div>{c.telefone || '-'}</div>
                        <div className="muted">{c.email || '-'}</div>
                      </td>
                      <td>{c.ultimoPedido || '-'}</td>
                      <td>
                        <StatusBadge label={c.status} />
                      </td>
                    </tr>
                  ))}
                  {clientesFiltrados.length === 0 && (
                    <tr>
                      <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                        Nenhum cliente encontrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Funcionário</th>
                    <th>Cargo</th>
                    <th>Contato</th>
                    <th>Nível de Acesso</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {funcionariosFiltrados.map((f) => (
                    <tr key={f.id}>
                      <td>
                        <strong>{f.nome}</strong>
                      </td>
                      <td>{f.cargo}</td>
                      <td>
                        <div>{f.telefone || '-'}</div>
                        <div className="muted">{f.email || '-'}</div>
                      </td>
                      <td>
                        <StatusBadge label={f.perfilNome} />
                      </td>
                      <td>
                        <StatusBadge label={f.status} />
                      </td>
                    </tr>
                  ))}
                  {funcionariosFiltrados.length === 0 && (
                    <tr>
                      <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                        Nenhum funcionário encontrado.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>

          <div className="table-footer" style={{ marginTop: 'auto' }}>
            <span>
              Mostrando{' '}
              {aba === 'clientes' ? clientesFiltrados.length : funcionariosFiltrados.length}{' '}
              registro(s)
            </span>
          </div>
        </div>

        <div className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: 14.5 }}>Funcionários &amp; Acessos</strong>
            <span className="muted">{funcionarios.length} ativos</span>
          </div>
          {funcionarios.length > 0 ? (
            funcionarios.map((f) => (
              <div
                key={f.id}
                style={{
                  padding: '10px 12px',
                  border: '1px solid var(--border-color)',
                  borderRadius: 10,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div>
                  <strong style={{ fontSize: 13 }}>{f.nome}</strong>
                  <div className="muted">{f.cargo}</div>
                </div>
                <StatusBadge label={f.perfilNome} />
              </div>
            ))
          ) : (
            <div className="muted" style={{ fontSize: 13, padding: '12px 0' }}>
              Nenhum funcionário cadastrado.
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={modalClienteOpen}
        title="Cadastrar Novo Cliente"
        onClose={() => setModalClienteOpen(false)}
        footer={
          <>
            <button type="button" className="btn btn-outline" onClick={() => setModalClienteOpen(false)}>
              Cancelar
            </button>
            <button type="submit" form="form-cliente" className="btn btn-primary">
              Salvar Cliente
            </button>
          </>
        }
      >
        <form id="form-cliente" onSubmit={handleSalvarCliente}>
          <div className="form-group">
            <label>Nome Completo / Razão Social</label>
            <input
              className="text-input"
              required
              value={novoCliente.nome}
              onChange={(e) => setNovoCliente({ ...novoCliente, nome: e.target.value })}
            />
          </div>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Tipo</label>
              <select
                className="text-input"
                value={novoCliente.tipo}
                onChange={(e) => setNovoCliente({ ...novoCliente, tipo: e.target.value })}
              >
                <option>Pessoa Física</option>
                <option>Pessoa Jurídica</option>
              </select>
            </div>
            <div className="form-group">
              <label>CPF / CNPJ</label>
              <input
                className="text-input"
                value={novoCliente.documento}
                onChange={(e) => setNovoCliente({ ...novoCliente, documento: e.target.value })}
              />
            </div>
          </div>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Telefone</label>
              <input
                className="text-input"
                value={novoCliente.telefone}
                onChange={(e) => setNovoCliente({ ...novoCliente, telefone: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>E-mail</label>
              <input
                type="email"
                className="text-input"
                value={novoCliente.email}
                onChange={(e) => setNovoCliente({ ...novoCliente, email: e.target.value })}
              />
            </div>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={modalFuncOpen}
        title="Cadastrar Novo Funcionário"
        onClose={() => setModalFuncOpen(false)}
        footer={
          <>
            <button type="button" className="btn btn-outline" onClick={() => setModalFuncOpen(false)}>
              Cancelar
            </button>
            <button type="submit" form="form-func" className="btn btn-primary">
              Salvar Funcionário
            </button>
          </>
        }
      >
        <form id="form-func" onSubmit={handleSalvarFuncionario}>
          <div className="form-group">
            <label>Nome Completo</label>
            <input
              className="text-input"
              required
              value={novoFunc.nome}
              onChange={(e) => setNovoFunc({ ...novoFunc, nome: e.target.value })}
            />
          </div>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Cargo / Função</label>
              <input
                className="text-input"
                required
                value={novoFunc.cargo}
                onChange={(e) => setNovoFunc({ ...novoFunc, cargo: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Nível de Acesso</label>
              <select
                className="text-input"
                value={novoFunc.perfilId}
                onChange={(e) => setNovoFunc({ ...novoFunc, perfilId: e.target.value })}
              >
                {perfis.length === 0 && <option value="">Padrão</option>}
                {perfis.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nome}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Telefone</label>
              <input
                className="text-input"
                value={novoFunc.telefone}
                onChange={(e) => setNovoFunc({ ...novoFunc, telefone: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>E-mail de Acesso</label>
              <input
                type="email"
                className="text-input"
                required
                value={novoFunc.email}
                onChange={(e) => setNovoFunc({ ...novoFunc, email: e.target.value })}
              />
            </div>
          </div>
        </form>
      </Modal>
    </>
  )
}