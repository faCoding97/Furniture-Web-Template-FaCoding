'use client'
import { QRCodeCanvas } from 'qrcode.react'
import { useRef, useState } from 'react'
import Toast from './Toast.client'

export default function QrCode({ url }:{ url:string }){
  const ref = useRef<HTMLCanvasElement | null>(null)
  const [open, setOpen] = useState(false)
  const download = () => {
    const canvas = ref.current
    if (!canvas) return
    const a = document.createElement('a')
    a.href = canvas.toDataURL('image/png')
    a.download = 'qr-furniture-products.png'
    a.click()
    setOpen(true)
  }
  return (
    <div className="text-center">
      <QRCodeCanvas value={url} size={128} includeMargin={true} ref={ref} />
      <div className="mt-2">
        <button onClick={download} className="text-sm underline">Download PNG</button>
      </div>
      <Toast message="QR downloaded" open={open} onClose={()=>setOpen(false)} />
    </div>
  )
}