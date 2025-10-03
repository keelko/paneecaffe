import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Product, CartItem, ProductCategory, CartItemVariant } from './types';
import { PRODUCTS } from './constants';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryNav, { CATEGORY_LABELS } from './components/CategoryNav';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartModal from './components/CartModal';
import Footer from './components/Footer';
import ContactInfo from './components/ContactInfo';
import AnimatedBurgerIcon from './components/icons/animated/AnimatedBurgerIcon';
import AnimatedPigIcon from './components/icons/animated/AnimatedPigIcon';
import AnimatedDrinkIcon from './components/icons/animated/AnimatedDrinkIcon';


const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('hamburger');

  const productsByCategory = useMemo(() => {
    return PRODUCTS.reduce((acc, product) => {
      const category = product.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(product);
      return acc;
    }, {} as Record<ProductCategory, Product[]>);
  }, []);

  const orderedCategories = useMemo(() => {
    const order: ProductCategory[] = ['hamburger', 'sandwich-maiale', 'sandwich-pollo', 'veggy', 'kids-junior', 'box', 'chips', 'starter', 'salse', 'dolci', 'drink'];
    return order.filter(cat => productsByCategory[cat] && productsByCategory[cat].length > 0);
  }, [productsByCategory]);

  const handleSelectCategory = useCallback((category: ProductCategory | 'contatti') => {
      if (category === 'contatti') {
          document.getElementById('contatti')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
          document.getElementById(category)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveCategory(category);
      }
  }, []);

  const handleAddToCart = useCallback((product: Product, quantity: number, notes: string, variant: CartItemVariant) => {
    setCartItems(prevItems => {
      const existingItemIndex = prevItems.findIndex(
        item => item.product.id === product.id && item.notes === notes && item.variant === variant
      );

      if (existingItemIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      } else {
        return [...prevItems, { product, quantity, notes, variant }];
      }
    });
  }, []);
  
  const handleUpdateCartQuantity = useCallback((productId: number, notes: string, variant: CartItemVariant, newQuantity: number) => {
    setCartItems(prevItems => {
      if (newQuantity <= 0) {
        return prevItems.filter(item => !(item.product.id === productId && item.notes === notes && item.variant === variant));
      }
      return prevItems.map(item =>
        item.product.id === productId && item.notes === notes && item.variant === variant
          ? { ...item, quantity: newQuantity }
          : item
      );
    });
  }, []);

  const handleViewDetails = useCallback((product: Product) => {
    setSelectedProduct(product);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProduct(null);
  }, []);
  
  const handleCartClick = useCallback(() => {
    setIsCartOpen(prev => !prev);
  }, []);

  const cartItemCount = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);
  
  useEffect(() => {
      if (isCartOpen || selectedProduct) {
          document.body.style.overflow = 'hidden';
      } else {
          document.body.style.overflow = 'auto';
      }
      return () => {
          document.body.style.overflow = 'auto';
      };
  }, [isCartOpen, selectedProduct]);

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <Header cartItemCount={cartItemCount} onCartClick={handleCartClick} />
      <main>
        <Hero />
        <CategoryNav
            categories={orderedCategories}
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
        />
        <div className="container mx-auto px-4 py-8 space-y-16">
            {orderedCategories.map(category => (
                <section 
                    key={category} 
                    id={category} 
                    className="scroll-mt-24"
                >
                    <h2 className="text-3xl font-bold text-amber-400 mb-6 border-b-2 border-gray-700 pb-2 flex items-center gap-3">
                        {category === 'hamburger' && <AnimatedBurgerIcon className="h-10 w-10" />}
                        {category === 'sandwich-maiale' && <AnimatedPigIcon className="h-10 w-10" />}
                        {category === 'drink' && <AnimatedDrinkIcon className="h-10 w-10" />}
                        <span>{CATEGORY_LABELS[category]}</span>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {(productsByCategory[category] || []).map(product => (
                            <ProductCard 
                                key={product.id} 
                                product={product} 
                                onAddToCart={handleAddToCart} 
                                onViewDetails={handleViewDetails}
                            />
                        ))}
                    </div>
                </section>
            ))}
        </div>
        <ContactInfo />
      </main>
      <Footer />
      {selectedProduct && (
        <ProductModal 
            product={selectedProduct} 
            onClose={handleCloseModal} 
            onAddToCart={handleAddToCart} 
        />
      )}
      <CartModal 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems} 
        onUpdateQuantity={handleUpdateCartQuantity}
      />
    </div>
  );
};

export default App;