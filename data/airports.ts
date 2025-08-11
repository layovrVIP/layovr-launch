export interface Airport {
  code: string
  name: string
  city: string
  country: string
  timezone: string
  coordinates: {
    lat: number
    lng: number
  }
  terminals: Terminal[]
  amenities: string[]
  wifi: {
    available: boolean
    free: boolean
    networks: string[]
  }
  lounges: Lounge[]
}

export interface Terminal {
  name: string
  gates: string[]
  amenities: string[]
  restaurants: string[]
  shops: string[]
}

export interface Lounge {
  name: string
  terminal: string
  access: string[]
  amenities: string[]
}

export const airports: { [key: string]: Airport } = {
  YYZ: {
    code: "YYZ",
    name: "Toronto Pearson International Airport",
    city: "Toronto",
    country: "Canada",
    timezone: "America/Toronto",
    coordinates: { lat: 43.6777, lng: -79.6248 },
    terminals: [
      {
        name: "Terminal 1",
        gates: ["A1-A25", "B1-B39", "C1-C39", "D1-D19"],
        amenities: ["Free WiFi", "Charging Stations", "Prayer Room", "Nursing Room"],
        restaurants: ["Tim Hortons", "Subway", "Starbucks", "Harvey's", "Pizza Pizza"],
        shops: ["Hudson News", "Relay", "Duty Free", "Brookstone"],
      },
      {
        name: "Terminal 3",
        gates: ["E1-E25", "F1-F39", "G1-G19"],
        amenities: ["Free WiFi", "Charging Stations", "Kids Play Area", "Art Gallery"],
        restaurants: ["McDonald's", "Wendy's", "Second Cup", "Druxy's", "Milestone's"],
        shops: ["WHSmith", "Duty Free", "Lululemon", "Roots"],
      },
    ],
    amenities: ["Free WiFi", "Currency Exchange", "ATMs", "Medical Center", "Lost & Found"],
    wifi: {
      available: true,
      free: true,
      networks: ["#GTAA Free WiFi"],
    },
    lounges: [
      {
        name: "Air Canada Maple Leaf Lounge",
        terminal: "Terminal 1",
        access: ["Star Alliance Gold", "Business Class", "Day Pass"],
        amenities: ["Buffet", "Bar", "Showers", "WiFi", "Workstations"],
      },
      {
        name: "Plaza Premium Lounge",
        terminal: "Terminal 1",
        access: ["Priority Pass", "Day Pass", "Credit Card"],
        amenities: ["Food", "Drinks", "WiFi", "Quiet Zone"],
      },
    ],
  },
  ORD: {
    code: "ORD",
    name: "O'Hare International Airport",
    city: "Chicago",
    country: "United States",
    timezone: "America/Chicago",
    coordinates: { lat: 41.9742, lng: -87.9073 },
    terminals: [
      {
        name: "Terminal 1",
        gates: ["B1-B22", "C1-C32"],
        amenities: ["Free WiFi", "Charging Stations", "Kids Play Area"],
        restaurants: ["Garrett Popcorn", "Pequod's Pizza", "Goose Island", "Rick Bayless"],
        shops: ["Hudson News", "Brookstone", "CNBC News", "Tech on the Go"],
      },
      {
        name: "Terminal 2",
        gates: ["E1-E12", "F1-F20", "G1-G23"],
        amenities: ["Free WiFi", "Meditation Room", "Nursing Room"],
        restaurants: ["McDonald's", "Starbucks", "Chili's", "Frontera Grill"],
        shops: ["Duty Free", "Chicago Sports", "Field Museum Store"],
      },
      {
        name: "Terminal 3",
        gates: ["H1-H22", "K1-K20", "L1-L30"],
        amenities: ["Free WiFi", "Art Exhibits", "Yoga Room"],
        restaurants: ["Tortas Frontera", "Wicker Park Sushi", "Berghoff Cafe"],
        shops: ["Duty Free", "Vosges Chocolate", "Chicago Architecture Foundation"],
      },
    ],
    amenities: ["Free WiFi", "Currency Exchange", "Medical Center", "Pet Relief Areas"],
    wifi: {
      available: true,
      free: true,
      networks: ["#ORD Free WiFi"],
    },
    lounges: [
      {
        name: "United Club",
        terminal: "Terminal 1",
        access: ["Star Alliance Gold", "United Club Membership", "Day Pass"],
        amenities: ["Food", "Bar", "Showers", "WiFi", "Conference Rooms"],
      },
      {
        name: "American Airlines Admirals Club",
        terminal: "Terminal 3",
        access: ["Oneworld Elite", "Admirals Club Membership", "Day Pass"],
        amenities: ["Buffet", "Bar", "WiFi", "Quiet Zones"],
      },
    ],
  },
  LAX: {
    code: "LAX",
    name: "Los Angeles International Airport",
    city: "Los Angeles",
    country: "United States",
    timezone: "America/Los_Angeles",
    coordinates: { lat: 33.9425, lng: -118.4081 },
    terminals: [
      {
        name: "Terminal 1",
        gates: ["1-12"],
        amenities: ["Free WiFi", "Charging Stations"],
        restaurants: ["In-N-Out Express", "Blue Bottle Coffee", "Urth Caffé"],
        shops: ["Duty Free", "See's Candies", "Brookstone"],
      },
      {
        name: "Terminal 2",
        gates: ["21-28"],
        amenities: ["Free WiFi", "Art Installations"],
        restaurants: ["Starbucks", "California Pizza Kitchen", "Panda Express"],
        shops: ["Hudson News", "Duty Free", "Sunglass Hut"],
      },
      {
        name: "Terminal 3",
        gates: ["30-39"],
        amenities: ["Free WiFi", "Outdoor Observation Deck"],
        restaurants: ["Shake Shack", "Wetzel's Pretzels", "Pinkberry"],
        shops: ["Duty Free", "Brookstone", "Tech on the Go"],
      },
    ],
    amenities: ["Free WiFi", "Currency Exchange", "Medical Center", "Pet Relief Areas"],
    wifi: {
      available: true,
      free: true,
      networks: ["LAX Free WiFi"],
    },
    lounges: [
      {
        name: "Star Alliance Lounge",
        terminal: "Terminal 1",
        access: ["Star Alliance Gold", "Business Class", "Day Pass"],
        amenities: ["Food", "Bar", "Showers", "WiFi", "Spa Services"],
      },
      {
        name: "Delta Sky Club",
        terminal: "Terminal 2",
        access: ["SkyTeam Elite", "Delta Sky Club Membership", "Day Pass"],
        amenities: ["Buffet", "Bar", "WiFi", "Workstations"],
      },
    ],
  },
  JFK: {
    code: "JFK",
    name: "John F. Kennedy International Airport",
    city: "New York",
    country: "United States",
    timezone: "America/New_York",
    coordinates: { lat: 40.6413, lng: -73.7781 },
    terminals: [
      {
        name: "Terminal 1",
        gates: ["1-11"],
        amenities: ["Free WiFi", "Art Gallery"],
        restaurants: ["Shake Shack", "Blue Smoke", "Croque Monsieur"],
        shops: ["Duty Free", "Brookstone", "Hudson News"],
      },
      {
        name: "Terminal 4",
        gates: ["A1-A8", "B20-B48"],
        amenities: ["Free WiFi", "Yoga Studio", "Pharmacy"],
        restaurants: ["Deep Blue Sushi", "Shake Shack", "Starbucks"],
        shops: ["Duty Free", "Gucci", "Hermès", "Tiffany & Co."],
      },
      {
        name: "Terminal 5",
        gates: ["1-30"],
        amenities: ["Free WiFi", "JetBlue Experience", "Rooftop Terrace"],
        restaurants: ["Shake Shack", "Saison", "Lure Fishbar"],
        shops: ["Duty Free", "Brookstone", "Muji"],
      },
    ],
    amenities: ["Free WiFi", "Currency Exchange", "Medical Center", "Interfaith Chapel"],
    wifi: {
      available: true,
      free: true,
      networks: ["JFK Free WiFi"],
    },
    lounges: [
      {
        name: "American Airlines Flagship Lounge",
        terminal: "Terminal 8",
        access: ["Oneworld Emerald", "Flagship First", "Day Pass"],
        amenities: ["Fine Dining", "Premium Bar", "Showers", "Spa", "Concierge"],
      },
      {
        name: "Delta Sky Club",
        terminal: "Terminal 4",
        access: ["SkyTeam Elite", "Delta Sky Club Membership", "Day Pass"],
        amenities: ["Buffet", "Bar", "WiFi", "Quiet Zones"],
      },
    ],
  },
}

export function getAirportByCode(code: string): Airport | null {
  return airports[code.toUpperCase()] || null
}

export function searchAirports(query: string): Airport[] {
  const searchTerm = query.toLowerCase()
  return Object.values(airports).filter(
    (airport) =>
      airport.code.toLowerCase().includes(searchTerm) ||
      airport.name.toLowerCase().includes(searchTerm) ||
      airport.city.toLowerCase().includes(searchTerm),
  )
}
