export default function Tabs({ tabs }:{ tabs:{label:string, content:React.ReactNode}[] }){
  return (
    <div>
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {tabs.map((t,i)=>(<a key={i} href={`#tab-${i}`} className="px-3 py-1.5 rounded-full bg-black/5">{t.label}</a>))}
      </div>
      {tabs.map((t,i)=>(<div key={i} id={`tab-${i}`} className="mb-4">{t.content}</div>))}
    </div>
  )
}