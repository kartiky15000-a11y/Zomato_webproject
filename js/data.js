// data.js: shared mock data. Load this BEFORE app.js on every page.

const img = (id, width = 600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=70`;

const FALLBACK_IMAGE =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#f3e4e6"/><text x="50%" y="50%" font-family="sans-serif" font-size="28" fill="#E23744" text-anchor="middle">Image unavailable</text></svg>'
  );

const CITIES = ["Indore", "Bhopal", "Mumbai", "Delhi"];

const CATEGORIES = [
  { name: "Biryani", image: img("1563379091339-03b21ab4a4f8", 200) },
  { name: "Pizza", image: img("1513104890138-7c749659a591", 200) },
  { name: "Burger", image: img("1568901346375-23c9450c58cd", 200) },
  { name: "Thali", image: img("1546833999-b9f581a1996d", 200) },
  { name: "Chinese", image: img("1585032226651-759b368d7246", 200) }
];

const PRICING = {
  gstRate: 0.05,
  deliveryFee: 40,
  coupon: { code: "ZOMATO50", percent: 50, maxDiscount: 100 }
};

const dish = (id, name, price, isVeg, description, photo) => ({
  id, name, price, isVeg, description, image: img(photo, 300)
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
    image: img("1563379091339-03b21ab4a4f8", 900),
    menu: [
      dish(101, "Chicken Dum Biryani", 260, false, "Slow-cooked basmati rice with spiced chicken.", "1563379091339-03b21ab4a4f8"),
      dish(102, "Veg Hyderabadi Biryani", 200, true, "Mixed vegetables layered with saffron rice.", "1563379091339-03b21ab4a4f8"),
      dish(103, "Butter Chicken", 290, false, "Creamy tomato gravy with tandoori chicken.", "1603894584373-5ac82b2ae398"),
      dish(104, "Paneer Tikka", 220, true, "Char-grilled paneer with mint chutney.", "1567188040759-fb8a883dc6d8")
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
    image: img("1513104890138-7c749659a591", 900),
    menu: [
      dish(201, "Margherita Pizza", 199, true, "Tomato sauce, mozzarella and basil.", "1574071318508-1cdbab80d002"),
      dish(202, "Farmhouse Pizza", 299, true, "Capsicum, onion, tomato and mushroom.", "1513104890138-7c749659a591"),
      dish(203, "Chicken Pepperoni Pizza", 379, false, "Loaded with chicken pepperoni and cheese.", "1628840042765-356cda07504e"),
      dish(204, "Chocolate Cake Slice", 120, true, "Rich and moist chocolate dessert.", "1578985545062-69928b1d9587")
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
    image: img("1568901346375-23c9450c58cd", 900),
    menu: [
      dish(301, "Crispy Veg Burger", 99, true, "Vegetable patty with lettuce and mayo.", "1520072959219-c595dc870360"),
      dish(302, "Classic Chicken Burger", 159, false, "Juicy chicken patty with cheese.", "1568901346375-23c9450c58cd"),
      dish(303, "Double Patty Burger", 219, false, "Two patties with smoky sauce.", "1550547660-d9450f859349"),
      dish(304, "Peri Peri Fries", 110, true, "Crispy fries tossed in peri peri spice.", "1573080496219-bb080dd4f877")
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
    image: img("1546833999-b9f581a1996d", 900),
    menu: [
      dish(401, "Special Veg Thali", 249, true, "Dal, two sabzi, roti, rice and sweet.", "1546833999-b9f581a1996d"),
      dish(402, "Mini Thali", 149, true, "Dal, sabzi, roti and rice.", "1546833999-b9f581a1996d"),
      dish(403, "Paneer Butter Masala", 210, true, "Soft paneer in buttery tomato gravy.", "1585937421612-70a008356fbe"),
      dish(404, "Butter Naan Basket", 110, true, "Freshly baked naan with butter.", "1565557623262-b51c2513a641")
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
    image: img("1585032226651-759b368d7246", 900),
    menu: [
      dish(501, "Veg Hakka Noodles", 160, true, "Wok-tossed noodles with crunchy vegetables.", "1585032226651-759b368d7246"),
      dish(502, "Chicken Fried Rice", 190, false, "Fried rice with chicken and spring onion.", "1603133872878-684f208fb84b"),
      dish(503, "Veg Steamed Momos", 110, true, "Eight momos with spicy red chutney.", "1534422298391-e4f8c172dddb"),
      dish(504, "Chicken Momos", 140, false, "Juicy chicken dumplings, eight pieces.", "1534422298391-e4f8c172dddb")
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
    image: img("1601050690597-df0568f70950", 900),
    menu: [
      dish(601, "Samosa (2 pcs)", 40, true, "Crispy samosas with potato filling.", "1601050690597-df0568f70950"),
      dish(602, "Masala Dosa", 120, true, "Crisp dosa with potato masala and sambar.", "1589301760014-d929f3979dbc"),
      dish(603, "Plain Dosa", 90, true, "Served with coconut chutney and sambar.", "1589301760014-d929f3979dbc"),
      dish(604, "Chole with Naan", 140, true, "Spicy chickpea curry with soft naan.", "1565557623262-b51c2513a641")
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
    image: img("1599487488170-d11ec9c172f0", 900),
    menu: [
      dish(701, "Tandoori Chicken (Half)", 280, false, "Marinated overnight and roasted in a clay oven.", "1599487488170-d11ec9c172f0"),
      dish(702, "Chicken Biryani", 240, false, "Fragrant rice with tender chicken.", "1563379091339-03b21ab4a4f8"),
      dish(703, "Non-Veg Thali", 320, false, "Chicken curry, dal, roti, rice and salad.", "1585937421612-70a008356fbe"),
      dish(704, "Paneer Tikka Platter", 260, true, "Smoky paneer with onion and capsicum.", "1567188040759-fb8a883dc6d8")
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
    image: img("1517248135467-4c7edcad34c4", 900),
    menu: [
      dish(801, "Paneer Pizza", 269, true, "Paneer, onion and capsicum on a cheesy base.", "1513104890138-7c749659a591"),
      dish(802, "Aloo Tikki Burger", 89, true, "Spiced potato patty with tangy sauce.", "1520072959219-c595dc870360"),
      dish(803, "Chilli Garlic Noodles", 170, true, "Spicy noodles with garlic and peppers.", "1585032226651-759b368d7246"),
      dish(804, "French Fries", 99, true, "Salted golden fries.", "1573080496219-bb080dd4f877")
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
    image: img("1589301760014-d929f3979dbc", 900),
    menu: [
      dish(901, "Mysore Masala Dosa", 140, true, "Crisp dosa with spicy chutney and potato filling.", "1589301760014-d929f3979dbc"),
      dish(902, "Paneer Dosa", 160, true, "Dosa stuffed with spiced paneer.", "1589301760014-d929f3979dbc"),
      dish(903, "Onion Uttapam", 120, true, "Thick pancake topped with onion and chillies.", "1589301760014-d929f3979dbc"),
      dish(904, "Cheese Dosa", 150, true, "Golden dosa loaded with melted cheese.", "1589301760014-d929f3979dbc")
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
    image: img("1534422298391-e4f8c172dddb", 900),
    menu: [
      dish(1001, "Veg Fried Momos", 130, true, "Crispy fried momos with red chutney.", "1534422298391-e4f8c172dddb"),
      dish(1002, "Chicken Steamed Momos", 150, false, "Soft dumplings filled with minced chicken.", "1534422298391-e4f8c172dddb"),
      dish(1003, "Veg Schezwan Noodles", 170, true, "Noodles tossed in spicy schezwan sauce.", "1585032226651-759b368d7246"),
      dish(1004, "Egg Fried Rice", 160, false, "Wok-fried rice with egg and vegetables.", "1603133872878-684f208fb84b")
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
    image: img("1578985545062-69928b1d9587", 900),
    menu: [
      dish(1101, "Chocolate Truffle Cake", 450, true, "Half kg cake with dark chocolate frosting.", "1578985545062-69928b1d9587"),
      dish(1102, "Chocolate Pastry", 90, true, "Soft sponge layered with chocolate cream.", "1578985545062-69928b1d9587"),
      dish(1103, "Choco Lava Cake", 110, true, "Warm cake with a gooey chocolate centre.", "1578985545062-69928b1d9587"),
      dish(1104, "Brownie", 100, true, "Fudgy chocolate brownie.", "1578985545062-69928b1d9587")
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
    image: img("1603894584373-5ac82b2ae398", 900),
    menu: [
      dish(1201, "Dhaba Butter Chicken", 310, false, "Tandoori chicken in a rich buttery gravy.", "1603894584373-5ac82b2ae398"),
      dish(1202, "Kadhai Paneer", 230, true, "Paneer and capsicum in a spiced tomato masala.", "1585937421612-70a008356fbe"),
      dish(1203, "Paneer Tikka", 230, true, "Char-grilled paneer with onion.", "1567188040759-fb8a883dc6d8"),
      dish(1204, "Garlic Naan", 70, true, "Soft naan brushed with garlic butter.", "1565557623262-b51c2513a641")
    ]
  }
];
