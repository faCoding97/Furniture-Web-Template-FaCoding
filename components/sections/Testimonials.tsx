import site from '@/data/site.json'
import Reveal from '@/components/widgets/Reveal.client'

export default function Testimonials(){
  return (
    <div className="grid sm:grid-cols-2 gap-10">
      {site.testimonials.slice(0,2).map((t,i)=>(
        <Reveal key={i}>
          <blockquote className="rounded-2xl bg-white ring-1 ring-black/5 p-6 shadow-soft card-tilt">
            <p className="italic">“{t.quote}”</p>
            <footer className="mt-3 text-sm text-gray-700">— {t.name}{t.role?`, ${t.role}`:''}</footer>
          </blockquote>
        </Reveal>
      ))}
    </div>
  )
}