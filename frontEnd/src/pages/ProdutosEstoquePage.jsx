import { useState } from 'react'
import { SearchIcon } from '../components/Icons'
import Modal from '../components/Modal'
import StatusBadge from '../components/StatusBadge'

const formatCurrency = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value) || 0)

export default function ProdutosEstoquePage({
  produtos = [],
  setProdutos,
  podeEditar,
  podeExcluir,
  globalSearch,
}) {
  const [busca, setBusca] = useState('')
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas')
  const [statusFiltro, setStatusFiltro] = useState('Todos')
  const [modalOpen, setModalOpen] = useState(false)

  const [novoProduto, setNovoProduto] = useState({
    nome: '',
    sku: '',
    categoria: 'Papelaria',
    custo: '',
    precoVenda: '',
    estoque: '',
    estoqueMinimo: '5',
  })

  function getStatusProduto(prod) {
    if (prod.estoque <= 0) return 'Esgotado'
    if (prod.estoque <= prod.estoqueMinimo) return 'Estoque Baixo'
    return 'Normal'
  }

  const termo = (busca || globalSearch || '').toLowerCase()
  const categorias = ['Todas', ...new Set(produtos.map((p) => p.categoria).filter(Boolean))]

  const produtosFiltrados = produtos.filter((p) => {
    const status = getStatusProduto(p)
    const matchBusca =
      (p.nome || '').toLowerCase().includes(termo) ||
      (p.sku || '').toLowerCase().includes(termo)
    const matchCat = categoriaFiltro === 'Todas' || p.categoria === categoriaFiltro
    const matchStatus = statusFiltro === 'Todos' || status === statusFiltro
    return matchBusca && matchCat && matchStatus
  })

  const valorTotalEstoque = produtos.reduce(
    (acc, p) => acc + (Number(p.custo) || 0) * (Number(p.estoque) || 0),
    0,
  )
  const baixoCount = produtos.filter((p) => getStatusProduto(p) === 'Estoque Baixo').length
  const esgotadoCount = produtos.filter((p) => getStatusProduto(p) === 'Esgotado').length

  function handleSalvarProduto(e) {
    e.preventDefault()
    if (!novoProduto.nome.trim()) return

    const criado = {
      id: Date.now(),
      nome: novoProduto.nome,
      sku: novoProduto.sku || `SKU-${Date.now().toString().slice(-4)}`,
      categoria: novoProduto.categoria,
      custo: Number(novoProduto.custo) || 0,
      precoVenda: Number(novoProduto.precoVenda) || 0,
      estoque: Number(novoProduto.estoque) || 0,
      estoqueMinimo: Number(novoProduto.estoqueMinimo) || 5,
    }

    setProdutos?.((prev) => [criado, ...prev])
    setNovoProduto({
      nome: '',
      sku: '',
      categoria: 'Papelaria',
      custo: '',
      precoVenda: '',
      estoque: '',
      estoqueMinimo: '5',
    })
    setModalOpen(false)
  }

  function handleEntradaRapida(produtoId) {
    setProdutos?.((prev) =>
      prev.map((p) => (p.id === produtoId ? { ...p, estoque: p.estoque + 5 } : p)),
    )
  }

  function handleExcluir(produtoId) {
    setProdutos?.((prev) => prev.filter((p) => p.id !== produtoId))
  }

  return (
    <>
      <div className="toolbar">
        <div className="kpi-grid kpi-4" style={{ flex: 1 }}>
          <div className="card kpi-card" style={{ padding: '13px 16px' }}>
            <div>
              <div className="kpi-label">Total de Itens</div>
              <div className="kpi-value" style={{ fontSize: 21 }}>
                {produtos.length}
              </div>
            </div>
            <span className="badge tone-blue">SKUs</span>
          </div>

          <div className="card kpi-card" style={{ padding: '13px 16px' }}>
            <div>
              <div className="kpi-label">Custo em Estoque</div>
              <div className="kpi-value" style={{ fontSize: 21 }}>
                {formatCurrency(valorTotalEstoque)}
              </div>
            </div>
            <span className="badge tone-green">Ativo</span>
          </div>

          <div className="card kpi-card" style={{ padding: '13px 16px' }}>
            <div>
              <div className="kpi-label">Estoque Baixo</div>
              <div className="kpi-value" style={{ fontSize: 21, color: 'var(--amber)' }}>
                {baixoCount}
              </div>
            </div>
            <span className="badge tone-amber">Repor</span>
          </div>

          <div className="card kpi-card" style={{ padding: '13px 16px' }}>
            <div>
              <div className="kpi-label">Esgotados</div>
              <div className="kpi-value" style={{ fontSize: 21, color: 'var(--red)' }}>
                {esgotadoCount}
              </div>
            </div>
            <span className="badge tone-red">Zero</span>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          disabled={!podeEditar}
          onClick={() => setModalOpen(true)}
        >
          + Novo Produto
        </button>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div className="filter-bar">
          <div className="search-box">
            <SearchIcon />
            <input
              type="text"
              placeholder="Buscar por nome ou SKU..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
          <select
            className="select-input"
            value={categoriaFiltro}
            onChange={(e) => setCategoriaFiltro(e.target.value)}
          >
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c === 'Todas' ? 'Todas as Categorias' : c}
              </option>
            ))}
          </select>
          <select
            className="select-input"
            value={statusFiltro}
            onChange={(e) => setStatusFiltro(e.target.value)}
          >
            <option value="Todos">Todos os Status</option>
            <option value="Normal">Normal</option>
            <option value="Estoque Baixo">Estoque Baixo</option>
            <option value="Esgotado">Esgotado</option>
          </select>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Produto / SKU</th>
                <th>Categoria</th>
                <th>Preço de Custo</th>
                <th>Preço de Venda</th>
                <th>Estoque / Mínimo</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtosFiltrados.map((p) => {
                const status = getStatusProduto(p)
                return (
                  <tr key={p.id}>
                    <td>
                      <strong>{p.nome}</strong>
                      <div className="muted">SKU: {p.sku}</div>
                    </td>
                    <td>{p.categoria}</td>
                    <td>{formatCurrency(p.custo)}</td>
                    <td>
                      <strong>{formatCurrency(p.precoVenda)}</strong>
                    </td>
                    <td>
                      {p.estoque} un. <span className="muted">(mín. {p.estoqueMinimo})</span>
                    </td>
                    <td>
                      <StatusBadge label={status} />
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="act-btn"
                          title="Entrada rápida (+5 un.)"
                          disabled={!podeEditar}
                          onClick={() => handleEntradaRapida(p.id)}
                        >
                          +5
                        </button>
                        <button
                          type="button"
                          className="act-btn"
                          title="Excluir produto"
                          disabled={!podeExcluir}
                          onClick={() => handleExcluir(p.id)}
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
              {produtosFiltrados.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    Nenhum produto encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>Mostrando {produtosFiltrados.length} de {produtos.length} produtos</span>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        title="Cadastrar Novo Produto"
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>
              Cancelar
            </button>
            <button type="submit" form="form-produto" className="btn btn-primary">
              Salvar Produto
            </button>
          </>
        }
      >
        <form id="form-produto" onSubmit={handleSalvarProduto}>
          <div className="form-group">
            <label>Nome do Produto</label>
            <input
              className="text-input"
              required
              value={novoProduto.nome}
              onChange={(e) => setNovoProduto({ ...novoProduto, nome: e.target.value })}
            />
          </div>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Código / SKU</label>
              <input
                className="text-input"
                placeholder="Ex: PAP-099"
                value={novoProduto.sku}
                onChange={(e) => setNovoProduto({ ...novoProduto, sku: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Categoria</label>
              <select
                className="text-input"
                value={novoProduto.categoria}
                onChange={(e) => setNovoProduto({ ...novoProduto, categoria: e.target.value })}
              >
                <option>Papelaria</option>
                <option>Oficina</option>
                <option>Papelaria / TI</option>
                <option>Loja / Geral</option>
              </select>
            </div>
          </div>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Preço de Custo (R$)</label>
              <input
                type="number"
                step="0.01"
                className="text-input"
                required
                value={novoProduto.custo}
                onChange={(e) => setNovoProduto({ ...novoProduto, custo: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Preço de Venda (R$)</label>
              <input
                type="number"
                step="0.01"
                className="text-input"
                required
                value={novoProduto.precoVenda}
                onChange={(e) => setNovoProduto({ ...novoProduto, precoVenda: e.target.value })}
              />
            </div>
          </div>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Quantidade Inicial</label>
              <input
                type="number"
                className="text-input"
                required
                value={novoProduto.estoque}
                onChange={(e) => setNovoProduto({ ...novoProduto, estoque: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Estoque Mínimo</label>
              <input
                type="number"
                className="text-input"
                required
                value={novoProduto.estoqueMinimo}
                onChange={(e) => setNovoProduto({ ...novoProduto, estoqueMinimo: e.target.value })}
              />
            </div>
          </div>
        </form>
      </Modal>
    </>
  )
}