export interface Deal {
  id: string
  name: string
  description: string
  discount: string
  category: "food" | "retail" | "transport" | "lounge" | "service"
  image: string
  location: string
  terminal?: string
  gate?: string
  hours: string
  terms: string
  code: string
  validUntil: string
  popularity: number
  rating: number
  reviews: number
  tags: string[]
  airportCode: string
}

export const deals: Deal[] = [
  // YYZ Deals
  {
    id: "yyz-001",
    name: "Tim Hortons - 20% Off",
    description: "Canada's favorite coffee and donuts with 20% off your entire order",
    discount: "20% OFF",
    category: "food",
    image: "/tim-hortons.jpg",
    location: "Terminal 1, Gate B12",
    terminal: "Terminal 1",
    gate: "B12",
    hours: "5:00 AM - 11:00 PM",
    terms: "Valid for all menu items. Cannot be combined with other offers. Valid until end of layover.",
    code: "LAYOVR20",
    validUntil: "2024-12-31",
    popularity: 95,
    rating: 4.6,
    reviews: 1247,
    tags: ["coffee", "breakfast", "canadian", "quick"],
    airportCode: "YYZ",
  },
  {
    id: "yyz-002",
    name: "Roots - 25% Off Apparel",
    description: "Iconic Canadian brand offering 25% off all clothing and accessories",
    discount: "25% OFF",
    category: "retail",
    image: "/roots-store.jpg",
    location: "Terminal 3, Departures Level",
    terminal: "Terminal 3",
    hours: "6:00 AM - 10:00 PM",
    terms: "Valid on regular priced items only. Excludes sale items and gift cards.",
    code: "CANADA25",
    validUntil: "2024-12-31",
    popularity: 78,
    rating: 4.3,
    reviews: 892,
    tags: ["clothing", "canadian", "fashion", "souvenirs"],
    airportCode: "YYZ",
  },
  {
    id: "yyz-003",
    name: "Air Canada Maple Leaf Lounge - Day Pass 30% Off",
    description: "Premium lounge access with complimentary food, drinks, and WiFi",
    discount: "30% OFF",
    category: "lounge",
    image: "/maple-leaf-lounge.jpg",
    location: "Terminal 1, Pier F",
    terminal: "Terminal 1",
    hours: "5:00 AM - 11:00 PM",
    terms: "Valid for same-day travel only. Subject to capacity. 3-hour maximum stay.",
    code: "LOUNGE30",
    validUntil: "2024-12-31",
    popularity: 89,
    rating: 4.7,
    reviews: 2156,
    tags: ["lounge", "premium", "food", "drinks", "wifi"],
    airportCode: "YYZ",
  },

  // ORD Deals
  {
    id: "ord-001",
    name: "Garrett Popcorn - 20% Off",
    description: "Chicago's famous gourmet popcorn with 20% off your order",
    discount: "20% OFF",
    category: "food",
    image: "/garrett-popcorn.jpg",
    location: "Terminal 1, Gate B8",
    terminal: "Terminal 1",
    gate: "B8",
    hours: "6:00 AM - 11:00 PM",
    terms: "Valid on all popcorn varieties. Cannot be combined with other offers.",
    code: "GARRETT20",
    validUntil: "2024-12-31",
    popularity: 92,
    rating: 4.8,
    reviews: 3421,
    tags: ["snacks", "chicago", "gourmet", "gifts"],
    airportCode: "ORD",
  },
  {
    id: "ord-002",
    name: "Pequod's Pizza - $10 Off",
    description: "Authentic Chicago deep dish pizza, $10 off orders over $30",
    discount: "$10 OFF",
    category: "food",
    image: "/pequods-pizza.jpg",
    location: "Terminal 2, Gate F12",
    terminal: "Terminal 2",
    gate: "F12",
    hours: "11:00 AM - 10:00 PM",
    terms: "Minimum order $30. Valid for dine-in and takeout. One use per customer.",
    code: "PEQUODS10",
    validUntil: "2024-12-31",
    popularity: 87,
    rating: 4.5,
    reviews: 1876,
    tags: ["pizza", "chicago", "deep-dish", "authentic"],
    airportCode: "ORD",
  },
  {
    id: "ord-003",
    name: "United Club - Day Pass 25% Off",
    description: "Premium lounge with complimentary food, beverages, and business center",
    discount: "25% OFF",
    category: "lounge",
    image: "/united-club.jpg",
    location: "Terminal 1, Concourse B",
    terminal: "Terminal 1",
    hours: "5:00 AM - 11:00 PM",
    terms: "Valid for same-day travel. Subject to availability. 3-hour limit.",
    code: "UNITED25",
    validUntil: "2024-12-31",
    popularity: 84,
    rating: 4.4,
    reviews: 1654,
    tags: ["lounge", "premium", "business", "united"],
    airportCode: "ORD",
  },
  {
    id: "ord-004",
    name: "Avis Car Rental - $25 Off",
    description: "Rent a car in Chicago with $25 off weekend rentals",
    discount: "$25 OFF",
    category: "transport",
    image: "/avis-rental.jpg",
    location: "Ground Transportation",
    hours: "24/7 Available",
    terms: "Valid for weekend rentals only. Must present at time of rental.",
    code: "AVIS25",
    validUntil: "2024-12-31",
    popularity: 76,
    rating: 4.2,
    reviews: 987,
    tags: ["car-rental", "transport", "weekend", "chicago"],
    airportCode: "ORD",
  },

  // LAX Deals
  {
    id: "lax-001",
    name: "In-N-Out Express - 15% Off",
    description: "California's favorite burger chain, 15% off at Terminal 3",
    discount: "15% OFF",
    category: "food",
    image: "/innout.jpg",
    location: "Terminal 3, Gate 35",
    terminal: "Terminal 3",
    gate: "35",
    hours: "6:00 AM - 11:00 PM",
    terms: "Valid on all menu items. Not valid with other promotions.",
    code: "INNOUT15",
    validUntil: "2024-12-31",
    popularity: 94,
    rating: 4.7,
    reviews: 2847,
    tags: ["burgers", "california", "fast-food", "fresh"],
    airportCode: "LAX",
  },
  {
    id: "lax-002",
    name: "Blue Bottle Coffee - $3 Off",
    description: "Premium coffee roasters, $3 off specialty drinks",
    discount: "$3 OFF",
    category: "food",
    image: "/bluebottle.jpg",
    location: "Terminal 1, Gate 8",
    terminal: "Terminal 1",
    gate: "8",
    hours: "5:30 AM - 9:00 PM",
    terms: "Valid on specialty drinks only. Minimum purchase $5.",
    code: "BLUE3",
    validUntil: "2024-12-31",
    popularity: 81,
    rating: 4.4,
    reviews: 1432,
    tags: ["coffee", "premium", "specialty", "artisan"],
    airportCode: "LAX",
  },
  {
    id: "lax-003",
    name: "Star Alliance Lounge - Day Pass 35% Off",
    description: "Luxury lounge with spa services, fine dining, and premium amenities",
    discount: "35% OFF",
    category: "lounge",
    image: "/star-alliance-lounge.jpg",
    location: "Terminal 1, Upper Level",
    terminal: "Terminal 1",
    hours: "5:00 AM - 11:00 PM",
    terms: "Valid for same-day international travel. Spa services additional cost.",
    code: "STAR35",
    validUntil: "2024-12-31",
    popularity: 91,
    rating: 4.8,
    reviews: 2654,
    tags: ["lounge", "luxury", "spa", "international", "premium"],
    airportCode: "LAX",
  },

  // JFK Deals
  {
    id: "jfk-001",
    name: "Shake Shack - 20% Off",
    description: "NYC's beloved burger joint with 20% off your entire order",
    discount: "20% OFF",
    category: "food",
    image: "/shake-shack.jpg",
    location: "Terminal 4, Gate A2",
    terminal: "Terminal 4",
    gate: "A2",
    hours: "6:00 AM - 11:00 PM",
    terms: "Valid on all food items. Beverages excluded. One use per customer.",
    code: "SHAKE20",
    validUntil: "2024-12-31",
    popularity: 93,
    rating: 4.6,
    reviews: 3156,
    tags: ["burgers", "nyc", "shakes", "premium"],
    airportCode: "JFK",
  },
  {
    id: "jfk-002",
    name: "Tiffany & Co. - 10% Off",
    description: "Luxury jewelry and accessories with exclusive airport discount",
    discount: "10% OFF",
    category: "retail",
    image: "/tiffany-co.jpg",
    location: "Terminal 4, Duty Free Area",
    terminal: "Terminal 4",
    hours: "6:00 AM - 10:00 PM",
    terms: "Valid on select items. Excludes engagement rings and limited editions.",
    code: "TIFFANY10",
    validUntil: "2024-12-31",
    popularity: 72,
    rating: 4.9,
    reviews: 456,
    tags: ["luxury", "jewelry", "gifts", "premium"],
    airportCode: "JFK",
  },
  {
    id: "jfk-003",
    name: "American Airlines Flagship Lounge - Day Pass 40% Off",
    description: "Ultra-premium lounge with fine dining, spa, and concierge services",
    discount: "40% OFF",
    category: "lounge",
    image: "/flagship-lounge.jpg",
    location: "Terminal 8, Upper Level",
    terminal: "Terminal 8",
    hours: "5:00 AM - 11:00 PM",
    terms: "Valid for international first/business class passengers. Subject to availability.",
    code: "FLAGSHIP40",
    validUntil: "2024-12-31",
    popularity: 96,
    rating: 4.9,
    reviews: 1876,
    tags: ["lounge", "ultra-premium", "fine-dining", "spa", "concierge"],
    airportCode: "JFK",
  },
]

export function getDealsByAirport(airportCode: string): Deal[] {
  return deals.filter((deal) => deal.airportCode === airportCode.toUpperCase())
}

export function getDealById(id: string): Deal | null {
  return deals.find((deal) => deal.id === id) || null
}

export function getPopularDeals(airportCode: string, limit = 5): Deal[] {
  return getDealsByAirport(airportCode)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit)
}

export function getDealsByCategory(airportCode: string, category: Deal["category"]): Deal[] {
  return getDealsByAirport(airportCode).filter((deal) => deal.category === category)
}

export function searchDeals(airportCode: string, query: string): Deal[] {
  const searchTerm = query.toLowerCase()
  return getDealsByAirport(airportCode).filter(
    (deal) =>
      deal.name.toLowerCase().includes(searchTerm) ||
      deal.description.toLowerCase().includes(searchTerm) ||
      deal.tags.some((tag) => tag.toLowerCase().includes(searchTerm)),
  )
}
