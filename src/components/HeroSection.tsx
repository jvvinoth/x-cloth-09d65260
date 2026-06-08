import { siteContent } from '../lib/siteContent';
import { useEffect, useRef, useState } from 'react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center bg-background overflow-hidden"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-20 md:py-0 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 lg:space-y-10">
            <div className="space-y-6">
              <h1
                className={`font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight leading-none text-text transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.6s' }}
              >
                {siteContent.hero.headline}
              </h1>
              <p
                className={`text-lg md:text-xl text-text-muted leading-relaxed max-w-xl transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: '0.7s' }}
              >
                {siteContent.hero.subtext}
              </p>
            </div>

            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.8s' }}
            >
              <a
                href="#product-grid"
                className="bg-accent text-secondary px-8 py-4 font-medium uppercase tracking-wide hover:bg-[#00DD55] transition-colors duration-200 text-center"
              >
                {siteContent.hero.ctaPrimary}
              </a>
              <a
                href={siteContent.hero.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-accent text-accent px-8 py-4 font-medium uppercase tracking-wide hover:bg-accent hover:text-secondary transition-all duration-200 text-center"
              >
                {siteContent.hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative lg:absolute lg:right-0 lg:top-0 lg:bottom-0 lg:w-1/2 flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg">
              <div
                className={`relative aspect-[3/4] overflow-hidden transition-all duration-1000 ${
                  isVisible ? 'opacity-90 scale-100' : 'opacity-0 scale-95'
                }`}
                style={{ transitionDelay: '0.4s' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
                  alt="Featured streetwear collection"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
              </div>
              {/* Decorative element */}
              <div className="absolute -z-10 top-8 -right-8 w-full h-full border-2 border-accent/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block">
        <div className="w-6 h-10 border-2 border-text-muted rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-text-muted rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
