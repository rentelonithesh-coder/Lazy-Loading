// ─── DATABASE (in-memory, mirrors your json-server db.json) ─────────────────

export const USERS = [
  { id: "1",  name: "Nithesh Kumar",   email: "nithesh@gmail.com",   password: "pass123",  avatar: "NK" },
  { id: "2",  name: "Priya Sharma",    email: "priya@gmail.com",     password: "priya456", avatar: "PS" },
  { id: "3",  name: "Arjun Mehta",     email: "arjun@gmail.com",     password: "arjun789", avatar: "AM" },
  { id: "4",  name: "Divya Nair",      email: "divya@gmail.com",     password: "divya321", avatar: "DN" },
  { id: "5",  name: "Rahul Verma",     email: "rahul@gmail.com",     password: "rahul555", avatar: "RV" },
  { id: "6",  name: "Sneha Patel",     email: "sneha@gmail.com",     password: "sneha999", avatar: "SP" },
  { id: "7",  name: "Kiran Reddy",     email: "kiran@gmail.com",     password: "kiran777", avatar: "KR" },
  { id: "8",  name: "Meera Iyer",      email: "meera@gmail.com",     password: "meera444", avatar: "MI" },
];

export const PRODUCTS = [
  // Vehicles
  { id: "101", name: "Car Rental SUV",      price: 3000,  category: "Cars",       icon: "🚙", tag: "Popular",   sold: false },
  { id: "102", name: "Car Rental Sedan",    price: 2500,  category: "Cars",       icon: "🚗", tag: "Best Value", sold: false },
  { id: "103", name: "Luxury Car",          price: 7000,  category: "Cars",       icon: "🏎️", tag: "Premium",   sold: false },
  { id: "104", name: "Bike Rental",         price: 1200,  category: "Bikes",      icon: "🏍️", tag: null,        sold: false },
  { id: "105", name: "Scooter Rental",      price: 800,   category: "Bikes",      icon: "🛵", tag: "Budget",    sold: false },
  { id: "106", name: "Electric Bike",       price: 1500,  category: "Bikes",      icon: "⚡", tag: "Eco",       sold: false },
  { id: "107", name: "Mini Truck",          price: 4000,  category: "Commercial", icon: "🚚", tag: null,        sold: false },
  { id: "108", name: "Tempo Traveller",     price: 5500,  category: "Commercial", icon: "🚐", tag: "Group",     sold: false },
  { id: "109", name: "Luxury SUV",          price: 9000,  category: "Cars",       icon: "🚘", tag: "Elite",     sold: false },
  { id: "110", name: "Convertible",         price: 8500,  category: "Cars",       icon: "🏖️", tag: "Limited",   sold: false },
  // Accessories
  { id: "111", name: "Helmet",              price: 500,   category: "Accessories",icon: "⛑️", tag: "Safety",    sold: false },
  { id: "112", name: "GPS Device",          price: 700,   category: "Accessories",icon: "📍", tag: "Must-have", sold: false },
  { id: "113", name: "Baby Seat",           price: 600,   category: "Accessories",icon: "🪑", tag: "Family",    sold: false },
  { id: "114", name: "Car Cover",           price: 400,   category: "Accessories",icon: "🛡️", tag: null,        sold: false },
  { id: "115", name: "Dash Camera",         price: 2000,  category: "Accessories",icon: "📷", tag: "Security",  sold: false },
  { id: "116", name: "Bluetooth Speaker",   price: 1500,  category: "Accessories",icon: "🔊", tag: "Fun",       sold: false },
  { id: "117", name: "Travel Bag",          price: 1200,  category: "Accessories",icon: "🎒", tag: null,        sold: false },
  { id: "118", name: "Fuel Can",            price: 900,   category: "Accessories",icon: "⛽", tag: "Emergency", sold: false },
  { id: "119", name: "Toolkit",             price: 1300,  category: "Accessories",icon: "🔧", tag: "Safety",    sold: false },
  { id: "120", name: "First Aid Kit",       price: 500,   category: "Accessories",icon: "🩺", tag: "Safety",    sold: false },
  // More Vehicles & Accessories

{ id: "121", name: "Roadside Assistance Kit", price: 1000, category: "Accessories", icon: "🧰", tag: "Emergency", sold: false },
{ id: "122", name: "Portable Charger", price: 800, category: "Accessories", icon: "🔋", tag: "Useful", sold: false },
{ id: "123", name: "Car Vacuum Cleaner", price: 1800, category: "Accessories", icon: "🧹", tag: null, sold: false },
{ id: "124", name: "Phone Holder", price: 300, category: "Accessories", icon: "📱", tag: "Popular", sold: false },
{ id: "125", name: "Sunshade", price: 350, category: "Accessories", icon: "🌞", tag: null, sold: false },

// Cars
{ id: "126", name: "Hatchback Car", price: 2000, category: "Cars", icon: "🚗", tag: "Budget", sold: false },
{ id: "127", name: "Diesel SUV", price: 3200, category: "Cars", icon: "🚙", tag: null, sold: false },
{ id: "128", name: "Hybrid Car", price: 5000, category: "Cars", icon: "♻️", tag: "Eco", sold: false },
{ id: "129", name: "Sports Coupe", price: 7500, category: "Cars", icon: "🏎️", tag: "Premium", sold: false },
{ id: "130", name: "Offroad Jeep", price: 6000, category: "Cars", icon: "🚜", tag: "Adventure", sold: false },

// Bikes
{ id: "131", name: "Sports Bike", price: 2200, category: "Bikes", icon: "🏍️", tag: "Fast", sold: false },
{ id: "132", name: "Cruiser Bike", price: 2500, category: "Bikes", icon: "🛵", tag: null, sold: false },
{ id: "133", name: "Electric Scooter", price: 1400, category: "Bikes", icon: "⚡", tag: "Eco", sold: false },
{ id: "134", name: "Mountain Bike", price: 1000, category: "Bikes", icon: "🚴", tag: "Outdoor", sold: false },
{ id: "135", name: "Delivery Bike", price: 1600, category: "Bikes", icon: "📦", tag: null, sold: false },

// Commercial
{ id: "136", name: "Pickup Truck", price: 4500, category: "Commercial", icon: "🚚", tag: null, sold: false },
{ id: "137", name: "Cargo Van", price: 5000, category: "Commercial", icon: "🚐", tag: "Business", sold: false },
{ id: "138", name: "Mini Bus", price: 6500, category: "Commercial", icon: "🚌", tag: "Group", sold: false },
{ id: "139", name: "Refrigerated Truck", price: 7000, category: "Commercial", icon: "❄️", tag: null, sold: false },
{ id: "140", name: "Construction Truck", price: 8000, category: "Commercial", icon: "🏗️", tag: null, sold: false },

// Accessories
{ id: "141", name: "Seat Cover", price: 1200, category: "Accessories", icon: "🪑", tag: null, sold: false },
{ id: "142", name: "Steering Cover", price: 600, category: "Accessories", icon: "⭕", tag: null, sold: false },
{ id: "143", name: "Car Perfume", price: 300, category: "Accessories", icon: "🌸", tag: "Popular", sold: false },
{ id: "144", name: "Air Compressor", price: 2500, category: "Accessories", icon: "💨", tag: null, sold: false },
{ id: "145", name: "Jump Starter", price: 3500, category: "Accessories", icon: "⚡", tag: "Emergency", sold: false },

// Cars Continued
{ id: "146", name: "Family MPV", price: 4000, category: "Cars", icon: "🚐", tag: "Family", sold: false },
{ id: "147", name: "Luxury Sedan", price: 8000, category: "Cars", icon: "🚘", tag: "Elite", sold: false },
{ id: "148", name: "Electric Car", price: 6000, category: "Cars", icon: "🔌", tag: "Eco", sold: false },
{ id: "149", name: "Compact SUV", price: 3000, category: "Cars", icon: "🚙", tag: null, sold: false },
{ id: "150", name: "Crossover SUV", price: 4200, category: "Cars", icon: "🚗", tag: null, sold: false },
{ id: "151", name: "Family MPV", price: 4000, category: "Cars", icon: "🚐", tag: "Family", sold: false },
{ id: "152", name: "Luxury Sedan", price: 8000, category: "Cars", icon: "🚘", tag: "Elite", sold: false },
{ id: "153", name: "Electric Car", price: 6000, category: "Cars", icon: "🔌", tag: "Eco", sold: false },
{ id: "154", name: "Compact SUV", price: 3000, category: "Cars", icon: "🚙", tag: null, sold: false },
{ id: "155", name: "Crossover SUV", price: 4200, category: "Cars", icon: "🚗", tag: null, sold: false },


// Extra 50 Items (201 → 250)

{ id: "201", name: "City Compact Car", price: 2200, category: "Cars", icon: "🚗", tag: "Budget", sold: false },
{ id: "202", name: "Premium SUV", price: 8500, category: "Cars", icon: "🚙", tag: "Luxury", sold: false },
{ id: "203", name: "Touring Bike", price: 1800, category: "Bikes", icon: "🏍️", tag: "Travel", sold: false },
{ id: "204", name: "Electric Scooter Pro", price: 1600, category: "Bikes", icon: "⚡", tag: "Eco", sold: false },
{ id: "205", name: "Logistics Truck", price: 7500, category: "Commercial", icon: "🚚", tag: null, sold: false },

{ id: "206", name: "Mini Delivery Van", price: 4200, category: "Commercial", icon: "🚐", tag: "Business", sold: false },
{ id: "207", name: "Luxury Convertible", price: 9500, category: "Cars", icon: "🏖️", tag: "Premium", sold: false },
{ id: "208", name: "Adventure Jeep", price: 6200, category: "Cars", icon: "🚜", tag: "Adventure", sold: false },
{ id: "209", name: "Urban Scooter", price: 900, category: "Bikes", icon: "🛵", tag: "Popular", sold: false },
{ id: "210", name: "Heavy Duty Truck", price: 9000, category: "Commercial", icon: "🏗️", tag: null, sold: false },

{ id: "211", name: "Helmet Pro", price: 700, category: "Accessories", icon: "⛑️", tag: "Safety", sold: false },
{ id: "212", name: "Advanced GPS", price: 1200, category: "Accessories", icon: "📍", tag: "Must-have", sold: false },
{ id: "213", name: "Child Safety Seat", price: 1500, category: "Accessories", icon: "🪑", tag: "Family", sold: false },
{ id: "214", name: "Waterproof Car Cover", price: 800, category: "Accessories", icon: "🛡️", tag: null, sold: false },
{ id: "215", name: "Smart Dashcam", price: 3000, category: "Accessories", icon: "📷", tag: "Security", sold: false },

// Extra 30 Items (251 → 280)

{ id: "251", name: "Compact Electric Car", price: 5500, category: "Cars", icon: "🔌", tag: "Eco", sold: false },
{ id: "252", name: "Luxury Limousine", price: 12000, category: "Cars", icon: "🚘", tag: "Elite", sold: false },
{ id: "253", name: "City Ride Scooter", price: 850, category: "Bikes", icon: "🛵", tag: "Budget", sold: false },
{ id: "254", name: "High-Speed Sports Bike", price: 3000, category: "Bikes", icon: "🏍️", tag: "Fast", sold: false },
{ id: "255", name: "Cargo Pickup Truck", price: 4800, category: "Commercial", icon: "🚚", tag: null, sold: false },

{ id: "256", name: "Mini Passenger Van", price: 5200, category: "Commercial", icon: "🚐", tag: "Group", sold: false },
{ id: "257", name: "Offroad Adventure SUV", price: 7000, category: "Cars", icon: "🚙", tag: "Adventure", sold: false },
{ id: "258", name: "Hybrid Sedan", price: 4800, category: "Cars", icon: "♻️", tag: "Eco", sold: false },
{ id: "259", name: "Delivery Scooter", price: 1100, category: "Bikes", icon: "📦", tag: null, sold: false },
{ id: "260", name: "Construction Dumper", price: 9500, category: "Commercial", icon: "🏗️", tag: null, sold: false },

{ id: "261", name: "Premium Helmet", price: 900, category: "Accessories", icon: "⛑️", tag: "Safety", sold: false },
{ id: "262", name: "Wireless GPS Tracker", price: 1400, category: "Accessories", icon: "📍", tag: "Smart", sold: false },
{ id: "263", name: "Luxury Seat Cover", price: 1800, category: "Accessories", icon: "🪑", tag: null, sold: false },
{ id: "264", name: "Car Cleaning Kit", price: 1000, category: "Accessories", icon: "🧽", tag: null, sold: false },
{ id: "265", name: "Emergency Tool Kit", price: 2000, category: "Accessories", icon: "🧰", tag: "Emergency", sold: false },

{ id: "266", name: "Urban Hatchback", price: 2100, category: "Cars", icon: "🚗", tag: "Budget", sold: false },
{ id: "267", name: "Executive Sedan", price: 6500, category: "Cars", icon: "🚘", tag: "Premium", sold: false },
{ id: "268", name: "Electric Bike Plus", price: 1700, category: "Bikes", icon: "⚡", tag: "Eco", sold: false },
{ id: "269", name: "Touring Cruiser Bike", price: 2600, category: "Bikes", icon: "🏍️", tag: null, sold: false },
{ id: "270", name: "Refrigerated Cargo Van", price: 7800, category: "Commercial", icon: "❄️", tag: null, sold: false },

{ id: "271", name: "Portable Air Pump", price: 1200, category: "Accessories", icon: "💨", tag: null, sold: false },
{ id: "272", name: "Car Phone Mount", price: 400, category: "Accessories", icon: "📱", tag: "Popular", sold: false },
{ id: "273", name: "LED Headlights", price: 2200, category: "Accessories", icon: "💡", tag: "Upgrade", sold: false },
{ id: "274", name: "Travel Organizer", price: 700, category: "Accessories", icon: "🎒", tag: null, sold: false },
{ id: "275", name: "Fuel Storage Can", price: 950, category: "Accessories", icon: "⛽", tag: "Emergency", sold: false },

{ id: "276", name: "Compact SUV Plus", price: 3800, category: "Cars", icon: "🚙", tag: null, sold: false },
{ id: "277", name: "Luxury Electric SUV", price: 10000, category: "Cars", icon: "🔋", tag: "Elite", sold: false },
{ id: "278", name: "Delivery Cargo Bike", price: 1400, category: "Bikes", icon: "📦", tag: null, sold: false },
{ id: "279", name: "Heavy Transport Truck", price: 11000, category: "Commercial", icon: "🚚", tag: null, sold: false },
{ id: "280", name: "Advanced First Aid Kit", price: 800, category: "Accessories", icon: "🩺", tag: "Safety", sold: false },

];

export const CATEGORIES = ["All", "Cars", "Bikes", "Commercial", "Accessories"];
