import React from 'react'
import { createPortal } from 'react-dom'

interface DetailPopupProps {
  isOpen: boolean
  onClose: () => void
  title: string
  data: Record<string, any>
}

export default function DetailPopup({ isOpen, onClose, title, data }: DetailPopupProps) {
  if (!isOpen) return null

  return createPortal(
    <div
      className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button className="text-gray-500 hover:text-black" onClick={onClose}>
            ✕
          </button>
        </header>

        <div className="px-6 py-4 space-y-3 text-sm">
          {Object.entries(data).map(([key, value]) => (
            <div key={key} className="flex justify-between border-b pb-2">
              <span className="font-medium text-gray-700 capitalize">{key.replace(/_/g, ' ')}</span>
              <span className="text-gray-900">
                <span className="text-gray-900">{typeof value === 'string' ? value : value}</span>
              </span>
            </div>
          ))}
        </div>

        <footer className="px-6 py-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200"
          >
            Tutup
          </button>
        </footer>
      </div>
    </div>,
    document.body
  )
}
