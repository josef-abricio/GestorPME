import { useState } from 'react'
import Modal from '../components/Modal'
import StatusBadge from '../components/StatusBadge'

const MODULOS = [
  { key: 'dashboard', label: 'Dashboard e Indicadores' },
  { key: 'clientes', label: 'Clientes e Funcionários' },
  { key: 'produtos', label: 'Produtos e Estoque' },
  { key: 'vendas', label: 'Registro de Vendas e Pedidos' },
  { key: 'financeiro', label: 'Contas a Pagar e Receber' },
  { key: 'relatorios', label: 'Relatórios de Faturamento' },
  { key: 'acesso', label: 'Níveis de Acesso' },
]

export default function NiveisAcessoPage({ perfis = [], setPerfis, podeEditar }) {
  const [perfilSelecionadoId, setPerfilSelecionadoId] = useState(perfis[0]?.id || '')
  const [salvoMsg, setSalvoMsg] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [novoPerfil, setNovoPerfil] = useState({ nome: '', descricao: '' })

  const perfilAtual =
    perfis.find((p) => String(p.id) === String(perfilSelecionadoId)) || perfis[0] || null

  function togglePermissao(moduloKey, acaoKey) {
    if (!podeEditar || !perfilAtual) return
    setPerfis?.((prev) =>
      prev.map((perfil) => {
        if (perfil.id !== perfilAtual.id) return perfil
        const atualMod = perfil.permissoes?.[moduloKey] || {}
        return {
          ...perfil,
          permissoes: {
            ...(perfil.permissoes || {}),
            [moduloKey]: {
              ...atualMod,
              [acaoKey]: !atualMod[acaoKey],
            },
          },
        }
      }),
    )
    setSalvoMsg('')
  }

  function handleSalvarAlteracoes() {
    if (!perfilAtual) return
    setSalvoMsg(`Permissões do perfil "${perfilAtual.nome}" atualizadas com sucesso!`)
  }

  function handleCriarPerfil(e) {
    e.preventDefault()
    if (!novoPerfil.nome.trim()) return

    const permissoesPadrao = MODULOS.reduce((acc, m) => {
      acc[m.key] = {
        visualizar: m.key === 'dashboard',
        editar: false,
        excluir: false,
        exportar: false,
      }
      return acc
    }, {})

    const criado = {
      id: `perfil-${Date.now()}`,
      nome: novoPerfil.nome,
      descricao: novoPerfil.descricao || 'Perfil personalizado',
      usuariosCount: 0,
      permissoes: permissoesPadrao,
    }

    setPerfis?.((prev) => [...prev, criado])
    setPerfilSelecionadoId(criado.id)
    setNovoPerfil({ nome: '', descricao: '' })
    setModalOpen(false)
    setSalvoMsg('')
  }

  return (
    <>
      <div className="toolbar">
        <div className="muted" style={{ fontSize: 13 }}>
          Selecione um perfil à esquerda para personalizar as permissões por módulo
        </div>
        <div className="actions-row">
          <button
            type="button"
            className="btn btn-outline"
            disabled={!podeEditar}
            onClick={() => setModalOpen(true)}
          >
            + Novo Perfil
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={!podeEditar || !perfilAtual}
            onClick={handleSalvarAlteracoes}
          >
            Salvar Alterações
          </button>
        </div>
      </div>

      {salvoMsg && (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: 10,
            background: 'var(--green-soft)',
            color: 'var(--green)',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          {salvoMsg}
        </div>
      )}

      <div className="grid-roles">
        <div className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <strong style={{ fontSize: 14.5, marginBottom: 4 }}>Perfis de Acesso</strong>
          {perfis.length > 0 ? (
            perfis.map((perfil) => {
              const selected = perfil.id === perfilAtual?.id
              return (
                <button
                  key={perfil.id}
                  type="button"
                  onClick={() => {
                    setPerfilSelecionadoId(perfil.id)
                    setSalvoMsg('')
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '13px 14px',
                    borderRadius: 10,
                    border: selected ? '1.5px solid var(--primary)' : '1px solid var(--border-color)',
                    background: selected ? 'var(--primary-soft)' : 'var(--bg-surface)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ color: selected ? 'var(--primary-hover)' : 'var(--text-primary)' }}>
                      {perfil.nome}
                    </strong>
                    <StatusBadge
                      label={`${perfil.usuariosCount || 0} usuário(s)`}
                      tone={selected ? 'tone-blue' : 'tone-gray'}
                    />
                  </div>
                  <div className="muted" style={{ marginTop: 4 }}>
                    {perfil.descricao}
                  </div>
                </button>
              )
            })
          ) : (
            <div className="muted" style={{ fontSize: 13, padding: '12px 0' }}>
              Nenhum perfil cadastrado. Clique em "+ Novo Perfil" para criar.
            </div>
          )}
        </div>

        <div className="card" style={{ overflow: 'hidden' }}>
          <div
            style={{
              padding: '16px 20px',
              borderBottom: '1px solid var(--border-color)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <strong style={{ fontSize: 15 }}>
                Matriz de Permissões {perfilAtual ? `— Perfil: ${perfilAtual.nome}` : ''}
              </strong>
              <div className="muted">Controle granular por funcionalidade do sistema</div>
            </div>
            <StatusBadge
              label={podeEditar && perfilAtual ? 'Editável' : 'Somente Leitura'}
              tone={podeEditar && perfilAtual ? 'tone-green' : 'tone-gray'}
            />
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Módulo do Sistema</th>
                  <th style={{ textAlign: 'center' }}>Visualizar</th>
                  <th style={{ textAlign: 'center' }}>Criar / Editar</th>
                  <th style={{ textAlign: 'center' }}>Excluir</th>
                  <th style={{ textAlign: 'center' }}>Exportar</th>
                </tr>
              </thead>
              <tbody>
                {perfilAtual ? (
                  MODULOS.map((mod) => {
                    const perm = perfilAtual.permissoes?.[mod.key] || {}
                    return (
                      <tr key={mod.key}>
                        <td>
                          <strong>{mod.label}</strong>
                        </td>
                        {['visualizar', 'editar', 'excluir', 'exportar'].map((acao) => (
                          <td key={acao} style={{ textAlign: 'center' }}>
                            <button
                              type="button"
                              role="switch"
                              disabled={!podeEditar}
                              aria-checked={Boolean(perm[acao])}
                              className={`switch ${perm[acao] ? 'on' : ''}`}
                              onClick={() => togglePermissao(mod.key, acao)}
                            >
                              <span className="switch-knob" />
                            </button>
                          </td>
                        ))}
                      </tr>
                    )
                  })
                ) : (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                      Selecione ou crie um perfil para configurar as permissões.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        title="Criar Novo Perfil de Acesso"
        onClose={() => setModalOpen(false)}
        footer={
          <>
            <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>
              Cancelar
            </button>
            <button type="submit" form="form-perfil" className="btn btn-primary">
              Criar Perfil
            </button>
          </>
        }
      >
        <form id="form-perfil" onSubmit={handleCriarPerfil}>
          <div className="form-group">
            <label>Nome do Perfil</label>
            <input
              className="text-input"
              required
              placeholder="Ex: Estoquista"
              value={novoPerfil.nome}
              onChange={(e) => setNovoPerfil({ ...novoPerfil, nome: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Descrição</label>
            <input
              className="text-input"
              placeholder="Ex: Acesso ao controle de estoque e entrada de mercadorias"
              value={novoPerfil.descricao}
              onChange={(e) => setNovoPerfil({ ...novoPerfil, descricao: e.target.value })}
            />
          </div>
        </form>
      </Modal>
    </>
  )
}