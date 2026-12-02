/**
 * Modal reutilizável para cadastros rápidos (Clientes, Produtos, Vendas, Contas, Perfis)
 */
export default function Modal({ isOpen, title, onClose, children, footer }) {
  if (!isOpen) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button
            type="button"
            className="act-btn"
            onClick={onClose}
            aria-label="Fechar janela"
          >
            ✕
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  )
}
