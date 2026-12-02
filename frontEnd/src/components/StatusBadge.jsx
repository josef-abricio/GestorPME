/**
 * Badge padronizado para status (Ativo, Estoque Baixo, Concluída, Pendente, etc.)
 */
const TONE_MAP = {
  Ativo: 'tone-green',
  Normal: 'tone-green',
  Concluída: 'tone-green',
  Pago: 'tone-green',
  Receber: 'tone-green',
  'Estoque Baixo': 'tone-amber',
  'Em Aberto': 'tone-amber',
  Pendente: 'tone-amber',
  'Vence Hoje': 'tone-amber',
  Atenção: 'tone-amber',
  Esgotado: 'tone-red',
  Cancelado: 'tone-red',
  Atrasado: 'tone-red',
  Pagar: 'tone-red',
  Administrador: 'tone-blue',
  Gerente: 'tone-green',
  Vendedor: 'tone-amber',
  Financeiro: 'tone-gray',
  Inativo: 'tone-gray',
}

export default function StatusBadge({ label, tone }) {
  const resolvedTone = tone || TONE_MAP[label] || 'tone-gray'
  return <span className={`badge ${resolvedTone}`}>{label}</span>
}
