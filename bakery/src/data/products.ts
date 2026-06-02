export interface Product {
  id: string;
  name: string;
  category: 'Puffs' | 'Pastries' | 'Cakes';
  price: number;
  minOrder: number;
  defaultQty: number;
  image: string;
  prepTime?: string;
}

export const PRODUCTS: Product[] = [
  // Puffs
  {
    id: 'egg-puff',
    name: 'Egg Puff',
    category: 'Puffs',
    price: 20,
    minOrder: 10,
    defaultQty: 10,
    image: '/images/egg-puff.jpg',
  },
  {
    id: 'veg-puff',
    name: 'Veg Puff',
    category: 'Puffs',
    price: 20,
    minOrder: 10,
    defaultQty: 10,
    image: '/images/veg-puff.jpg',
  },
  {
    id: 'chicken-puff',
    name: 'Chicken Puff',
    category: 'Puffs',
    price: 25,
    minOrder: 10,
    defaultQty: 10,
    image: '/images/chicken-puff.jpg',
  },

  // Pastries
  {
    id: 'pineapple-pastry',
    name: 'Pineapple Pastry',
    category: 'Pastries',
    price: 30,
    minOrder: 5,
    defaultQty: 5,
    image: '/images/pineapple-pastry.jpg',
  },
  {
    id: 'butterscotch-pastry',
    name: 'Butterscotch Pastry',
    category: 'Pastries',
    price: 30,
    minOrder: 5,
    defaultQty: 5,
    image: '/images/butterscotch-pastry.jpg',
  },
  {
    id: 'chocolate-pastry',
    name: 'Chocolate Pastry',
    category: 'Pastries',
    price: 30,
    minOrder: 5,
    defaultQty: 5,
    image: '/images/chocolate-pastry.jpg',
  },

  // Cakes (1/2 KG)
  {
    id: 'half-kg-pineapple',
    name: '1/2 KG Pineapple Cake',
    category: 'Cakes',
    price: 200,
    minOrder: 1,
    defaultQty: 1,
    image: '/images/pineapple-cake.jpg',
    prepTime: '30 mins',
  },
  {
    id: 'half-kg-butterscotch',
    name: '1/2 KG Butterscotch Cake',
    category: 'Cakes',
    price: 250,
    minOrder: 1,
    defaultQty: 1,
    image: '/images/butterscotch-cake.jpg',
    prepTime: '30 mins',
  },
  {
    id: 'half-kg-chocolate',
    name: '1/2 KG Chocolate Cake',
    category: 'Cakes',
    price: 250,
    minOrder: 1,
    defaultQty: 1,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600',
    prepTime: '30 mins',
  },
  {
    id: 'half-kg-dryfruit',
    name: '1/2 KG Dryfruit Cake',
    category: 'Cakes',
    price: 300,
    minOrder: 1,
    defaultQty: 1,
    image: '/images/dryfruit-cake.jpg',
    prepTime: '30 mins',
  },

  // Cakes (1 KG)
  {
    id: 'one-kg-pineapple',
    name: '1 KG Pineapple Cake',
    category: 'Cakes',
    price: 400,
    minOrder: 1,
    defaultQty: 1,
    image: '/images/pineapple-cake.jpg',
    prepTime: '1 hr 30 mins',
  },
  {
    id: 'one-kg-butterscotch',
    name: '1 KG Butterscotch Cake',
    category: 'Cakes',
    price: 450,
    minOrder: 1,
    defaultQty: 1,
    image: '/images/butterscotch-cake.jpg',
    prepTime: '1 hr 30 mins',
  },
  {
    id: 'one-kg-chocolate',
    name: '1 KG Chocolate Cake',
    category: 'Cakes',
    price: 450,
    minOrder: 1,
    defaultQty: 1,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600',
    prepTime: '1 hr 30 mins',
  },
  {
    id: 'one-kg-vanilla',
    name: '1 KG Vanilla Cake',
    category: 'Cakes',
    price: 400,
    minOrder: 1,
    defaultQty: 1,
    image: '/images/vanilla-cake.jpg',
    prepTime: '1 hr 30 mins',
  },
  {
    id: 'one-kg-dryfruit',
    name: '1 KG Dryfruit Cake',
    category: 'Cakes',
    price: 650,
    minOrder: 1,
    defaultQty: 1,
    image: '/images/dryfruit-cake.jpg',
    prepTime: '1 hr 30 mins',
  },
  {
    id: 'one-kg-red-velvet',
    name: '1 KG Red Velvet Cake',
    category: 'Cakes',
    price: 700,
    minOrder: 1,
    defaultQty: 1,
    image: '/images/red-velvet-cake.jpg',
    prepTime: '1 hr 30 mins',
  },
];
