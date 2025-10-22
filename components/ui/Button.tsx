import { cn } from '@/lib/utils'
export default function Button({ as='a', href='#', children, className='', ...props }: any) {
  const Comp: any = as === 'button' ? 'button' : 'a'
  return (
    <Comp href={href} className={cn('inline-flex items-center justify-center px-4 py-2 rounded-2xl bg-[var(--brand)] text-white shadow hover:shadow-lift transition', className)} {...props}>
      {children}
    </Comp>
  )
}