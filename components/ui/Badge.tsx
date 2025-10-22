export default function Badge({children}:{children:React.ReactNode}){
  return <span className="inline-flex items-center px-2 py-0.5 text-xs rounded-full bg-[var(--accent)]/15 text-[var(--brand)]">{children}</span>
}