import { Instagram, Twitter, MessageCircle, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  Instagram,
  Twitter,
  MessageCircle,
};

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold tracking-tight text-primary">
              {siteContent.footer.brand.name}
            </h3>
            <p className="text-text-muted leading-relaxed">
              {siteContent.footer.brand.description}
            </p>
          </div>

          {/* Shop Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-text">
              {siteContent.footer.sections.shop.title}
            </h4>
            <ul className="space-y-3">
              {siteContent.footer.sections.shop.links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-text-muted hover:text-accent transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-text">
              {siteContent.footer.sections.support.title}
            </h4>
            <ul className="space-y-3">
              {siteContent.footer.sections.support.links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-text-muted hover:text-accent transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-text">
              {siteContent.footer.sections.connect.title}
            </h4>
            <div className="flex space-x-4">
              {siteContent.footer.sections.connect.social.map((social) => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-muted hover:text-accent transition-colors duration-200"
                    aria-label={social.name}
                  >
                    <Icon size={24} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <p className="text-sm text-text-muted text-center">
            {siteContent.footer.legal}
          </p>
        </div>
      </div>
    </footer>
  );
}
