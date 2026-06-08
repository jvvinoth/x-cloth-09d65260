import { ShoppingCart, MessageCircle, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useEffect, useRef, useState } from 'react';

const iconMap: Record<string, LucideIcon> = {
  ShoppingCart,
  MessageCircle,
};

export default function OrderMethods() {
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

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-bold text-4xl md:text-5xl tracking-tight text-text">
            {siteContent.orderMethods.sectionHeading}
          </h2>
        </div>

        {/* Method Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {siteContent.orderMethods.methods.map((method, index) => {
            const Icon = iconMap[method.icon];
            return (
              <div
                key={index}
                className={`bg-background p-8 md:p-10 border border-border transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 0.2}s` }}
              >
                <Icon size={48} className="text-accent mb-6 stroke-[1.5]" />
                <h3 className="text-2xl font-bold text-text mb-4 tracking-tight">
                  {method.heading}
                </h3>
                <p className="text-text-muted leading-relaxed mb-6">
                  {method.description}
                </p>
                <a
                  href={method.ctaLink}
                  target={method.ctaLink?.startsWith('http') ? '_blank' : undefined}
                  rel={method.ctaLink?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-block bg-accent text-secondary px-8 py-3 font-medium uppercase tracking-wide hover:bg-[#00DD55] transition-colors duration-200 w-full md:w-auto text-center"
                >
                  {method.ctaText}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
