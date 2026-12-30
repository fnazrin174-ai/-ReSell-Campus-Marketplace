export const APP_NAME = 'ReSell';
export const APP_TAGLINE = 'Campus Marketplace';

export const STORAGE_KEYS = {
  USERS: 'resell_demo_users_v1',
  SESSION: 'resell_demo_session_v1',
  PRODUCTS: 'resell_demo_products_v1',
  WISHLISTS: 'resell_demo_wishlists_v1',
  MESSAGES: 'resell_demo_contact_messages_v1',
};

export const CATEGORIES = [
  {
    id: 'textbooks',
    label: 'Textbooks',
    shortLabel: 'Books',
    description: 'Coursebooks, study guides & lab manuals',
    icon: 'BookOpen',
    accent: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
  },
  {
    id: 'electronics',
    label: 'Electronics',
    shortLabel: 'Tech',
    description: 'Laptops, monitors, calculators & audio',
    icon: 'Laptop',
    accent: 'bg-sky-50 text-sky-700 border-sky-200/70',
  },
  {
    id: 'furniture',
    label: 'Dorm & Furniture',
    shortLabel: 'Furniture',
    description: 'Desks, chairs, lamps & mini-fridges',
    icon: 'Armchair',
    accent: 'bg-amber-50 text-amber-700 border-amber-200/70',
  },
  {
    id: 'bikes',
    label: 'Bikes & Transit',
    shortLabel: 'Bikes',
    description: 'Bicycles, scooters, locks & helmets',
    icon: 'Bike',
    accent: 'bg-teal-50 text-teal-700 border-teal-200/70',
  },
  {
    id: 'apparel',
    label: 'Campus Apparel',
    shortLabel: 'Apparel',
    description: 'Hoodies, jackets, sneakers & grad gowns',
    icon: 'Shirt',
    accent: 'bg-rose-50 text-rose-700 border-rose-200/70',
  },
  {
    id: 'supplies',
    label: 'Study Supplies',
    shortLabel: 'Supplies',
    description: 'Art kits, whiteboards, bags & stationery',
    icon: 'Backpack',
    accent: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
  },
  {
    id: 'sports',
    label: 'Sports & Fitness',
    shortLabel: 'Sports',
    description: 'Rackets, weights, yoga mats & gear',
    icon: 'Dumbbell',
    accent: 'bg-orange-50 text-orange-700 border-orange-200/70',
  },
  {
    id: 'kitchen',
    label: 'Kitchen & Living',
    shortLabel: 'Kitchen',
    description: 'Kettles, coffee makers, blenders & storage',
    icon: 'Coffee',
    accent: 'bg-lime-50 text-lime-700 border-lime-200/70',
  },
];

export const CONDITIONS = [
  { value: 'like-new', label: 'Like New', description: 'Barely used, no visible wear' },
  { value: 'good', label: 'Good', description: 'Light signs of use, works great' },
  { value: 'fair', label: 'Fair', description: 'Noticeable wear, fully functional' },
  { value: 'well-used', label: 'Well Used', description: 'Heavy cosmetic wear, priced to go' },
];

export const LISTING_STATUSES = [
  { value: 'available', label: 'Available' },
  { value: 'reserved', label: 'Reserved' },
  { value: 'sold', label: 'Sold' },
];

export const CAMPUS_LOCATIONS = [
  'Main Library Steps',
  'Student Union Atrium',
  'North Residence Hall',
  'South Quad Plaza',
  'Engineering Commons',
  'Science Center Lobby',
  'Athletic Complex Entrance',
  'West Campus Cafe',
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Viewed' },
];

export const DEMO_ACCOUNT = {
  email: 'maya.chen@campus.edu',
  password: 'Password123!',
};

export function getCategoryById(id) {
  return CATEGORIES.find((cat) => cat.id === id) || CATEGORIES[0];
}

export function getConditionLabel(value) {
  return CONDITIONS.find((c) => c.value === value)?.label || value;
}

export function getStatusLabel(value) {
  return LISTING_STATUSES.find((s) => s.value === value)?.label || value;
}
