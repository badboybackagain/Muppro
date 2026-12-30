export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface StayFormat {
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  duration: string;
  idealFor: string;
  description: string;
  highlights: string[];
  defaultPlanningFor: string;
  defaultEnquiryType: string;
}

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  tag: string;
  timeOfDay: string;
  description: string;
  image: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Surroundings" | "Stay" | "Experiences" | "Dining" | "Videos";
  caption: string;
  image: string;
  alt: string;
  aspect: "landscape" | "portrait";
  spanClass: string;
  videoSrc?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EnquiryPreset {
  planningFor?: string;
  enquiryType?: string;
  sourceLabel?: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: string;
  description: string;
  purpose: string;
  duration: string;
  benefits: string[];
  image: string;
  alt: string;
  defaultEnquiryType: string;
}

export interface ServiceCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  featuredImage: string;
  featuredAlt: string;
  services: ServiceItem[];
}

export interface WellnessPackagePoster {
  id: string;
  title: string;
  duration: string;
  occupancy: string;
  summary: string;
  image: string;
  alt: string;
}

export const RETREAT_BRAND = {
  name: "MUPPRA",
  tagline: "Ayurvedic Wellness & Nature Retreat",
  heroEyebrow: "Nature · Ayurveda · Peaceful Living",
  locationLabel: "Khatpewadi, Bhukum · Near Pune",
  logo: "/images/muppra-logo.webp",
  emblem: "/images/muppra-emblem.webp",
  hospitalWebsiteUrl: "https://muppra.com/",
  hospitalLabel: "MUPPRA Kerala Ayurvedic Hospital & Clinics",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Stay", href: "#stay", id: "stay" },
  { label: "Experiences", href: "#experiences", id: "experiences" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Contact", href: "#contact", id: "contact" },
];

/**
 * Verified contact & location details sourced from muppra.com,
 * MUPPRA's social channels, and the Bhukum campus directory.
 */
export const RETREAT_CONTACT = {
  propertyName: "MUPPRA Ayurvedic Wellness & Nature Retreat, Bhukum",
  addressLines: [
    "Off Bharat Petroleum Petrol Pump, near Pathyam Ayurvedic Restaurant,",
    "Khatpewadi, Bhukum, Pune, Maharashtra 412115",
  ],
  fullAddress:
    "Off Bharat Petroleum Petrol Pump, near Pathyam Ayurvedic Restaurant, Khatpewadi, Bhukum, Pune, Maharashtra 412115",
  bhukumPhones: [
    { display: "+91 91756 92255", href: "tel:+919175692255" },
    { display: "+91 91757 92255", href: "tel:+919175792255" },
  ],
  helplinePhone: {
    display: "+91 94049 92255",
    href: "tel:+919404992255",
  },
  whatsappNumber: "919404992255",
  defaultWhatsappMessage:
    "Hello Team MUPPRA, I would like to enquire about a peaceful wellness and nature retreat stay at your Bhukum campus (for senior parents / family). Could you share stay availability, dining details, and wellness session options?",
  email: "contact@muppra.com",
  facebookUrl: "https://www.facebook.com/muppra/",
  instagramUrl: "https://www.instagram.com/muppra_kerala_ayurvedic/",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=MUPPRA+Kerala+Ayurvedic+Hospital+Bhukum+Pune+412115",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=MUPPRA+Kerala+Ayurvedic+Hospital,+Bhukum,+Pune+412115&z=15&output=embed",
  coordinates: {
    lat: 18.4945,
    lng: 73.7214,
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? RETREAT_CONTACT.defaultWhatsappMessage;
  return `https://wa.me/${RETREAT_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const RETREAT_VIDEOS = {
  cottagesTour: "/videos/bhukum-cottages-tour.webm",
  campusWalk: "/videos/bhukum-campus-walk.webm",
  seniorRetreat: "/videos/bhukum-senior-retreat.webm",
} as const;

/**
 * Visual asset registry prioritizing authentic MUPPRA Bhukum property photography
 * and compressed on-campus video reels alongside select atmospheric retreat imagery.
 */
export const RETREAT_IMAGES = {
  heroKeralaSanctuary: {
    src: "/images/hero-kerala-sanctuary.webp",
    alt: "Sunlit traditional Kerala Nalukettu courtyard pavilion surrounded by lush tropical emerald greenery, palms, carved teak pillars, brass lamps, and misty morning hills",
  },
  heroTreatmentRoom: {
    src: "/images/hero-ayurveda-room.webp",
    alt: "Serene traditional Kerala Ayurvedic treatment room with handcrafted teakwood Droni, shaded wooden veranda pillars, timber louvers, and peaceful green foliage",
  },
  heroAyurvedicMedicines: {
    src: "/images/hero-ayurvedic-medicines.webp",
    alt: "Conceptual still life of Ayurvedic herbs, a stone mortar and pestle, brass vessels and medicinal oils beside a sunlit window",
  },
  heroAyurvedaPrep: {
    src: "/images/hero-ayurveda-prep.webp",
    alt: "Traditional Kerala Ayurvedic preparation on dark teakwood with brass mortar and pestle, cotton Kizhi poultice bundles, amber Kashayam bottles, and fresh medicinal herbs",
  },
  hero: {
    src: "/images/hero-bhukum.webp",
    alt: "Lush green lawn, red-brick Mangalore-tiled cottages, black garden lamps, and palm trees with Bhukum hills in the background",
  },
  aboutCourtyard: {
    src: "/images/real-cottage-walkway.webp",
    alt: "Level shaded stone walkway beside red-brick Mangalore-tiled cottages, green lawns, and flowering trees at MUPPRA Bhukum",
  },
  aboutCanopy: {
    src: "/images/real-pavilion-trees.webp",
    alt: "Tree-framed red-brick Kerala-style pavilion with terracotta planters and tiled roof at the Bhukum campus",
  },
  seniorParents: {
    src: "/images/real-gathering-hall.webp",
    alt: "Guests seated peacefully inside MUPPRA Bhukum's warm red-brick and carved teakwood lounge with floral Pookkalam",
  },
  stayInterior: {
    src: "/images/real-cottage-lawns.webp",
    alt: "Red-brick and Mangalore-tiled cottages beside manicured lawns, vintage lamp posts, and lush greenery at MUPPRA Bhukum",
  },
  stayVeranda: {
    src: "/images/real-teak-lounge.webp",
    alt: "Carved Kerala teakwood doors, coffered ceiling, traditional artwork, and quiet wooden seating inside MUPPRA Bhukum",
  },
  diningSattvik: {
    src: "/images/dining-sattvik.webp",
    alt: "Traditional wholesome vegetarian Satvik thali prepared with fresh vegetables, warm rotis, and A2 buttermilk",
  },
  diningGarden: {
    src: "/images/real-dining-hall.webp",
    alt: "Pathyam brick-and-wood dining hall with large sunlit windows overlooking the green Bhukum hills",
  },
  hillsPanorama: {
    src: "/images/gallery-hills.webp",
    alt: "Panoramic golden-hour view over the green Bhukum hills and quiet countryside near Pune",
  },
};

export const SENIOR_RETREAT_OFFERINGS = [
  {
    title: "Peaceful Short-Term Stays",
    detail: "Quiet cottages and restful rooms for unhurried breaks.",
  },
  {
    title: "Calm Natural Surroundings",
    detail: "25–27 acres of open lawns, trees, birdsong, and hillside air.",
  },
  {
    title: "Ayurvedic Wellness Sessions",
    detail: "Optional traditional therapies arranged on availability & suitability.",
  },
  {
    title: "Yoga & Meditation Spaces",
    detail: "Serene halls and shaded open spaces for morning stillness.",
  },
  {
    title: "Wholesome Traditional Meals",
    detail: "Fresh vegetarian Satvik dining at Pathyam (confirm inclusions).",
  },
  {
    title: "Goshala Visits & Gentle Walks",
    detail: "Level garden paths and quiet mornings near 100+ indigenous cows.",
  },
];

export const STAY_FORMATS: StayFormat[] = [
  {
    id: "senior-citizen-stay",
    shortLabel: "Peaceful",
    title: "Quiet Wellness & Relaxation Stays",
    subtitle: "Unhurried Residential Retreats Close to Nature",
    duration: "Short-Term or Extended Stay",
    idealFor: "Guests seeking calm, comfort & traditional rhythm",
    description:
      "Clean, air-conditioned rooms in a serene, alcohol-free campus with flat garden paths, Pathyam vegetarian meals, and optional Ayurvedic wellness sessions—tailored around each guest's own comfort and preference.",
    highlights: [
      "Quiet cottages and rooms away from noisy crowds",
      "Level paved garden walkways beside lush green lawns",
      "Access to Pathyam vegetarian dining & Goshala visits",
      "Confirm room steps, bathroom & access needs with our desk",
    ],
    defaultPlanningFor: "My Parents",
    defaultEnquiryType: "Senior Citizen Relaxation Stay",
  },
  {
    id: "family-wellness-retreat",
    shortLabel: "Family",
    title: "Family Wellness & Nature Retreats",
    subtitle: "Comfortable Cottages & Rooms for Meaningful Time Together",
    duration: "Weekend or Custom Stay",
    idealFor: "Families seeking quality time & natural calm",
    description:
      "Set across 25–27 green acres 20–30 minutes from Chandni Chowk, red-brick cottages and single, twin, or triple balcony rooms offer families warm shared spaces overlooking lawns and hills.",
    highlights: [
      "AC cottages & single, twin, or triple room options",
      "Carved-teak lounges and lamp-lit evening walkways",
      "Campus Goshala with 100+ indigenous cows & A2 dairy",
      "Peaceful, alcohol-free & family-friendly atmosphere",
    ],
    defaultPlanningFor: "My Family",
    defaultEnquiryType: "Family Wellness Retreat",
  },
  {
    id: "ayurvedic-rejuvenation-stay",
    shortLabel: "Ayurveda",
    title: "Ayurvedic Wellness & Rejuvenation Stay",
    subtitle: "Gentle Mindful Living Rooted in MUPPRA's Heritage",
    duration: "2 to 5 Nights · On Enquiry",
    idealFor: "Guests seeking restorative rest & traditional wellness",
    description:
      "Backed by MUPPRA's Ayurvedic hospital heritage on muppra.com, enquire about pairing peaceful cottage stays with traditional relaxation sessions, meditation spaces, and balanced Pathyam meals.",
    highlights: [
      "Enquire about traditional Abhyangam or Shirodhara sessions",
      "Dedicated quiet meditation & breathwork spaces",
      "Wholesome Pathyam vegetarian food on campus",
      "Clinical hospital care & doctors remain on muppra.com",
    ],
    defaultPlanningFor: "Myself",
    defaultEnquiryType: "Ayurvedic Wellness Stay",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "ayurvedic-wellness",
    number: "01",
    title: "Ayurvedic Wellness & Relaxation",
    tag: "Ayurvedic Heritage · Enquire on Availability",
    timeOfDay: "Scheduled Sessions",
    description:
      "Explore traditional Ayurvedic relaxation sessions such as Abhyangam or Shirodhara alongside calm rest—subject to availability and individual suitability.",
    image: "/images/exp-yoga-pavilion.webp",
    alt: "Open-air timber and stone wellness pavilion surrounded by lush green foliage at Bhukum",
  },
  {
    id: "goshala-experience",
    number: "02",
    title: "Goshala & Indigenous Cows",
    tag: "Traditional Life · Calm Farm Presence",
    timeOfDay: "Morning & Afternoon",
    description:
      "Visit our serene campus Goshala with 100+ indigenous Tharparkar & Gir cows, stroll past organic vegetable plots, and pick up pure A2 ghee.",
    image: "/images/real-gaushala-cow.webp",
    alt: "Indigenous calf and cows resting peacefully inside the MUPPRA Bhukum Goshala",
  },
  {
    id: "nature-relaxation",
    number: "03",
    title: "25-Acre Nature Trails & Stillness",
    tag: "Outdoors · Gentle Walks",
    timeOfDay: "Early Morning",
    description:
      "Walk at your own pace along sunlit, level garden paths framed by mature trees and crisp Bhukum morning air far from city noise.",
    image: "/images/real-garden-path.webp",
    alt: "Sunlit campus garden walkway framed by flowering bushes, mature trees, and lamp posts at MUPPRA Bhukum",
  },
  {
    id: "peaceful-accommodation",
    number: "04",
    title: "Quiet Cottages & Restful Spaces",
    tag: "Accommodation · Serene Comfort",
    timeOfDay: "Day & Night",
    description:
      "Unwind in clean red-brick Mangalore-tiled AC cottages and balcony rooms overlooking lawns. Speak with our desk to confirm accessibility needs.",
    image: "/images/real-cottage-lawns.webp",
    alt: "Red-brick and Mangalore-tiled cottages beside manicured lawns and lamp-lit stone paths at MUPPRA Bhukum",
  },
  {
    id: "traditional-living",
    number: "05",
    title: "Traditional Pathyam Meals",
    tag: "Food & Dining · Balanced Nourishment",
    timeOfDay: "Breakfast, Lunch & Dinner",
    description:
      "Dine inside the sunlit brick-and-wood Pathyam Ayurvedic Restaurant on wholesome vegetarian meals crafted with campus produce and A2 dairy.",
    image: "/images/real-dining-hall.webp",
    alt: "Pathyam brick-and-wood dining hall with large sunlit windows overlooking green hills",
  },
  {
    id: "family-wellness",
    number: "06",
    title: "Family Gathering Lounges",
    tag: "Family Time · Culturally Rooted",
    timeOfDay: "Evenings",
    description:
      "Share unhurried conversations in carved teakwood halls lit by brass Nilavilakku lamps and floral Pookkalam—crafted for warm family connection.",
    image: "/images/real-gathering-hall.webp",
    alt: "Families relaxing together in the traditional brick-and-teak gathering lounge with floral Pookkalam at MUPPRA Bhukum",
  },
];

export const DINING_HIGHLIGHTS = [
  {
    title: "Pathyam Ayurvedic Restaurant",
    detail:
      "On-campus vegetarian kitchen rooted in Ayurvedic traditions for stay guests and visiting families.",
  },
  {
    title: "On-Site Organic Vegetables",
    detail:
      "Seasonal produce grown right on our 25-acre Bhukum farm using natural organic methods.",
  },
  {
    title: "Pure A2 Cow Dairy & Ghee",
    detail:
      "Fresh milk, curd, buttermilk, and A2 ghee from the campus's 100+ Tharparkar cows.",
  },
  {
    title: "Warm Satvik Thalis",
    detail:
      "Lightly spiced vegetarian meals served in a calm dining hall (confirm tariff inclusions).",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-cottage-lawns",
    title: "Brick Cottages & Green Lawns",
    category: "Stay",
    caption:
      "Real Bhukum campus view: red-brick Mangalore-tiled cottages beside manicured lawns and lamp-lit stone walkways.",
    image: "/images/real-cottage-lawns.webp",
    alt: "Red-brick and Mangalore-tiled cottages with manicured lawns and vintage garden lamps at MUPPRA Bhukum",
    aspect: "landscape",
    spanClass: "md:col-span-8 md:row-span-2",
  },
  {
    id: "g-pavilion-trees",
    title: "Tree-Framed Kerala Pavilion",
    category: "Surroundings",
    caption:
      "The serene main pavilion nestled under mature trees with terracotta planters.",
    image: "/images/real-pavilion-trees.webp",
    alt: "Tree-framed red-brick Kerala pavilion with tiled roof and red planters",
    aspect: "landscape",
    spanClass: "md:col-span-4 md:row-span-1",
  },
  {
    id: "g-garden-path",
    title: "Flowering Garden Pathway",
    category: "Surroundings",
    caption:
      "Level, sunlit flowering walkways ideal for morning and evening strolls.",
    image: "/images/real-garden-path.webp",
    alt: "Sunlit garden walkway with flowering yellow bushes and black lamp posts",
    aspect: "landscape",
    spanClass: "md:col-span-4 md:row-span-1",
  },
  {
    id: "g-video-cottages",
    title: "Campus Tour: Cottages & Courtyard Reel",
    category: "Videos",
    caption:
      "Walk through our wooden cottages, outdoor veranda seating, and brick cottage pathways in Bhukum.",
    image: "/images/reel-cottages-poster.webp",
    alt: "Wooden cottage with tiled roof and outdoor seating deck at MUPPRA Bhukum",
    aspect: "portrait",
    spanClass: "md:col-span-4 md:row-span-2",
    videoSrc: RETREAT_VIDEOS.cottagesTour,
  },
  {
    id: "g-video-campus",
    title: "Campus Tour: Bamboo Walk & Dining Hall",
    category: "Videos",
    caption:
      "Explore bamboo-lined pathways, fresh green open spaces, and the brick-and-wood dining hall.",
    image: "/images/reel-campus-poster.webp",
    alt: "Bamboo-lined sunlit garden pathway inside the Bhukum campus",
    aspect: "portrait",
    spanClass: "md:col-span-4 md:row-span-2",
    videoSrc: RETREAT_VIDEOS.campusWalk,
  },
  {
    id: "g-video-senior",
    title: "Peaceful Stays for Senior Citizens",
    category: "Videos",
    caption:
      "Unrushed evening walks along level lamp-lit garden paths and tranquil campus hospitality for parents & elders.",
    image: "/images/reel-senior-poster.webp",
    alt: "Senior parents walking happily along the lamp-lit brick cottage pathway at sunset",
    aspect: "portrait",
    spanClass: "md:col-span-4 md:row-span-2",
    videoSrc: RETREAT_VIDEOS.seniorRetreat,
  },
  {
    id: "g-dining",
    title: "Pathyam Satvik Thali",
    category: "Dining",
    caption:
      "Nourishing traditional Indian vegetarian meals served alongside farm-fresh A2 buttermilk.",
    image: "/images/dining-sattvik.webp",
    alt: "Traditional Indian vegetarian Satvik thali served on brass tableware",
    aspect: "landscape",
    spanClass: "md:col-span-8 md:row-span-2",
  },
  {
    id: "g-dining-garden",
    title: "Pathyam Brick & Timber Dining Hall",
    category: "Dining",
    caption:
      "Spacious red-brick dining hall with wooden ceilings and sunlit hill-view windows.",
    image: "/images/real-dining-hall.webp",
    alt: "Brick-and-wood Pathyam dining hall overlooking green Bhukum hills",
    aspect: "portrait",
    spanClass: "md:col-span-4 md:row-span-2",
  },
  {
    id: "g-cottage-walkway",
    title: "Shaded Cottage Promenade",
    category: "Surroundings",
    caption:
      "Morning sunlight filtering through frangipani trees onto the quiet brick cottage walkway.",
    image: "/images/real-cottage-walkway.webp",
    alt: "Paved garden walkway beside brick cottages and green grass shaded by trees",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-teak-lounge",
    title: "Carved Teak Lounge & Doors",
    category: "Stay",
    caption:
      "Traditional Kerala woodwork, coffered ceiling, and quiet indoor lounge seating.",
    image: "/images/real-teak-lounge.webp",
    alt: "Carved Kerala wooden doors and cushioned teak bench inside MUPPRA Bhukum",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-entrance-lamp",
    title: "Marigold-Adorned Entrance",
    category: "Surroundings",
    caption:
      "Warm brick archways and Mangalore-tiled eaves welcoming families to Bhukum.",
    image: "/images/real-entrance-lamp.webp",
    alt: "Brick entrance archway adorned with marigold garlands under tiled roof",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-pookkalam-lamp",
    title: "Nilavilakku & Floral Pookkalam",
    category: "Experiences",
    caption:
      "Traditional Kerala welcome inside our high-ceiling brick and timber gathering hall.",
    image: "/images/real-pookkalam-lamp.webp",
    alt: "Brass Nilavilakku lamp garlanded with jasmine over a floral Pookkalam",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-gathering-hall",
    title: "Multi-Generational Family Lounge",
    category: "Experiences",
    caption:
      "Unhurried indoor gathering hall with traditional artwork, teak armchairs, and space for families.",
    image: "/images/real-gathering-hall.webp",
    alt: "Families seated comfortably inside the spacious brick-and-wood lounge with floral Pookkalam",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-carved-reception",
    title: "Hand-Carved Teak Desk",
    category: "Stay",
    caption:
      "Warm welcome and check-in at our traditional reception hall.",
    image: "/images/real-carved-reception.webp",
    alt: "Hand-carved wooden reception desk beneath MUPPRA brass wall signage",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-garden-shrine",
    title: "Dhanvantari Garden Courtyard",
    category: "Experiences",
    caption:
      "Peaceful black-stone courtyard pavilion shaded by mature campus trees.",
    image: "/images/real-garden-shrine.webp",
    alt: "Black granite courtyard pavilion draped in marigold garlands surrounded by greenery",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-gaushala",
    title: "Campus Goshala Sanctuary",
    category: "Experiences",
    caption:
      "Home to over 100 indigenous Tharparkar & Gir cows along the calm Bhukum campus.",
    image: "/images/real-gaushala-cow.webp",
    alt: "Indigenous calf and cows resting gently inside the MUPPRA Bhukum Goshala",
    aspect: "portrait",
    spanClass: "md:col-span-3 md:row-span-2",
  },
  {
    id: "g-hills",
    title: "Bhukum Sunset Horizons",
    category: "Surroundings",
    caption:
      "Cool breezes and open western hill views just 20–30 minutes from Chandni Chowk.",
    image: "/images/gallery-hills.webp",
    alt: "Panoramic view of emerald Bhukum hills and morning valley mist",
    aspect: "landscape",
    spanClass: "md:col-span-12 md:row-span-2",
  },
];

export const PLANNING_FOR_OPTIONS = [
  "Myself",
  "My Parents",
  "My Grandparents",
  "My Family",
  "Other",
] as const;

export const ENQUIRY_TYPE_OPTIONS = [
  "Senior Citizen Relaxation Stay",
  "Ayurvedic Wellness Stay",
  "Family Wellness Retreat",
  "Short-Term Relaxation Stay",
  "Nature and Goshala Experience",
  "General Enquiry",
] as const;

export const STAY_DURATION_OPTIONS = [
  "Day Visit",
  "2–3 Days (Weekend)",
  "4–5 Days",
  "1 Week or Longer",
  "Flexible / Discuss with Team",
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-parents-stay",
    question: "Can I arrange a short-term stay for my parents?",
    answer:
      "Yes. Many families arrange peaceful short-term stays at MUPPRA so elderly parents or grandparents can enjoy nature, traditional food, and relaxation at their own pace. Every stay is discussed beforehand with our team and guided by your parents' own comfort, preferences, and consent.",
  },
  {
    id: "faq-senior-suitable",
    question: "Is MUPPRA suitable for senior citizens?",
    answer:
      "Our Bhukum campus offers a calm, alcohol-free, noise-free atmosphere with greenery, level paved garden pathways, and comfortable rooms. Because every elder's comfort needs differ, we encourage families to speak with our Bhukum desk directly before booking—note that MUPPRA Retreat is a wellness & nature retreat, not a nursing home or assisted-living facility.",
  },
  {
    id: "faq-parents-travelling",
    question: "Can my parents stay while I am travelling?",
    answer:
      "Yes, when a short-term stay suits your parents' independence, daily comfort, and preference, you can enquire about arranging their stay while you travel. Please call +91 91756 92255 / +91 91757 92255 so our hospitality team can review dates, meal arrangements, and room proximity together with your family.",
  },
  {
    id: "faq-ayurvedic-sessions",
    question: "What Ayurvedic wellness sessions are available?",
    answer:
      "Depending on availability and individual suitability, visitors can enquire about traditional Kerala Ayurvedic relaxation experiences such as Abhyangam or Shirodhara alongside yoga and meditation spaces. For dedicated medical consultations or clinical Panchakarma programs, please visit our hospital portal at muppra.com.",
  },
  {
    id: "faq-goshala",
    question: "Can visitors experience the Goshala?",
    answer:
      "Yes. Our Bhukum campus hosts an on-site Goshala with over 100 indigenous Tharparkar & Gir cows. Guests can enjoy quiet visits during designated campus hours and enquire at the entrance counter about fresh A2 dairy and ghee—subject to daily campus routines and guidelines.",
  },
  {
    id: "faq-meals",
    question: "Are meals included in the stay?",
    answer:
      "On campus, Pathyam Ayurvedic Restaurant prepares wholesome vegetarian Satvik meals using organic campus produce and A2 dairy. Whether meals are bundled into your room tariff or billed separately depends on your chosen stay format—please confirm exact meal inclusions with our Bhukum desk.",
  },
  {
    id: "faq-accommodation",
    question: "What accommodation options are available?",
    answer:
      "Guests stay in clean air-conditioned red-brick cottages and balcony rooms overlooking green lawns and herb plantations, with single, twin, triple, and group room options subject to availability.",
  },
  {
    id: "faq-mobility",
    question:
      "Are there facilities for guests with mobility requirements?",
    answer:
      "While our outdoor garden paths along the main cottages are flat and paved, individual cottages and room blocks vary in steps, thresholds, and bathroom layout. Please discuss any specific mobility, ground-floor, or bathroom support requirements with our team before confirming so we can honestly advise which room suits best.",
  },
  {
    id: "faq-support",
    question: "What guest support is available during the stay?",
    answer:
      "Our Bhukum reception and hospitality team are available on campus for day-to-day stay coordination, dining assistance, and wellness scheduling. Because we do not advertise 24/7 clinical nursing care or emergency medical supervision for leisure retreat stays, please confirm any specific support expectations with our desk beforehand.",
  },
  {
    id: "faq-family-visit",
    question: "Can families visit together?",
    answer:
      "Yes! Multi-generational families frequently visit together for day outings at Pathyam Ayurvedic Restaurant or weekend cottage stays away from crowded resorts—no loud music, parties, or alcohol.",
  },
  {
    id: "faq-pricing",
    question: "How can I enquire about availability and pricing?",
    answer:
      "Fill in the Stay Enquiry form below (which routes straight to our team) or speak directly with our Bhukum desk on +91 91756 92255 / +91 91757 92255 or WhatsApp +91 94049 92255. Our team will share current room tariffs, meal inclusions, and available wellness sessions.",
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "panchakarma-treatments",
    code: "A",
    title: "Panchakarma & Ayurvedic Treatments",
    subtitle:
      "Classical Kerala Panchakarma purification and physician-guided traditional therapies following personal consultation.",
    featuredImage: "/images/hero-ayurveda-hospital-banner.webp",
    featuredAlt:
      "Traditional Kerala red-brick and Mangalore-tiled Ayurvedic wing illustration",
    services: [
      {
        id: "panchakarma-treatments-core",
        name: "Panchakarma Treatments",
        category: "Panchakarma & Ayurvedic Treatments",
        description:
          "Classical five-fold Kerala Ayurveda purification (Shodhana) guided by qualified B.A.M.S. physicians after personal examination.",
        purpose:
          "Supports internal cleansing and overall physical and mental well-being.",
        duration: "As advised after physician consultation",
        benefits: [
          "Personalised assessment by B.A.M.S. physicians",
          "Herbs and oils prepared in Kerala",
          "Guided Poorvakarma, Pradhana & Paschat karma care",
        ],
        image: "/images/hero-ayurveda-room.webp",
        alt: "Traditional Kerala Ayurvedic treatment room with carved teakwood Droni table",
        defaultEnquiryType: "Ayurvedic Wellness Stay",
      },
      {
        id: "14-day-panchakarma",
        name: "14-Day Panchakarma Programme",
        category: "Panchakarma & Ayurvedic Treatments",
        description:
          "Structured 14-day Panchakarma option alongside MUPPRA's classical 21 to 35-day rejuvenation programmes, tailored on physician review.",
        purpose:
          "Provides dedicated time for preparatory, main cleansing, and post-therapy care.",
        duration: "14 Days (or 21–35 days as advised)",
        benefits: [
          "Supervised by qualified B.A.M.S. doctors",
          "Paired with balanced diet and daily routine",
          "Availability & suitability confirmed on enquiry",
        ],
        image: "/images/hero-ayurvedic-medicines.webp",
        alt: "Ayurvedic medicinal oils, herbs, and brass vessels in natural daylight",
        defaultEnquiryType: "Ayurvedic Wellness Stay",
      },
      {
        id: "full-body-rejuvenation-a",
        name: "Full Body Rejuvenation",
        category: "Panchakarma & Ayurvedic Treatments",
        description:
          "Traditional Abhyangam synchronised herbal oil therapy and herbal steam sessions.",
        purpose:
          "Supports physical relaxation and whole-body rejuvenation.",
        duration: "Single sessions or 1 to 3-day packages",
        benefits: [
          "Synchronised Abhyangam with medicated herbal oils",
          "Available with 1, 2 & 3-day wellness packages",
          "Performed by trained Kerala therapists",
        ],
        image: "/images/hero-ayurveda-room.webp",
        alt: "Traditional Kerala Ayurvedic Droni treatment table for Abhyangam therapy",
        defaultEnquiryType: "Ayurvedic Wellness Stay",
      },
      {
        id: "detoxification-cleansing",
        name: "Detoxification and Body Cleansing",
        category: "Panchakarma & Ayurvedic Treatments",
        description:
          "Classical Shodhana cleansing procedures preceded by Snehanam (oleation) and Swedanam (sudation) under medical supervision.",
        purpose:
          "Helps clear accumulated metabolic toxins and restore digestive balance.",
        duration: "As advised after physician consultation",
        benefits: [
          "Follows classical Charaka & Sushruta traditions",
          "Supported by balanced Pathyam diet guidance",
          "Tailored to individual constitution",
        ],
        image: "/images/hero-ayurvedic-medicines.webp",
        alt: "Traditional brass vessel, medicinal herbs, and Ayurvedic taila bottles",
        defaultEnquiryType: "Ayurvedic Wellness Stay",
      },
      {
        id: "specialised-ayurvedic-therapies",
        name: "Specialised Ayurvedic Therapies",
        category: "Panchakarma & Ayurvedic Treatments",
        description:
          "Focused classical procedures including Shirodhara and Patra Pottali massage selected to suit individual needs.",
        purpose:
          "Supports relief from stress, headaches, and joint or bone discomfort.",
        duration: "Individual session or package add-on",
        benefits: [
          "Shirodhara for mental fatigue & tension headaches",
          "Pottali massage for joint and bone-related comfort",
          "Suitability confirmed prior to scheduling",
        ],
        image: "/images/hero-ayurveda-prep.webp",
        alt: "Tied cotton Pottali herbal poultices, medicinal oils, and brass mortar",
        defaultEnquiryType: "Ayurvedic Wellness Stay",
      },
    ],
  },
  {
    id: "chronic-disease-management",
    code: "B",
    title: "Chronic Disease Management",
    subtitle:
      "Physician-led Ayurvedic care protocols rooted in MUPPRA's clinical practice (full clinical details at muppra.com).",
    featuredImage: "/images/hero-ayurvedic-medicines.webp",
    featuredAlt:
      "Ayurvedic medicinal herbs, stone mortar and pestle, and amber taila bottles",
    services: [
      {
        id: "psoriasis-protocol",
        name: "Psoriasis Treatment Protocol",
        category: "Chronic Disease Management",
        description:
          "Herbal Ayurvedic care for psoriasis and eczema, initiated after consultation with MUPPRA's physician team led by Dr. Syam Bhargavan.",
        purpose:
          "Supports long-term skin comfort through herbal medication and prescribed precautions.",
        duration: "Assessed individually by MUPPRA physicians",
        benefits: [
          "Initial consultation with Dr. Syam Bhargavan's team",
          "Herbal treatment tailored to psoriasis type",
          "Full clinical details available at muppra.com",
        ],
        image: "/images/hero-ayurvedic-medicines.webp",
        alt: "Ayurvedic medicinal herbs, turmeric, and herbal oil bottles",
        defaultEnquiryType: "General Enquiry",
      },
      {
        id: "chronic-skin-management",
        name: "Chronic Skin Disease Management",
        category: "Chronic Disease Management",
        description:
          "Natural herbal Ayurvedic remedies for chronic skin concerns and eczema following physician evaluation.",
        purpose:
          "Addresses recurring skin conditions using traditional herbal formulations.",
        duration: "As advised after physician consultation",
        benefits: [
          "Natural, time-tested herbal preparations",
          "Personalised assessment of medical history",
          "Availability confirmed on enquiry",
        ],
        image: "/images/hero-ayurveda-prep.webp",
        alt: "Herbal medicinal bottles and botanical preparation table",
        defaultEnquiryType: "General Enquiry",
      },
      {
        id: "disc-correction-protocol",
        name: "Disc Correction Protocol",
        category: "Chronic Disease Management",
        description:
          "Ayurvedic care for backache, lumbago, and prolapsed disc using therapies such as Abhyanga, Basti, and Kati Vasti.",
        purpose:
          "Helps relieve lower-back discomfort and support spinal comfort as advised by a physician.",
        duration: "Typically 14–28 days (Kati Vasti) on evaluation",
        benefits: [
          "Includes Kati Vasti, Abhyanga, Basti & Dhara",
          "Planned according to depth of condition",
          "Guided by MUPPRA Kerala Ayurveda doctors",
        ],
        image: "/images/hero-ayurveda-room.webp",
        alt: "Traditional Kerala Ayurvedic Droni therapy room for back and spinal treatments",
        defaultEnquiryType: "General Enquiry",
      },
      {
        id: "chronic-musculoskeletal",
        name: "Chronic Musculoskeletal Disorder Management",
        category: "Chronic Disease Management",
        description:
          "Ayurvedic supportive therapies for arthritis, spondylitis, joint pain, and rheumatism tailored to individual mobility.",
        purpose:
          "Aims to ease joint discomfort and support everyday movement.",
        duration: "As advised after physician consultation",
        benefits: [
          "Supports arthritis, spondylitis & joint concerns",
          "Combines Pottali massage & internal care",
          "Campus stay suitability confirmed on enquiry",
        ],
        image: "/images/hero-ayurveda-prep.webp",
        alt: "Herbal Pottali poultices and medicated oils for joint care",
        defaultEnquiryType: "General Enquiry",
      },
      {
        id: "specialised-treatment-protocols",
        name: "Specialised Ayurvedic Treatment Protocols",
        category: "Chronic Disease Management",
        description:
          "Condition-specific care combining Shaman (oral Ayurvedic medicines) and Shodhan (Panchakarma) with diet and lifestyle advice.",
        purpose:
          "Provides safe, individualised care based on prakruti analysis and medical history.",
        duration: "Customised after physician evaluation",
        benefits: [
          "Personalised prakruti and symptom evaluation",
          "Combines Shaman & Shodhan methodologies",
          "Coordinated with MUPPRA's clinical team",
        ],
        image: "/images/hero-ayurveda-hospital-banner.webp",
        alt: "Traditional Kerala red-brick Ayurvedic clinical wing illustration",
        defaultEnquiryType: "General Enquiry",
      },
    ],
  },
  {
    id: "rejuvenation-wellness",
    code: "C",
    title: "Rejuvenation & Wellness",
    subtitle:
      "Preventive wellness, Rasayana care, yoga, meditation, and peaceful residential stays.",
    featuredImage: "/images/real-cottage-lawns.webp",
    featuredAlt:
      "Red-brick cottages beside manicured green lawns and vintage garden lamps at MUPPRA Bhukum",
    services: [
      {
        id: "full-body-rejuvenation-c",
        name: "Full Body Rejuvenation",
        category: "Rejuvenation & Wellness",
        description:
          "Whole-body Abhyangam and herbal steam sessions paired with peaceful rest and balanced meals.",
        purpose:
          "Supports physical relaxation and rejuvenation during short wellness stays.",
        duration: "1 to 3-Day Wellness Packages",
        benefits: [
          "Available across 1, 2 & 3-day residential options",
          "Includes Pathyam food & room accommodation",
          "Performed by trained Kerala therapists",
        ],
        image: "/images/hero-ayurveda-room.webp",
        alt: "Traditional Kerala Ayurvedic Droni treatment room for full body rejuvenation",
        defaultEnquiryType: "Ayurvedic Wellness Stay",
      },
      {
        id: "rasayana-therapies",
        name: "Rasayana and Rejuvenation Therapies",
        category: "Rejuvenation & Wellness",
        description:
          "Traditional Rasayana nourishment and revitalising therapies designed to rebuild tissue strength and energy.",
        purpose:
          "Supports long-term vitality and post-cleansing tissue nourishment.",
        duration: "As advised on enquiry",
        benefits: [
          "Rooted in classical Paschat karma Rasayana",
          "Paired with balanced diet & daily rhythm",
          "Peaceful, alcohol-free campus setting",
        ],
        image: "/images/hero-ayurvedic-medicines.webp",
        alt: "Traditional Rasayana herbs, brass vessel, and medicated oils",
        defaultEnquiryType: "Ayurvedic Wellness Stay",
      },
      {
        id: "stress-management-relaxation",
        name: "Stress Management and Relaxation",
        category: "Rejuvenation & Wellness",
        description:
          "Soothing Panchakarma therapies including Shirodhara and Tailadhara paired with tranquil garden surroundings.",
        purpose:
          "Helps calm the nervous system and relieve physical and mental stress.",
        duration: "1 to 3-day packages or custom",
        benefits: [
          "Shirodhara & Tailadhara for deep relaxation",
          "Quiet meditation spaces & shaded garden paths",
          "Calm, non-commercial retreat atmosphere",
        ],
        image: "/images/exp-yoga-pavilion.webp",
        alt: "Serene open-air meditation and relaxation pavilion surrounded by greenery",
        defaultEnquiryType: "Short-Term Relaxation Stay",
      },
      {
        id: "preventive-healthcare-programmes",
        name: "Preventive Healthcare and Wellness Programmes",
        category: "Rejuvenation & Wellness",
        description:
          "Holistic wellness stays integrating yoga, meditation, balanced diet, and nature connection.",
        purpose:
          "Encourages overall well-being and mindful daily habits.",
        duration: "1 to 3-day packages or custom",
        benefits: [
          "Includes yoga, meditation & balanced diet",
          "Suitable for families and wellness seekers",
          "Supported by MUPPRA's hospitality desk",
        ],
        image: "/images/real-dining-hall.webp",
        alt: "Sunlit Pathyam brick-and-wood dining hall overlooking Bhukum hills",
        defaultEnquiryType: "Family Wellness Retreat",
      },
    ],
  },
];

export const WELLNESS_PACKAGES: WellnessPackagePoster[] = [
  {
    id: "pkg-1day-abhyanga",
    title: "1 Day Abhyanga Wellness",
    duration: "1 Day",
    occupancy: "Double Occupancy",
    summary: "₹8,500 · Room, meals for 2 & evening Abhyanga therapy for 2.",
    image: "/images/package-1day-abhyanga.webp",
    alt: "Official MUPPRA 1 Day Ayurveda Wellness Package poster for double occupancy with Abhyanga therapy",
  },
  {
    id: "pkg-1day-single",
    title: "1 Day Ayurveda Package",
    duration: "1 Day",
    occupancy: "Single Occupancy",
    summary: "₹9,000 · Room, Abhyangam & Steam (2), Shirodhara (1) & food.",
    image: "/images/package-1day-single.webp",
    alt: "Official MUPPRA 1 Day Single Occupancy Ayurveda Wellness Package rate poster",
  },
  {
    id: "pkg-1day-double",
    title: "1 Day Ayurveda Package",
    duration: "1 Day",
    occupancy: "Double Occupancy",
    summary: "₹9,500 · Double room, Abhyangam & Steam (2), Shirodhara (1) & food.",
    image: "/images/package-1day-double.webp",
    alt: "Official MUPPRA 1 Day Double Occupancy Ayurveda Wellness Package rate poster",
  },
  {
    id: "pkg-2day-single",
    title: "2 Days Ayurveda Package",
    duration: "2 Days",
    occupancy: "Single Occupancy",
    summary: "₹14,500 · 2-day stay, therapies, meals & complimentary herbal facial.",
    image: "/images/package-2day-single.webp",
    alt: "Official MUPPRA 2 Days Single Occupancy Ayurveda Wellness Package poster",
  },
  {
    id: "pkg-2day-double",
    title: "2 Days Ayurveda Package",
    duration: "2 Days",
    occupancy: "Double Occupancy",
    summary: "₹17,500 · 2-day double room, 2-person food & therapies for 1 person.",
    image: "/images/package-2day-double.webp",
    alt: "Official MUPPRA 2 Days Double Occupancy Ayurveda Wellness Package poster",
  },
  {
    id: "pkg-3day-single",
    title: "3 Days Ayurveda Package",
    duration: "3 Days",
    occupancy: "Single Occupancy",
    summary: "₹21,500 · 3-day stay, therapies, meals & complimentary herbal facial.",
    image: "/images/package-3day-single.webp",
    alt: "Official MUPPRA 3 Days Single Occupancy Ayurveda Wellness Package poster",
  },
  {
    id: "pkg-3day-double",
    title: "3 Days Ayurveda Package",
    duration: "3 Days",
    occupancy: "Double Occupancy",
    summary: "₹26,000 · 3-day double room, 2-person food & therapies for 1 person.",
    image: "/images/package-3day-double.webp",
    alt: "Official MUPPRA 3 Days Double Occupancy Ayurveda Wellness Package poster",
  },
];
