import React, { useState } from 'react';
import { Product, CartItemVariant } from '../types';
import QuantitySelector from './QuantitySelector';
import BurgerIcon from './icons/BurgerIcon';
import MenuIcon from './icons/MenuIcon';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number, notes: string, variant: CartItemVariant) => void;
  onViewDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onViewDetails }) => {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [variant, setVariant] = useState<CartItemVariant>('panino');

  const hasMenuOption = product.menuPrice !== undefined;
  const currentPrice = variant === 'menu' && hasMenuOption ? product.menuPrice! : product.price;

  const handleAddToCartClick = () => {
    if (quantity > 0) {
      onAddToCart(product, quantity, notes, variant);
      setQuantity(1);
      setNotes('');
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg group flex flex-col">
      <div className="relative overflow-hidden cursor-pointer" onClick={() => onViewDetails(product)}>
          <img src={product.image} alt={product.name} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out" />
          <div className="absolute inset-0 bg-amber-600/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white">{product.name}</h3>
        <p className="text-amber-400 text-2xl font-semibold mt-1">€{currentPrice.toFixed(2)}</p>
        <p className="text-gray-400 mt-2 text-sm flex-grow">{product.description}</p>
        
        {hasMenuOption && (
            <div className="my-3 grid grid-cols-2 gap-2 rounded-md p-1 bg-gray-700">
            <button 
                onClick={() => setVariant('panino')}
                className={`w-full py-1 text-sm rounded transition-all flex items-center justify-center ${variant === 'panino' ? 'bg-amber-500 text-gray-900 font-bold shadow-md' : 'text-white hover:bg-gray-600'}`}
            >
                <BurgerIcon className="h-4 w-4 mr-2" />
                Panino
            </button>
            <button 
                onClick={() => setVariant('menu')}
                className={`w-full py-1 text-sm rounded transition-all flex items-center justify-center ${variant === 'menu' ? 'bg-amber-500 text-gray-900 font-bold shadow-md' : 'text-white hover:bg-gray-600'}`}
            >
                <MenuIcon className="h-4 w-4 mr-2" />
                Menù (+€{(product.menuPrice! - product.price).toFixed(2)})
            </button>
            </div>
        )}

        <div className="mt-auto">
          <div className="mt-4">
            <label htmlFor={`notes-${product.id}`} className="text-sm text-gray-300">Note (es. intolleranze):</label>
            <input
              id={`notes-${product.id}`}
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-gray-700 text-white border border-gray-600 rounded-md p-2 mt-1 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
              placeholder="Senza cipolla, etc."
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <QuantitySelector quantity={quantity} onQuantityChange={setQuantity} />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                  onClick={() => onViewDetails(product)}
                  className="w-full bg-gray-600 text-white font-bold py-2 px-4 rounded-md hover:bg-gray-500 transition-colors duration-300"
              >
                  Info
              </button>
              <button
                  onClick={handleAddToCartClick}
                  className="w-full bg-amber-500 text-gray-900 font-bold py-2 px-4 rounded-md hover:bg-amber-400 transition-colors duration-300"
              >
                  Aggiungi
              </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
