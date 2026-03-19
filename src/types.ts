export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  categoryId: string;
  imageUrl: string;
  imageGallery?: string[];
  callActionText: string;
  isFeatured: boolean;
  features: string[];
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  order: number;
}

export interface HeroSlide {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  buttonText: string;
  order: number;
  isEnabled: boolean;
}

export interface Settings {
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
  siteTitle: string;
  metaTitle: string;
  metaDescription: string;
  footerText: string;
  logoUrl: string;
  faviconUrl: string;
  googleAnalyticsId: string;
  isAnalyticsEnabled: boolean;
  socialLinks: {
    facebook: string;
    twitter: string;
    instagram: string;
    whatsapp: string;
  };
}
