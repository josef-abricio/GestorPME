/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DA API (PONTO PRINCIPAL PARA CONECTAR O BACK-END)
 * ============================================================================
 *
 * Como conectar seu back-end:
 * 1. Crie um arquivo `.env` na raiz da pasta `frontEnd` com:
 *    VITE_API_URL=http://localhost:3000/api   (ajuste para a porta do seu servidor)
 * 2. Use `apiRequest()` nos serviços de `src/services/*.js`.
 */

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

/**
 * Helper genérico para chamadas HTTP usando fetch.
 * Envia Content-Type JSON e o Token JWT salvo no localStorage (quando autenticado).
 */
export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('gestorpme_token')

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}))
    throw new Error(errorBody.message || `Erro na requisição (${response.status})`)
  }

  if (response.status === 204) return null
  return response.json()
}
