/**
 * Articles. Each body is a list of blocks rendered by app/articles/[slug]/page.tsx.
 * To publish a new article, add an entry to ARTICLES (newest dates appear first).
 * `company` links the article to a company page (use a company id, or "group").
 */
export type Block = { h: string } | { p: string } | { ul: string[] } | { quote: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  company: string;
  date: string; // YYYY-MM-DD
  image: string;
  body: Block[];
  category?: string; // company short name, filled in by lib/content.ts
};

export const ARTICLES: Article[] = [
  {
    slug: "seven-checks-before-you-buy-land",
    title: "Seven checks before you buy land",
    excerpt: "Land is one of the best stores of value there is, and one of the easiest places to lose money. These are the checks to make before any money changes hands.",
    company: "properties",
    date: "2026-11-24",
    image: "/images/site.jpg",
    body: [
      { p: "Buying land is often the first big investment a family or business makes. Done well, it holds its value for generations. Done in a hurry, it can tie up your money in a dispute for years. Most problems can be avoided with a few careful checks before you pay." },
      { h: "1. Confirm who really owns it" },
      { p: "The person selling the land is not always the person who owns it. Ask to see the title documents, and make sure the names on them match the seller, or that the seller has written authority to sell on the owner's behalf." },
      { h: "2. Search the title at the land registry" },
      { p: "A search at the relevant land registry shows whether the title is genuine, whether the land has been sold before, and whether there is a mortgage or other claim on it. This is the single most important check." },
      { h: "3. Check the survey plan" },
      { p: "The survey plan shows the exact boundaries and location of the plot. Have it checked to confirm the coordinates match the land you were shown, and that the plot is not on land the government has set aside for other use." },
      { h: "4. Visit the land yourself" },
      { p: "Walk the boundaries. Talk to neighbours. Look for signs of other claims, such as beacons that don't match, foundations you weren't told about, or people already farming or living on it." },
      { h: "5. Understand what you can build" },
      { p: "Find out what the land is zoned for and whether access roads, drainage and power are planned or in place. A cheap plot with no access can cost far more to make usable." },
      { h: "6. Put everything in writing" },
      { p: "Insist on a proper deed of assignment or sale agreement, signed and witnessed, that states the price, the plot and what each side is responsible for." },
      { h: "7. Perfect your title after you buy" },
      { p: "Registering the transfer in your name protects you against anyone who later claims the land. It takes time, so start straight away." },
      { quote: "The checks cost a fraction of the price of the land. Skipping them can cost all of it." },
      { h: "How we can help" },
      { p: "Property legal services and the buying and selling of land are both part of what MBS Properties does. If you are considering a plot, talk to us before you pay. This article is general guidance, not legal advice for your situation." },
    ],
  },
  {
    slug: "how-to-size-a-home-solar-system",
    title: "How to size a solar system for your home",
    excerpt: "The right solar system starts with a simple question: what do you need to power, and for how long? Here is how to work it out.",
    company: "solar",
    date: "2026-11-17",
    image: "/images/solar.jpg",
    body: [
      { p: "Solar systems fail for one common reason: they were sized for a guess instead of for the home they power. A system that is too small drains its batteries by midnight. One that is too large costs more than it needs to. Getting it right starts with your own appliances." },
      { h: "Start with what you want to power" },
      { p: "List the appliances you want to run on solar, how much power each uses (in watts, usually printed on a label), and how many hours a day you use it. Lights, fans, a television, phone chargers and a fridge are a typical starting point." },
      { ul: [
        "Multiply each appliance's watts by its hours of use to get watt-hours per day.",
        "Add them up to get your total daily energy use.",
        "Note which appliances run at the same time. That sets the size of the inverter.",
      ] },
      { h: "The inverter: how much at once" },
      { p: "The inverter turns battery power into the power your appliances use. It needs to handle everything you might switch on at the same moment, with some room to spare. Appliances with motors, like fridges and pumps, draw a surge when they start, so allow for it." },
      { h: "The batteries: how much in reserve" },
      { p: "Batteries store energy for the evening and for cloudy days. Their size depends on how much energy you use after dark and how long you want to run without sun. Different battery types can safely use different amounts of their stored energy, which changes how many you need." },
      { h: "The panels: refilling every day" },
      { p: "Panels need to produce enough energy during daylight hours to run the home during the day and refill the batteries for the night. The number of panels depends on your daily use and on how much sun your roof receives." },
      { quote: "A good system is designed around your day, not around a package." },
      { h: "Plan for tomorrow" },
      { p: "If you expect to add appliances later, say so at the start. It is far cheaper to choose an inverter with room to grow than to replace it." },
      { h: "How we can help" },
      { p: "MBS Solar City starts every home installation by assessing what you need to power. Message us and we will help you work out the right system." },
    ],
  },
  {
    slug: "getting-export-ready",
    title: "Getting export-ready: a first-timer's checklist",
    excerpt: "Selling abroad can open up new markets for African goods. Before the first shipment, these are the things to have in place.",
    company: "export",
    date: "2026-11-10",
    image: "/images/port-aerial.jpg",
    body: [
      { p: "There is strong demand abroad for many goods produced in Nigeria and across Africa. The producers who succeed in export are rarely the ones with the best product alone. They are the ones who are ready: consistent quality, the right paperwork and a reliable way to get goods to the buyer." },
      { h: "Know your product and your market" },
      { p: "Different markets have different standards for quality, packaging and labelling. Before you look for buyers, find out what your target market expects and whether your product meets it." },
      { h: "Make quality consistent" },
      { p: "A buyer who receives a different quality from one shipment to the next will not order again. Agree specifications in writing and check every batch against them." },
      { h: "Register and get your documents in order" },
      { p: "Exporters usually need to be registered with the relevant export authorities, and every shipment travels with its own set of documents. Common ones include:" },
      { ul: [
        "A commercial invoice and packing list",
        "A certificate of origin",
        "Quality or inspection certificates, where the buyer or market requires them",
        "Health or phytosanitary certificates for food and agricultural goods",
      ] },
      { p: "Requirements vary by product and destination, so confirm them for each shipment." },
      { h: "Plan freight and logistics early" },
      { p: "Packing, haulage to the port, shipping and insurance all take time and money. Build them into your price from the start so that a sale is still profitable once the goods arrive." },
      { h: "Agree terms with your buyer" },
      { p: "Be clear about who pays for what and at which point the goods become the buyer's responsibility. Agree payment terms before you ship." },
      { quote: "Export is a promise kept across borders. Preparation is how you keep it." },
      { h: "How we can help" },
      { p: "MBS Export handles commodity sourcing, export documentation, freight and logistics, and buyer matching. Tell us what you produce and where you want to sell." },
    ],
  },
  {
    slug: "selling-online-what-vendors-should-prepare",
    title: "Selling online: what vendors should prepare",
    excerpt: "More customers are shopping from their phones. These are the basics that help a vendor's products sell online.",
    company: "ecommerce",
    date: "2026-11-03",
    image: "/images/companies/ecommerce.jpg",
    body: [
      { p: "Selling online lets a small business reach customers it would never meet in a shop. But online, the customer can't pick the product up. Everything they know comes from what you show and tell them." },
      { h: "Clear photos" },
      { p: "Use good light and a plain background. Show the product from more than one angle, and include a photo that shows its size. Photos are the first thing a shopper judges." },
      { h: "Honest descriptions" },
      { p: "Say what the product is, what it is made of, its size or weight, and what is included. Answer the questions a customer would ask in person. Honest descriptions mean fewer returns." },
      { h: "Accurate stock" },
      { p: "Nothing loses a customer faster than an order for something that isn't there. Keep your stock levels up to date." },
      { h: "Packaging that survives delivery" },
      { p: "Pack every order so it arrives in the condition it left. Good packaging also makes a strong first impression." },
      { h: "Fast, friendly responses" },
      { ul: [
        "Reply to questions quickly.",
        "Confirm orders and keep customers updated.",
        "Handle problems politely. A well-handled complaint can win a loyal customer.",
      ] },
      { quote: "Online, trust is the product you sell first." },
      { h: "How we can help" },
      { p: "MBS E-Commerce works with vendors who want to reach more customers, with doorstep delivery and customer support behind every order. Ask us about vendor partnerships." },
    ],
  },
  {
    slug: "is-network-marketing-right-for-you",
    title: "Is network marketing right for you? Five honest questions",
    excerpt: "Network marketing can build real income and real skills. It suits some people better than others. Ask yourself these questions first.",
    company: "network",
    date: "2026-10-27",
    image: "/images/team.jpg",
    body: [
      { p: "Network marketing gives people a way to earn by selling products and building a team, without the cost of opening a shop. Like any business, the results depend on the work you put in. Before you start, it helps to be honest with yourself." },
      { h: "1. Do I believe in the product?" },
      { p: "You will be recommending it to people you know. If you would not use it yourself, it will be hard to sell with conviction." },
      { h: "2. Am I willing to learn?" },
      { p: "Selling, following up, managing money and leading a team are skills. Good programmes teach them. You need to be willing to practise them." },
      { h: "3. Can I commit regular time?" },
      { p: "Consistent effort matters more than occasional bursts. Decide how many hours a week you can give, and protect them." },
      { h: "4. Am I comfortable talking to people?" },
      { p: "You don't need to be a natural salesperson, but you do need to start conversations and handle the word no." },
      { h: "5. Do I understand how I earn?" },
      { p: "Make sure you understand exactly how income is earned, what it costs to start and what is expected of you. Ask questions until it is clear." },
      { quote: "The best partners treat it as a business, because it is one." },
      { h: "How we can help" },
      { p: "MBS Network Marketing onboards new partners, provides business training and mentorship, and helps partners build teams. Talk to us and ask anything." },
    ],
  },
  {
    slug: "giving-that-lasts",
    title: "Giving that lasts: how to make support count",
    excerpt: "Everyone can give something: money, time or skills. Here is how to make sure it makes a lasting difference.",
    company: "foundation",
    date: "2026-10-20",
    image: "/images/children.jpg",
    body: [
      { p: "Most people want to help the communities around them. The question is how to help in a way that still matters after the day is over. The MBS Foundation exists for the families and communities around our businesses, and these are the ideas that guide it." },
      { h: "Start by listening" },
      { p: "The people closest to a problem usually know best what would help. Ask before you act." },
      { h: "Support what keeps working" },
      { p: "Keeping a child in school, or helping a family through a hard season, changes what comes next. Support that builds a foundation goes further than support that is used up in a day." },
      { h: "Give time as well as money" },
      { p: "Volunteers bring skills, attention and encouragement that money can't buy. A few hours given regularly can matter more than a single large gift." },
      { h: "Stay in touch" },
      { p: "Following up shows people they are not forgotten, and shows you what worked." },
      { quote: "Giving back, building better lives." },
      { h: "How you can help" },
      { p: "You can give, volunteer or partner with the MBS Foundation. Send us a message and tell us how you would like to be involved." },
    ],
  },
  {
    slug: "one-vision-seven-companies",
    title: "One vision, seven companies: how MBS Group works",
    excerpt: "Properties, export, solar, e-commerce, entertainment, network marketing and a foundation. Why one group, and what ties it together.",
    company: "group",
    date: "2026-10-13",
    image: "/images/lagos.jpg",
    body: [
      { p: "MBS Group of Companies is seven businesses working from Port Harcourt to transform lives across Africa. At first glance they look very different. Look closer and they fit together." },
      { h: "Businesses that meet everyday needs" },
      { p: "We build homes and power them. We move African goods to new markets and bring products to your door. We train people to earn, put talent on stage, and give back to the families around us." },
      { h: "Independent teams" },
      { p: "Each company has its own team and its own services, focused on doing one thing well. A customer of MBS Solar City deals with solar specialists. A client of MBS Properties deals with property specialists." },
      { h: "One name, one standard" },
      { p: "All of them carry the MBS name and answer to one vision, led by the Group's Chief Executive Officer. The goal is simple to say and takes years to do well: build businesses that last, and let them change lives." },
      { quote: "One vision. Many solutions. Endless impact." },
      { h: "Find the right company" },
      { p: "Whatever you need, one message reaches the right team. Explore our companies or talk to us directly." },
    ],
  },
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export const sortedArticles = () => [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

export const readMinutes = (a: Article) => {
  const words = a.body
    .map((b) => ("p" in b ? b.p : "h" in b ? b.h : "quote" in b ? b.quote : b.ul.join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

export const formatDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
