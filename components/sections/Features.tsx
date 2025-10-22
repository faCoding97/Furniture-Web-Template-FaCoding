import site from '@/data/site.json'
import Reveal from '@/components/widgets/Reveal.client'

export default function Features(){
  return (
    <div className="grid sm:grid-cols-3 gap-10">
      {site.features.slice(0,3).map((f, i)=>(
        <Reveal key={i}>
          <div className="rounded-2xl bg-white ring-1 ring-black/5 p-6 shadow-soft card-tilt">
            <h3 className="font-medium">{f.title}</h3>
            <p className="text-gray-700 mt-2">{f.description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}