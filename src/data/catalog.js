export const categories = [
  {
    id: 'veg',
    title: 'Vegetables',
    eyebrow: 'Farm fresh daily',
    description: 'Seasonal vegetables picked for everyday Indian cooking.',
    heroImage: '/images/vegetables1.jpg',
  },
  {
    id: 'nonveg',
    title: 'Non-Veg',
    eyebrow: 'Fresh cuts',
    description: 'Clean, protein-rich meat and seafood options for home meals.',
    heroImage: '/images/nonvegetables1.jpg',
  },
  {
    id: 'milk',
    title: 'Milk & Dairy',
    eyebrow: 'Morning essentials',
    description: 'Milk, curd, paneer, butter, and more for your daily table.',
    heroImage: '/images/milkproducts1.avif',
  },
  {
    id: 'chocolate',
    title: 'Chocolates',
    eyebrow: 'Sweet treats',
    description: 'Small celebrations, quick snacks, and premium chocolate picks.',
    heroImage: '/images/chocolates1.webp',
  },
];

export const products = [
  { id: 'veg-tomato', category: 'veg', name: 'Tomato', price: 21, unit: 'kg', image: '/images/veg/tomato4.avif', description: 'Fresh and juicy tomatoes for salads, curries, and chutneys.' },
  { id: 'veg-potato', category: 'veg', name: 'Potato', price: 25, unit: 'kg', image: '/images/veg/potato1.avif', description: 'Firm potatoes ideal for fries, curries, and quick snacks.' },
  { id: 'veg-carrot', category: 'veg', name: 'Carrot', price: 30, unit: 'kg', image: '/images/veg/carrot1.avif', description: 'Crunchy carrots with natural sweetness and bright color.' },
  { id: 'veg-onion', category: 'veg', name: 'Onion', price: 22, unit: 'kg', image: '/images/veg/onion.avif', description: 'Kitchen-staple onions with balanced sharpness and flavor.' },
  { id: 'veg-cabbage', category: 'veg', name: 'Cabbage', price: 19, unit: 'piece', image: '/images/veg/cabbage.avif', description: 'Fresh green cabbage for stir-fries, salads, and rolls.' },
  { id: 'veg-cauliflower', category: 'veg', name: 'Cauliflower', price: 28, unit: 'piece', image: '/images/veg/cauliflower.avif', description: 'Tender cauliflower florets for curries and roasted sides.' },
  { id: 'veg-brinjal', category: 'veg', name: 'Brinjal', price: 26, unit: 'kg', image: '/images/veg/brinjal.jpg', description: 'Glossy brinjals for curries, fries, and smoky baingan dishes.' },
  { id: 'veg-spinach', category: 'veg', name: 'Spinach', price: 15, unit: 'bunch', image: '/images/veg/spinach.avif', description: 'Leafy spinach for dal, palak paneer, soups, and smoothies.' },
  { id: 'veg-capsicum', category: 'veg', name: 'Capsicum', price: 32, unit: 'kg', image: '/images/veg/capsicum1.avif', description: 'Crisp capsicum for noodles, curries, and sandwiches.' },
  { id: 'veg-beans', category: 'veg', name: 'Beans', price: 25, unit: 'kg', image: '/images/veg/beans.avif', description: 'Tender beans for poriyal, pulao, and mixed vegetable dishes.' },

  { id: 'nonveg-chicken', category: 'nonveg', name: 'Chicken', price: 271, unit: 'kg', image: '/images/non-veg/chicken.jpg', description: 'Fresh chicken cuts for curries, frying, and grilling.' },
  { id: 'nonveg-fish', category: 'nonveg', name: 'Fish', price: 281, unit: 'kg', image: '/images/non-veg/fish1.avif', description: 'Fresh fish rich in flavor for fry, curry, and steaming.' },
  { id: 'nonveg-mutton', category: 'nonveg', name: 'Mutton', price: 520, unit: 'kg', image: '/images/non-veg/mutton1.jpg', description: 'Premium mutton for slow-cooked curries and special meals.' },
  { id: 'nonveg-prawns', category: 'nonveg', name: 'Prawns', price: 431, unit: 'kg', image: '/images/non-veg/prawns.avif', description: 'Clean prawns for biryani, fried rice, and seafood curries.' },
  { id: 'nonveg-crab', category: 'nonveg', name: 'Crab', price: 390, unit: 'kg', image: '/images/non-veg/crab.jpg', description: 'Fresh crab for rich coastal-style gravies and stews.' },
  { id: 'nonveg-eggs', category: 'nonveg', name: 'Eggs', price: 75, unit: 'dozen', image: '/images/non-veg/eggs.jpg', description: 'Farm-fresh eggs for breakfast, baking, and protein snacks.' },
  { id: 'nonveg-duck', category: 'nonveg', name: 'Duck Meat', price: 360, unit: 'kg', image: '/images/non-veg/duck.jpeg', description: 'Flavorful duck meat for roasts and slow-cooked dishes.' },
  { id: 'nonveg-quail', category: 'nonveg', name: 'Quail Meat', price: 400, unit: 'kg', image: '/images/non-veg/quail.webp', description: 'Tender quail meat for grills and gourmet-style curries.' },
  { id: 'nonveg-liver', category: 'nonveg', name: 'Chicken Liver', price: 150, unit: 'kg', image: '/images/non-veg/liver.webp', description: 'Iron-rich chicken liver for pepper fry and masala dishes.' },
  { id: 'nonveg-turkey', category: 'nonveg', name: 'Turkey', price: 480, unit: 'kg', image: '/images/non-veg/turkey.webp', description: 'Lean turkey meat for roasts, grills, and hearty meals.' },

  { id: 'milk-milk', category: 'milk', name: 'Milk', price: 55, unit: '1 L', image: '/images/milk/milk2.jpg', description: 'Fresh full-fat milk for tea, coffee, and daily use.' },
  { id: 'milk-curd', category: 'milk', name: 'Curd', price: 35, unit: '500 g', image: '/images/milk/curd.jpeg', description: 'Creamy curd for meals, snacks, and cooling drinks.' },
  { id: 'milk-paneer', category: 'milk', name: 'Paneer', price: 80, unit: '200 g', image: '/images/milk/panner.jpeg', description: 'Soft paneer for curries, rolls, sandwiches, and starters.' },
  { id: 'milk-cheese', category: 'milk', name: 'Cheese', price: 120, unit: '200 g', image: '/images/milk/cheese.jpeg', description: 'Smooth cheese for pizzas, sandwiches, and pasta.' },
  { id: 'milk-butter', category: 'milk', name: 'Butter', price: 60, unit: '100 g', image: '/images/milk/butter.jpg', description: 'Fresh butter for cooking, baking, and breakfast toast.' },
  { id: 'milk-ghee', category: 'milk', name: 'Ghee', price: 320, unit: '500 ml', image: '/images/milk/ghee.jpg', description: 'Aromatic ghee for rice, sweets, and traditional cooking.' },
  { id: 'milk-buttermilk', category: 'milk', name: 'Buttermilk', price: 20, unit: '500 ml', image: '/images/milk/butter-milk.webp', description: 'Refreshing buttermilk for hot days and light meals.' },
  { id: 'milk-cream', category: 'milk', name: 'Cream', price: 45, unit: '100 ml', image: '/images/milk/cream.jpg', description: 'Rich cream for desserts, soups, and savory gravies.' },
  { id: 'milk-flavoured', category: 'milk', name: 'Flavoured Milk', price: 30, unit: 'bottle', image: '/images/milk/flavoured-milk.jpg', description: 'Sweet chilled milk drink for quick refreshment.' },
  { id: 'milk-lassi', category: 'milk', name: 'Lassi', price: 25, unit: 'bottle', image: '/images/milk/lassi.jpg', description: 'Traditional chilled lassi with a smooth, creamy taste.' },

  { id: 'choco-dairymilk', category: 'chocolate', name: 'Dairy Milk', price: 20, unit: 'small', image: '/images/chocolate/dairymilk.jpeg', description: 'Classic creamy milk chocolate for everyday indulgence.' },
  { id: 'choco-kitkat', category: 'chocolate', name: 'KitKat', price: 15, unit: '2 finger', image: '/images/chocolate/kitkat1.jpg', description: 'Crispy wafer fingers coated in milk chocolate.' },
  { id: 'choco-perk', category: 'chocolate', name: 'Perk', price: 10, unit: 'bar', image: '/images/chocolate/perk2.jpg', description: 'Light wafer bar with a sweet chocolate coating.' },
  { id: 'choco-fivestar', category: 'chocolate', name: '5 Star', price: 25, unit: 'bar', image: '/images/chocolate/fivestar1.jpg', description: 'Chewy caramel and nougat covered in chocolate.' },
  { id: 'choco-munch', category: 'chocolate', name: 'Munch', price: 10, unit: 'bar', image: '/images/chocolate/munch.webp', description: 'Crunchy wafer chocolate for quick snack breaks.' },
  { id: 'choco-snickers', category: 'chocolate', name: 'Snickers', price: 40, unit: 'bar', image: '/images/chocolate/snickers.jpg', description: 'Peanuts, caramel, and nougat wrapped in chocolate.' },
  { id: 'choco-bournville', category: 'chocolate', name: 'Bournville Dark', price: 90, unit: 'bar', image: '/images/chocolate/Bournville.jpg', description: 'Rich dark chocolate with an intense cocoa finish.' },
  { id: 'choco-ferrero', category: 'chocolate', name: 'Ferrero Rocher', price: 150, unit: '3 pcs', image: '/images/chocolate/Ferrero.jpeg', description: 'Premium hazelnut chocolates with a crisp golden shell.' },
  { id: 'choco-toblerone', category: 'chocolate', name: 'Toblerone Mini', price: 100, unit: 'pack', image: '/images/chocolate/toblerone.jpg', description: 'Swiss chocolate with honey and almond nougat.' },
  { id: 'choco-amul-dark', category: 'chocolate', name: 'Amul Dark Chocolate', price: 85, unit: '150 g', image: '/images/chocolate/amuldarkchocolate.jpeg', description: 'Bittersweet dark chocolate with a bold cocoa profile.' },
];

export const productsByCategory = categories.reduce((acc, category) => {
  acc[category.id] = products.filter((product) => product.category === category.id);
  return acc;
}, {});
