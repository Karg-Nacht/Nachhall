import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Icon } from './icons'

export function Dialog({ title, className = '', close, children }: {
  title: string; className?: string; close: () => void; children: ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    const previous = document.activeElement
    const element = dialog.current!
    element.showModal()
    return () => {
      element.close()
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }, [])

  useLayoutEffect(() => heading.current?.focus({ preventScroll: true }), [title])

  return (
    <dialog ref={dialog} className={`dialog ${className}`} aria-labelledby="modal-heading"
      onCancel={event => { event.preventDefault(); close() }}
      onClick={event => { if (event.target === event.currentTarget) close() }}>
      <div className="dialog__inside">
        <button type="button" className="icon-button dialog__close" onClick={close} aria-label="Закрыть"><Icon name="close" /></button>
        <h2 id="modal-heading" ref={heading} tabIndex={-1}>{title}</h2>
        {children}
      </div>
    </dialog>
  )
}
