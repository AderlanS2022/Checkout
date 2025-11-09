
import React from 'react';
import { CartItem } from '../types';

interface CartStepProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
  onNext: () => void;
}

const CartStep: React.FC<CartStepProps> = ({ cartItems, onUpdateQuantity, onNext }) => {
  return (
    <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Seu Carrinho</h2>
      {cartItems.length > 0 ? (
        <ul role="list" className="divide-y divide-gray-200">
          {cartItems.map(({ product, quantity }) => (
            <li key={product.id} className="flex py-6">
              <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="ml-4 flex flex-1 flex-col">
                <div>
                  <div className="flex justify-between text-base font-medium text-gray-900">
                    <h3>{product.name}</h3>
                    <p className="ml-4">R$ {(product.price * quantity).toFixed(2)}</p>
                  </div>
                  <p className="mt-1 text-sm text-gray-500">{product.description}</p>
                </div>
                <div className="flex flex-1 items-end justify-between text-sm">
                   <div className="flex items-center border border-gray-300 rounded-md">
                        <button
                        onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                        className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-md"
                        >
                        -
                        </button>
                        <span className="px-4 py-1">{quantity}</span>
                        <button
                        onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                        className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-md"
                        >
                        +
                        </button>
                    </div>

                  <div className="flex">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(product.id, 0)}
                      className="font-medium text-indigo-600 hover:text-indigo-500"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">Seu carrinho está vazio.</p>
      )}

      {cartItems.length > 0 && (
        <div className="mt-8">
            <button
                onClick={onNext}
                className="w-full flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
            >
                Continuar para Envio
            </button>
        </div>
      )}
    </div>
  );
};

export default CartStep;
