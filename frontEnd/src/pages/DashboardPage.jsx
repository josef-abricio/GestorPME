import { useState } from 'react'
import StatusBadge from '../components/StatusBadge'

const formatCurrency = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value) || 0)

export default function DashboardPage({
  produtos = [],
  pedidos = [],
  contas = [],
  faturamentoMensal = [],
  vendasPorCategoria = [],
  onNavigate,
}) {
  const [periodo, setPeriodo] = useState('Este Mês')

  const faturamentoMes = pedidos
    .filter((p) => p.status !== 'Cancelado')
    .reduce((acc, p) => acc + (Number(p.valorTotal) || 0), 0)

  const estoqueBaixoCount = produtos.filter((p) => p.estoque <= p.estoqueMinimo).length

  const totalReceber = contas
    .filter((c) => c.tipo === 'Receber' && c.status !== 'Pago')
    .reduce((acc, c) => acc + (Number(c.valor) || 0), 0)

  const totalPagar = contas
    .filter((c) => c.tipo === 'Pagar' && c.status !== 'Pago')
    .reduce((acc, c) => acc + (Number(c.valor) || 0), 0)

  const maxChartVal = Math.max(...faturamentoMensal.map((d) => d.faturamento || 0), 1)

  const radius = 52
  const circumference = 2 * Math.PI * radius
  const segmentos = vendasPorCategoria.reduce((acc, item) => {
    const prevOffset = acc.length > 0 ? acc[acc.length - 1].nextOffset : 0
    const len = ((item.percentual || 0) / 100) * circumference
    acc.push({
      ...item,
      dashArray: `${len} ${circumference - len}`,
      dashOffset: -prevOffset,
      nextOffset: prevOffset + len,
    })
    return acc
  }, [])

  return (
    <>
      <div className="toolbar">
        <div className="muted" style={{ fontSize: 13 }}>
          Visão consolidada do funcionamento da empresa
        </div>
        <select
          className="select-input"
          value={periodo}
          onChange={(e) => setPeriodo(e.target.value)}
        >
          <option>Este Mês</option>
          <option>Últimos 3 Meses</option>
          <option>Este Ano</option>
        </select>
      </div>

      <div className="kpi-grid kpi-4">
        <div className="card kpi-card">
          <div>
            <div className="kpi-label">Faturamento ({periodo})</div>
            <div className="kpi-value">{formatCurrency(faturamentoMes)}</div>
            <div className="kpi-sub">Total acumulado no período</div>
          </div>
          <span className="badge tone-green">Receita</span>
        </div>

        <div className="card kpi-card">
          <div>
            <div className="kpi-label">Vendas e Pedidos</div>
            <div className="kpi-value">{pedidos.length} pedidos</div>
            <div className="kpi-sub">Registrados no sistema</div>
          </div>
          <span className="badge tone-blue">Pedidos</span>
        </div>

        <div className="card kpi-card">
          <div>
            <div className="kpi-label">Contas a Receber / Pagar</div>
            <div className="kpi-value" style={{ fontSize: 19 }}>
              {formatCurrency(totalReceber)} / {formatCurrency(totalPagar)}
            </div>
            <div className="kpi-sub">Previsão em aberto</div>
          </div>
          <span className="badge tone-blue">Caixa</span>
        </div>

        <div
          className="card kpi-card"
          style={{ cursor: 'pointer' }}
          onClick={() => onNavigate?.('produtos')}
        >
          <div>
            <div className="kpi-label">Alertas de Estoque</div>
            <div className="kpi-value">{estoqueBaixoCount} itens</div>
            <div className="kpi-sub">Abaixo do estoque mínimo</div>
          </div>
          <span className="badge tone-amber">Atenção</span>
        </div>
      </div>

      <div className="grid-2-charts">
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
              Faturamento vs. Contas Pagas (Últimos 6 Meses)
            </strong>
            <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--text-secondary)' }}>
              <span>● Faturamento</span>
              <span style={{ color: '#94a3b8' }}>● Contas Pagas</span>
            </div>
          </div>

          {faturamentoMensal.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${faturamentoMensal.length}, 1fr)`,
                gap: 16,
                height: 190,
                alignItems: 'end',
                paddingTop: 12,
                borderBottom: '1px solid var(--border-color)',
              }}
            >
              {faturamentoMensal.map((item) => (
                <div
                  key={item.mes}
                  style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 150 }}>
                    <div
                      title={`Faturamento: ${formatCurrency(item.faturamento)}`}
                      style={{
                        width: 20,
                        height: `${Math.round(((item.faturamento || 0) / maxChartVal) * 145)}px`,
                        background: 'var(--primary)',
                        borderRadius: '6px 6px 0 0',
                      }}
                    />
                    <div
                      title={`Despesas: ${formatCurrency(item.despesas)}`}
                      style={{
                        width: 20,
                        height: `${Math.round(((item.despesas || 0) / maxChartVal) * 145)}px`,
                        background: '#94a3b8',
                        borderRadius: '6px 6px 0 0',
                      }}
                    />
                  </div>
                  <span className="muted">{item.mes}</span>
                </div>
              ))}
            </div>
          ) : (
            <div
              className="muted"
              style={{
                height: 190,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
              }}
            >
              Sem dados de faturamento mensal para exibir.
            </div>
          )}
        </div>

        <div className="card" style={{ padding: '18px 20px' }}>
          <strong style={{ fontSize: 15, display: 'block', marginBottom: 14 }}>
            Vendas por Canal / Categoria
          </strong>
          {vendasPorCategoria.length > 0 ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
              <svg width="136" height="136" viewBox="0 0 136 136">
                <g transform="rotate(-90 68 68)">
                  {segmentos.map((seg) => (
                    <circle
                      key={seg.nome}
                      cx="68"
                      cy="68"
                      r={radius}
                      fill="transparent"
                      stroke={seg.cor}
                      strokeWidth="22"
                      strokeDasharray={seg.dashArray}
                      strokeDashoffset={seg.dashOffset}
                    />
                  ))}
                </g>
              </svg>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                {vendasPorCategoria.map((cat) => (
                  <div
                    key={cat.nome}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: 12.5,
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          background: cat.cor,
                          display: 'inline-block',
                        }}
                      />
                      {cat.nome}
                    </span>
                    <strong>{cat.percentual}%</strong>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div
              className="muted"
              style={{
                height: 150,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
              }}
            >
              Sem dados por categoria disponíveis.
            </div>
          )}
        </div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div
          style={{
            padding: '14px 18px',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <strong style={{ fontSize: 15 }}>Pedidos Recentes e Vencimentos Próximos</strong>
          <button
            type="button"
            className="btn btn-outline"
            style={{ height: 32, padding: '0 12px', fontSize: 12 }}
            onClick={() => onNavigate?.('vendas')}
          >
            Ver todos os pedidos
          </button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Cliente / Parceiro</th>
                <th>Pagamento</th>
                <th>Valor</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.length > 0 ? (
                pedidos.slice(0, 5).map((p) => (
                  <tr key={p.id}>
                    <td>
                      <strong>{p.codigo}</strong>
                    </td>
                    <td>{p.cliente}</td>
                    <td>{p.pagamento}</td>
                    <td>{formatCurrency(p.valorTotal)}</td>
                    <td>
                      <StatusBadge label={p.status} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    Nenhum pedido recente registrado.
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