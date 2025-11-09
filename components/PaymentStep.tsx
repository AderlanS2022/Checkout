
import React from 'react';
import { ShippingInfo } from '../types';

interface PaymentStepProps {
    shippingInfo: ShippingInfo;
    onNext: () => void;
    onBack: () => void;
}

const PaymentStep: React.FC<PaymentStepProps> = ({ shippingInfo, onNext, onBack }) => {
    return (
        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Pagamento</h2>

            <div className="mb-8 p-4 border border-gray-200 rounded-md">
                <h3 className="font-semibold text-gray-800 mb-2">Enviar para:</h3>
                <p className="text-gray-600">{shippingInfo.fullName}</p>
                <p className="text-gray-600">{shippingInfo.address}</p>
                <p className="text-gray-600">{`${shippingInfo.city}, ${shippingInfo.state} ${shippingInfo.zip}`}</p>
            </div>

            <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Método de Pagamento</h3>
                <div className="border border-indigo-600 rounded-lg p-4 flex items-center justify-between bg-indigo-50">
                    <div className="flex items-center">
                        <div className="h-6 w-10 bg-gray-200 rounded flex items-center justify-center mr-4">
                            <span className="text-xs font-bold text-gray-600">G</span>
                        </div>
                        <div>
                            <p className="font-semibold text-gray-800">Finalizar com Getnet</p>
                            <p className="text-sm text-gray-600">Você será redirecionado para um ambiente seguro.</p>
                        </div>
                    </div>
                    <div className="h-5 w-5 rounded-full border-2 border-indigo-600 bg-white flex items-center justify-center">
                        <div className="h-2.5 w-2.5 rounded-full bg-indigo-600"></div>
                    </div>
                </div>
            </div>

            <div className="mt-8 flex items-center justify-between pt-6 border-t border-gray-200">
                 <button type="button" onClick={onBack} className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                    &larr; Voltar para Envio
                </button>
                <button
                    onClick={onNext}
                    className="flex items-center justify-center rounded-md border border-transparent bg-green-600 px-8 py-3 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
                >
                    Finalizar Compra com Getnet
                </button>
            </div>
        </div>
    );
}

export default PaymentStep;
