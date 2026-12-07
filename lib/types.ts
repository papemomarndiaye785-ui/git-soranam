export interface Brand {
  name: string;
  logoText: string;
  slogan: string;
  description: string;
  whatsappNumber: string;
  contact: {
    phone: string;
    email: string;
    address: string;
    whatsapp: string;
  };
  social: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
  };
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category["id"];
  /** Prix en `currency`. `null` = prix sur demande (le catalogue ne fournit aucun prix). */
  price: number | null;
  currency: string;
  shortDescription: string;
  description: string;
  image: string;
  inStock: boolean;
  featured: boolean;
  createdAt: string;
  /** Référence du modèle (ex. "01.01"). */
  reference?: string;
  /** Nom de la série / collection. */
  series?: string;
  /** Tailles disponibles (vide si non renseigné). */
  sizes?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
