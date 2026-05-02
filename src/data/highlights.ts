export type Highlight = {
  title: string;
  description: string;
  icon: 'curcumin' | 'pepper' | 'leaf' | 'kitchen' | 'pack' | 'india';
};

export const highlights: Highlight[] = [
  {
    title: 'High Curcumin Content',
    description: 'Made with turmeric reported to contain 5.39% curcumin.',
    icon: 'curcumin',
  },
  {
    title: 'Black Pepper Enhanced',
    description: 'Blended with black pepper, a natural source of piperine.',
    icon: 'pepper',
  },
  {
    title: 'Naturally Grown Ingredients',
    description: 'Created with carefully sourced turmeric and black pepper.',
    icon: 'leaf',
  },
  {
    title: 'Everyday Kitchen Use',
    description: 'Use in curries, dal, vegetables, soups, golden milk, tea, and warm water.',
    icon: 'kitchen',
  },
  {
    title: '100g Convenient Pack',
    description: 'Easy to store, use daily, and reorder.',
    icon: 'pack',
  },
  {
    title: 'Made in India',
    description: 'Created by The Golden Spice Products, Hyderabad.',
    icon: 'india',
  },
];
