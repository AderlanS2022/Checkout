
import { CartItem, CheckoutStep } from './types';

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    product: {
      id: 1,
      name: 'Fone de Ouvido Premium',
      price: 249.99,
      imageUrl: 'https://picsum.photos/id/1075/200/200',
      description: 'Cancelamento de ruído e alta fidelidade de som.',
    },
    quantity: 1,
  },
  {
    product: {
      id: 2,
      name: 'Smartwatch Pro',
      price: 799.00,
      imageUrl: 'https://picsum.photos/id/2/200/200',
      description: 'Monitore sua saúde e conecte-se com estilo.',
    },
    quantity: 1,
  },
    {
    product: {
      id: 3,
      name: 'Mochila Tech Resistente',
      price: 189.50,
      imageUrl: 'https://picsum.photos/id/1063/200/200',
      description: 'Compartimentos para laptop e à prova d\'água.',
    },
    quantity: 2,
  },
];

export const STEPS = [
  { id: CheckoutStep.CART, name: 'Carrinho' },
  { id: CheckoutStep.SHIPPING, name: 'Envio' },
  { id: CheckoutStep.PAYMENT, name: 'Pagamento' },
];

export const SHIPPING_COST = 25.00;
