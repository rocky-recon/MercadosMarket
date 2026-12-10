// Mock catalog for the storefront. Mercado's Market is a fictional store: every product,
// price and stock count here is made up, and no real brands are used.
//
// The shape matches what the future API will return from GET /api/catalog, so the backend
// change can replace this file with a fetch without touching the pages:
//   { categories: Category[], products: Product[] }
//
// Product: {
//   id: string (stable, used for orders), slug: string (URL, lowercase-and-dashes),
//   name, category (a category id), priceCents (integer), unit, stock (integer),
//   description, tags: string[], featured: boolean
// }

export const CATEGORIES = [
  { id: "produce", name: "Produce", icon: "leaf" },
  { id: "bakery", name: "Bakery", icon: "bread" },
  { id: "dairy", name: "Dairy & Eggs", icon: "milk" },
  { id: "pantry", name: "Pantry", icon: "jar" },
  { id: "meat", name: "Meat & Seafood", icon: "fish" },
  { id: "drinks", name: "Drinks", icon: "cup" },
];

export const PRODUCTS = [
  // Produce
  { id: "p-001", slug: "hass-avocados", name: "Hass Avocados", category: "produce", priceCents: 129, unit: "each", stock: 48, description: "Creamy, ready to eat in a day or two. Great for guacamole and toast.", tags: ["fruit", "guacamole"], featured: true },
  { id: "p-002", slug: "roma-tomatoes", name: "Roma Tomatoes", category: "produce", priceCents: 199, unit: "per lb", stock: 60, description: "Firm, meaty tomatoes for salsa, sauces and salads.", tags: ["vegetable", "salsa"], featured: false },
  { id: "p-003", slug: "white-onions", name: "White Onions", category: "produce", priceCents: 109, unit: "per lb", stock: 3, description: "Crisp and sharp. The base of a good sofrito.", tags: ["vegetable"], featured: false },
  { id: "p-004", slug: "limes", name: "Limes", category: "produce", priceCents: 49, unit: "each", stock: 120, description: "Juicy limes for drinks, tacos and marinades.", tags: ["fruit", "citrus"], featured: false },

  // Bakery
  { id: "b-001", slug: "corn-tortillas", name: "Corn Tortillas (maíz)", category: "bakery", priceCents: 349, unit: "30 ct", stock: 25, description: "Soft yellow corn tortillas, made fresh each morning.", tags: ["tortilla", "tacos"], featured: true },
  { id: "b-002", slug: "flour-tortillas", name: "Flour Tortillas", category: "bakery", priceCents: 399, unit: "10 ct", stock: 18, description: "Large, soft flour tortillas for burritos and quesadillas.", tags: ["tortilla", "burrito"], featured: false },
  { id: "b-003", slug: "conchas", name: "Conchas (Pan Dulce)", category: "bakery", priceCents: 129, unit: "each", stock: 4, description: "Sweet bread with a crackly vanilla or chocolate topping.", tags: ["pan dulce", "sweet"], featured: true },
  { id: "b-004", slug: "bolillo-rolls", name: "Bolillo Rolls", category: "bakery", priceCents: 79, unit: "each", stock: 0, description: "Crusty outside, soft inside. Perfect for tortas.", tags: ["bread", "torta"], featured: false },

  // Dairy & Eggs
  { id: "d-001", slug: "large-brown-eggs", name: "Large Brown Eggs", category: "dairy", priceCents: 449, unit: "12 ct", stock: 30, description: "Grade A large eggs from cage-free hens.", tags: ["breakfast"], featured: false },
  { id: "d-002", slug: "queso-fresco", name: "Queso Fresco", category: "dairy", priceCents: 549, unit: "12 oz", stock: 14, description: "Mild, crumbly fresh cheese for tacos, beans and salads.", tags: ["cheese"], featured: true },
  { id: "d-003", slug: "whole-milk", name: "Whole Milk", category: "dairy", priceCents: 389, unit: "1 gal", stock: 22, description: "Fresh whole milk.", tags: ["milk"], featured: false },
  { id: "d-004", slug: "crema", name: "Mexican-Style Crema", category: "dairy", priceCents: 329, unit: "15 oz", stock: 9, description: "Rich, pourable cream for drizzling over tacos and soups.", tags: ["cream", "tacos"], featured: false },

  // Pantry
  { id: "y-001", slug: "black-beans", name: "Black Beans (dry)", category: "pantry", priceCents: 229, unit: "2 lb", stock: 40, description: "Dry black beans for slow-cooked frijoles.", tags: ["beans", "frijoles"], featured: false },
  { id: "y-002", slug: "long-grain-rice", name: "Long-Grain White Rice", category: "pantry", priceCents: 349, unit: "5 lb", stock: 35, description: "Fluffy long-grain rice for arroz rojo and everyday meals.", tags: ["rice", "arroz"], featured: false },
  { id: "y-003", slug: "dried-ancho-chiles", name: "Dried Ancho Chiles", category: "pantry", priceCents: 429, unit: "4 oz", stock: 12, description: "Sweet, smoky dried poblanos for moles and red sauces.", tags: ["chile", "mole"], featured: true },
  { id: "y-004", slug: "masa-harina", name: "Masa Harina", category: "pantry", priceCents: 479, unit: "4 lb", stock: 2, description: "Corn flour for homemade tortillas and tamales.", tags: ["corn", "tamales", "tortilla"], featured: false },

  // Meat & Seafood
  { id: "m-001", slug: "carne-asada", name: "Carne Asada (flank)", category: "meat", priceCents: 1099, unit: "per lb", stock: 16, description: "Thin-sliced flank steak, ready for the grill.", tags: ["beef", "grill", "tacos"], featured: true },
  { id: "m-002", slug: "chicken-thighs", name: "Chicken Thighs (boneless)", category: "meat", priceCents: 449, unit: "per lb", stock: 28, description: "Juicy boneless thighs for tinga, grilling or stews.", tags: ["chicken"], featured: false },
  { id: "m-003", slug: "chorizo", name: "Pork Chorizo", category: "meat", priceCents: 499, unit: "12 oz", stock: 11, description: "Spiced fresh chorizo. Cook it with eggs or potatoes.", tags: ["pork", "breakfast"], featured: false },
  { id: "m-004", slug: "white-shrimp", name: "White Shrimp (frozen)", category: "meat", priceCents: 1299, unit: "2 lb", stock: 0, description: "Peeled and deveined, for cocteles and tacos de camarón.", tags: ["seafood", "camaron"], featured: false },

  // Drinks
  { id: "r-001", slug: "horchata", name: "Horchata", category: "drinks", priceCents: 449, unit: "half gal", stock: 19, description: "Sweet rice and cinnamon drink. Serve over ice.", tags: ["rice", "cinnamon"], featured: true },
  { id: "r-002", slug: "jamaica-tea", name: "Agua de Jamaica", category: "drinks", priceCents: 399, unit: "half gal", stock: 13, description: "Tart hibiscus cooler, lightly sweetened.", tags: ["hibiscus"], featured: false },
  { id: "r-003", slug: "sparkling-mineral-water", name: "Sparkling Mineral Water", category: "drinks", priceCents: 179, unit: "1 L", stock: 50, description: "Crisp, naturally carbonated mineral water.", tags: ["water", "sparkling"], featured: false },
  { id: "r-004", slug: "cafe-de-olla-beans", name: "Café de Olla Coffee", category: "drinks", priceCents: 1149, unit: "12 oz", stock: 7, description: "Whole-bean coffee blended with cinnamon and piloncillo notes.", tags: ["coffee", "cinnamon"], featured: false },
];

export const CATALOG = { categories: CATEGORIES, products: PRODUCTS };
