/* ============================================================
   PRIMEREALTY NG – PROPERTY DATA (Dummy Data)
   ============================================================ */

const PROPERTIES = [
  {
    id: 1,
    title: "Luxury 4-Bedroom Duplex with Pool",
    type: "duplex",
    location: "Lekki Phase 1, Lagos",
    city: "lagos",
    price: 85000000,
    status: "sale",
    beds: 4,
    baths: 4,
    area: "420 sqm",
    year: 2022,
    featured: true,
    recent: true,
    views: 842,
    description: "This stunning luxury duplex sits in the heart of Lekki Phase 1, one of Lagos's most sought-after neighbourhoods. Finished to the highest specification, the property boasts an open-plan living area, chef's kitchen with Italian marble countertops, a private swimming pool, 24/7 security, and a 4-car garage. Perfect for families seeking a premium lifestyle.",
    features: ["Swimming Pool", "24/7 Security", "CCTV Cameras", "Backup Generator", "4-Car Garage", "Fitted Kitchen", "Home Theatre", "Smart Home System", "Balcony", "Maids Quarters"],
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
    ],
    agent: { name: "Chukwuemeka Obi", title: "Lagos Specialist", phone: "+2348012345678", rating: "4.9", color: "#1e3a5f" }
  },
  {
    id: 2,
    title: "Exquisite 3-Bedroom Apartment",
    type: "apartment",
    location: "Victoria Island, Lagos",
    city: "lagos",
    price: 45000000,
    status: "sale",
    beds: 3,
    baths: 3,
    area: "210 sqm",
    year: 2021,
    featured: true,
    recent: false,
    views: 621,
    description: "A beautifully appointed 3-bedroom apartment located in one of Lagos's most prestigious addresses. The apartment features floor-to-ceiling windows with panoramic ocean views, a modern open-plan kitchen, premium fittings, and access to building amenities including a gym, rooftop terrace, and concierge service.",
    features: ["Ocean View", "Gym Access", "Rooftop Terrace", "Concierge Service", "Underground Parking", "24/7 Security", "Backup Generator", "Air Conditioning", "Fitted Wardrobe", "Elevator Access"],
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1617104678098-de229db51175?w=800&q=80"
    ],
    agent: { name: "Chukwuemeka Obi", title: "Lagos Specialist", phone: "+2348012345678", rating: "4.9", color: "#1e3a5f" }
  },
  {
    id: 3,
    title: "500sqm Prime Land – Serviced Estate",
    type: "land",
    location: "Sangotedo, Ajah, Lagos",
    city: "lagos",
    price: 12500000,
    status: "sale",
    beds: 0,
    baths: 0,
    area: "500 sqm",
    year: null,
    featured: true,
    recent: true,
    views: 410,
    description: "A prime 500sqm dry land plot in a newly developed serviced estate in Sangotedo. The estate features tarred roads, drainage, street lighting, perimeter fencing, and 24/7 security. C of O available. Perfect for residential development. Distress sale at a below-market price.",
    features: ["C of O Title", "Dry Land", "Tarred Roads", "Perimeter Fencing", "24/7 Security", "Street Lighting", "Drainage System", "Electricity", "Water Supply"],
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
      "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800&q=80"
    ],
    agent: { name: "Amina Bello", title: "Land Specialist", phone: "+2348029876543", rating: "4.8", color: "#4a1942" }
  },
  {
    id: 4,
    title: "Tastefully Furnished 2-Bedroom Flat",
    type: "apartment",
    location: "Wuse 2, Abuja",
    city: "abuja",
    price: 350000,
    status: "rent",
    beds: 2,
    baths: 2,
    area: "130 sqm",
    year: 2020,
    featured: true,
    recent: false,
    views: 388,
    description: "A fully furnished and serviced 2-bedroom apartment in the heart of Wuse 2, Abuja. Ideal for corporate tenants and expatriates. Price is per month and includes cleaning service, WiFi, DSTV, and concierge.",
    features: ["Fully Furnished", "WiFi Included", "DSTV Included", "Air Conditioning", "Cleaning Service", "24/7 Security", "Parking Space", "Backup Generator"],
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80"
    ],
    agent: { name: "Amina Bello", title: "Abuja Specialist", phone: "+2348029876543", rating: "4.8", color: "#4a1942" }
  },
  {
    id: 5,
    title: "Commercial Shop Space – High Footfall",
    type: "shop",
    location: "Computer Village, Ikeja, Lagos",
    city: "lagos",
    price: 4800000,
    status: "rent",
    beds: 0,
    baths: 1,
    area: "45 sqm",
    year: 2018,
    featured: false,
    recent: true,
    views: 294,
    description: "A premium 45sqm shop space in one of Nigeria's busiest commercial hubs — Computer Village, Ikeja. Ground floor with direct street access, high pedestrian traffic, suited for electronics, fashion, food, or any retail business. Annual lease available.",
    features: ["Ground Floor", "Direct Street Access", "High Footfall", "Water Supply", "Electricity", "Security", "Loading Area"],
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
      "https://images.unsplash.com/photo-1604709820670-b8d99ffc8b98?w=800&q=80"
    ],
    agent: { name: "Tunde Adeyemi", title: "Commercial Specialist", phone: "+2348034567890", rating: "4.7", color: "#1a4731" }
  },
  {
    id: 6,
    title: "Modern 5-Bedroom Mansion – Maitama",
    type: "duplex",
    location: "Maitama, Abuja",
    city: "abuja",
    price: 250000000,
    status: "sale",
    beds: 5,
    baths: 6,
    area: "800 sqm",
    year: 2023,
    featured: true,
    recent: false,
    views: 1102,
    description: "An architectural masterpiece in the exclusive Maitama district of Abuja. This sprawling mansion offers 5 en-suite bedrooms, a cinema room, gym, wine cellar, swimming pool, 8-car garage, and beautifully landscaped gardens. Built to international standards with the finest materials.",
    features: ["Swimming Pool", "Cinema Room", "Gym", "Wine Cellar", "8-Car Garage", "Smart Home", "CCTV", "Solar Panels", "Guest Chalet", "Landscaped Garden", "24/7 Security"],
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80"
    ],
    agent: { name: "Amina Bello", title: "Abuja Specialist", phone: "+2348029876543", rating: "4.8", color: "#4a1942" }
  },
  {
    id: 7,
    title: "Open-Plan Office Space – GRA",
    type: "office",
    location: "GRA Phase 2, Port Harcourt",
    city: "port-harcourt",
    price: 6500000,
    status: "rent",
    beds: 0,
    baths: 2,
    area: "180 sqm",
    year: 2019,
    featured: false,
    recent: false,
    views: 215,
    description: "A modern open-plan office space in the prestigious GRA Phase 2, Port Harcourt. The space has been fitted with raised flooring, suspended ceilings, LED lighting, and a dedicated server room. Suitable for corporate offices, NGOs, and tech companies.",
    features: ["Open Plan Layout", "Server Room", "Suspended Ceiling", "LED Lighting", "Raised Flooring", "Parking for 10 Cars", "24/7 Security", "Backup Generator", "Air Conditioning"],
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80"
    ],
    agent: { name: "Tunde Adeyemi", title: "PH Specialist", phone: "+2348034567890", rating: "4.7", color: "#1a4731" }
  },
  {
    id: 8,
    title: "1,000sqm Corner-Piece Land – Enugu",
    type: "land",
    location: "Independence Layout, Enugu",
    city: "enugu",
    price: 18000000,
    status: "sale",
    beds: 0,
    baths: 0,
    area: "1,000 sqm",
    year: null,
    featured: false,
    recent: true,
    views: 178,
    description: "A large 1,000sqm corner-piece plot in the serene Independence Layout, Enugu. Comes with a registered survey and excision. Suitable for residential or commercial development. Tarred road access, close to Government House and major amenities.",
    features: ["Corner Piece", "Registered Survey", "Excision Available", "Tarred Road Access", "Dry Land", "Fenced"],
    images: [
      "https://images.unsplash.com/photo-1530983822321-fcac2d6ef042?w=800&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
    ],
    agent: { name: "Chukwuemeka Obi", title: "East Nigeria Specialist", phone: "+2348012345678", rating: "4.9", color: "#1e3a5f" }
  },
  {
    id: 9,
    title: "Cosy 1-Bedroom Studio – Yaba",
    type: "apartment",
    location: "Yaba, Lagos",
    city: "lagos",
    price: 120000,
    status: "rent",
    beds: 1,
    baths: 1,
    area: "55 sqm",
    year: 2020,
    featured: false,
    recent: false,
    views: 453,
    description: "A modern, fully-tiled studio apartment in the heart of Yaba, Lagos. Perfect for young professionals and students. Close to tech hubs, UNILAG, and major transport routes. Features 24/7 electricity via generator and solar backup.",
    features: ["24/7 Electricity", "Solar Backup", "Water Supply", "Security Guard", "Tiled Throughout", "Modern Fittings"],
    images: [
      "https://images.unsplash.com/photo-1586105449897-20b5efeb3233?w=800&q=80",
      "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&q=80"
    ],
    agent: { name: "Tunde Adeyemi", title: "Lagos Specialist", phone: "+2348034567890", rating: "4.7", color: "#1a4731" }
  },
  {
    id: 10,
    title: "Premium Office Floor – Central Business",
    type: "office",
    location: "Wuse 2, Abuja",
    city: "abuja",
    price: 15000000,
    status: "rent",
    beds: 0,
    baths: 4,
    area: "450 sqm",
    year: 2021,
    featured: false,
    recent: false,
    views: 312,
    description: "An entire floor of a Grade-A office building in Abuja's Central Business District. The space includes 12 private offices, 2 board rooms, a reception area, kitchenette, and 4 washrooms. Comes with dedicated parking for 20 vehicles. Ideal for law firms, banks, and government agencies.",
    features: ["12 Private Offices", "2 Board Rooms", "Reception Area", "Kitchenette", "Parking for 20", "Backup Power", "24/7 Security", "CCTV", "Elevator", "Internet Ready"],
    images: [
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80",
      "https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&q=80"
    ],
    agent: { name: "Amina Bello", title: "Abuja Commercial Specialist", phone: "+2348029876543", rating: "4.8", color: "#4a1942" }
  },
  {
    id: 11,
    title: "Newly Built 3-Bedroom Semi-Detached",
    type: "duplex",
    location: "Gwarinpa, Abuja",
    city: "abuja",
    price: 55000000,
    status: "sale",
    beds: 3,
    baths: 3,
    area: "280 sqm",
    year: 2024,
    featured: false,
    recent: true,
    views: 267,
    description: "Brand new 3-bedroom semi-detached duplex in the expansive Gwarinpa Estate, Abuja. The property features a BQ, spacious compound, modern kitchen, and quality finishings throughout. First lived-in property available for immediate transfer.",
    features: ["Boys Quarters", "Spacious Compound", "Modern Kitchen", "Parking Space", "24/7 Security", "Water Borehole", "Backup Generator"],
    images: [
      "https://images.unsplash.com/photo-1575517111839-3a3843ee7f5d?w=800&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80"
    ],
    agent: { name: "Amina Bello", title: "Abuja Specialist", phone: "+2348029876543", rating: "4.8", color: "#4a1942" }
  },
  {
    id: 12,
    title: "Commercial Plaza – 8 Shops Available",
    type: "shop",
    location: "Owerri Road, Ibadan",
    city: "ibadan",
    price: 2200000,
    status: "rent",
    beds: 0,
    baths: 2,
    area: "30 sqm each",
    year: 2017,
    featured: false,
    recent: false,
    views: 134,
    description: "Eight (8) ground-floor commercial shop spaces available in a well-managed plaza on Owerri Road, one of Ibadan's busiest commercial corridors. Each unit is 30sqm with water and electricity. Suitable for retail, food, pharmacy, or salon businesses.",
    features: ["Ground Floor", "Water Supply", "Electricity", "Parking Space", "Security", "Close to Major Road"],
    images: [
      "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&q=80",
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80"
    ],
    agent: { name: "Tunde Adeyemi", title: "West Nigeria Specialist", phone: "+2348034567890", rating: "4.7", color: "#1a4731" }
  }
];

const DUMMY_INQUIRIES = [
  { id: 1, name: "Ngozi Eze", email: "ngozi@email.com", phone: "+2348011223344", property: "Luxury 4-Bedroom Duplex", date: "2025-04-10", type: "inspection", status: "new", color: "#7c3aed" },
  { id: 2, name: "Seun Adesola", email: "seun@email.com", phone: "+2348022334455", property: "500sqm Prime Land", date: "2025-04-09", type: "general", status: "read", color: "#2563eb" },
  { id: 3, name: "Favour Okafor", email: "favour@email.com", phone: "+2348033445566", property: "Office Space – GRA", date: "2025-04-08", type: "consult", status: "new", color: "#dc2626" },
  { id: 4, name: "Emeka Nwosu", email: "emeka@email.com", phone: "+2348044556677", property: "Modern 5-Bedroom Mansion", date: "2025-04-07", type: "inspection", status: "read", color: "#10b981" },
  { id: 5, name: "Halima Yusuf", email: "halima@email.com", phone: "+2348055667788", property: "2-Bedroom Flat Wuse 2", date: "2025-04-06", type: "general", status: "new", color: "#f59e0b" }
];

/* ---- HELPER FUNCTIONS ---- */

function getFeaturedProperties() {
  return PROPERTIES.filter(p => p.featured);
}

function getRecentProperties() {
  return PROPERTIES.filter(p => p.recent);
}

function getPropertyById(id) {
  return PROPERTIES.find(p => p.id === id);
}

function formatPrice(price, status) {
  if (price >= 1000000000) return "₦" + (price / 1000000000).toFixed(1) + "B";
  if (price >= 1000000) return "₦" + (price / 1000000).toFixed(1) + "M";
  if (price >= 1000) return "₦" + (price / 1000).toFixed(0) + "K";
  return "₦" + price.toLocaleString();
}

function formatPriceFull(price, status) {
  const suffix = status === 'rent' ? '/month' : '';
  return "₦" + price.toLocaleString() + suffix;
}
