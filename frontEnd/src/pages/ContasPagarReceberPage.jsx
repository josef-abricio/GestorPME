import { useState } from 'react'
import { SearchIcon } from '../components/Icons'
import Modal from '../components/Modal'
import StatusBadge from '../components/StatusBadge'

const formatCurrency = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value) || 0)

export default function ContasPagarReceberPage({
  contas = [],
  setContas,
  podeEditar,
  globalSearch,
}) {
  const [abaTipo, setAbaTipo] = useState('Todas')
  const [busca, setBusca] = useState('')
  const [statusFiltro, setStatusFiltro] = useState('Todos')
  const [modalTipo, setModalTipo] = useState(null)

  const [novaConta, setNovaConta] = useState({
    descricao: '',
    parceiro: '',
    vencimento: '',
    valor: '',
  })

  const termo = (busca || globalSearch || '').toLowerCase()

  const contasFiltradas = contas.filter((c) => {
    const matchTipo = abaTipo === 'Todas' || c.tipo === abaTipo
    const matchBusca =
      (c.descricao || '').toLowerCase().includes(termo) ||
      (c.parceiro || '').toLowerCase().includes(termo)
    const matchStatus = statusFiltro === 'Todos' || c.status === statusFiltro
    return matchTipo && matchBusca && matchStatus
  })

  const totalReceber = contas
    .filter((c) => c.tipo === 'Receber')
    .reduce((acc, c) => acc + (Number(c.valor) || 0), 0)
  const totalPagar = contas
    .filter((c) => c.tipo === 'Pagar')
    .reduce((acc, c) => acc + (Number(c.valor) || 0), 0)
  const saldoPrevisto = totalReceber - totalPagar
  const totalAtrasado = contas
    .filter((c) => c.status === 'Atrasado')
    .reduce((acc, c) => acc + (Number(c.valor) || 0), 0)

  function handleMarcarPago(contaId) {
    setContas?.((prev) =>
      prev.map((c) => (c.id === contaId ? { ...c, status: 'Pago' } : c)),
    )
  }

  function handleCriarConta(e) {
    e.preventDefault()
    if (!novaConta.descricao.trim()) return

    const [ano, mes, dia] = (novaConta.vencimento || '').split('-')
    const dataFormatada = dia ? `${dia}/${mes}/${ano}` : novaConta.vencimento || '-'

    const criada = {
      id: Date.now(),
      tipo: modalTipo,
      descricao: novaConta.descricao,
      parceiro: novaConta.parceiro || 'Não informado',
      vencimento: dataFormatada,
      valor: Number(novaConta.valor) || 0,
      status: 'Pendente',
    }

    setContas?.((prev) => [criada, ...prev])
    setNovaConta({ descricao: '', parceiro: '', vencimento: '', valor: '' })
    setModalTipo(null)
  }

  return (
    <>
      <div className="kpi-grid kpi-4">
        <div className="card kpi-card">
          <div>
            <div className="kpi-label">A Receber (Total)</div>
            <div className="kpi-value" style={{ color: 'var(--green)' }}>
              {formatCurrency(totalReceber)}
            </div>
            <div className="kpi-sub">
              {contas.filter((c) => c.tipo === 'Receber').length} títulos cadastrados
            </div>
          </div>
          <span className="badge tone-green">↓ Entrada</span>
        </div>

        <div className="card kpi-card">
          <div>
            <div className="kpi-label">A Pagar (Total)</div>
            <div className="kpi-value" style={{ color: 'var(--red)' }}>
              {formatCurrency(totalPagar)}
            </div>
            <div className="kpi-sub">
              {contas.filter((c) => c.tipo === 'Pagar').length} contas programadas
            </div>
          </div>
          <span className="badge tone-red">↑ Saída</span>
        </div>

        <div className="card kpi-card">
          <div>
            <div className="kpi-label">Saldo Previsto</div>
            <div
              className="kpi-value"
              style={{ color: saldoPrevisto >= 0 ? 'var(--primary)' : 'var(--red)' }}
            >
              {formatCurrency(saldoPrevisto)}
            </div>
            <div className="kpi-sub">Projeção líquida</div>
          </div>
          <span className="badge tone-blue">Caixa</span>
        </div>

        <div className="card kpi-card">
          <div>
            <div className="kpi-label">Contas em Atraso</div>
            <div className="kpi-value" style={{ color: 'var(--amber)' }}>
              {formatCurrency(totalAtrasado)}
            </div>
            <div className="kpi-sub">
              {contas.filter((c) => c.status === 'Atrasado').length} título(s) vencido(s)
            </div>
          </div>
          <span className="badge tone-amber">Alerta</span>
        </div>
      </div>

      <div className="toolbar">
        <div className="tabs">
          <button
            type="button"
            className={`tab-btn ${abaTipo === 'Todas' ? 'active' : ''}`}
            onClick={() => setAbaTipo('Todas')}
          >
            Todas ({contas.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${abaTipo === 'Receber' ? 'active' : ''}`}
            onClick={() => setAbaTipo('Receber')}
          >
            Contas a Receber ({contas.filter((c) => c.tipo === 'Receber').length})
          </button>
          <button
            type="button"
            className={`tab-btn ${abaTipo === 'Pagar' ? 'active' : ''}`}
            onClick={() => setAbaTipo('Pagar')}
          >
            Contas a Pagar ({contas.filter((c) => c.tipo === 'Pagar').length})
          </button>
        </div>

        <div className="actions-row">
          <button
            type="button"
            className="btn btn-outline"
            disabled={!podeEditar}
            onClick={() => setModalTipo('Pagar')}
          >
            + Nova Conta a Pagar
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!podeEditar}
            onClick={() => setModalTipo('Receber')}
          >
            + Nova Conta a Receber
          </button>
        </div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div className="filter-bar">
          <div className="search-box">
            <SearchIcon />
            <input
              type="text"
              placeholder="Buscar por descrição, cliente ou fornecedor..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
          <select
            className="select-input"
            value={statusFiltro}
            onChange={(e) => setStatusFiltro(e.target.value)}
          >
            <option value="Todos">Todos os Status</option>
            <option value="Pago">Pago</option>
            <option value="Pendente">Pendente</option>
            <option value="Atrasado">Atrasado</option>
          </select>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Tipo</th>
                <th>Descrição</th>
                <th>Cliente / Fornecedor</th>
                <th>Vencimento</th>
                <th>Valor</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {contasFiltradas.map((c) => (
                <tr key={c.id}>
                  <td>
                    <StatusBadge
                      label={c.tipo === 'Receber' ? '↓ Receber' : '↑ Pagar'}
                      tone={c.tipo === 'Receber' ? 'tone-green' : 'tone-red'}
                    />
                  </td>
                  <td>
                    <strong>{c.descricao}</strong>
                  </td>
                  <td>{c.parceiro}</td>
                  <td>{c.vencimento}</td>
                  <td>
                    <strong
                      style={{
                        color: c.tipo === 'Receber' ? 'var(--green)' : 'var(--red)',
                      }}
                    >
                      {c.tipo === 'Receber' ? '+ ' : '- '}
                      {formatCurrency(c.valor)}
                    </strong>
                  </td>
                  <td>
                    <StatusBadge label={c.status} />
                  </td>
                  <td>
                    <div className="row-actions">
                      {c.status !== 'Pago' && (
                        <button
                          type="button"
                          className="act-btn"
                          title="Dar baixa (Marcar como Pago)"
                          disabled={!podeEditar}
                          onClick={() => handleMarcarPago(c.id)}
                        >
                          ✓
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {contasFiltradas.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    Nenhum lançamento financeiro encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>Mostrando {contasFiltradas.length} lançamento(s)</span>
        </div>
      </div>

      <Modal
        isOpen={Boolean(modalTipo)}
        title={modalTipo === 'Receber' ? 'Nova Conta a Receber' : 'Nova Conta a Pagar'}
        onClose={() => setModalTipo(null)}
        footer={
          <>
            <button type="button" className="btn btn-outline" onClick={() => setModalTipo(null)}>
              Cancelar
            </button>
            <button type="submit" form="form-conta" className="btn btn-primary">
              Salvar Lançamento
            </button>
          </>
        }
      >
        <form id="form-conta" onSubmit={handleCriarConta}>
          <div className="form-group">
            <label>Descrição</label>
            <input
              className="text-input"
              required
              placeholder={
                modalTipo === 'Receber'
                  ? 'Ex: Venda a prazo #1090'
                  : 'Ex: Compra de mercadorias'
              }
              value={novaConta.descricao}
              onChange={(e) => setNovaConta({ ...novaConta, descricao: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>{modalTipo === 'Receber' ? 'Cliente' : 'Fornecedor'}</label>
            <input
              className="text-input"
              required
              value={novaConta.parceiro}
              onChange={(e) => setNovaConta({ ...novaConta, parceiro: e.target.value })}
            />
          </div>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Data de Vencimento</label>
              <input
                type="date"
                className="text-input"
                required
                value={novaConta.vencimento}
                onChange={(e) => setNovaConta({ ...novaConta, vencimento: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Valor (R$)</label>
              <input
                type="number"
                step="0.01"
                className="text-input"
                required
                value={novaConta.valor}
                onChange={(e) => setNovaConta({ ...novaConta, valor: e.target.value })}
              />
            </div>
          </div>
        </form>
      </Modal>
    </>
  )
}