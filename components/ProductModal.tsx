import React, { useState } from 'react';
import { Product, CartItemVariant } from '../types';
import XMarkIcon from './icons/XMarkIcon';
import IngredientIcon from './IngredientIcon';
import QuantitySelector from './QuantitySelector';
import BurgerIcon from './icons/BurgerIcon';
import MenuIcon from './icons/MenuIcon';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, notes: string, variant: CartItemVariant) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [variant, setVariant] = useState<CartItemVariant>('panino');

  const hasMenuOption = product.menuPrice !== undefined;
  const currentPrice = variant === 'menu' && hasMenuOption ? product.menuPrice! : product.price;

  const handleAddToCartClick = () => {
    onAddToCart(product, quantity, notes, variant);
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img src={product.image} alt={product.name} className="w-full h-64 object-cover rounded-t-lg" />
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 bg-gray-900/50 p-2 rounded-full text-white hover:bg-gray-900/80 transition-colors"
            aria-label="Chiudi modale"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">
          <h2 className="text-3xl font-bold text-white">{product.name}</h2>
          <p className="text-amber-400 text-2xl font-semibold mt-1">€{currentPrice.toFixed(2)}</p>
          <p className="text-gray-300 mt-4">{product.description}</p>

          {product.ingredients && product.ingredients.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xl font-semibold text-white mb-2">Ingredienti</h3>
              <ul className="space-y-2 text-gray-400">
                {product.ingredients.map((ing, index) => (
                  <li key={index} className="flex items-center">
                    <IngredientIcon ingredient={ing} />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.moreImages && product.moreImages.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xl font-semibold text-white mb-2">Altre Immagini</h3>
              <div className="grid grid-cols-2 gap-4">
                {product.moreImages.map((img, index) => (
                  <img key={index} src={img} alt={`${product.name} ${index + 2}`} className="w-full h-32 object-cover rounded-md" />
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="p-6 mt-auto border-t border-gray-700 bg-gray-800 rounded-b-lg">
           {hasMenuOption && (
            <div className="mb-4 grid grid-cols-2 gap-2 rounded-md p-1 bg-gray-700">
            <button 
                onClick={() => setVariant('panino')}
                className={`w-full py-2 text-sm rounded transition-all flex items-center justify-center ${variant === 'panino' ? 'bg-amber-500 text-gray-900 font-bold shadow-md' : 'text-white hover:bg-gray-600'}`}
            >
                <BurgerIcon className="h-5 w-5 mr-2" />
                Panino
            </button>
            <button 
                onClick={() => setVariant('menu')}
                className={`w-full py-2 text-sm rounded transition-all flex items-center justify-center ${variant === 'menu' ? 'bg-amber-500 text-gray-900 font-bold shadow-md' : 'text-white hover:bg-gray-600'}`}
            >
                <MenuIcon className="h-5 w-5 mr-2" />
                Menù
            </button>
            </div>
          )}
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <QuantitySelector quantity={quantity} onQuantityChange={setQuantity} />
            <button onClick={handleAddToCartClick} className="w-full sm:w-auto flex-grow bg-amber-500 text-gray-900 font-bold py-3 px-6 rounded-md hover:bg-amber-400 transition-colors">
              Aggiungi al Carrello
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
