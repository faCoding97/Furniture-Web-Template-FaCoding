import site from '@/data/site.json'
import { formatZAR } from '@/lib/utils'

export const metadata = {
  title: 'All Products',
  alternates: { canonical: '/products' }
}

export default function ProductsPage() {
  const products = site.products;
  return (
    <div className={`${site.layout.sectionY}`}>
      <div className={`${site.layout.containerMax} mx-auto px-4`}>
        <h1 className="text-3xl sm:text-4xl font-semibold mb-6">All Products</h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <article key={p.id} className="card-tilt rounded-2xl bg-white shadow-soft overflow-hidden ring-1 ring-black/5">
              <img src={p.image} alt={p.title} className="w-full h-48 object-cover" />
              <div className="p-6 space-y-1.5">
                <h3 className="text-lg font-medium">{p.title}</h3>
                <p className="text-sm text-gray-600">{p.category}</p>
                <p className="mt-2 font-semibold">{formatZAR(p.priceZAR)}</p>
                <ul className="mt-2 text-sm text-gray-700 list-disc list-inside">
                  {(p.highlights || []).slice(0,4).map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}