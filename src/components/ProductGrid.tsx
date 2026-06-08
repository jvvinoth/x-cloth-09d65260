import { MessageCircle, ShoppingCart } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useEffect, useRef, useState } from 'react';

export default function ProductGrid() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = Array.from(entry.target.querySelectorAll('[data-product-card]'));
            cards.forEach((card, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, parseInt(card.getAttribute('data-product-id') || '0')]);
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="product-grid"
      ref={sectionRef}
      className="py-16 md:py-24 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="font-bold text-4xl md:text-5xl tracking-tight text-text">
            {siteContent.productGrid.sectionHeading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted">
            {siteContent.productGrid.subheading}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {siteContent.productGrid.products.map((product) => (
            <div
              key={product.id}
              data-product-card
              data-product-id={product.id}
              className={`group transition-all duration-500 ${
                visibleCards.includes(product.id)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Image Container */}
              <div className="aspect-[3/4] bg-surface overflow-hidden mb-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Product Info */}
              <div className="bg-surface p-4 space-y-3">
                <div>
                  <h3 className="text-lg font-medium text-text leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-bold text-accent mt-1">
                    ${product.price}
                  </p>
                  <p className="text-sm text-text-muted mt-2">
                    {product.sizes}
                  </p>
                </div>

                {/* CTA Row */}
                <div className="grid grid-cols-2 gap-2">
                  <button className="bg-accent text-secondary py-2.5 text-sm font-medium uppercase hover:bg-[#00DD55] transition-colors duration-200">
                    ADD TO CART
                  </button>
                  <a
                    href={`${siteContent.productGrid.whatsappUrl}?text=I'm interested in ${product.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-border text-text py-2.5 hover:border-accent hover:text-accent transition-colors duration-200 flex items-center justify-center"
                    aria-label={`Order ${product.name} on WhatsApp`}
                  >
                    <MessageCircle size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
