import { useState } from 'react'
import { BoxIcon, BrandLogoIcon, CartIcon, ReportIcon, UsersIcon } from '../components/Icons'

export default function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [lembrar, setLembrar] = useState(true)
  const [erro, setErro] = useState('')
  const [infoMsg, setInfoMsg] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setErro('')
    setInfoMsg('')

    if (!email.trim() || !senha.trim()) {
      setErro('Informe seu e-mail e senha para entrar.')
      return
    }

    if (onLoginSuccess) {
      onLoginSuccess({ email, lembrar })
    }
  }

  function handleEsqueciSenha() {
    setErro('')
    if (!email.trim()) {
      setErro('Digite seu e-mail acima para solicitar a recuperação de senha.')
      return
    }
    setInfoMsg(`Instruções de recuperação enviadas para ${email}.`)
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="login-brand-panel">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <BrandLogoIcon size={22} />
              </div>
              <strong style={{ fontSize: 21, letterSpacing: '-0.3px' }}>GestorPME</strong>
            </div>

            <h1>Administre sua empresa em um só lugar</h1>
            <p>
              Ideal para lojas, papelarias, oficinas e comércios. Controle vendas,
              estoque, clientes e financeiro com segurança.
            </p>
          </div>

          <div className="login-preview-box">
            <div className="login-preview-item">
              <CartIcon size={20} />
              <span>Vendas</span>
            </div>
            <div className="login-preview-item">
              <BoxIcon size={20} />
              <span>Estoque</span>
            </div>
            <div className="login-preview-item">
              <UsersIcon size={20} />
              <span>Clientes</span>
            </div>
            <div className="login-preview-item">
              <ReportIcon size={20} />
              <span>Relatórios</span>
            </div>
          </div>
        </div>

        <form className="login-form-panel" onSubmit={handleSubmit}>
          <h2 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 700 }}>
            Acesso ao Sistema
          </h2>
          <p className="muted" style={{ fontSize: 13.5, marginBottom: 22 }}>
            Entre com suas credenciais conforme seu nível de acesso
          </p>

          {erro && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                background: 'var(--red-soft)',
                color: 'var(--red)',
                fontSize: 12.5,
                marginBottom: 14,
              }}
            >
              {erro}
            </div>
          )}

          {infoMsg && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                background: 'var(--green-soft)',
                color: 'var(--green)',
                fontSize: 12.5,
                marginBottom: 14,
              }}
            >
              {infoMsg}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="login-email">E-mail</label>
            <input
              id="login-email"
              type="email"
              className="text-input"
              placeholder="usuario@empresa.com.br"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-senha">Senha</label>
            <div style={{ position: 'relative' }}>
              <input
                id="login-senha"
                type={mostrarSenha ? 'text' : 'password'}
                className="text-input"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                style={{ paddingRight: 72 }}
              />
              <button
                type="button"
                className="btn-ghost"
                onClick={() => setMostrarSenha((v) => !v)}
                style={{
                  position: 'absolute',
                  right: 6,
                  top: 6,
                  height: 28,
                  padding: '0 8px',
                  border: 'none',
                  borderRadius: 6,
                  fontSize: 12,
                }}
              >
                {mostrarSenha ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 12.5,
              marginBottom: 18,
            }}
          >
            <label style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={lembrar}
                onChange={(e) => setLembrar(e.target.checked)}
              />
              Manter conectado
            </label>
            <button
              type="button"
              className="btn-ghost"
              style={{ border: 'none', padding: 0, color: 'var(--primary)', fontSize: 12.5 }}
              onClick={handleEsqueciSenha}
            >
              Esqueci minha senha
            </button>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Entrar
          </button>
        </form>
      </div>
    </div>
  )
}