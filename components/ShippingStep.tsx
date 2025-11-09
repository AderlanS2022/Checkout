
import React from 'react';
import { ShippingInfo } from '../types';

interface ShippingStepProps {
  shippingInfo: ShippingInfo;
  onShippingInfoChange: (info: ShippingInfo) => void;
  onNext: () => void;
  onBack: () => void;
}

const ShippingStep: React.FC<ShippingStepProps> = ({ shippingInfo, onShippingInfoChange, onNext, onBack }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onShippingInfoChange({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Informações de Envio</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Nome Completo</label>
                <input type="text" name="fullName" id="fullName" value={shippingInfo.fullName} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"/>
            </div>

            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" name="email" id="email" value={shippingInfo.email} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"/>
            </div>

            <div>
                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Endereço</label>
                <input type="text" name="address" id="address" value={shippingInfo.address} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"/>
            </div>

            <div>
                <label htmlFor="complement" className="block text-sm font-medium text-gray-700">Complemento (Opcional)</label>
                <input type="text" name="complement" id="complement" value={shippingInfo.complement} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"/>
            </div>

            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                <div className="sm:col-span-3">
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700">Cidade</label>
                    <input type="text" name="city" id="city" value={shippingInfo.city} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"/>
                </div>
                <div className="sm:col-span-1">
                    <label htmlFor="state" className="block text-sm font-medium text-gray-700">Estado</label>
                    <input type="text" name="state" id="state" value={shippingInfo.state} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"/>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="zip" className="block text-sm font-medium text-gray-700">CEP</label>
                    <input type="text" name="zip" id="zip" value={shippingInfo.zip} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"/>
                </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <button type="button" onClick={onBack} className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                    &larr; Voltar para o Carrinho
                </button>
                <button type="submit" className="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-transform transform hover:scale-105">
                    Continuar para Pagamento
                </button>
            </div>
        </form>
    </div>
  );
};

export default ShippingStep;
