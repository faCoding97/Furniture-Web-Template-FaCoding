export default function Input(props: React.InputHTMLAttributes<HTMLInputElement>){
  return <input {...props} className="w-full px-3 py-2 rounded-lg border border-black/10 focus:outline-none focus:ring-2 focus:ring-[var(--brand)]" />
}