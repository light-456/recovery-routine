import { useEffect, useRef } from 'react'
import Button from './Button.jsx'

// 되돌릴 수 없는 일을 하기 전에 한 번 더 묻는 창
export default function ConfirmDialog({ open, title, message, confirmLabel, pending, error, onConfirm, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog className="dialog" ref={ref} onClose={onClose} aria-labelledby="dialog-title">
      <h2 className="dialog__title" id="dialog-title">{title}</h2>
      <p>{message}</p>
      {error && <p className="form__failed" role="alert">{error}</p>}
      <div className="actions">
        <Button pending={pending} pendingText="삭제하는 중" onClick={onConfirm}>{confirmLabel}</Button>
        <Button variant="text" onClick={onClose}>취소</Button>
      </div>
    </dialog>
  )
}
