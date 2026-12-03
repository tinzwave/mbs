/**
 * Detail-page content for each company, keyed by company id.
 * Wording is drawn from the services MBS lists; replace or extend with the company's own details.
 */
export type Detail = {
  overview: string[];
  services: Record<string, string>; // service name -> one-line description
  process: [string, string][];
  audience: [string, string][];
  faqs: [string, string][];
};

export const DETAILS: Record<string, Detail> = {
  properties: {
    overview: [
      "MBS Properties covers the whole life of a property: finding and securing land, designing and building on it, renting it out, managing it and, when the time is right, selling it on.",
      "Because legal work, design and construction sit under one roof, you deal with one team that knows your project from the first consultation to the final closing.",
    ],
    services: {
      "House management": "We look after your property, tenants and upkeep so it keeps its value and its income.",
      "Buying and selling of land": "Plots with clear documentation, and guidance from inspection to handover.",
      "Land banking": "Secure land today as a long-term store of value.",
      "Renting of apartments and studios": "Apartments and studios to let, with straightforward terms and responsive management.",
      Consultation: "Clear advice before you buy, build, sell or invest.",
      "Real estate academy": "Training for people who want to understand and work in real estate.",
      Networking: "Introductions to buyers, sellers, investors and professionals.",
      "House flipping": "Buying, renovating and reselling homes to unlock their value.",
      "Crowd funding": "Pooling resources so more people can take part in property investment.",
      "Property trade": "Buying and selling completed properties.",
      "Building construction": "From foundation to finishing, built to plan and to standard.",
      "Property legal services": "Title checks, agreements and documentation handled properly.",
      "Architectural design": "Plans and designs that fit the site, the budget and the way you live.",
    },
    process: [
      ["Consult", "We listen to what you want to achieve and advise on the best route."],
      ["Plan", "We find the right land or property, or design what you want to build."],
      ["Deliver", "We handle the purchase, paperwork and construction."],
      ["Manage", "We hand over, and can manage, rent or resell the property for you."],
    ],
    audience: [
      ["Home buyers and renters", "People looking for land, a home, an apartment or a studio."],
      ["Investors", "Anyone building wealth through land banking, flipping, trade or crowd funding."],
      ["Landowners and developers", "Owners who need design, construction, legal or management support."],
    ],
    faqs: [
      ["Can you check a land title before I buy?", "Yes. Property legal services is one of our core services, and we can review the documents before you commit."],
      ["Can I rent an apartment or studio through you?", "Yes. Send us a message with what you are looking for and we will tell you what is available."],
      ["How do I book a consultation?", "Use the button on this page to message us on WhatsApp, or call 0805 060 7719."],
    ],
  },
  export: {
    overview: [
      "MBS Export moves African goods to new markets. We work with producers and suppliers to source quality commodities, then take care of the documentation, freight and logistics needed to get them abroad.",
      "We also match sellers with buyers, so a good product finds the market it deserves.",
    ],
    services: {
      "Commodity sourcing": "We find and secure quality produce and goods from reliable suppliers.",
      "Export documentation": "Permits, certificates and paperwork prepared so shipments clear without delay.",
      "Freight and logistics": "Packing, haulage and shipping arranged from origin to destination.",
      "Buyer matching": "We connect producers and suppliers with buyers in new markets.",
    },
    process: [
      ["Enquire", "Tell us what you produce or want to buy, and where it needs to go."],
      ["Source", "We secure the goods and check them against the order."],
      ["Document", "We prepare the export paperwork the shipment needs."],
      ["Ship", "We arrange freight and logistics through to delivery."],
    ],
    audience: [
      ["Producers and suppliers", "Businesses with goods ready for markets outside Nigeria."],
      ["International buyers", "Buyers looking for a dependable source of African goods."],
      ["Traders", "Businesses that need documentation and logistics handled for them."],
    ],
    faqs: [
      ["What do I need to start exporting?", "Tell us what you produce and where you want to sell. We will advise on sourcing, documentation and freight."],
      ["Do you only source goods, or handle shipping too?", "Both. We cover sourcing, export documentation, freight and logistics, and buyer matching."],
      ["How do I get started?", "Message us on WhatsApp from this page or call 0805 060 7719."],
    ],
  },
  solar: {
    overview: [
      "MBS Solar City brings dependable solar power to homes and businesses. We size each system to how you actually use power, install it properly, and stay on hand to keep it running.",
      "From a single home to a busy business, the aim is the same: steady power, lower running costs and a cleaner tomorrow.",
    ],
    services: {
      "Home solar systems": "Panels, inverters and batteries sized for your home and your daily use.",
      "Business installations": "Solar for offices, shops and facilities that can't afford downtime.",
      "Inverters and batteries": "Quality inverters and storage, supplied on their own or as upgrades.",
      "Maintenance and support": "Inspection, cleaning and repairs that keep systems performing.",
    },
    process: [
      ["Assess", "We look at what you need to power and when you need it."],
      ["Design", "We recommend a system and give you a clear quote."],
      ["Install", "Our team installs and tests the system on site."],
      ["Support", "We maintain the system and are there when you need help."],
    ],
    audience: [
      ["Homeowners", "Families who want reliable power at home."],
      ["Businesses", "Shops, offices and facilities that depend on steady power."],
      ["Existing solar users", "People who need new batteries, inverters or maintenance."],
    ],
    faqs: [
      ["How do I know what size system I need?", "We start by assessing what you want to power and for how long, then recommend a system to match."],
      ["Do you install solar for businesses?", "Yes. Business installations are one of our core services."],
      ["Can I buy inverters and batteries on their own?", "Yes. We supply inverters and batteries as upgrades or replacements."],
    ],
  },
  ecommerce: {
    overview: [
      "MBS E-Commerce brings products to your door. Shop from your phone, have your order delivered, and reach a real support team when you need one.",
      "We also work with vendors who want to reach more customers, so the store keeps growing.",
    ],
    services: {
      "Online store": "Browse and order a wide range of products from your phone.",
      "Doorstep delivery": "Orders brought straight to your door.",
      "Vendor partnerships": "Sellers reach more customers by listing their products with us.",
      "Customer support": "A real team to help with orders and questions.",
    },
    process: [
      ["Browse", "Find what you need in our online store."],
      ["Order", "Place your order in a few taps."],
      ["Deliver", "We bring it to your door."],
      ["Support", "Our team is there if anything needs sorting out."],
    ],
    audience: [
      ["Shoppers", "Anyone who wants to shop from home and have it delivered."],
      ["Vendors", "Businesses that want to sell to more customers online."],
      ["Busy households", "Families who would rather spend their time elsewhere."],
    ],
    faqs: [
      ["Can I sell my products on MBS E-Commerce?", "Yes. Message us about vendor partnerships and we will explain how it works."],
      ["Do you deliver?", "Yes. Doorstep delivery is part of the service. Message us to confirm delivery to your area."],
      ["Who do I contact about an order?", "Our customer support team. Message us on WhatsApp or call 0805 060 7719."],
    ],
  },
  entertainment: {
    overview: [
      "MBS Entertainment puts talent on stage and on screen. We produce music and film, stage live events, create media content and promote the artists behind it all.",
      "Our goal is to inspire, entertain and connect audiences, and to give talented people the platform they need.",
    ],
    services: {
      "Music and film production": "From recording to final cut, we help ideas become finished work.",
      "Live events": "Concerts, shows and events planned and produced.",
      "Artist promotion": "Building audiences and opportunities for the talent we work with.",
      "Media content": "Content for screens, stages and social channels.",
    },
    process: [
      ["Brief", "Share the idea, the artist or the event you have in mind."],
      ["Plan", "We shape the project, the budget and the schedule."],
      ["Produce", "We record, film or stage it."],
      ["Promote", "We put it in front of the right audience."],
    ],
    audience: [
      ["Artists", "Musicians, actors and creators who want to grow."],
      ["Brands and organisers", "Anyone planning an event or a campaign."],
      ["Audiences", "Everyone who loves great music, film and live shows."],
    ],
    faqs: [
      ["Do you work with new artists?", "Yes. Send us your work and tell us what you are looking for."],
      ["Can you produce our event?", "Live events are one of our core services. Tell us the date, place and idea."],
      ["How do I get in touch?", "Message us on WhatsApp from this page or call 0805 060 7719."],
    ],
  },
  network: {
    overview: [
      "MBS Network Marketing trains people to earn. New partners are onboarded, taught practical business skills and mentored by people who have done it before.",
      "As partners grow, they build and lead teams of their own, so success is shared.",
    ],
    services: {
      "Partner onboarding": "A clear start for new partners: how it works and the first steps.",
      "Business training": "Practical skills for selling and growing a business.",
      Mentorship: "Guidance from experienced partners as you build.",
      "Team building": "Grow and lead a team that earns together.",
    },
    process: [
      ["Join", "Talk to us and become a partner."],
      ["Learn", "Get onboarded and trained in the business."],
      ["Earn", "Start building, with a mentor beside you."],
      ["Lead", "Build a team and help others do the same."],
    ],
    audience: [
      ["First-time entrepreneurs", "People ready to start earning on their own terms."],
      ["Side earners", "People who want extra income alongside work or study."],
      ["Leaders", "People who enjoy building and growing teams."],
    ],
    faqs: [
      ["Do I need experience?", "No. Every partner is onboarded and trained, and has a mentor to learn from."],
      ["What kind of training is there?", "Business training and mentorship, covering how to sell, grow and lead a team."],
      ["How do I join?", "Message us on WhatsApp from this page or call 0805 060 7719."],
    ],
  },
  foundation: {
    overview: [
      "The MBS Foundation exists for the families and communities around our businesses. It is how the Group gives back.",
      "We support education, help families in need, reach out to communities and give people a way to volunteer their time.",
    ],
    services: {
      "Education support": "Helping children stay in school and learn.",
      "Family welfare": "Support for families in need in our communities.",
      "Community outreach": "Programmes and visits that meet communities where they are.",
      Volunteering: "Ways for staff and friends of MBS to give their time.",
    },
    process: [
      ["Listen", "We start by understanding what a community needs."],
      ["Plan", "We decide where support will make the most difference."],
      ["Act", "We deliver support with our volunteers and partners."],
      ["Follow up", "We stay in touch to see what changed."],
    ],
    audience: [
      ["Children", "Supporting learning and school attendance."],
      ["Families", "Helping households through difficult times."],
      ["Communities", "Working with the neighbourhoods around our businesses."],
    ],
    faqs: [
      ["How can I help?", "You can give, volunteer or partner with us. Send a message and tell us how you would like to be involved."],
      ["Can my organisation partner with the foundation?", "Yes. We would like to hear from organisations that share our goals."],
      ["How do I get in touch?", "Message us on WhatsApp from this page or call 0805 060 7719."],
    ],
  },
};
