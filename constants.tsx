
import { Ingredient, ChocolateBase } from './types';

export const BASES: ChocolateBase[] = ['Dark', 'Milk', 'White', 'Ruby', 'Gold (Caramelized)'];

export const INGREDIENTS: Ingredient[] = [
  { id: '1', name: 'Sea Salt', category: 'Spice' },
  { id: '2', name: 'Roasted Almonds', category: 'Nut' },
  { id: '3', name: 'Hazelnuts', category: 'Nut' },
  { id: '4', name: 'Freeze-dried Raspberries', category: 'Fruit' },
  { id: '5', name: 'Candied Orange Peel', category: 'Fruit' },
  { id: '6', name: 'Chili Flakes', category: 'Spice' },
  { id: '7', name: 'Lavender Buds', category: 'Floral' },
  { id: '8', name: 'Rose Petals', category: 'Floral' },
  { id: '9', name: 'Caramel Shards', category: 'Crunch' },
  { id: '10', name: 'Pistachios', category: 'Nut' },
  { id: '11', name: 'Honeycomb', category: 'Crunch' },
  { id: '12', name: 'Espresso Beans', category: 'Crunch' },
  { id: '13', name: 'Cardamom', category: 'Spice' },
  { id: '14', name: 'Matcha Powder', category: 'Spice' },
  { id: '15', name: 'Pink Peppercorns', category: 'Spice' }
];

export const TEXTURES = ['Smooth', 'Chunky', 'Filled', 'Aerated'];
