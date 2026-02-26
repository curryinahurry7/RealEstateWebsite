// ===== LISTINGS DATABASE =====
// Single source of truth - edit listings here and they update everywhere

const LISTINGS = [
  {
    id: "L001",
    slug: "4521-park-road-office",
    featured: true,
    status: "Active",
    type: "Office",
    price: 1250000,
    priceFormatted: "$1,250,000",
    address: "4521 Park Road",
    city: "Charlotte",
    state: "NC",
    zip: "28209",
    fullAddress: "4521 Park Road, Charlotte, NC 28209",
    sqft: 4800,
    lotSize: "0.4 Acres",
    zoning: "O-1 Office",
    yearBuilt: 2001,
    mls: "CAT-2025-0110",
    dateListed: "January 10, 2025",
    daysAgo: "15 days ago",
    photos: 8,
    capRate: null,
    units: null,
    clearHeight: null,
    shortDesc: "Prime South Charlotte office building with modern amenities. Ideal for professional services, medical office, or corporate HQ.",
    fullDesc: "Prime South Charlotte office building with modern amenities and exceptional accessibility. This well-maintained property is ideal for professional services, medical office, or corporate headquarters use. The building features updated HVAC, ample surface parking, and excellent visibility from Park Road. Positioned in one of Charlotte's most desirable commercial corridors with strong daytime population and easy access to I-77 and I-485. The open floor plan offers flexibility for a variety of professional office configurations.",
    features: [
      "Updated HVAC System", "Ample Surface Parking", "Fiber Internet Ready",
      "ADA Compliant", "Monument Signage Available", "Easy I-77 / I-485 Access",
      "Open Floor Plan", "Conference Room"
    ],
    neighborhood: "South End"
  },
  {
    id: "L002",
    slug: "2210-noda-blvd-retail",
    featured: false,
    status: "Active",
    type: "Retail",
    price: 875000,
    priceFormatted: "$875,000",
    address: "2210 NoDa Blvd",
    city: "Charlotte",
    state: "NC",
    zip: "28205",
    fullAddress: "2210 NoDa Blvd, Charlotte, NC 28205",
    sqft: 2600,
    lotSize: "0.2 Acres",
    zoning: "B-2 Retail",
    yearBuilt: 1998,
    mls: "CAT-2025-0115",
    dateListed: "January 15, 2025",
    daysAgo: "10 days ago",
    photos: 5,
    capRate: null,
    units: null,
    clearHeight: null,
    shortDesc: "High-visibility retail space in NoDa's thriving arts district. Strong foot traffic with ample parking and great street frontage.",
    fullDesc: "High-visibility retail space in NoDa's thriving arts and entertainment district. Strong daily foot traffic with ample parking and excellent street frontage on NoDa Blvd. This well-maintained building benefits from the neighborhood's rapidly growing residential base and booming restaurant and retail scene. Turnkey opportunity for an owner-user or investor seeking NoDa exposure. The property is minutes from the light rail stop and positioned in one of Charlotte's hottest emerging commercial corridors.",
    features: [
      "High Foot Traffic", "Excellent Street Frontage", "Ample Parking",
      "Strong Demographics", "Near Light Rail Stop", "Turnkey Condition",
      "Storage Room", "Updated Electrical"
    ],
    neighborhood: "NoDa"
  },
  {
    id: "L003",
    slug: "7800-steele-creek-industrial",
    featured: false,
    status: "Active",
    type: "Industrial",
    price: 2100000,
    priceFormatted: "$2,100,000",
    address: "7800 Steele Creek Rd",
    city: "Charlotte",
    state: "NC",
    zip: "28273",
    fullAddress: "7800 Steele Creek Rd, Charlotte, NC 28273",
    sqft: 12000,
    lotSize: "2.1 Acres",
    zoning: "I-1 Industrial",
    yearBuilt: 1995,
    mls: "CAT-2025-0105",
    dateListed: "January 5, 2025",
    daysAgo: "3 weeks ago",
    photos: 12,
    capRate: null,
    units: null,
    clearHeight: "24 Feet",
    shortDesc: "Versatile industrial facility with grade-level loading, 24-ft clear height, and easy I-485 freeway access.",
    fullDesc: "Versatile industrial facility strategically located near the I-485 interchange in Steele Creek. Features grade-level loading, 24-ft clear height, heavy power, and abundant yard space on 2.1 acres. Ideal for light manufacturing, distribution, flex industrial, or contractor use. Strong access to Charlotte Douglas International Airport and major regional highways. The yard area is fenced and secured, with room for fleet parking and outdoor storage.",
    features: [
      "24-Ft Clear Height", "Grade-Level Loading", "Heavy 3-Phase Power",
      "2.1 Acres Yard Space", "Easy I-485 Access", "Near CLT Airport",
      "Fenced & Secured", "Fleet Parking Available"
    ],
    neighborhood: "Steele Creek"
  },
  {
    id: "L004",
    slug: "9100-university-city-land",
    featured: false,
    status: "Active",
    type: "Land",
    price: 495000,
    priceFormatted: "$495,000",
    address: "9100 University City Blvd",
    city: "Charlotte",
    state: "NC",
    zip: "28213",
    fullAddress: "9100 University City Blvd, Charlotte, NC 28213",
    sqft: null,
    lotSize: "1.8 Acres",
    zoning: "B-2 Commercial",
    yearBuilt: null,
    mls: "CAT-2025-0120",
    dateListed: "January 20, 2025",
    daysAgo: "2 days ago",
    photos: 4,
    capRate: null,
    units: null,
    clearHeight: null,
    shortDesc: "Shovel-ready commercial land near UNCC with B-2 zoning. Utilities at site. Perfect for retail, medical office, or QSR development.",
    fullDesc: "Shovel-ready commercial land near UNC Charlotte with B-2 zoning and all utilities at the site. This is a rare opportunity to secure a prime development parcel in one of Charlotte's fastest-growing corridors. Ideal for retail pad, medical office, fast-casual restaurant, or professional office development. Excellent traffic counts and growing residential density in the immediate area. No HOA restrictions. Engineering and survey available upon request.",
    features: [
      "B-2 Commercial Zoning", "All Utilities At Site", "Shovel Ready",
      "Near UNCC Campus", "High Traffic Counts", "No HOA Restrictions",
      "Survey Available", "Growing Submarket"
    ],
    neighborhood: "University City"
  },
  {
    id: "L005",
    slug: "1450-morehead-multifamily",
    featured: true,
    status: "Active",
    type: "Multi-Family",
    price: 3200000,
    priceFormatted: "$3,200,000",
    address: "1450 Morehead St",
    city: "Charlotte",
    state: "NC",
    zip: "28208",
    fullAddress: "1450 Morehead St, Charlotte, NC 28208",
    sqft: null,
    lotSize: "0.9 Acres",
    zoning: "UR-2",
    yearBuilt: 1988,
    mls: "CAT-2024-1228",
    dateListed: "December 28, 2024",
    daysAgo: "1 month ago",
    photos: 15,
    capRate: "6.2%",
    units: 18,
    clearHeight: null,
    shortDesc: "Fully occupied 18-unit apartment complex in Midtown. 6.2% CAP rate with significant value-add potential and strong rental demand.",
    fullDesc: "Fully occupied 18-unit apartment complex in Midtown Charlotte generating a strong 6.2% CAP rate. This well-maintained asset presents significant value-add potential through unit renovations and rental rate increases in one of Charlotte's highest-demand rental markets. Walking distance to South End, Dilworth, and the light rail — making this an exceptionally attractive investment opportunity. Current rents are approximately 12% below market, offering immediate upside on renewal.",
    features: [
      "100% Occupied", "6.2% CAP Rate", "18 Units",
      "Value-Add Potential", "Near Light Rail", "Strong Rental Demand",
      "Below Market Rents", "Professional Management In Place"
    ],
    neighborhood: "South End"
  },
  {
    id: "L006",
    slug: "500-s-tryon-mixed-use",
    featured: false,
    status: "Active",
    type: "Mixed Use",
    price: 1750000,
    priceFormatted: "$1,750,000",
    address: "500 S. Tryon St",
    city: "Charlotte",
    state: "NC",
    zip: "28202",
    fullAddress: "500 S. Tryon St, Charlotte, NC 28202",
    sqft: 5400,
    lotSize: "0.3 Acres",
    zoning: "UMUD",
    yearBuilt: 1972,
    mls: "CAT-2025-0108",
    dateListed: "January 8, 2025",
    daysAgo: "8 days ago",
    photos: 9,
    capRate: null,
    units: 4,
    clearHeight: null,
    shortDesc: "Uptown Charlotte mixed-use building with ground-floor retail and 4 residential units above. Near Bank of America Stadium.",
    fullDesc: "Uptown Charlotte mixed-use building featuring ground-floor retail space and four residential units above. Exceptional location near Bank of America Stadium, Uptown dining, and entertainment. The ground floor retail is well-positioned for high-visibility business use while upper-level units benefit from strong Uptown rental demand. A rare Uptown ownership opportunity with dual income streams and significant long-term appreciation potential.",
    features: [
      "Uptown Location", "Dual Income Streams", "Ground Floor Retail",
      "4 Residential Units", "Near BofA Stadium", "Strong Rental Market",
      "Walk Score 98", "Historic Character"
    ],
    neighborhood: "Uptown"
  }
];

// Helper: format price
function formatPrice(p) {
  return '$' + p.toLocaleString();
}

// Helper: get listing by id
function getListingById(id) {
  return LISTINGS.find(l => l.id === id);
}

// Helper: get listing by slug
function getListingBySlug(slug) {
  return LISTINGS.find(l => l.slug === slug);
}
