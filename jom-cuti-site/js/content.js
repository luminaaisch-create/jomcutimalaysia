/* ============================================================
   JOM CUTI — SITE CONTENT
   ------------------------------------------------------------
   This is the ONLY file you need to touch to:
     - change text (headlines, descriptions, prices)
     - add or swap photos
     - turn an advertisement banner on/off
     - update your WhatsApp number / email / contact info

   HOW PHOTOS WORK:
   Put a photo in the /images/destinations/ folder and type its
   file name below (e.g. "langkawi.jpg"). If you leave it blank
   or the file isn't found, a colored icon shows instead so the
   site never looks broken while you're still collecting photos.

   After editing this file, just save it — refresh your browser
   to see the changes. No coding knowledge needed below this line.
   ============================================================ */

const SITE_CONTENT = {

  // ---------- BUSINESS INFO ----------
  business: {
    name: "JOM CUTI",
    tagline: "Malaysia, Your Way",
    whatsapp: "60123456789",      // used for all "Send via WhatsApp" buttons — include country code, no + or spaces
    email: "hello@jomcuti.example",
    instagramUrl: "#",
    facebookUrl: "#"
  },

  // ---------- HERO SECTION ----------
  hero: {
    eyebrow: "🌺 Malaysia awaits",
    titleLine1: "Jom,",
    titleLine2: "bercuti!",
    text: "From island sunsets in Langkawi to misty tea hills in Cameron Highlands — discover Malaysia's best holiday spots, all planned for you.",
    stats: [
      { value: "18+", label: "DESTINATIONS" },
      { value: "4.9★", label: "TRAVELER RATING" },
      { value: "2.4k+", label: "TRIPS PLANNED" }
    ]
  },

  // ---------- ADVERTISEMENT BANNER ----------
  // Set enabled to false to hide this banner completely.
  // Shows between the Destinations and Map sections.
  advertisement: {
    enabled: true,
    image: "ads/promo-banner.jpg",   // file inside /images/ads/ — leave blank ("") for no image
    eyebrow: "🎉 Limited-Time Offer",
    headline: "Save 15% on all Raya holiday packages",
    text: "Book any package before 31 December and get 15% off, plus a free airport transfer.",
    buttonText: "Claim This Offer",
    buttonLink: "#booking"    // can be a page section like "#booking" or a full link like "https://..."
  },

  // ---------- DESTINATIONS ----------
  destinations: [
    {
      name: "Langkawi",
      category: "ISLAND",
      blurb: "Cable cars, duty-free shopping, and beaches made for slow sunsets.",
      price: "from RM 599",
      image: "destinations/langkawi.jpg",
      emoji: "🏝️",
      emojiBg: "#DEF6F4",
      mapQuery: "Langkawi, Malaysia"
    },
    {
      name: "Penang",
      category: "HERITAGE",
      blurb: "Georgetown murals, night markets, and the best street food in the country.",
      price: "from RM 549",
      image: "destinations/penang.jpg",
      emoji: "🏮",
      emojiBg: "#FFF3D6",
      mapQuery: "George Town, Penang, Malaysia"
    },
    {
      name: "Cameron Highlands",
      category: "HIGHLANDS",
      blurb: "Rolling tea plantations, strawberry farms, and cool mountain air.",
      price: "from RM 479",
      image: "destinations/cameron-highlands.jpg",
      emoji: "🍃",
      emojiBg: "#FFE3DA",
      mapQuery: "Cameron Highlands, Malaysia"
    },
    {
      name: "Redang Island",
      category: "ISLAND",
      blurb: "Crystal-clear waters and reefs, some of the best snorkeling in Asia.",
      price: "from RM 899",
      image: "destinations/redang-island.jpg",
      emoji: "🐠",
      emojiBg: "#DEF6F4",
      mapQuery: "Pulau Redang, Malaysia"
    },
    {
      name: "Malacca",
      category: "HISTORIC",
      blurb: "UNESCO old town, river cruises, and 500 years of trading-port history.",
      price: "from RM 429",
      image: "destinations/malacca.jpg",
      emoji: "🕌",
      emojiBg: "#FFF3D6",
      mapQuery: "Melaka, Malaysia"
    },
    {
      name: "Kota Kinabalu",
      category: "ADVENTURE",
      blurb: "Mount Kinabalu treks, rainforest canopy walks, and island-hopping days.",
      price: "from RM 799",
      image: "destinations/kota-kinabalu.jpg",
      emoji: "🌋",
      emojiBg: "#FFE3DA",
      mapQuery: "Kota Kinabalu, Sabah, Malaysia"
    }
  ],

  // ---------- HOLIDAY PACKAGES ----------
  packages: [
    {
      days: "3D2N · WEEKEND",
      name: "Langkawi Beach Escape",
      includes: ["Return flights", "Beachfront hotel", "Cable car & island tour"],
      price: "RM 599"
    },
    {
      days: "3D2N · HERITAGE",
      name: "Penang Heritage Trail",
      includes: ["Return flights", "Boutique heritage stay", "Street food walking tour"],
      price: "RM 549"
    },
    {
      days: "4D3N · ISLANDS",
      name: "Redang Island Hopping",
      includes: ["Return flights + boat transfer", "Island resort stay", "Snorkeling & diving trip"],
      price: "RM 899"
    },
    {
      days: "3D2N · HIGHLANDS",
      name: "Cameron Highlands Retreat",
      includes: ["Private transfers", "Hillside cabin stay", "Tea plantation & farm tour"],
      price: "RM 479"
    }
  ],

  // ---------- WHY BOOK WITH US ----------
  why: [
    { icon: "🧭", title: "Local Guides", text: "Every trip is planned with people who actually live there." },
    { icon: "💰", title: "Best Price Promise", text: "Find it cheaper elsewhere within 48 hours, we'll match it." },
    { icon: "📞", title: "24/7 Support", text: "Someone's always reachable if plans change mid-trip." },
    { icon: "🔄", title: "Free Rescheduling", text: "Life happens — move your dates once at no extra cost." }
  ],

  // ---------- TESTIMONIALS ----------
  testimonials: [
    {
      quote: "Everything was arranged so smoothly — we just showed up and enjoyed Langkawi. Booking again next year!",
      name: "Nurul Ain",
      trip: "Langkawi Beach Escape",
      initials: "NA"
    },
    {
      quote: "The Penang food tour alone was worth it. Our guide knew every stall worth stopping at.",
      name: "Ravi Kumar",
      trip: "Penang Heritage Trail",
      initials: "RK"
    },
    {
      quote: "Redang's water is unreal in person. Great value package and the resort was lovely.",
      name: "Chen Yee",
      trip: "Redang Island Hopping",
      initials: "CY"
    }
  ]
};
