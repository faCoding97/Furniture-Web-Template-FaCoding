import site from "@/data/site.json";
import Hero from "@/components/sections/Hero";
import ValueProps from "@/components/sections/ValueProps";
import ProductsHome from "@/components/sections/ProductsHome";
import Features from "@/components/sections/Features";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import ContactCTA from "@/components/sections/ContactCTA.client";

export default function Page() {
  return (
    <div>
      
      <Hero />

      <section
        id="why-us"
        aria-labelledby="why-us-heading"
        className={`anchor-section ${site.layout.sectionY}`}>
        <div className={`${site.layout.containerMax} mx-auto px-4`}>
          <div className="section-panel">
            <h2
              id="why-us-heading"
              className="text-2xl sm:text-3xl font-semibold">
              Why Choose Us
            </h2>
            <div className="section-divider"></div>
            <ValueProps />
          </div>
        </div>
      </section>

      <section
        id="products"
        aria-labelledby="products-heading"
        className={`anchor-section ${site.layout.sectionY}`}>
        <div className={`${site.layout.containerMax} mx-auto px-4`}>
          <div className="section-panel">
            <h2
              id="products-heading"
              className="text-2xl sm:text-3xl font-semibold">
              Featured Products
            </h2>
            <div className="section-divider"></div>
            <ProductsHome />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="features-heading"
        className={`anchor-section ${site.layout.sectionY}`}>
        <div className={`${site.layout.containerMax} mx-auto px-4`}>
          <div className="section-panel">
            <h2
              id="features-heading"
              className="text-2xl sm:text-3xl font-semibold">
              Features
            </h2>
            <div className="section-divider"></div>
            <Features />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="testimonials-heading"
        className={`anchor-section ${site.layout.sectionY}`}>
        <div className={`${site.layout.containerMax} mx-auto px-4`}>
          <div className="section-panel">
            <h2
              id="testimonials-heading"
              className="text-2xl sm:text-3xl font-semibold">
              Testimonials
            </h2>
            <div className="section-divider"></div>
            <Testimonials />
          </div>
        </div>
      </section>

      <section
        id="faq"
        aria-labelledby="faq-heading"
        className={`anchor-section ${site.layout.sectionY}`}>
        <div className={`${site.layout.containerMax} mx-auto px-4`}>
          <div className="section-panel">
            <h2 id="faq-heading" className="text-2xl sm:text-3xl font-semibold">
              FAQ
            </h2>
            <div className="section-divider"></div>
            <FAQ />
          </div>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className={`anchor-section ${site.layout.sectionY}`}>
        <div className={`${site.layout.containerMax} mx-auto px-4`}>
          <div className="section-panel">
            <h2
              id="contact-heading"
              className="text-2xl sm:text-3xl font-semibold">
              Contact
            </h2>
            <div className="section-divider"></div>
            <ContactCTA />
          </div>
        </div>
      </section>
    </div>
  );
}
