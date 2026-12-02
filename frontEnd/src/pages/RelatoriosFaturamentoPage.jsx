import { useState } from 'react'
import StatusBadge from '../components/StatusBadge'

const formatCurrency = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value) || 0)

export default function RelatoriosFaturamentoPage({
  funcionarios = [],
  faturamentoMensal = [],
  podeExportar,
}) {
  const [periodo, setPeriodo] = useState('Semestre (Jul–Dez 2026)')
  const [vendedorFiltro, setVendedorFiltro] = useState('Todos')

  const totalBruto = faturamentoMensal.reduce((acc, m) => acc + (Number(m.faturamento) || 0), 0)
  const totalDespesas = faturamentoMensal.reduce((acc, m) => acc + (Number(m.despesas) || 0), 0)
  const lucroLiquido = totalBruto - totalDespesas
  const margem = totalBruto > 0 ? ((lucroLiquido / totalBruto) * 100).toFixed(1) : '0.0'
  const percentualDespesas = totalBruto > 0 ? ((totalDespesas / totalBruto) * 100).toFixed(1) : '0.0'
  const maxVal = Math.max(...faturamentoMensal.map((m) => Number(m.faturamento) || 0), 1)

  function handleExportarCsv() {
    const linhas = [
      'Mes;Pedidos;Faturamento Bruto;Despesas;Lucro Liquido;Margem %',
      ...faturamentoMensal.map((m) => {
        const fat = Number(m.faturamento) || 0
        const desp = Number(m.despesas) || 0
        const lucro = fat - desp
        const mrg = fat > 0 ? ((lucro / fat) * 100).toFixed(1) : '0.0'
        return `${m.mesCompleto};${m.pedidos};${fat};${desp};${lucro};${mrg}%`
      }),
    ]
    const blob = new Blob([linhas.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'relatorio-faturamento.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <div className="toolbar">
        <div className="actions-row">
          <select
            className="select-input"
            value={periodo}
            onChange={(e) => setPeriodo(e.target.value)}
          >
            <option>Semestre (Jul–Dez 2026)</option>
            <option>Último Trimestre</option>
            <option>Ano Completo 2026</option>
          </select>

          <select
            className="select-input"
            value={vendedorFiltro}
            onChange={(e) => setVendedorFiltro(e.target.value)}
          >
            <option value="Todos">Todos Vendedores</option>
            {funcionarios.map((f) => (
              <option key={f.id} value={f.nome}>
                {f.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="actions-row">
          <button
            type="button"
            className="btn btn-outline"
            disabled={!podeExportar}
            onClick={handleExportarCsv}
          >
            Exportar Excel / CSV
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!podeExportar}
            onClick={() => window.print()}
          >
            Exportar PDF
          </button>
        </div>
      </div>

      <div className="kpi-grid kpi-4">
        <div className="card kpi-card">
          <div>
            <div className="kpi-label">Faturamento Bruto</div>
            <div className="kpi-value">{formatCurrency(totalBruto)}</div>
            <div className="kpi-sub">Total no período</div>
          </div>
          <span className="badge tone-blue">Receita</span>
        </div>

        <div className="card kpi-card">
          <div>
            <div className="kpi-label">Custos e Despesas</div>
            <div className="kpi-value">{formatCurrency(totalDespesas)}</div>
            <div className="kpi-sub">{percentualDespesas}% da receita</div>
          </div>
          <span className="badge tone-red">Saídas</span>
        </div>

        <div className="card kpi-card">
          <div>
            <div className="kpi-label">Lucro Líquido</div>
            <div className="kpi-value" style={{ color: 'var(--green)' }}>
              {formatCurrency(lucroLiquido)}
            </div>
            <div className="kpi-sub">Resultado líquido</div>
          </div>
          <span className="badge tone-green">Lucro</span>
        </div>

        <div className="card kpi-card">
          <div>
            <div className="kpi-label">Margem de Lucro</div>
            <div className="kpi-value">{margem}%</div>
            <div className="kpi-sub">Média do período</div>
          </div>
          <span className="badge tone-amber">Margem</span>
        </div>
      </div>

      <div className="card" style={{ padding: '18px 20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
          }}
        >
          <strong style={{ fontSize: 15 }}>
            Evolução de Faturamento vs. Lucro Líquido ({periodo})
          </strong>
          <div style={{ display: 'flex', gap: 16, fontSize: 12.5, color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--primary)' }}>● Faturamento</span>
            <span style={{ color: 'var(--green)' }}>● Lucro Líquido</span>
          </div>
        </div>

        {faturamentoMensal.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${faturamentoMensal.length}, 1fr)`,
              gap: 20,
              height: 185,
              alignItems: 'end',
              padding: '10px 16px 0',
              borderBottom: '1px solid var(--border-color)',
            }}
          >
            {faturamentoMensal.map((m) => {
              const fat = Number(m.faturamento) || 0
              const desp = Number(m.despesas) || 0
              const lucro = Math.max(0, fat - desp)
              return (
                <div
                  key={m.mes}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 145 }}>
                    <div
                      title={`Faturamento: ${formatCurrency(fat)}`}
                      style={{
                        width: 24,
                        height: `${Math.round((fat / maxVal) * 140)}px`,
                        background: 'var(--primary)',
                        borderRadius: '6px 6px 0 0',
                      }}
                    />
                    <div
                      title={`Lucro: ${formatCurrency(lucro)}`}
                      style={{
                        width: 24,
                        height: `${Math.round((lucro / maxVal) * 140)}px`,
                        background: '#10b981',
                        borderRadius: '6px 6px 0 0',
                      }}
                    />
                  </div>
                  <span className="muted">{m.mes}</span>
                </div>
              )
            })}
          </div>
        ) : (
          <div
            className="muted"
            style={{
              height: 185,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
            }}
          >
            Sem dados de evolução para o período selecionado.
          </div>
        )}
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Mês de Referência</th>
                <th>Qtd. Pedidos</th>
                <th>Faturamento Bruto</th>
                <th>Despesas</th>
                <th>Lucro Líquido</th>
                <th>Margem</th>
              </tr>
            </thead>
            <tbody>
              {[...faturamentoMensal].reverse().map((m) => {
                const fat = Number(m.faturamento) || 0
                const desp = Number(m.despesas) || 0
                const lucro = fat - desp
                const mrg = fat > 0 ? ((lucro / fat) * 100).toFixed(1) : '0.0'
                return (
                  <tr key={m.mes}>
                    <td>
                      <strong>{m.mesCompleto}</strong>
                    </td>
                    <td>{m.pedidos}</td>
                    <td>{formatCurrency(fat)}</td>
                    <td>{formatCurrency(desp)}</td>
                    <td>
                      <strong style={{ color: 'var(--green)' }}>{formatCurrency(lucro)}</strong>
                    </td>
                    <td>
                      <StatusBadge label={`${mrg}%`} tone="tone-green" />
                    </td>
                  </tr>
                )
              })}
              {faturamentoMensal.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    Nenhum registro de faturamento encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}