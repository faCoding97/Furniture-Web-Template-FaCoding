import site from '@/data/site.json'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-black/10">
      <div className={`${site.layout.containerMax} mx-auto px-4 py-8 grid gap-6 sm:grid-cols-2`}>
        <div>
          <p className="font-semibold">Contact</p>
          <p className="text-sm text-gray-700">{site.contact.address}</p>
          <p className="text-sm text-gray-700"><a href={`tel:${site.contact.phone}`}>{site.contact.phone}</a></p>
          <p className="text-sm text-gray-700"><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
        </div>
        <div className="flex items-center justify-start sm:justify-end">
          <div className="text-center">
            <p className="text-sm text-gray-600">Follow us</p>
            <div className="flex gap-3 justify-center">
              {site.org.social?.instagram && <a className="underline" href={site.org.social.instagram} target="_blank">Instagram</a>}
              {site.org.social?.facebook && <a className="underline" href={site.org.social.facebook} target="_blank">Facebook</a>}
              {site.org.social?.x && <a className="underline" href={site.org.social.x} target="_blank">X</a>}
              {site.org.social?.youtube && <a className="underline" href={site.org.social.youtube} target="_blank">YouTube</a>}
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white border-t border-black/10 py-6">
        <div className={`${site.layout.containerMax} mx-auto px-4 flex items-center justify-center`}>
          {/* REQUIRED SIGNATURE (unchanged) */}
          <p className="text-gray-900 flex flex-col sm:flex-row items-center gap-2 sm:gap-1">
            <span className="whitespace-nowrap">Written by:</span>
            <a
              className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r font-medium rounded-lg transition-all duration-300 transform hover:scale-105 whitespace-nowrap text-sm sm:text-base"
              href="https://elixcode.com/"
              target="_blank"
              rel="noopener noreferrer">
              <img
                src="/logo/logo.png"
                alt="Elix Code Logo"
                className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
              />
              Elix Code
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}