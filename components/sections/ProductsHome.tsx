import site from '@/data/site.json'
import { formatZAR } from '@/lib/utils'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Reveal from '@/components/widgets/Reveal.client'

export default function ProductsHome(){
  const featured = site.products.slice(0,3)
  return (
    <div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {featured.map((p) => (
          <Reveal key={p.id}>
            <Card>
              <img src={p.image} alt={p.title} className="w-full h-56 object-cover" />
              <div className="p-6 space-y-1.5">
                <h3 className="text-lg font-medium">{p.title}</h3>
                <p className="text-sm text-gray-600">{p.category}</p>
                <p className="mt-2 font-semibold">{formatZAR(p.priceZAR)}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Button href="/products">Browse all products</Button>
      </div>
    </div>
  )
}