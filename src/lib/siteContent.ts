export interface Product {
  id: number;
  name: string;
  price: string;
  sizes: string;
  image: string;
}

export interface FeaturedProduct {
  name: string;
  description: string;
  price: string;
  sizes: string;
  image: string;
  badge: string;
  limitedInfo: string;
}

export interface Feature {
  icon: string;
  heading: string;
  body: string;
}

export interface OrderMethod {
  icon: string;
  heading: string;
  description: string;
  ctaText: string;
  ctaLink?: string;
}

export interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

export interface SiteContent {
  brand: {
    name: string;
    tagline: string;
  };
  hero: {
    headline: string;
    subtext: string;
    ctaPrimary: string;
    ctaSecondary: string;
    whatsappUrl: string;
  };
  productGrid: {
    sectionHeading: string;
    subheading: string;
    products: Product[];
    whatsappUrl: string;
  };
  featuredDrop: {
    sectionHeading: string;
    product: FeaturedProduct;
    ctaPrimary: string;
    ctaSecondary: string;
    whatsappUrl: string;
  };
  whyXCloth: {
    sectionHeading: string;
    subheading: string;
    features: Feature[];
  };
  orderMethods: {
    sectionHeading: string;
    methods: OrderMethod[];
  };
  footer: {
    brand: {
      name: string;
      description: string;
    };
    sections: {
      shop: {
        title: string;
        links: Array<{ name: string; href: string }>;
      };
      support: {
        title: string;
        links: Array<{ name: string; href: string }>;
      };
      connect: {
        title: string;
        social: SocialLink[];
      };
    };
    legal: string;
  };
}

export const siteContent: SiteContent = {
  brand: {
    name: 'X - CLOTH',
    tagline: 'Raw style. Zero friction.'
  },
  hero: {
    headline: 'RAW STYLE. ZERO FRICTION.',
    subtext: 'The latest streetwear drops, delivered direct. Shop the grid or hit us on WhatsApp — your fit, your way.',
    ctaPrimary: 'SHOP NOW',
    ctaSecondary: 'ORDER ON WHATSAPP',
    whatsappUrl: 'https://wa.me/1234567890'
  },
  productGrid: {
    sectionHeading: 'THE COLLECTION',
    subheading: 'Every piece. Every drop. Right now.',
    whatsappUrl: 'https://wa.me/1234567890',
    products: [
      {
        id: 1,
        name: 'CARGO UTILITY PANT',
        price: '89',
        sizes: 'S–XL',
        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 2,
        name: 'OVERSIZED HOODIE',
        price: '75',
        sizes: 'M–XXL',
        image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 3,
        name: 'GRAPHIC TEE — VOID',
        price: '35',
        sizes: 'S–XL',
        image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 4,
        name: 'BOMBER JACKET',
        price: '145',
        sizes: 'M–XL',
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 5,
        name: 'WIDE LEG DENIM',
        price: '95',
        sizes: '28–36',
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 6,
        name: 'TECH VEST',
        price: '68',
        sizes: 'S–L',
        image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 7,
        name: 'TRACK PANT',
        price: '55',
        sizes: 'S–XL',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80'
      },
      {
        id: 8,
        name: 'LONGLINE TEE',
        price: '42',
        sizes: 'M–XXL',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  featuredDrop: {
    sectionHeading: 'LATEST DROP',
    product: {
      name: 'REFLECTIVE CARGO SET',
      description: 'Technical ripstop fabric with 3M reflective paneling. Articulated knees, multiple utility pockets, adjustable waist. The set that moves with you.',
      price: '165',
      sizes: 'Available in S, M, L, XL',
      image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80',
      badge: 'LIMITED',
      limitedInfo: 'Limited run — 48 pieces only'
    },
    ctaPrimary: 'GET IT NOW',
    ctaSecondary: 'ASK ON WHATSAPP',
    whatsappUrl: 'https://wa.me/1234567890'
  },
  whyXCloth: {
    sectionHeading: 'WHY X - CLOTH',
    subheading: 'No games. Just the essentials.',
    features: [
      {
        icon: 'Package',
        heading: 'DIRECT QUALITY',
        body: 'Curated pieces from trusted manufacturers. Every item vetted for fit, fabric, and durability. No middleman markup.'
      },
      {
        icon: 'Zap',
        heading: 'INSTANT ACCESS',
        body: 'Order through the site or WhatsApp — we respond in minutes. Your way, your speed. Delivery within 3–5 days nationwide.'
      },
      {
        icon: 'Shield',
        heading: 'ZERO HASSLE',
        body: 'Easy returns within 14 days. Size wrong? We swap it. Quality issue? We refund it. Simple.'
      }
    ]
  },
  orderMethods: {
    sectionHeading: 'TWO WAYS TO ORDER',
    methods: [
      {
        icon: 'ShoppingCart',
        heading: 'SHOP THE SITE',
        description: 'Browse the grid, add to cart, checkout with card or mobile money. Instant confirmation, tracking sent to your phone.',
        ctaText: 'START SHOPPING',
        ctaLink: '#product-grid'
      },
      {
        icon: 'MessageCircle',
        heading: 'ORDER ON WHATSAPP',
        description: 'Send us the product name and your size. We confirm stock, share payment options, and ship same-day if you order before 2PM.',
        ctaText: 'OPEN WHATSAPP',
        ctaLink: 'https://wa.me/1234567890'
      }
    ]
  },
  footer: {
    brand: {
      name: 'X - CLOTH',
      description: 'Direct streetwear. Zero friction. Maximum style.'
    },
    sections: {
      shop: {
        title: 'SHOP',
        links: [
          { name: 'All Products', href: '#product-grid' },
          { name: 'Latest Drop', href: '#featured-drop' },
          { name: 'Size Guide', href: '#size-guide' },
          { name: 'Stock Updates', href: '#product-grid' }
        ]
      },
      support: {
        title: 'SUPPORT',
        links: [
          { name: 'Shipping Info', href: '#shipping' },
          { name: 'Returns & Exchanges', href: '#returns' },
          { name: 'Track Order', href: '#track' },
          { name: 'Contact Us', href: '#contact' }
        ]
      },
      connect: {
        title: 'CONNECT',
        social: [
          { name: 'Instagram', icon: 'Instagram', url: 'https://instagram.com/xcloth' },
          { name: 'Twitter', icon: 'Twitter', url: 'https://twitter.com/xcloth' },
          { name: 'WhatsApp', icon: 'MessageCircle', url: 'https://wa.me/1234567890' }
        ]
      }
    },
    legal: '© 2024 X - CLOTH. All rights reserved.'
  }
};
