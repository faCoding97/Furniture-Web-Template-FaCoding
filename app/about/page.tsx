import site from '@/data/site.json'

export const metadata = {
  title: 'About'
}

export default function AboutPage() {
  return (
    <div className={`${site.layout.sectionY}`}>
      <div className={`${site.layout.containerMax} mx-auto px-4`}>
        <h1 className="text-3xl sm:text-4xl font-semibold mb-6">About Furniture Elixflare</h1>
        <p className="max-w-3xl text-lg text-gray-700">
          We’re a Port Elizabeth (Gqeberha) showroom focused on warm, modern furniture.
          Our collections highlight natural materials, careful joinery, and finishes that age
          gracefully. We deliver across the Eastern Cape and offer optional in-room assembly.
        </p>
      </div>
    </div>
  )
}