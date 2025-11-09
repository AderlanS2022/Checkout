
import React from 'react';
import { CartItem } from '../types';

interface OrderSummaryProps {
  cartItems: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ cartItems, subtotal, shippingCost, total }) => {
  return (
    <div className="sticky top-8 bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">Resumo do Pedido</h3>
      <ul role="list" className="divide-y divide-gray-200">
        {cartItems.map(({ product, quantity }) => (
          <li key={product.id} className="flex py-4">
            <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="ml-4 flex flex-1 flex-col justify-center">
              <div>
                <div className="flex justify-between text-sm font-medium text-gray-900">
                  <h3>{product.name}</h3>
                  <p className="ml-4">R$ {(product.price * quantity).toFixed(2)}</p>
                </div>
                <p className="mt-1 text-sm text-gray-500">Qtd: {quantity}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 border-t border-gray-200 pt-6 space-y-4">
        <div className="flex items-center justify-between text-base text-gray-600">
          <p>Subtotal</p>
          <p>R$ {subtotal.toFixed(2)}</p>
        </div>
        <div className="flex items-center justify-between text-base text-gray-600">
          <p>Frete</p>
          <p>R$ {shippingCost.toFixed(2)}</p>
        </div>
        <div className="flex items-center justify-between text-lg font-bold text-gray-900 border-t border-gray-200 pt-4">
          <p>Total</p>
          <p>R$ {total.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
