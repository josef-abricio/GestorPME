import { apiRequest } from '../config/api'

/**
 * ============================================================================
 * SERVIÇO DE AUTENTICAÇÃO E SESSÃO
 * ============================================================================
 */

/**
 * [API] POST /auth/login
 * Body: { email: string, senha: string, lembrar: boolean }
 * Retorno esperado: { token: string, usuario: { id, nome, email, perfilId, perfilNome, empresa } }
 */
export async function loginRequest({ email, senha, lembrar }) {
  const data = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, senha, lembrar }),
  })
  if (data?.token) {
    localStorage.setItem('gestorpme_token', data.token)
  }
  return data
}

/**
 * [API] GET /auth/me
 * Retorna os dados do usuário logado e permissões do perfil.
 */
export async function getSessaoAtual() {
  return apiRequest('/auth/me')
}

/**
 * [API] POST /auth/logout
 */
export async function logoutRequest() {
  localStorage.removeItem('gestorpme_token')
  return apiRequest('/auth/logout', { method: 'POST' })
}
