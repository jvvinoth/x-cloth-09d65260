import { Menu, X, ShoppingCart, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { siteContent } from '../lib/siteContent';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'SHOP', href: '#product-grid' },
    { name: 'LATEST DROP', href: '#featured-drop' },
    { name: 'WHY US', href: '#why-xcloth' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-secondary/95 backdrop-blur-md border-b border-border' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="text-xl md:text-2xl font-bold tracking-tight text-primary">
            {siteContent.brand.name}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-text-muted hover:text-primary transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={siteContent.hero.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-text-muted hover:text-primary transition-colors duration-200"
              aria-label="Contact on WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
            <button
              className="p-2 text-text-muted hover:text-primary transition-colors duration-200 relative"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={20} />
              <span className="absolute -top-1 -right-1 bg-accent text-secondary text-xs w-5 h-5 flex items-center justify-center font-bold">
                0
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-text hover:text-primary transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-secondary border-t border-border">
          <nav className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block text-base font-medium text-text hover:text-primary transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-border space-y-3">
              <a
                href={siteContent.hero.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-base font-medium text-text hover:text-primary transition-colors duration-200"
              >
                <MessageCircle size={20} />
                <span>WHATSAPP</span>
              </a>
              <button className="flex items-center space-x-3 text-base font-medium text-text hover:text-primary transition-colors duration-200">
                <ShoppingCart size={20} />
                <span>CART (0)</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
