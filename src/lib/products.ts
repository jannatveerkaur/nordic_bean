import coffeeBag1 from '@/assets/coffee-bag-1.jpg';
import coffeeBag2 from '@/assets/coffee-bag-2.jpg';
import coffeeBag3 from '@/assets/coffee-bag-3.jpg';
import coffeeGear1 from '@/assets/coffee-gear-1.jpg';
import coffeeGear2 from '@/assets/coffee-gear-2.jpg';
import coffeeGear3 from '@/assets/coffee-gear-3.jpg';
import subscription1 from '@/assets/subscription-1.jpg';

export type Category = 'all' | 'roasts' | 'gear' | 'subscriptions';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
}

export const products: Product[] = [
  { id: '1', name: 'Oslo Morning Blend', price: 18, category: 'roasts', image: coffeeBag1 },
  { id: '2', name: 'Midnight Dark Roast', price: 20, category: 'roasts', image: coffeeBag2 },
  { id: '3', name: 'Bergen Light Roast', price: 17, category: 'roasts', image: coffeeBag3 },
  { id: '4', name: 'Ceramic Pour-Over Set', price: 45, category: 'gear', image: coffeeGear1 },
  { id: '5', name: 'Precision Hand Grinder', price: 65, category: 'gear', image: coffeeGear2 },
  { id: '6', name: 'Sage Stoneware Mug', price: 24, category: 'gear', image: coffeeGear3 },
  { id: '7', name: 'Monthly Discovery Box', price: 36, category: 'subscriptions', image: subscription1 },
];
