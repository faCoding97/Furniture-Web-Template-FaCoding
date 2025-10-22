export default function Accordion({ items }:{ items: {q:string,a:string}[] }){
  return (
    <div className="divide-y divide-black/10">
      {items.map((it, i)=> (
        <details key={i} className="py-3">
          <summary className="cursor-pointer font-medium">{it.q}</summary>
          <div className="mt-2 text-gray-700">{it.a}</div>
        </details>
      ))}
    </div>
  )
}