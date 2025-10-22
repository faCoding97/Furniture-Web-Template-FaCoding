'use client'
import site from '@/data/site.json'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import MapEmbed from '@/components/widgets/MapEmbed.client'
import QrCode from '@/components/widgets/QrCode.client'
import { useCallback } from 'react'

export default function ContactCTA(){
  const onSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Since there's no backend, open mailto prefilled as a friendly action.
    const form = e.currentTarget as HTMLFormElement;
    const data = new FormData(form);
    const name = (data.get('name') || '').toString();
    const email = (data.get('email') || '').toString();
    const phone = (data.get('phone') || '').toString();
    const product = (data.get('product') || '').toString();
    const subject = encodeURIComponent(`Quote request from ${name || 'Website'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nProduct: ${product}`
    );
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
  }, []);

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <div>
        <p className="text-sm text-gray-600">Request a quote</p>
        <form className="mt-3 space-y-3" onSubmit={onSubmit}>
          <Input name="name" placeholder="Full name" required />
          <Input name="email" placeholder="Email address" type="email" required />
          <Input name="phone" placeholder="Phone number" type="tel" />
          <Input name="product" placeholder="Product (optional)" />
          <Button as="button" type="submit">Send via Email</Button>
          <p className="text-xs text-gray-600 mt-2">No backend: this sends a prefilled email from your client.</p>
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