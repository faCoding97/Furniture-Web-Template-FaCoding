import site from "@/data/site.json";
import CarouselClient from "@/components/widgets/Carousel.client";
import QrCode from "@/components/widgets/QrCode.client";

export default function Hero() {
  return (
    <section className="relative h-[60vh] min-h-[500px] max-h-[700px] md:h-[70vh] md:min-h-[550px] md:max-h-[800px] overflow-hidden">
      {" "}
      <CarouselClient slides={site.hero.slides} />
      <div className="absolute bottom-6 right-4 bg-white/90 backdrop-blur rounded-2xl p-3 shadow hidden sm:block border border-black/10">
        <div className="text-xs font-medium mb-2 text-gray-700">
          Quick Access
        </div>
        <QrCode url={`${site.org.domain}${site.routes.productsRoot}`} />
      </div>
    </section>
  );
}
