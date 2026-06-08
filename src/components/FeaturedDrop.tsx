import { siteContent } from '../lib/siteContent';
import { useEffect, useRef, useState } from 'react';

export default function FeaturedDrop() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const { product } = siteContent.featuredDrop;

  return (
    <section
      id="featured-drop"
      ref={sectionRef}
      className="py-16 md:py-24 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Image Column - 60% */}
          <div
            className={`lg:col-span-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative">
              <div className="aspect-square overflow-hidden bg-background">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Limited Badge */}
              <div className="absolute top-4 right-4 bg-accent text-secondary px-3 py-1 text-xs font-bold uppercase tracking-wide">
                {product.badge}
              </div>
            </div>
          </div>

          {/* Content Column - 40% */}
          <div
            className={`lg:col-span-2 space-y-6 md:space-y-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            <div className="space-y-2">
              <p className="text-sm font-medium text-accent uppercase tracking-widest">
                {siteContent.featuredDrop.sectionHeading}
              </p>
              <h2 className="font-bold text-4xl md:text-5xl tracking-tight text-text leading-none">
                {product.name}
              </h2>
            </div>

            <p className="text-sm font-medium text-text-muted uppercase tracking-wide">
              {product.limitedInfo}
            </p>

            <p className="text-lg text-text-muted leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-3">
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-bold text-text">
                  ${product.price}
                </span>
                <span className="text-sm text-text-muted">
                  (jacket + pant)
                </span>
              </div>
              <p className="text-sm text-text-muted">
                {product.sizes}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="bg-accent text-secondary px-10 py-4 font-medium uppercase tracking-wide hover:bg-[#00DD55] transition-colors duration-200">
                {siteContent.featuredDrop.ctaPrimary}
              </button>
              <a
                href={siteContent.featuredDrop.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-text text-text px-10 py-4 font-medium uppercase tracking-wide hover:bg-text hover:text-surface transition-all duration-200 text-center"
              >
                {siteContent.featuredDrop.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
