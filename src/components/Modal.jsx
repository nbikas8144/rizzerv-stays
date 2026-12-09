import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export function Modal({ title, description, children, onDismiss, onKeyDown, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    const trigger = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (trigger?.isConnected) trigger.focus({ preventScroll: true })
    }
  }, [])

  return <dialog ref={ref} className={'site-dialog ' + className} aria-labelledby="dialog-title" aria-describedby="dialog-description"
    onCancel={(event) => { event.preventDefault(); onDismiss() }} onKeyDown={onKeyDown}
    onClick={(event) => {
      if (event.target !== event.currentTarget) return
      const bounds = event.currentTarget.getBoundingClientRect()
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onDismiss()
    }}>
    <div className="dialog-heading">
      <h2 id="dialog-title">{title}</h2>
      <p id="dialog-description">{description}</p>
    </div>
    {children}
    <button type="button" className="dialog-close" aria-label="Close" onClick={onDismiss}><X size={16} /></button>
  </dialog>
}
