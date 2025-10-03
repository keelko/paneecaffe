export type ProductCategory = 'hamburger' | 'sandwich-maiale' | 'sandwich-pollo' | 'veggy' | 'kids-junior' | 'chips' | 'starter' | 'box' | 'dolci' | 'salse' | 'drink';

export interface Product {
  id: number;
  name: string;
  price: number;
  menuPrice?: number;
  description: string;
  image: string;
  category: ProductCategory;
  ingredients?: string[];
  moreImages?: string[];
}

export type CartItemVariant = 'panino' | 'menu';

export interface CartItem {
  product: Product;
  quantity: number;
  notes: string;
  variant: CartItemVariant;
}