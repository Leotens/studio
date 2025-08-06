export interface Product {
  id: number;
  name: string;
  category: 'Café Caliente' | 'Café Frío' | 'Postres';
  price: number;
  image: string;
  description: string;
  featured: boolean;
  options?: {
    size?: string[];
  };
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Latte',
    category: 'Café Caliente',
    price: 4.5,
    image: 'https://placehold.co/600x600',
    description:
      'Nuestro latte clásico, hecho con un shot de espresso y leche vaporizada, coronado con una delicada capa de espuma. Perfecto para cualquier momento del día.',
    featured: true,
    options: {
      size: ['Pequeño', 'Mediano', 'Grande'],
    },
  },
  {
    id: 2,
    name: 'Croissant',
    category: 'Postres',
    price: 3.0,
    image: 'https://placehold.co/600x400',
    description:
      'Un pastelito de hojaldre mantecoso, laminado y delicado que es perfecto con cualquier café.',
    featured: true,
  },
  {
    id: 3,
    name: 'Americano Helado',
    category: 'Café Frío',
    price: 3.75,
    image: 'https://placehold.co/600x400',
    description:
      'Shots de espresso cubiertos con agua fría producen una ligera capa de crema, luego se sirven sobre hielo.',
    featured: true,
  },
  {
    id: 4,
    name: 'Cappuccino',
    category: 'Café Caliente',
    price: 4.5,
    image: 'https://placehold.co/600x400',
    description:
      'Un equilibrio perfecto de espresso, leche vaporizada y una gruesa capa de espuma.',
    featured: false,
    options: {
      size: ['Pequeño', 'Mediano', 'Grande'],
    },
  },
  {
    id: 5,
    name: 'Cold Brew',
    category: 'Café Frío',
    price: 5.0,
    image: 'https://placehold.co/600x400',
    description:
      'Nuestro cold brew de autor, infusionado durante 12 horas para una experiencia de café suave, de baja acidez y altamente cafeinada.',
    featured: false,
    options: {
      size: ['Pequeño', 'Mediano', 'Grande'],
    },
  },
  {
    id: 6,
    name: 'Tarta de Queso',
    category: 'Postres',
    price: 5.5,
    image: 'https://placehold.co/600x400',
    description:
      'Tarta de queso estilo Nueva York cremosa, rica y decadente con una base de galleta graham.',
    featured: false,
  },
  {
    id: 7,
    name: 'Espresso',
    category: 'Café Caliente',
    price: 3.0,
    image: 'https://placehold.co/600x400',
    description:
      'Un solo shot de nuestro espresso de la casa, con notas de chocolate y cítricos.',
    featured: false,
  },
];
