import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'

interface PopupFormProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  onSubmit?: (e: React.FormEvent) => void
  submitText?: string
}

export default function PopupForm({
  isOpen,
  onClose,
  title,
  children,
  onSubmit,
  submitText = 'Simpan',
}: PopupFormProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return createPortal(
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button className="text-gray-500 hover:text-black" onClick={onClose} aria-label="Tutup">
            ✕
          </button>
        </header>

        <form onSubmit={onSubmit}>
          <div className="px-6 py-4 space-y-4">{children}</div>

          <footer className="flex justify-end gap-3 px-6 py-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm border rounded hover:bg-gray-100"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm bg-pink-600 text-white rounded hover:bg-pink-700"
            >
              {submitText}
            </button>
          </footer>
        </form>
      </div>
    </div>,
    document.body
  )
}
