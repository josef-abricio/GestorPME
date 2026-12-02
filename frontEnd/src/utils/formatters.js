/**
 * Utilitários puros de formatação e definição estrutural dos módulos do sistema.
 */

export const MODULOS_SISTEMA = [
  { key: 'dashboard', label: 'Dashboard e Indicadores' },
  { key: 'clientes', label: 'Clientes e Funcionários' },
  { key: 'produtos', label: 'Produtos e Estoque' },
  { key: 'vendas', label: 'Registro de Vendas e Pedidos' },
  { key: 'financeiro', label: 'Contas a Pagar e Receber' },
  { key: 'relatorios', label: 'Relatórios de Faturamento' },
  { key: 'acesso', label: 'Níveis de Acesso' },
]

export function formatCurrency(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}
