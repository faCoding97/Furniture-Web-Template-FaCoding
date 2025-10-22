import site from '@/data/site.json'
import Card from '@/components/ui/Card'
import Reveal from '@/components/widgets/Reveal.client'
import Badge from '@/components/ui/Badge'

export default function ValueProps(){
  return (
    <div className="grid sm:grid-cols-3 gap-10">
      {site.valueProps.slice(0,3).map((v, i)=> (
        <Reveal key={i}>
          <Card className="p-6">
            <Badge>{v.title}</Badge>
            <p className="mt-3 text-gray-700">{v.description}</p>
          </Card>
        </Reveal>
      ))}
    </div>
  )
}