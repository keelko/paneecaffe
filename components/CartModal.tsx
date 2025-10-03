import React, { useState, useMemo } from 'react';
import { CartItem, CartItemVariant } from '../types';
import XMarkIcon from './icons/XMarkIcon';
import QuantitySelector from './QuantitySelector';
import LocationMarkerIcon from './icons/LocationMarkerIcon';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, notes: string, variant: CartItemVariant, newQuantity: number) => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, cartItems, onUpdateQuantity }) => {
  const [address, setAddress] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  const totalPrice = useMemo(() => {
    return cartItems.reduce((total, item) => {
      const price = item.variant === 'menu' && item.product.menuPrice ? item.product.menuPrice : item.product.price;
      return total + price * item.quantity;
    }, 0);
  }, [cartItems]);

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setIsLocating(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
          setAddress(mapsLink);
          setIsLocating(false);
        },
        (error) => {
          console.error("Error getting location: ", error);
          alert("Impossibile recuperare la posizione. Assicurati di aver dato i permessi.");
          setIsLocating(false);
        }
      );
    } else {
      alert("La geolocalizzazione non è supportata da questo browser.");
    }
  };

  const handleSendWhatsApp = () => {
    if (!address.trim()) {
      alert("Per favore, inserisci un indirizzo o rileva la tua posizione.");
      return;
    }

    const whatsappNumber = "3908251728034";
    let message = "🍔 *NUOVO ORDINE - PANE & CAFFÈ* ☕\n\n";
    
    message += "Ecco il mio ordine:\n";
    message += "-----------------------------------\n";

    cartItems.forEach(item => {
      message += `*${item.quantity}x* ${item.product.name}`;
      if (item.product.menuPrice) {
        message += ` *(Menù)*`;
      }
      const price = item.variant === 'menu' && item.product.menuPrice ? item.product.menuPrice : item.product.price;
      message += ` - *€${(price * item.quantity).toFixed(2)}*\n`;

      if (item.notes) message += `   _(${item.notes})_\n`;
    });

    message += "-----------------------------------\n";
    message += `*TOTALE:* *€${totalPrice.toFixed(2)}*\n\n`;
    message += `📍 *INDIRIZZO DI CONSEGNA:*\n${address}\n\n`;
    message += "Grazie!";

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center" onClick={onClose}>
      <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h2 className="text-2xl font-bold text-white">Il Tuo Carrello</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-700" aria-label="Chiudi carrello"><XMarkIcon className="h-6 w-6" /></button>
        </div>

        <div className="p-4 flex-grow overflow-y-auto">
          {cartItems.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Il carrello è vuoto.</p>
          ) : (
            <ul className="divide-y divide-gray-700">
              {cartItems.map(item => {
                  const price = item.variant === 'menu' && item.product.menuPrice ? item.product.menuPrice : item.product.price;
                  return (
                    <li key={`${item.product.id}-${item.notes}-${item.variant}`} className="py-4 flex items-start space-x-4">
                      <img src={item.product.image} alt={item.product.name} className="w-16 h-16 object-cover rounded-md" />
                      <div className="flex-grow">
                        <p className="font-bold">{item.product.name} {item.variant === 'menu' && item.product.menuPrice ? '(Menù)' : ''}</p>
                        {item.notes && <p className="text-sm text-gray-400 italic">Nota: {item.notes}</p>}
                        <p className="text-amber-400">€{price.toFixed(2)}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <QuantitySelector 
                          quantity={item.quantity} 
                          onQuantityChange={(newQuantity) => onUpdateQuantity(item.product.id, item.notes, item.variant, newQuantity)} 
                        />
                        <span className="text-lg font-semibold mt-1">€{(price * item.quantity).toFixed(2)}</span>
                      </div>
                    </li>
                  );
                })}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 border-t border-gray-700 bg-gray-800/80 backdrop-blur-sm">
            <div className="flex justify-between items-center text-xl font-bold mb-4">
              <span>Totale</span>
              <span>€{totalPrice.toFixed(2)}</span>
            </div>
            <div className="mb-4">
              <label htmlFor="address" className="block text-sm font-medium text-gray-300 mb-1">Indirizzo di consegna</label>
              <div className="flex gap-2">
                 <input
                  id="address"
                  type="text"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="w-full bg-gray-700 text-white border border-gray-600 rounded-md p-2 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
                  placeholder="Via, numero civico, città"
                />
                <button 
                  onClick={handleGetLocation} 
                  disabled={isLocating}
                  className="p-2 bg-blue-600 rounded-md hover:bg-blue-500 disabled:bg-gray-500 flex items-center justify-center" 
                  aria-label="Rileva posizione GPS"
                >
                  {isLocating ? <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> : <LocationMarkerIcon className="h-5 w-5"/>}
                </button>
              </div>
            </div>
            <button
              onClick={handleSendWhatsApp}
              className="w-full bg-green-500 text-white font-bold py-3 px-4 rounded-md hover:bg-green-600 transition-colors duration-300"
            >
              Invia Ordine su WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;