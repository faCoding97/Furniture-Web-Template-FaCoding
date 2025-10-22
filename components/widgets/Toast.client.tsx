'use client'
import { useEffect, useState } from 'react'

export default function Toast({ message, open, onClose }: {message: string, open: boolean, onClose: ()=>void}){
  const [visible, setVisible] = useState(open)
  useEffect(()=>{
    setVisible(open)
    if (open) {
      const id = setTimeout(()=>{ setVisible(false); onClose() }, 1600)
      return () => clearTimeout(id)
    }
  },[open, onClose])
  if (!visible) return null
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-black text-white text-sm px-4 py-2 rounded-full shadow">
      {message}
    </div>
  )
}