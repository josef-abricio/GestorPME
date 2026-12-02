import { apiRequest } from '../config/api'

/**
 * ============================================================================
 * SERVIÇO DE DASHBOARD, VENDAS, FINANCEIRO, RELATÓRIOS E NÍVEIS DE ACESSO
 * ============================================================================
 */

// [API] GET /dashboard/resumo?periodo=...
export async function getDashboardResumo(periodo) {
  const params = periodo ? `?periodo=${encodeURIComponent(periodo)}` : ''
  return apiRequest(`/dashboard/resumo${params}`)
}

// [API] GET /vendas
export async function listarVendas() {
  return apiRequest('/vendas')
}

// [API] POST /vendas
// Body: { clienteId, vendedorId, itens, pagamento, valorTotal, status }
export async function criarVenda(payload) {
  return apiRequest('/vendas', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

// [API] PATCH /vendas/:id/status
export async function atualizarStatusVenda(vendaId, status) {
  return apiRequest(`/vendas/${vendaId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
}

// [API] GET /financeiro/contas
export async function listarContasFinanceiras() {
  return apiRequest('/financeiro/contas')
}

// [API] POST /financeiro/contas
// Body: { tipo: 'Receber' | 'Pagar', descricao, parceiro, vencimento, valor, status }
export async function criarContaFinanceira(payload) {
  return apiRequest('/financeiro/contas', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

// [API] PATCH /financeiro/contas/:id/pagar
export async function baixarContaFinanceira(contaId) {
  return apiRequest(`/financeiro/contas/${contaId}/pagar`, {
    method: 'PATCH',
  })
}

// [API] GET /relatorios/faturamento?periodo=...&vendedor=...
export async function getRelatorioFaturamento(filtros = {}) {
  const params = new URLSearchParams(filtros).toString()
  return apiRequest(`/relatorios/faturamento${params ? `?${params}` : ''}`)
}

// [API] GET /perfis-acesso
export async function listarPerfisAcesso() {
  return apiRequest('/perfis-acesso')
}

// [API] PUT /perfis-acesso/:id/permissoes
export async function salvarPermissoesPerfil(perfilId, permissoes) {
  return apiRequest(`/perfis-acesso/${perfilId}/permissoes`, {
    method: 'PUT',
    body: JSON.stringify({ permissoes }),
  })
}

// [API] POST /perfis-acesso
export async function criarPerfilAcesso(payload) {
  return apiRequest('/perfis-acesso', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
