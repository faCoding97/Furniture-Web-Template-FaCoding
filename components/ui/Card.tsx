import { cn } from '@/lib/utils'
export default function Card({ children, className='' }: {children: React.ReactNode, className?: string}) {
  return <div className={cn('card-tilt rounded-2xl bg-white shadow-soft ring-1 ring-black/5', className)}>{children}</div>
}