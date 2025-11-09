
import React, { useState, useEffect } from 'react';

const ConfirmationStep: React.FC = () => {
  const [redirecting, setRedirecting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRedirecting(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center bg-white p-8 sm:p-12 rounded-lg shadow-xl">
        <div className="mb-6">
            <svg className={`w-16 h-16 ${redirecting ? 'text-indigo-500 animate-spin' : 'text-green-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {redirecting ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                )}
            </svg>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {redirecting ? 'Estamos preparando tudo...' : 'Pedido Recebido!'}
        </h2>
        <p className="mt-4 text-gray-600 max-w-md">
            {redirecting 
                ? 'Você está sendo redirecionado para o ambiente de pagamento seguro da Getnet para finalizar sua compra. Por favor, aguarde.' 
                : 'Obrigado pela sua compra! Você foi redirecionado com sucesso. Acompanhe seu email para mais detalhes do pedido.'
            }
        </p>
         {!redirecting && (
             <button
             onClick={() => window.location.reload()}
             className="mt-8 flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
         >
             Fazer Nova Compra
         </button>
         )}
    </div>
  );
};

export default ConfirmationStep;
