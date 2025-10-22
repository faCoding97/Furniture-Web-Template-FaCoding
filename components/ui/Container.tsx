import site from '@/data/site.json'
export default function Container({children}:{children:React.ReactNode}){
  return <div className={`${site.layout.containerMax} mx-auto px-4`}>{children}</div>
}