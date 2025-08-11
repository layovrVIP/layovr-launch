export interface Profile {
  id: string
  name: string
  image: string
  terminal: string
  arrivalTime: string
  layoverTime: string
  airline?: string
  interests?: string[]
  quote?: string
  verified?: boolean
  age?: number
  occupation?: string
  airport?: string
}

export const getProfilesForAirport = (airportCode: string): Profile[] => {
  const allProfiles: Profile[] = [
    // YYZ Profiles
    {
      id: "1",
      name: "Andrew P.",
      image: "/andrew-profile.png",
      terminal: "Terminal 2",
      arrivalTime: "3:35pm",
      layoverTime: "2hrs 12min",
      airline: "United Club Gold",
      interests: ["Investing", "Stocks", "Trading", "Technology", "Crypto", "Travelling"],
      quote:
        "Technology is the key to unlocking our potential, transforming the impossible into the achievable, and empowering humanity to shape our future.",
      verified: true,
      age: 32,
      occupation: "Tech Entrepreneur",
      airport: "YYZ",
    },
    {
      id: "2",
      name: "Sarah M.",
      image: "/sarah-profile.png",
      terminal: "Terminal 1",
      arrivalTime: "4:15pm",
      layoverTime: "3hrs 45min",
      airline: "Delta SkyMiles",
      interests: ["Photography", "Travel", "Food", "Art", "Reading"],
      quote: "Life is about collecting moments, not things. Travel far, eat well, and capture everything.",
      age: 28,
      occupation: "Travel Photographer",
      airport: "YYZ",
    },
    // ORD Profiles
    {
      id: "3",
      name: "Michael T.",
      image: "/michael-profile.png",
      terminal: "Terminal 1",
      arrivalTime: "2:20pm",
      layoverTime: "1hr 50min",
      airline: "American AAdvantage",
      interests: ["Sports", "Fitness", "Business", "Entrepreneurship", "Coffee"],
      quote: "Success isn't owned, it's leased. And rent is due every day.",
      verified: true,
      age: 35,
      occupation: "Business Consultant",
      airport: "ORD",
    },
    {
      id: "4",
      name: "Emma L.",
      image: "/emma-profile.png",
      terminal: "Terminal 2",
      arrivalTime: "5:05pm",
      layoverTime: "4hrs 30min",
      airline: "British Airways Executive",
      interests: ["Fashion", "Design", "Music", "Yoga", "Vegan Cuisine"],
      quote: "Style is a way to say who you are without having to speak.",
      age: 26,
      occupation: "Fashion Designer",
      airport: "ORD",
    },
    {
      id: "5",
      name: "David K.",
      image: "/david-profile.png",
      terminal: "Terminal 3",
      arrivalTime: "1:45pm",
      layoverTime: "2hrs 25min",
      airline: "Emirates Skywards",
      interests: ["Technology", "Gaming", "Anime", "Coding", "Sci-Fi"],
      quote: "In a world of ones and zeros, be a ten.",
      age: 24,
      occupation: "Software Developer",
      airport: "ORD",
    },
    // LAX Profiles
    {
      id: "6",
      name: "Olivia R.",
      image: "/olivia-profile.png",
      terminal: "Terminal 3",
      arrivalTime: "6:30pm",
      layoverTime: "3hrs 15min",
      airline: "Air France Flying Blue",
      interests: ["Wine", "Cooking", "Languages", "History", "Architecture"],
      quote: "La vie est trop courte pour boire du mauvais vin.",
      verified: true,
      age: 31,
      occupation: "Sommelier",
      airport: "LAX",
    },
    {
      id: "7",
      name: "James W.",
      image: "/james-profile.png",
      terminal: "Terminal 2",
      arrivalTime: "7:20pm",
      layoverTime: "2hrs 40min",
      airline: "Lufthansa Miles & More",
      interests: ["Music", "Guitar", "Rock Climbing", "Hiking", "Craft Beer"],
      quote: "Life's a climb, but the view is great.",
      age: 29,
      occupation: "Musician",
      airport: "LAX",
    },
    // More profiles for each airport...
    {
      id: "8",
      name: "Sophia C.",
      image: "/sophia-profile.png",
      terminal: "Terminal 1",
      arrivalTime: "8:45pm",
      layoverTime: "5hrs 20min",
      airline: "Singapore Airlines KrisFlyer",
      interests: ["Medicine", "Research", "Tennis", "Classical Music", "Meditation"],
      quote: "Healing is a matter of time, but it is sometimes also a matter of opportunity.",
      verified: true,
      age: 33,
      occupation: "Doctor",
      airport: "YYZ",
    },
    {
      id: "9",
      name: "Ryan B.",
      image: "/ryan-profile.png",
      terminal: "Terminal 2",
      arrivalTime: "9:15pm",
      layoverTime: "1hr 35min",
      airline: "Alaska Airlines Mileage Plan",
      interests: ["Surfing", "Beach Volleyball", "Marine Biology", "Sustainability", "Yoga"],
      quote: "The ocean stirs the heart, inspires the imagination and brings eternal joy to the soul.",
      age: 27,
      occupation: "Marine Biologist",
      airport: "ORD",
    },
    {
      id: "10",
      name: "Isabella F.",
      image: "/isabella-profile.png",
      terminal: "Terminal 1",
      arrivalTime: "10:30pm",
      layoverTime: "3hrs 50min",
      airline: "Iberia Plus",
      interests: ["Dance", "Flamenco", "Spanish Culture", "Teaching", "Salsa"],
      quote: "Bailar es soñar con los pies. (To dance is to dream with your feet.)",
      age: 25,
      occupation: "Dance Instructor",
      airport: "LAX",
    },
  ]

  return allProfiles.filter((profile) => profile.airport === airportCode)
}

export const profiles = getProfilesForAirport("YYZ") // Default to YYZ
