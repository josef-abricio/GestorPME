import { apiRequest } from '../config/api'

/**
 * ============================================================================
 * SERVIÇO DE PRODUTOS E ESTOQUE
 * ============================================================================
 */

// [API] GET /produtos?busca=...&categoria=...&status=...
export async function listarProdutos(filtros = {}) {
  const params = new URLSearchParams(filtros).toString()
  return apiRequest(`/produtos${params ? `?${params}` : ''}`)
}

// [API] POST /produtos
// Body: { nome, sku, categoria, custo, precoVenda, estoque, estoqueMinimo }
export async function criarProduto(payload) {
  return apiRequest('/produtos', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

// [API] PATCH /produtos/:id/estoque
// Body: { quantidade: number, tipo: 'ENTRADA' | 'SAIDA' }
export async function movimentarEstoque(produtoId, quantidade, tipo = 'ENTRADA') {
  return apiRequest(`/produtos/${produtoId}/estoque`, {
    method: 'PATCH',
    body: JSON.stringify({ quantidade, tipo }),
  })
}

// [API] DELETE /produtos/:id
export async function excluirProduto(produtoId) {
  return apiRequest(`/produtos/${produtoId}`, { method: 'DELETE' })
}
