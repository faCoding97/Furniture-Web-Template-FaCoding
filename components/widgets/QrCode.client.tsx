"use client";
import { QRCodeCanvas } from "qrcode.react";
import { useRef, useState } from "react";
import Toast from "./Toast.client";

type Props = {
  url: string;
  size?: number;
  filename?: string;
  className?: string;
  buttonLabel?: string;
};

export default function QrCode({
  url,
  size = 128,
  filename = "qr-furniture-products.png",
  className = "",
  buttonLabel = "Download PNG",
}: Props) {
  // به جای ref به QRCodeCanvas، ref به ظرف والد می‌دیم
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);

  const download = () => {
    const canvas = rootRef.current?.querySelector(
      "canvas"
    ) as HTMLCanvasElement | null;
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = filename;
    a.click();
    setOpen(true);
  };

  return (
    <div ref={rootRef} className={`text-center ${className}`}>
      <QRCodeCanvas value={url} size={size} includeMargin />
      <div className="mt-2">
        <button onClick={download} className="text-sm underline">
          {buttonLabel}
        </button>
      </div>
      <Toast
        message="QR downloaded"
        open={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
