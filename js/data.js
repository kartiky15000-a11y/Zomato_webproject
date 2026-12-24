// data.js: shared mock data. Load this BEFORE app.js on every page.

// All images are stored locally in assets/images (paths are relative to the pages in html/)
const img = (name) => `../assets/images/${name}.jpg`;

const FALLBACK_IMAGE =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#f3e4e6"/><text x="50%" y="50%" font-family="sans-serif" font-size="28" fill="#E23744" text-anchor="middle">Image unavailable</text></svg>'
  );

const CITIES = ["Indore", "Bhopal", "Mumbai", "Delhi"];

const CATEGORIES = [
  { name: "Biryani", image: img("biryani") },
  { name: "Pizza", image: img("pizza") },
  { name: "Burger", image: img("burger") },
  { name: "Thali", image: img("thali") },
  { name: "Chinese", image: img("noodles") }
];

const PRICING = {
  gstRate: 0.05,
  deliveryFee: 40,
  coupon: { code: "LAPETO50", percent: 50, maxDiscount: 100 }
};

const dish = (id, name, price, isVeg, description, photo) => ({
  id, name, price, isVeg, description, image: img(photo)
});

const RESTAURANTS = [
  {
    id: 1,
    name: "Nawabi Biryani House",
    cuisines: ["Biryani", "Mughlai"],
    rating: 4.5,
    deliveryTime: 28,
    costForTwo: 450,
    pureVeg: false,
    cities: ["Indore", "Bhopal", "Delhi"],
    address: "Vijay Nagar",
    image: img("biryani"),
    menu: [
      dish(101, "Chicken Dum Biryani", 260, false, "Slow-cooked basmati rice with spiced chicken.", "biryani"),
      dish(102, "Veg Hyderabadi Biryani", 200, true, "Mixed vegetables layered with saffron rice.", "biryani"),
      dish(103, "Butter Chicken", 290, false, "Creamy tomato gravy with tandoori chicken.", "butter-chicken"),
      dish(104, "Paneer Tikka", 220, true, "Char-grilled paneer with mint chutney.", "paneer-tikka")
    ]
  },
  {
    id: 2,
    name: "Pizza Piazza",
    cuisines: ["Pizza", "Italian"],
    rating: 4.2,
    deliveryTime: 35,
    costForTwo: 500,
    pureVeg: false,
    cities: ["Indore", "Mumbai", "Delhi"],
    address: "New Palasia",
    image: img("pizza"),
    menu: [
      dish(201, "Margherita Pizza", 199, true, "Tomato sauce, mozzarella and basil.", "margherita-pizza"),
      dish(202, "Farmhouse Pizza", 299, true, "Capsicum, onion, tomato and mushroom.", "pizza"),
      dish(203, "Chicken Pepperoni Pizza", 379, false, "Loaded with chicken pepperoni and cheese.", "pepperoni-pizza"),
      dish(204, "Chocolate Cake Slice", 120, true, "Rich and moist chocolate dessert.", "chocolate-cake")
    ]
  },
  {
    id: 3,
    name: "Burger Junction",
    cuisines: ["Burger", "Fast Food"],
    rating: 3.9,
    deliveryTime: 22,
    costForTwo: 350,
    pureVeg: false,
    cities: ["Indore", "Bhopal", "Mumbai"],
    address: "Bhawarkua",
    image: img("burger"),
    menu: [
      dish(301, "Crispy Veg Burger", 99, true, "Vegetable patty with lettuce and mayo.", "veg-burger"),
      dish(302, "Classic Chicken Burger", 159, false, "Juicy chicken patty with cheese.", "burger"),
      dish(303, "Double Patty Burger", 219, false, "Two patties with smoky sauce.", "double-patty-burger"),
      dish(304, "Peri Peri Fries", 110, true, "Crispy fries tossed in peri peri spice.", "fries")
    ]
  },
  {
    id: 4,
    name: "Rajwada Thali",
    cuisines: ["Thali", "North Indian"],
    rating: 4.6,
    deliveryTime: 30,
    costForTwo: 400,
    pureVeg: true,
    cities: ["Indore", "Bhopal"],
    address: "Rajwada",
    image: img("thali"),
    menu: [
      dish(401, "Special Veg Thali", 249, true, "Dal, two sabzi, roti, rice and sweet.", "thali"),
      dish(402, "Mini Thali", 149, true, "Dal, sabzi, roti and rice.", "thali"),
      dish(403, "Paneer Butter Masala", 210, true, "Soft paneer in buttery tomato gravy.", "paneer-butter-masala"),
      dish(404, "Butter Naan Basket", 110, true, "Freshly baked naan with butter.", "naan-curry")
    ]
  },
  {
    id: 5,
    name: "Dragon Wok",
    cuisines: ["Chinese", "Momos"],
    rating: 4.1,
    deliveryTime: 40,
    costForTwo: 420,
    pureVeg: false,
    cities: ["Indore", "Mumbai", "Delhi"],
    address: "Sapna Sangeeta",
    image: img("noodles"),
    menu: [
      dish(501, "Veg Hakka Noodles", 160, true, "Wok-tossed noodles with crunchy vegetables.", "noodles"),
      dish(502, "Chicken Fried Rice", 190, false, "Fried rice with chicken and spring onion.", "fried-rice"),
      dish(503, "Veg Steamed Momos", 110, true, "Eight momos with spicy red chutney.", "momos"),
      dish(504, "Chicken Momos", 140, false, "Juicy chicken dumplings, eight pieces.", "momos")
    ]
  },
  {
    id: 6,
    name: "Sarafa Street Kitchen",
    cuisines: ["Street Food", "South Indian"],
    rating: 4.4,
    deliveryTime: 25,
    costForTwo: 250,
    pureVeg: true,
    cities: ["Indore", "Bhopal", "Mumbai", "Delhi"],
    address: "Sarafa Bazaar",
    image: img("samosa"),
    menu: [
      dish(601, "Samosa (2 pcs)", 40, true, "Crispy samosas with potato filling.", "samosa"),
      dish(602, "Masala Dosa", 120, true, "Crisp dosa with potato masala and sambar.", "dosa"),
      dish(603, "Plain Dosa", 90, true, "Served with coconut chutney and sambar.", "dosa"),
      dish(604, "Chole with Naan", 140, true, "Spicy chickpea curry with soft naan.", "naan-curry")
    ]
  },
  {
    id: 7,
    name: "Tandoori Nights",
    cuisines: ["North Indian", "Biryani", "Thali"],
    rating: 4.0,
    deliveryTime: 45,
    costForTwo: 600,
    pureVeg: false,
    cities: ["Indore", "Delhi"],
    address: "Scheme 54",
    image: img("tandoori-chicken"),
    menu: [
      dish(701, "Tandoori Chicken (Half)", 280, false, "Marinated overnight and roasted in a clay oven.", "tandoori-chicken"),
      dish(702, "Chicken Biryani", 240, false, "Fragrant rice with tender chicken.", "biryani"),
      dish(703, "Non-Veg Thali", 320, false, "Chicken curry, dal, roti, rice and salad.", "paneer-butter-masala"),
      dish(704, "Paneer Tikka Platter", 260, true, "Smoky paneer with onion and capsicum.", "paneer-tikka")
    ]
  },
  {
    id: 8,
    name: "Green Leaf Cafe",
    cuisines: ["Pizza", "Burger", "Chinese"],
    rating: 3.8,
    deliveryTime: 32,
    costForTwo: 380,
    pureVeg: true,
    cities: ["Indore", "Bhopal", "Mumbai"],
    address: "Geeta Bhawan",
    image: img("cafe"),
    menu: [
      dish(801, "Paneer Pizza", 269, true, "Paneer, onion and capsicum on a cheesy base.", "pizza"),
      dish(802, "Aloo Tikki Burger", 89, true, "Spiced potato patty with tangy sauce.", "veg-burger"),
      dish(803, "Chilli Garlic Noodles", 170, true, "Spicy noodles with garlic and peppers.", "noodles"),
      dish(804, "French Fries", 99, true, "Salted golden fries.", "fries")
    ]
  },
  {
    id: 9,
    name: "Dosa Darbar",
    cuisines: ["South Indian"],
    rating: 4.3,
    deliveryTime: 26,
    costForTwo: 300,
    pureVeg: true,
    cities: ["Indore", "Bhopal", "Mumbai"],
    address: "Annapurna Road",
    image: img("dosa"),
    menu: [
      dish(901, "Mysore Masala Dosa", 140, true, "Crisp dosa with spicy chutney and potato filling.", "dosa"),
      dish(902, "Paneer Dosa", 160, true, "Dosa stuffed with spiced paneer.", "dosa"),
      dish(903, "Onion Uttapam", 120, true, "Thick pancake topped with onion and chillies.", "dosa"),
      dish(904, "Cheese Dosa", 150, true, "Golden dosa loaded with melted cheese.", "dosa")
    ]
  },
  {
    id: 10,
    name: "Momo Mountain",
    cuisines: ["Momos", "Chinese"],
    rating: 4.0,
    deliveryTime: 24,
    costForTwo: 280,
    pureVeg: false,
    cities: ["Indore", "Delhi"],
    address: "LIG Colony",
    image: img("momos"),
    menu: [
      dish(1001, "Veg Fried Momos", 130, true, "Crispy fried momos with red chutney.", "momos"),
      dish(1002, "Chicken Steamed Momos", 150, false, "Soft dumplings filled with minced chicken.", "momos"),
      dish(1003, "Veg Schezwan Noodles", 170, true, "Noodles tossed in spicy schezwan sauce.", "noodles"),
      dish(1004, "Egg Fried Rice", 160, false, "Wok-fried rice with egg and vegetables.", "fried-rice")
    ]
  },
  {
    id: 11,
    name: "Sweet Cravings",
    cuisines: ["Desserts", "Bakery"],
    rating: 4.7,
    deliveryTime: 20,
    costForTwo: 320,
    pureVeg: true,
    cities: ["Indore", "Mumbai", "Delhi"],
    address: "Saket",
    image: img("chocolate-cake"),
    menu: [
      dish(1101, "Chocolate Truffle Cake", 450, true, "Half kg cake with dark chocolate frosting.", "chocolate-cake"),
      dish(1102, "Chocolate Pastry", 90, true, "Soft sponge layered with chocolate cream.", "chocolate-cake"),
      dish(1103, "Choco Lava Cake", 110, true, "Warm cake with a gooey chocolate centre.", "chocolate-cake"),
      dish(1104, "Brownie", 100, true, "Fudgy chocolate brownie.", "chocolate-cake")
    ]
  },
  {
    id: 12,
    name: "Punjabi Dhaba",
    cuisines: ["North Indian", "Mughlai"],
    rating: 4.2,
    deliveryTime: 38,
    costForTwo: 550,
    pureVeg: false,
    cities: ["Indore", "Bhopal", "Delhi"],
    address: "Ring Road",
    image: img("butter-chicken"),
    menu: [
      dish(1201, "Dhaba Butter Chicken", 310, false, "Tandoori chicken in a rich buttery gravy.", "butter-chicken"),
      dish(1202, "Kadhai Paneer", 230, true, "Paneer and capsicum in a spiced tomato masala.", "paneer-butter-masala"),
      dish(1203, "Paneer Tikka", 230, true, "Char-grilled paneer with onion.", "paneer-tikka"),
      dish(1204, "Garlic Naan", 70, true, "Soft naan brushed with garlic butter.", "naan-curry")
    ]
  }
];
