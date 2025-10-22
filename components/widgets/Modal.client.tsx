'use client'
export default function Modal({ open, onClose, children }:{ open:boolean, onClose:()=>void, children:React.ReactNode }){
  if (!open) return null
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 bg-black/40 grid place-items-center z-50">
      <div className="bg-white rounded-2xl shadow-lift max-w-lg w-full p-4 relative">
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3">✕</button>
        {children}
      </div>
    </div>
  )
}