export const COMPANY_NAMES = [
  "MBS Properties",
  "MBS Export",
  "MBS Solar City",
  "MBS E-Commerce",
  "MBS Entertainment",
  "MBS Network Marketing",
  "MBS Foundation",
] as const;

export const SHORT_NAMES = ["Properties", "Export", "Solar City", "E-Commerce", "Entertainment", "Network Marketing", "Foundation"];

export type Company = {
  id: string; // also the URL slug: /companies/<id>
  short: string;
  hero: string; // hero image for the detail page
  about: string;
  name: string;
  clip?: boolean; // has its own film clip (/videos/companies/<id>.mp4); false once the admin replaces the photo
  tag: string;
  services: string[];
  media: { type: "img"; src: string } | { type: "video"; src: string; poster: string };
};

export const COMPANIES: Company[] = [
  { id: "properties", short: "Properties", hero: "/images/house-pool.jpg",
    about: "MBS Properties is your trusted partner in real estate success, from the first consultation to the final closing.",
    name: "MBS Properties", tag: "Building the future, one property at a time.",
    services: ["Buying and selling of land", "Renting of apartments and studios", "Building construction", "Property legal services"],
    media: { type: "img", src: "/images/house-dusk.jpg" } },
  { id: "export", short: "Export", hero: "/images/port-aerial.jpg",
    about: "MBS Export moves African goods to new markets. We source commodities, prepare the export paperwork, arrange freight and connect sellers with the right buyers abroad.",
    name: "MBS Export", tag: "Bridging markets, delivering excellence.",
    services: ["Commodity sourcing", "Export documentation", "Freight and logistics", "Buyer matching"],
    media: { type: "img", src: "/images/port-aerial.jpg" } },
  { id: "solar", short: "Solar City", hero: "/images/solar.jpg",
    about: "MBS Solar City brings dependable solar power to homes and businesses, from the first installation to the inverters, batteries and support that keep it running.",
    name: "MBS Solar City", tag: "Powering a sustainable tomorrow.",
    services: ["Home solar systems", "Business installations", "Inverters and batteries", "Maintenance and support"],
    media: { type: "img", src: "/images/solar.jpg" } },
  { id: "ecommerce", short: "E-Commerce", hero: "/images/ecommerce-poster.jpg",
    about: "MBS E-Commerce brings products to your door. Shop our online store, buy from vendors we partner with, and reach a support team when you need one.",
    name: "MBS E-Commerce", tag: "Smart shopping, seamless experience.",
    services: ["Online store", "Doorstep delivery", "Vendor partnerships", "Customer support"],
    media: { type: "video", src: "/videos/ecommerce.mp4", poster: "/images/ecommerce-poster.jpg" } },
  { id: "entertainment", short: "Entertainment", hero: "/images/entertainment-poster.jpg",
    about: "MBS Entertainment puts talent on stage and on screen, producing music, film, live events and media content, and promoting the artists behind them.",
    name: "MBS Entertainment", tag: "Inspiring, entertaining, connecting the world.",
    services: ["Music and film production", "Live events", "Artist promotion", "Media content"],
    media: { type: "video", src: "/videos/entertainment.mp4", poster: "/images/entertainment-poster.jpg" } },
  { id: "network", short: "Network Marketing", hero: "/images/team.jpg",
    about: "MBS Network Marketing trains people to earn. Partners are onboarded, trained in business, mentored and built into teams that grow together.",
    name: "MBS Network Marketing", tag: "Empowering people, expanding possibilities.",
    services: ["Partner onboarding", "Business training", "Mentorship", "Team building"],
    media: { type: "img", src: "/images/team.jpg" } },
  { id: "foundation", short: "Foundation", hero: "/images/children.jpg",
    about: "The MBS Foundation exists for the families and communities around our businesses. If you want to give, volunteer or partner with us, we would like to hear from you.",
    name: "MBS Foundation", tag: "Giving back, building better lives.",
    services: ["Education support", "Family welfare", "Community outreach", "Volunteering"],
    media: { type: "img", src: "/images/children.jpg" } },
];

export const PROPERTY_SERVICES = [
  "House management", "Buying and selling of land", "Land banking", "Renting of apartments and studios", "Consultation",
  "Real estate academy", "Networking", "House flipping", "Crowd funding", "Property trade", "Building construction",
  "Property legal services", "Architectural design",
];

/** Office address, used across the site and for the map on the contact page. */
export const ADDRESS = {
  lines: ["2nd Floor, Good Morning Plaza", "Opposite Sobaz Filling Station, by Tank Flyover", "Rumukwurusi, Port Harcourt, Nigeria"],
  oneLine: "2nd Floor, Good Morning Plaza, opposite Sobaz Filling Station by Tank Flyover, Rumukwurusi, Port Harcourt, Nigeria",
  short: "Rumukwurusi, Port Harcourt",
  // What the map shows. Google doesn't know Good Morning Plaza or Sobaz Filling Station by name, so this is the
  // neighbourhood. For an exact pin, replace it with the office's coordinates, e.g. "4.8700,7.0400".
  mapQuery: "Rumukwurusi, Port Harcourt, Rivers, Nigeria",
};

export const PHONE = { display: "0805 060 7719", tel: "+2348050607719", whatsapp: "2348050607719" };

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion:reduce)").matches;

export const getCompany = (id: string) => COMPANIES.find((c) => c.id === id);

/** Full service list for a company's detail page (Properties offers more than its summary shows). */
export const allServices = (c: Company) => (c.id === "properties" ? PROPERTY_SERVICES : c.services);

/** Each company's own short clip (cut from the hero film) and its still frame. */
const CLIP_VERSION = 3; // bump when the clips are re-cut, so browsers fetch the new files
export const clipOf = (id: string) => `/videos/companies/${id}.mp4?v=${CLIP_VERSION}`;
export const posterOf = (id: string) => `/images/companies/${id}.jpg?v=${CLIP_VERSION}`;
