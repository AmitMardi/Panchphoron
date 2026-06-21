export type MenuItem = {
  id: string;
  name: string;
  price: number | string;
  servingSize?: string;
  veg: boolean;
  description?: string;
  image?: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

export const menuData: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    items: [
      { id: "s1", name: "Paneer Pakora", price: 120, servingSize: "6P", veg: true },
      { id: "s2", name: "Crispy Chilli Baby Corn", price: 150, veg: true },
      { id: "s3", name: "Chicken Pakora", price: 150, servingSize: "6P", veg: false },
      { id: "s4", name: "Crispy Chicken", price: 200, veg: false },
    ]
  },
  {
    id: "kabab-tandoor",
    name: "Kabab & Tandoor",
    items: [
      { id: "k1", name: "Paneer Tikka Kabab", price: 180, veg: true },
      { id: "k2", name: "Chicken Tikka Kabab", price: 220, servingSize: "6P", veg: false },
      { id: "k3", name: "Chicken Reshmi Kabab", price: 240, servingSize: "6P", veg: false },
      { id: "k4", name: "Tandoori Chicken (Half)", price: 250, veg: false },
      { id: "k5", name: "Tandoori Chicken (Full)", price: 450, veg: false },
    ]
  },
  {
    id: "chinese",
    name: "Chinese",
    items: [
      { id: "c1", name: "Veg Fried Rice", price: 130, veg: true },
      { id: "c2", name: "Egg Fried Rice", price: 150, veg: false },
      { id: "c3", name: "Chicken Fried Rice", price: 180, veg: false },
      { id: "c4", name: "Mixed Fried Rice", price: 220, veg: false },
      { id: "c5", name: "Chilli Chicken (Dry/Gravy)", price: 180, servingSize: "6P", veg: false },
      { id: "c6", name: "Garlic Chicken", price: 190, servingSize: "6P", veg: false },
    ]
  },
  {
    id: "indian-veg",
    name: "Indian (Vegetarian)",
    items: [
      { id: "iv1", name: "Aloo Dum", price: 80, veg: true },
      { id: "iv2", name: "Mixed Veg", price: 120, veg: true },
      { id: "iv3", name: "Paneer Butter Masala", price: 180, veg: true },
      { id: "iv4", name: "Kadai Paneer", price: 180, veg: true },
      { id: "iv5", name: "Dal Makhani", price: 130, veg: true },
    ]
  },
  {
    id: "indian-nonveg",
    name: "Indian (Egg & Chicken)",
    items: [
      { id: "in1", name: "Egg Curry", price: 80, servingSize: "2P", veg: false },
      { id: "in2", name: "Chicken Curry", price: 160, servingSize: "4P", veg: false },
      { id: "in3", name: "Chicken Kosha", price: 180, servingSize: "4P", veg: false },
      { id: "in4", name: "Butter Chicken", price: 220, servingSize: "4P", veg: false },
      { id: "in5", name: "Kadai Chicken", price: 200, servingSize: "4P", veg: false },
    ]
  },
  {
    id: "indian-mutton",
    name: "Indian (Mutton)",
    items: [
      { id: "im1", name: "Mutton Curry", price: 260, servingSize: "4P", veg: false },
      { id: "im2", name: "Mutton Kosha", price: 280, servingSize: "4P", veg: false },
    ]
  },
  {
    id: "rice-bread",
    name: "Rice & Bread",
    items: [
      { id: "rb1", name: "Steamed Rice", price: 60, veg: true },
      { id: "rb2", name: "Jeera Rice", price: 90, veg: true },
      { id: "rb3", name: "Tandoori Roti", price: 15, veg: true },
      { id: "rb4", name: "Butter Tandoori Roti", price: 20, veg: true },
      { id: "rb5", name: "Plain Naan", price: 30, veg: true },
      { id: "rb6", name: "Butter Naan", price: 40, veg: true },
      { id: "rb7", name: "Garlic Naan", price: 50, veg: true },
    ]
  },
  {
    id: "biryani",
    name: "Biryani",
    items: [
      { id: "b1", name: "Chicken Biryani", price: 180, veg: false },
      { id: "b2", name: "Mutton Biryani", price: 250, veg: false },
      { id: "b3", name: "Special Chicken Biryani", price: 280, servingSize: "2P Chicken + 1 Egg", veg: false },
      { id: "b4", name: "Special Mutton Biryani", price: 380, servingSize: "2P Mutton + 1 Egg", veg: false },
    ]
  },
  {
    id: "thali",
    name: "Thali",
    items: [
      { id: "t1", name: "Niramis (Vegetarian) Thali", price: 90, description: "Rice, Dal, Bhaja, Sabji, Chutney, Papad", veg: true },
      { id: "t2", name: "Chicken Kosha Thali", price: 150, veg: false },
      { id: "t3", name: "Desi Chicken Kosha Thali", price: 270, veg: false },
      { id: "t4", name: "Katla Fish Thali", price: 160, veg: false },
      { id: "t5", name: "Mutton Kosha Thali", price: 230, veg: false },
      { id: "t6", name: "Aiburo Bhaat Thali", price: 500, veg: false },
      { id: "t7", name: "Special Aiburo Thali", price: 800, description: "+ Decoration Charges", veg: false },
    ]
  },
  {
    id: "beverages",
    name: "Mocktails, Soft Drinks, Coffee",
    items: [
      { id: "bv1", name: "Fresh Lime Soda", price: 60, veg: true },
      { id: "bv2", name: "Virgin Mojito", price: 90, veg: true },
      { id: "bv3", name: "Cold Coffee", price: 80, veg: true },
      { id: "bv4", name: "Soft Drinks", price: "MRP", veg: true },
      { id: "bv5", name: "Mineral Water", price: "MRP", veg: true },
    ]
  }
];
