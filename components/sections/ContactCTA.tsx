import site from '@/data/site.json'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import MapEmbed from '@/components/widgets/MapEmbed.client'
import QrCode from '@/components/widgets/QrCode.client'

export default function ContactCTA(){
  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <div className="rounded-2xl bg-white ring-1 ring-black/5 p-6 shadow-soft">
        <p className="text-sm text-gray-600">Request a quote</p>
        <form className="mt-3 space-y-3" onSubmit={(e)=>e.preventDefault()}>
          <Input placeholder="Full name" required />
          <Input placeholder="Email address" type="email" required />
          <Input placeholder="Phone number" type="tel" />
          <Input placeholder="Product (optional)" />
          <Button as="button" type="submit">Send (mailto)</Button>
          <p className="text-xs text-gray-600 mt-2">No backend: this demo form does not send data.</p>
        </form>
        <div className="mt-6">
          <p className="text-sm text-gray-700">
            Or contact us directly: <a className="underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a> · <a className="underline" href={`tel:${site.contact.phone}`}>{site.contact.phone}</a>
          </p>
        </div>
        <div className="mt-6">
          <p className="text-sm text-gray-600 mb-2">Scan to view all products</p>
          <QrCode url={`${site.org.domain}${site.routes.productsRoot}`} />
        </div>
      </div>
      <div>
        <MapEmbed embedSrc={site.contact.mapEmbedSrc} query={site.contact.mapQuery} title="Furniture Elixflare on Google Maps" />
      </div>
    </div>
  )
}