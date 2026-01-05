
export type ChocolateBase = 'Dark' | 'Milk' | 'White' | 'Ruby' | 'Gold (Caramelized)';

export interface Ingredient {
  id: string;
  name: string;
  category: 'Nut' | 'Fruit' | 'Spice' | 'Crunch' | 'Floral';
}

export interface ChocolateDesign {
  base: ChocolateBase;
  ingredients: Ingredient[];
  texture: 'Smooth' | 'Chunky' | 'Filled' | 'Aerated';
}

export interface ChocolateResult {
  name: string;
  description: string;
  tastingNotes: string[];
  recipe: string;
  imageUrl?: string;
}
