import { apiRequest } from '../config/api'

/**
 * ============================================================================
 * SERVIÇO DE CLIENTES E FUNCIONÁRIOS
 * ============================================================================
 */

// [API] GET /clientes?busca=...&status=...
export async function listarClientes(filtros = {}) {
  const params = new URLSearchParams(filtros).toString()
  return apiRequest(`/clientes${params ? `?${params}` : ''}`)
}

// [API] POST /clientes
// Body: { nome, tipo, documento, telefone, email, status }
export async function criarCliente(payload) {
  return apiRequest('/clientes', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

// [API] GET /funcionarios
export async function listarFuncionarios() {
  return apiRequest('/funcionarios')
}

// [API] POST /funcionarios
// Body: { nome, cargo, email, telefone, perfilId }
export async function criarFuncionario(payload) {
  return apiRequest('/funcionarios', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
