import { Package, Zap, Shield, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useEffect, useRef, useState } from 'react';

const iconMap: Record<string, LucideIcon> = {
  Package,
  Zap,
  Shield,
};

export default function WhyXCloth() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            siteContent.whyXCloth.features.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index]);
              }, index * 200);
            });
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
      id="why-xcloth"
      ref={sectionRef}
      className="py-16 md:py-24 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="font-bold text-4xl md:text-5xl tracking-tight text-text">
            {siteContent.whyXCloth.sectionHeading}
          </h2>
          <p className="text-lg md:text-xl text-text-muted">
            {siteContent.whyXCloth.subheading}
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {siteContent.whyXCloth.features.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <div
                key={index}
                className={`border-l-2 border-accent pl-6 transition-all duration-700 ${
                  visibleCards.includes(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
              >
                <Icon size={40} className="text-accent mb-4 stroke-[1.5]" />
                <h3 className="text-xl font-bold text-text mb-3 tracking-tight">
                  {feature.heading}
                </h3>
                <p className="text-text-muted leading-relaxed">
                  {feature.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
