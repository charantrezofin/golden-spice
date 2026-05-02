export const product = {
  name: 'Shyamala Turmeric + Black Pepper',
  shortName: 'Shyamala Turmeric',
  packSize: '100g',
  form: 'Powder',
  curcumin: '5.39%',
  brand: 'The Golden Spice Products',
  origin: 'Hyderabad, India',
  price: 199,
  currency: '₹',
};

export const heroHighlights = [
  { label: '5.39% Curcumin', icon: 'sparkle' },
  { label: 'Turmeric + Black Pepper', icon: 'leaf' },
  { label: '100g Pack', icon: 'box' },
  { label: 'Daily Use', icon: 'sun' },
] as const;

export const navLinks = [
  { label: 'Product', href: '#product' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Usage', href: '#usage' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const;
