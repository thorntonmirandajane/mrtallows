/**
 * All editable homepage content lives here.
 * Anything marked `pending` is provisional and should be confirmed before launch.
 */

export const site = {
  name: "Mr. Tallows",
  tagline: "Real ingredients. Beef tallow. A better kind of fast food.",
  description:
    "Mr. Tallows is a new fast casual restaurant opening in Austin, Texas. Familiar favorites cooked in beef tallow with real, recognizable ingredients, served in a warm, beautifully designed space.",
  url: "https://therealmrtallows.com",
};

/** The People's sub pages: the header dropdown and the switch at the top of each page. */
export const peoplePages = [
  { label: "Founders & Owners", href: "/the-people" },
  { label: "Ranchers & Farmers", href: "/ranchers-and-farmers" },
];

export const nav: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  { label: "Menu", href: "#menu" },
  { label: "Our Difference", href: "#difference" },
  { label: "The People", href: "/the-people", children: peoplePages },
  { label: "Visit", href: "#visit" },
];

/** Section links (#menu) only resolve on the homepage; from any other page they need the "/" prefix. */
export const navHref = (href: string, home: boolean) => (home || !href.startsWith("#") ? href : `/${href}`);

/** Header contact shortcuts. No phone line yet: add a { id: "phone", href: "tel:+1..." } entry when there is one. */
export const contact = [
  { id: "location", label: "Find Mr. Tallows", href: "#visit" },
  { id: "email", label: "Email Mr. Tallows", href: "mailto:hello@therealmrtallows.com" },
];

/** Header call to action. Ordering isn't live yet, so it jumps to the featured menu on the homepage. */
export const order = { label: "Order Now", href: "/#menu" };

export const hero = {
  headline: ["Rewriting", "American", "Fast Food."],
  copy: "Burgers, fries and shakes the way they should be made.",
  primary: { label: "Explore the Menu", href: "#menu" },
  secondary: { label: "Our Difference", href: "#difference" },
  imageAlt: "A cheeseburger in a paper wrap beside hand cut fries on a walnut board, with faint sketches of a grazing cow, potatoes and a jar of tallow on the wall",
};

/** Our Difference header, above the three features. */
export const difference = {
  eyebrow: "Our Difference",
  headline: "Fast Food Raised Right",
  copy: "Great food starts long before it reaches the kitchen. We believe in supporting ranchers and farmers who raise and grow food with care. From 100% grass fed, grass finished beef to carefully sourced ingredients, we're bringing quality, transparency and integrity back to American fast food.",
};

export const features = [
  {
    icon: "/brand/icon-cow.webp",
    title: "Cooked in Beef Tallow",
    copy: "100% grass fed beef tallow: the traditional cooking fat, for exceptional flavor.",
  },
  {
    icon: "/brand/icon-onion.webp",
    title: "Real Ingredients",
    copy: "House made ketchup, mustard and pickles. Honey in place of refined sugar.",
  },
  {
    icon: "/brand/icon-leaf.webp",
    title: "Intentional Sourcing",
    copy: "100% grass fed, grass finished US beef and organic potatoes, cooked in beef tallow.",
  },
];

/**
 * Handwritten notes on the signature burger slider.
 * Coordinates are in the 1708 x 713 space of /images/slider-*.webp.
 * `from` is where the arrow leaves the note, `to` is where it lands, `bend` curves it.
 */
export const burgerNotes = [
  { text: ["Toasted bun"], at: [1338, 200], from: [1321, 188], to: [1164, 255], bend: -30 },
  { text: ["100% grass fed", "US beef"], at: [1386, 340], from: [1369, 345], to: [1227, 442], bend: -26 },
  { text: ["Seared in", "beef tallow"], at: [1410, 478], from: [1394, 505], to: [1234, 509], bend: -10 },
  { text: ["Simple, real", "ingredients"], at: [1386, 629], from: [1369, 617], to: [1220, 605], bend: 10 },
  { text: ["Crispy hand cut", "fries in tallow"], at: [370, 190], from: [450, 252], to: [405, 465], bend: 14 },
];

/** Mobile callouts, in the 1290 x 894 space of /images/slider-*-mobile.webp (copy sits in the top 380). */
export const burgerNotesMobile = [
  { text: ["Toasted bun"], at: [1020, 330], from: [1010, 322], to: [890, 420], bend: -28 },
  { text: ["100% grass fed", "US beef"], at: [985, 480], from: [1045, 552], to: [935, 655], bend: -14 },
  { text: ["Seared in", "beef tallow"], at: [1050, 640], from: [1040, 676], to: [968, 735], bend: -10 },
  { text: ["Simple, real", "ingredients"], at: [1050, 790], from: [1040, 790], to: [968, 800], bend: 6 },
  { text: ["Crispy hand cut", "fries in tallow"], at: [30, 420], from: [150, 500], to: [180, 690], bend: 12 },
];

export const signature = {
  eyebrow: "The Signature Burger",
  headline: ["Craveable", "Fast Food"],
  sub: "Made From Real Ingredients",
  copy: "100% grass fed, grass finished US beef, with golden tallow cooked fries, honey sweetened drinks and house made mustard, ketchup and pickles.",
  cta: { label: "Explore the Menu", href: "#menu" },
  photoAlt: "Photograph of a cheeseburger with melted cheese on a toasted bun beside hand cut fries",
  sketchAlt: "Matching hand drawn sepia illustration of the same cheeseburger and fries",
};

/**
 * Hotspot coordinates are percentages of the image. `wide` is the desktop image, `tall` the mobile one.
 * Interior imagery is currently cropped from the hero render (pending real interior photography).
 */
export const hotspots = [
  {
    id: "lighting",
    title: "Amber Lighting",
    copy: "Warm, incandescent rich lighting in place of harsh blue toned LEDs, for a softer, calmer space.",
    wide: { x: 53.2, y: 25.8 },
    tall: { x: 53.2, y: 25.8 },
  },
  {
    id: "materials",
    title: "Natural Materials",
    copy: "Real wood, sealed concrete and natural finishes, with non toxic paint throughout. Bamboo trays in place of plastic, and no aerosol sprays.",
    wide: { x: 21.5, y: 68 },
    tall: { x: 21.5, y: 68 },
  },
  {
    id: "seating",
    title: "Inviting Seating",
    copy: "Comfortable seating and warm finishes encourage visitors to settle in and stay awhile.",
    wide: { x: 91.8, y: 66.3 },
    tall: { x: 91.8, y: 66.3 },
  },
  {
    id: "kitchen",
    title: "Open Kitchen",
    copy: "Watch your food come together. Real ingredients, cooked to order, right in front of you.",
    wide: { x: 14.5, y: 36.8 },
    tall: { x: 14.5, y: 36.8 },
  },
];

export const experience = {
  eyebrow: "The Experience",
  headline: ["A Space", "That Feels Good"],
  copy: "From clean ingredients and natural finishes to warm, incandescent rich lighting, every detail at Mr. Tallows is intentional. We've created a space that feels as good as the food tastes.",
  imageAlt: "The Mr. Tallows dining room: menu boards above an open kitchen and tiled counter, cone pendant lights, a long walnut table, leather banquettes and an arched window",
};

export const philosophy = {
  eyebrow: "Our Philosophy",
  headline: ["Changing", "Fast Food", "for the Better"],
  copy: ["Carefully sourced ingredients. Thoughtful preparation.", "A space worth slowing down in."],
  statements: [
    { title: "Real Food", copy: "Classic favorites made with quality ingredients." },
    { title: "A Higher Standard", copy: "Better cooking, better ingredients, better for how you feel." },
    {
      title: "The Whole Experience",
      copy: "Fast casual, with the warmth and intention of a sit down restaurant.",
    },
  ],
  imageAlt:
    "Mr. Tallows packaging: a forest green box, a kraft takeout bag, a burger wrapped in cream paper with a blush logo sticker, twine tied cards and a potted olive sprig",
};

/** Provisional menu. Names, descriptions and prices are placeholders until the menu is final. */
export const menu = {
  eyebrow: "The Menu",
  headline: "Intentional Classics",
  copy: "The next generation of American food.",
  note: "Menu and pricing may change before opening.",
  groups: [
    {
      title: "Burgers",
      items: [
        {
          id: "original",
          name: "The Original",
          copy: "100% grass fed, grass finished US beef cooked in tallow, on a local sourdough bun.",
          image: "/images/menu/original.webp",
          alt: "Burger: a seared grass fed beef patty on a toasted bun",
          price: "$14",
          detail: "Finish it with house made fermented pickles, ketchup, scratch mustard or special sauce.",
        },
        {
          id: "cheese",
          name: "The Cheeseburger",
          copy: "100% grass fed, grass finished US beef cooked in tallow, with melted organic white cheddar on a local sourdough bun.",
          image: "/images/menu/cheese.webp",
          alt: "Cheeseburger: a seared grass fed beef patty with melted cheddar on a toasted bun",
          price: "$15",
          detail: "Our signature, with grass fed farmhouse white cheddar. Add house made fermented pickles and special sauce.",
        },
        {
          id: "double",
          name: "The Double",
          copy: "Two 100% grass fed, grass finished US beef patties and melted white cheddar, on a local sourdough bun.",
          image: "/images/menu/double.webp",
          alt: "Double cheeseburger: two seared beef patties with melted cheddar on a toasted bun",
          price: "$17",
          detail: "Twice the beef, same simple ingredients.",
        },
        {
          id: "carnivore",
          name: "The Saladino Ancestral Burger",
          copy: "No bun. An ancestral blend of 100% grass fed beef with beef heart and liver, topped with melted white cheddar and cooked in tallow.",
          image: "/images/menu/carnivore.webp",
          alt: "Two seared beef patties with melted cheddar and no bun",
          price: "$14",
          detail: "Served as is, or wrapped in lettuce from a local farm.",
        },
        {
          id: "chadwick",
          name: "The Chadwick",
          copy: "100% grass fed, grass finished US beef cooked in tallow, topped with a sunny side up egg on a local sourdough bun.",
          image: "/images/menu/chadwick.webp",
          alt: "Burger: a seared grass fed beef patty topped with a sunny side up egg on a toasted bun",
          price: "$18",
          detail: "The beef, a runny yolk and house special sauce.",
        },
        {
          id: "bison",
          name: "The Virgil Two Eagle",
          copy: "A bison burger on a local sourdough bun, named for rancher Virgil Two Eagle, Sr.",
          image: "/images/menu/bison.webp",
          alt: "Bison burger: a seared bison patty on a glossy toasted bun",
          price: "$20",
          detail: "Proceeds go toward our program supporting Native buffalo ranchers.",
        },
      ],
    },
    {
      title: "Fries & Drinks",
      trio: true,
      items: [
        {
          id: "fries",
          name: "Kennebec Fries",
          copy: "Golden, tallow cooked fries: organic hand cut potatoes, double fried in grass fed tallow and finished with sea salt only.",
          image: "/images/menu/fries.webp",
          alt: "Golden hand cut fries in a kraft Mr. Tallows fry carton",
          price: "$5.50",
          detail: "Pair with fermented ketchup, scratch mustard or the house special sauce.",
        },
        {
          id: "lemonade",
          name: "Lemonade",
          copy: "Fresh squeezed and sweetened with honey.",
          image: "/images/menu/lemonade.webp",
          alt: "Glass of iced lemonade with a lemon wheel",
          price: "$5",
          detail: "Filtered water is always free.",
        },
        {
          id: "shake",
          name: "Straus Family Creamery Milkshake",
          cardName: "Milkshake",
          maker: "Straus Family Creamery",
          copy: "Made with Straus Family Creamery dairy, with no refined sugar.",
          image: "/images/menu/shake.webp",
          alt: "Chocolate milkshake in a tall glass with a green and white striped straw",
          price: "$8",
          detail: "Thick, cold and simple. No refined sugar.",
        },
      ],
    },
    {
      title: "House Made Extras",
      compact: true,
      items: [
        {
          id: "ketchup",
          name: "Fermented Ketchup",
          copy: "Made in our kitchen, from scratch.",
          image: "/images/menu/ketchup.webp",
          alt: "Glass dish of fermented ketchup",
          price: "",
          detail: "Great with the Kennebec fries.",
        },
        {
          id: "sauce",
          name: "House Special Sauce",
          copy: "Made in our kitchen, from scratch.",
          image: "/images/menu/sauce.webp",
          alt: "Glass dish of house special sauce",
          price: "",
          detail: "The one to put on everything.",
        },
        {
          id: "mustard",
          name: "Scratch Mustard",
          lines: ["Scratch", "Mustard"],
          copy: "Made in our kitchen, from scratch.",
          image: "/images/menu/mustard.webp",
          alt: "Glass dish of scratch mustard",
          price: "",
          detail: "Bright and sharp, made fresh.",
        },
        {
          id: "pickles",
          name: "Fermented Pickles",
          lines: ["Fermented", "Pickles"],
          copy: "Made in our kitchen, from scratch.",
          image: "/images/menu/pickles.webp",
          alt: "Glass dish of fermented pickle slices",
          price: "",
          detail: "Fermented the old fashioned way.",
        },
      ],
    },
  ],
};

/** Our Mission: each "No ___" is struck through as it scrolls into view. */
export const mission = {
  eyebrow: "Our Mission",
  headline: "Taking Ultra Processed Food Out of Fast Food",
  nos: [
    { icon: "oil", label: "Seed Oils" },
    { icon: "sugar", label: "Refined Sugar" },
    { icon: "grain", label: "Grain Fed Beef" },
    { icon: "dna", label: "GMOs" },
    { icon: "syringe", label: "Added Hormones" },
  ],
};

/** "1 in 3" stat and the four-step story, under Our Mission. Illustrations live in /public/illustrations. */
export const process = {
  stat: "About a third of Americans eat fast food on any given day.",
  close: ["Convenience should never mean compromising on what we eat.", "Same cravings. Better ingredients. A whole new standard."],
  steps: [
    { image: "step-ingredients", title: "Real Ingredients", copy: "100% grass fed, grass finished US beef, potatoes and tallow.", alt: "Illustration of a steak, potatoes and fresh herbs" },
    { image: "step-cook", title: "Prepare & Cook", copy: "Cooked simply, the right way.", alt: "Illustration of a patty searing in a cast iron skillet" },
    { image: "step-meal", title: "A Better Classic", copy: "Familiar favorites, made with carefully sourced ingredients.", alt: "Illustration of a cheeseburger" },
    { image: "step-to-go", title: "Packed To Go", copy: "Quality food, ready when you are.", alt: "Illustration of a wrapped burger beside a Mr. Tallows paper bag" },
  ],
};

export const details = {
  eyebrow: "The Details",
  headline: ["Every Detail", "Considered"],
  copy: "From our ingredients to our packaging, we approach every detail with intention.",
  imageAlt:
    "A burger wrapped in Mr. Tallows printed paper nested in straw inside a kraft box, beside a carton of fries reading No Bull, Just Burgers",
};

/** First location. Add hours and set status to "open" when the doors open. */
export const location = {
  status: "coming-soon" as "coming-soon" | "open",
  name: "Mr. Tallows",
  region: "Austin, Texas",
  street: "3005 South Lamar, Suite 114B" as string | null,
  cityState: "Austin, Texas" as string | null,
  locality: "Austin",
  regionCode: "TX",
  hours: null as string | null,
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=3005+South+Lamar+Blvd+114B+Austin+TX" as string | null,
};

export const visit = {
  eyebrow: "Visit Us",
  headline: ["Come In &", "Experience It"],
  copy: "The burger, fries and shake you already crave, made the way they always should have been. Just as fast, finally real.",
};

/** Add handles when the accounts are live; icons without an href render as "coming soon". */
export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/mr.tallows/" as string | null },
  { label: "X", href: "https://x.com/mrtallows" as string | null },
  { label: "TikTok", href: null as string | null },
];

/** The People page (/the-people). Each entry in `team` renders as a numbered profile, so more people can be added later. */
export type Person = {
  id: string;
  name: string;
  /** their farm, ranch or company, shown before the role in the pink tag */
  org?: string;
  /** full name for the big heading only, when it differs from the everyday name */
  title?: string;
  role: string;
  image: string;
  alt: string;
  /** handwritten note beside the photo, one string per line */
  note: [string, string];
  /** use **word** for bold */
  bio: string[];
  /** awards timeline, newest first */
  recognition?: { year: string; title: string; from: string }[];
  /** pull quote in a card under the bio */
  quote?: string;
  /** one big number in place of the timeline */
  stat?: { value: string; label: string };
  /** smaller numbers under the stat */
  facts?: { value: string; label: string }[];
  /** profile links shown in the card, with icon names from SocialIcons */
  links?: { group: string; items: { label: string; href: string; handle?: string }[] }[];
  /** linked articles about them */
  press?: { outlet: string; title: string; href: string }[];
  /** small tilted snapshots overlapping the main photo */
  snapshots?: { src: string; alt: string }[];
  /** company logos shown in the card */
  brands?: { name: string; logo: string; width: number; height: number; href: string }[];
  /** small drawing beside the big stat number */
  statIcon?: "buffalo";
  /** small heading over the timeline card (the timeline reads as awards without one) */
  recognitionTitle?: string;
  /** what their animals never get, beside one of the brand's engraved drawings, with a small note under */
  standard?: { eyebrow: string; picture: { src: string; width: number; height: number; caption: string }; nos: string[]; note?: string };
  /** an organization they lead or work with, in its own card under the bio with a button to its site */
  project?: { eyebrow: string; name: string; copy: string; href: string; cta: string; logo?: { src: string; width: number; height: number }; tagline?: string };
  /** numbered steps joined by arrows in a card under the bio, like the homepage process row, with a closing line */
  journey?: { eyebrow: string; steps: { title: string; copy: string }[]; tagline: string };
};

/** One People sub page: hero copy and photo, the sketch watermark, then the numbered profiles. */
export type PeopleGroup = {
  eyebrow: string;
  headline: string[];
  intro: string;
  image: string;
  imageAlt: string;
  /** CSS object-position for the hero photo */
  imagePosition: string;
  watermark: { src: string; width: number; height: number; opacity: number };
  team: Person[];
};

export const people: PeopleGroup = {
  eyebrow: "Founders & Owners",
  headline: ["The people behind", "Mr. Tallows"],
  intro: "Meet the people bringing real ingredients and thoughtful cooking to American fast food.",
  image: "/people/kitchen.webp",
  imageAlt: "A patty searing in a cast iron skillet on the stove beside a cutting board of hand cut potatoes and a chef's knife",
  imagePosition: "30% 50%",
  watermark: { src: "/people/still-life.webp", width: 1400, height: 700, opacity: 0.5 },
  team: [
    {
      id: "shon",
      name: "Shon Foster",
      role: "Co-Founder & COO",
      image: "/people/shon.webp",
      alt: "Chef Shon Foster in a black apron and cap, talking with guests at a long table",
      note: ["the man behind", "the menu"],
      bio: [
        "As our Co-Founder and COO, Shon is the master chef bringing our vision and Dr. Paul Saladino’s philosophy to the table. Hailing from Kanab, Utah, his culinary roots run deep as a former executive chef at Amangiri, the crown jewel of the Aman resort portfolio. His elite fine dining background adds unmatched precision to Mr. Tallows mission of delivering thoughtfully sourced, straightforward and healthy fast food. Alongside his work across Southern Utah with restaurants like Sego, Anthera and Añu, Shon remains in high demand and continues to cook privately for exclusive Amangiri guests.",
      ],
      recognition: [
        { year: "2026", title: "Golden Spoon", from: "Utah Restaurant Association" },
        { year: "2023", title: "Utah Chef of the Year", from: "Best of State" },
        { year: "2021", title: "Concept of the Year", from: "Wood.Ash.Rye" },
        { year: "2018", title: "Best New Concept, Fine Dining", from: "Sego" },
      ],
    },
    {
      id: "paul",
      name: "Dr. Paul Saladino",
      role: "Co-Owner & Food Philosophy Partner",
      image: "/people/paul.webp",
      alt: "Dr. Paul Saladino in a grey knit shirt, arms crossed, in a studio portrait",
      note: ["the voice behind", "the brand"],
      bio: [
        "Co-owner Dr. Paul Saladino brings his revolutionary approach to health and nutrition to life. A globally recognized advocate for animal-based nutrition and ancestral living, Dr. Saladino is dedicated to transforming the way the world thinks about food. His philosophy centers on radical transparency, nutrient density and returning to foods that humans have thrived on for generations. Through his leadership and outreach, he champions our mission to make clean, nourishing and thoughtfully sourced fast food accessible to everyone. Together, we’re bringing that philosophy to life through a new approach to American fast food.",
      ],
      stat: { value: "4.5M", label: "followers on Instagram, YouTube and TikTok" },
      facts: [
        { value: "MD", label: "University of Arizona, with honors" },
      ],
      links: [
        {
          group: "Follow Paul",
          items: [
            { label: "Website", href: "https://www.paulsaladinomd.com" },
            { label: "Instagram", href: "https://www.instagram.com/paulsaladinomd" },
            { label: "YouTube", href: "https://www.youtube.com/@Paulsaladinomd" },
            { label: "TikTok", href: "https://www.tiktok.com/@paulsaladinomd2" },
            { label: "X", href: "https://x.com/paulsaladinomd" },
          ],
        },
        {
          group: "The podcast",
          items: [
            { label: "Apple Podcasts", href: "https://podcasts.apple.com/us/podcast/paul-saladino-md-podcast/id1461771083" },
            { label: "Spotify", href: "https://open.spotify.com/show/1b61TV5imeL89ilY11a7ll" },
          ],
        },
      ],
      snapshots: [
        { src: "/people/paul-podcast.webp", alt: "Paul recording his podcast in a dark studio lit by a salt lamp" },
        { src: "/people/paul-stage.webp", alt: "Paul speaking on stage in a pinstripe suit" },
      ],
      brands: [
        { name: "Heart & Soil", logo: "/people/heart-and-soil.png", width: 532, height: 108, href: "https://heartandsoil.co" },
        { name: "Lineage Provisions", logo: "/people/lineage.png", width: 700, height: 238, href: "https://lineageprovisions.com" },
      ],
    },
    {
      id: "ceadda",
      name: "Ceadda Conover",
      title: "Chadwick “Ceadda” Conover",
      role: "Co-Founder & Co-CEO",
      image: "/people/ceadda.webp",
      alt: "Ceadda Conover in a cable knit sweater, kneeling with his forehead pressed to a white horse on a frosty field",
      note: ["the heart of", "Mr. Tallows"],
      bio: [
        "Raised along northern California’s wild coast where the temperate rainforest meets the ocean, Ceadda is known for his deep connection with wildlife and the natural world. Shaped early on by redwoods, horses and the rugged Pacific, he was never one for conventional paths, leaving traditional schooling after ninth grade and spending his early adulthood navigating hard lessons while forging an unorthodox life built on self‑reliance, resilience and solution-oriented thinking.",
        "When multi-generational organic dairy farms in Point Reyes faced unjust displacement, Ceadda bypassed traditional politics and bridged an unlikely alliance to fight an uphill battle for regenerative agriculture and land stewardship (see featured articles). As the visionary and heart of Mr. Tallows, he channels that same conviction into healthy ranching, ethical animal welfare and uncompromising ingredients, reimagining what American fast food can be.",
      ],
      quote: "“Ultra processed food is destroying our country. We’re doing something about it.”",
      links: [{ group: "Follow Ceadda", items: [{ label: "Instagram", href: "https://www.instagram.com/the_wild_coast/", handle: "@the_wild_coast" }] }],
      press: [
        { outlet: "The Press Democrat", title: "The adventurer, the dairyman and the health secretary: Inside the unlikely campaign to save ranching at Point Reyes", href: "https://www.pressdemocrat.com/2025/05/29/the-adventurer-the-dairyman-and-the-health-secretary-inside-the-unlikely-campaign-to-save-ranching-at-point-reyes-2/" },
        { outlet: "E&E News", title: "Ranchers agreed to leave a national park. Then RFK Jr. got involved.", href: "https://www.eenews.net/articles/ranchers-agreed-to-leave-a-national-park-then-rfk-jr-got-involved/" },
        { outlet: "Point Reyes Light", title: "Will MAHA upend Point Reyes deal?", href: "https://www.ptreyeslight.com/news/will-maha-upend-point-reyes-deal/" },
      ],
    },
    {
      id: "lisa",
      name: "Lisa Reneau",
      role: "Co-CEO & Co-Owner",
      image: "/people/lisa.webp",
      alt: "Lisa Reneau in a cream cowboy hat and denim jacket on a snowy ranch, mountains behind her",
      note: ["the vision", "and the team"],
      bio: [
        "As Co-CEO and co-owner of Mr. Tallows, Lisa Reneau brings creative vision and entrepreneurial leadership. Her background in professional ballet and film production reinforced her understanding that quality nutrition is fundamental to achieving and sustaining peak physical performance.",
        "Lisa’s deep connection to Montana and its ranching communities has shaped her appreciation for American ranching, local agriculture and the origins of our food. She is also an active competitor in National Reining Horse Association events. As an advocate for locally sourced ingredients and American‑raised beef, Lisa is focused on building a team at Mr. Tallows united by a shared vision of bringing ranch‑to‑table principles to a new generation of American fast food. At the heart of this vision is a commitment to ingredient integrity and bringing exceptional taste and everyday convenience.",
      ],
      journey: {
        eyebrow: "Her focus",
        steps: [
          { title: "The Ranch", copy: "Independent American farmers and ranchers." },
          { title: "The People", copy: "A team that shares the same vision." },
          { title: "The Table", copy: "Real food, every day, made fast." },
        ],
        tagline: "A closer connection to our food",
      },
    },
  ],

};

export const ranchers: PeopleGroup = {
  eyebrow: "Ranchers & Farmers",
  headline: ["The people behind", "Mr. Tallows"],
  intro: "Meet the ranchers and farmers who share our commitment to healthy land and animals raised with care.",
  // same hero photo and sketch as the founders page
  image: "/people/kitchen.webp",
  imageAlt: "A patty searing in a cast iron skillet on the stove beside a cutting board of hand cut potatoes and a chef's knife",
  imagePosition: "30% 50%",
  watermark: { src: "/people/still-life.webp", width: 1400, height: 700, opacity: 0.5 },
  team: [
    {
      id: "virgil",
      name: "Virgil Two Eagle",
      title: "Virgil Two Eagle, Sr.",
      role: "Buffalo Rancher",
      image: "/people/virgil.webp",
      alt: "Virgil Two Eagle, Sr. smiling, seated outdoors by a creek in a leather vest and a buffalo print shirt",
      note: ["caretaker of", "the herd"],
      bio: [
        "Virgil Two Eagle, Sr. is a Lakota buffalo rancher on the Pine Ridge Indian Reservation in South Dakota. His Lakota name is Tasunke Hin Zi, which means Yellow Horse. After his uncle passed away, Virgil took over his uncle’s ranch and has cared for its herd ever since. Today he runs Two Eagle Buffalo Ranch, formerly the Black Feather Buffalo Ranch. Under the stewardship of Virgil Two Eagle, the herd is 100% grass‑fed and grass‑finished, raised naturally on open pasture in harmony with the land, honoring the traditional way bison have always lived.",
        "Virgil calls himself a buffalo caretaker. “I take care of them, and they take care of me,” he says. His work centers on the connection between culture, land and identity, and on preserving Lakota traditions for future generations. Young men and young women from the community work alongside him on the ranch.",
        "A longtime rancher partner of the Tanka Fund, Virgil takes part in its program supporting sustainable land management. His respect for the animal and the land reflects what we believe at Mr. Tallows: good food begins with healthy land and animals raised with care.",
      ],
      quote: "“We wouldn’t exist as a nation, as a people, if it wasn’t for the Buffalo Nation. They were our everything.”",
      stat: { value: "70+", label: "buffalo in his care" },
      statIcon: "buffalo",
      facts: [{ value: "3,000", label: "acres on the Pine Ridge Indian Reservation" }],
    },
    {
      id: "lucille",
      name: "Lucille Contreras",
      role: "Buffalo Rancher",
      image: "/people/lucille.webp",
      alt: "Lucille Contreras in a patterned dress and turquoise necklace, standing in golden prairie grass with a herd of buffalo behind her",
      note: ["bringing the", "buffalo home"],
      bio: [
        "Lucille Contreras is the founder and CEO of the Texas Tribal Buffalo Project, the first Native woman led organization of its kind in Texas. She is Lipan Apache, and her work rematriates land, culture and kinship between the Lipan Apache, Texas Indigenous lineal descendants and the Southern Plains bison.",
        "Before coming home, Lucille spent years reconnecting with buffalo in Porcupine, South Dakota, learning from Oglala Lakota relatives on the Pine Ridge Reservation. Through the USDA Beginning Farmer and Rancher program, she secured land in her ancestral homeland and had nine buffalo by the end of 2020. Today the herd numbers more than 30 across two ranches in Waelder and Floresville, Texas.",
        "Her Meat for Mama’s program provides free, protein rich bison meat to support the health of pregnant mothers, and the project donates to food banks across Texas. Her commitment to the land, the buffalo and the people they feed reflects what we believe at Mr. Tallows.",
      ],
      quote: "“The only possible way that I could come back home was through the buffalo.”",
      links: [{ group: "Texas Tribal Buffalo Project", items: [{ label: "Website", href: "https://www.texastribalbuffaloproject.org", handle: "texastribalbuffaloproject.org" }] }],
      project: {
        eyebrow: "Her buffalo project",
        name: "Texas Tribal Buffalo Project",
        copy: "An Indigenous led effort returning buffalo to Lipan Apache homelands, with a vision of a South Texas where Indigenous peoples lead in land restoration, climate solutions and food sovereignty.",
        href: "https://www.texastribalbuffaloproject.org",
        cta: "Visit the project",
      },
    },
    {
      id: "albert",
      name: "Albert Straus",
      org: "Straus Family Creamery",
      role: "Organic Dairy Farmer",
      image: "/people/albert.webp",
      alt: "Albert Straus in a navy shirt holding a bottle of Straus organic milk, Jersey cows behind him",
      note: ["the milk behind", "our shakes"],
      bio: [
        "Albert Straus is the founder of Straus Family Creamery in Marshall, California, on the shores of Tomales Bay. His father, Bill, began dairy farming there in 1941 with a small herd of Jersey cows, and his mother, Ellen, helped found the Marin Agricultural Land Trust, the first of its kind in the nation.",
        "In 1994 Albert converted the family dairy to organic, making it the first certified organic dairy farm west of the Mississippi, and founded the creamery as the first 100% certified organic creamery in the United States. He farms without pesticides, herbicides or chemical fertilizers, powers the farm with a methane digester that turns manure into electricity and made Straus Dairy Farm the first dairy in the country with a carbon farm plan.",
        "Albert and our co-founder Ceadda stood side by side in the fight to keep family ranching alive at Point Reyes. Today Straus Family Creamery supplies the organic dairy for Mr. Tallows, including the milk in our shakes.",
      ],
      recognitionTitle: "Straus milestones",
      recognition: [
        { year: "2025", title: "Organic Lifetime Achievement Award", from: "Organic Trade Association" },
        { year: "2013", title: "First carbon farm plan", from: "of any US dairy farm" },
        { year: "1994", title: "First organic creamery", from: "100% certified organic, a US first" },
        { year: "1941", title: "Family dairy begins", from: "Jersey cows on Tomales Bay" },
      ],
      project: {
        eyebrow: "His creamery",
        name: "Straus Family Creamery",
        copy: "The first 100% certified organic creamery in the United States, working with family dairy farms in Marin and Sonoma Counties.",
        href: "https://www.strausfamilycreamery.com",
        cta: "Visit Straus Family Creamery",
        logo: { src: "/people/straus-logo.svg", width: 504, height: 205 },
        tagline: "The first 100% certified organic creamery in the United States.",
      },
    },
    {
      id: "force-of-nature",
      name: "Force of Nature",
      role: "Regenerative Beef Partner",
      image: "/people/force-of-nature.webp",
      alt: "Two raw ground beef patties on Force of Nature printed butcher paper on a wooden board",
      note: ["the beef behind", "our burgers"],
      bio: [
        "Force of Nature is a regenerative meat company on a mission to redefine our food system through meat you can trust, deepening the connection between consumers, ranchers, animals and land.",
        "They partner only with ranchers who take care of their land and animals with integrity, raising animals outdoors with unrestricted access to living pastures. Their Ancestral Blends bring the nutrition of organ meats to everyday ground beef.",
        "Force of Nature is collaborating with Mr. Tallows on a new line of regenerative American beef for our beef burgers, raised and sourced only in the United States.",
      ],
      standard: {
        eyebrow: "Their standard",
        picture: { src: "/people/cow-sketch.webp", width: 632, height: 334, caption: "Raised outdoors with unrestricted access to living pastures" },
        nos: ["Feedlots", "Antibiotics", "Added hormones", "GMOs"],
        note: "Third party tested free from over 300 harmful chemicals",
      },
      project: {
        eyebrow: "Their beef",
        name: "Force of Nature",
        copy: "Grass fed, pasture raised meat from ranchers they know and trust, delivered nationwide and sold at over 5,000 retailers.",
        href: "https://forceofnature.com/pages/about-us",
        cta: "Visit Force of Nature",
        logo: { src: "/people/force-of-nature-logo.svg", width: 487, height: 311 },
        tagline: "Redefining our food system through meat you can trust.",
      },
    },
  ],
};

/** The Giving Back page (/giving-back): The Virgil Two Eagle burger and the ranchers it supports. */
export const givingBack = {
  hero: {
    eyebrow: "Giving Back",
    headline: ["A burger with", "roots in the land"],
    intro: "Supporting the Native ranchers bringing buffalo back to the land.",
    image: "/giving-back/hero.webp",
    imageMobile: "/giving-back/hero-mobile.webp",
    imageAlt: "Buffalo grazing in golden prairie grass at sunset, fading into a pencil sketch of a buffalo, a fence and wild grasses",
  },
  burger: {
    eyebrow: "The project",
    note: "The Virgil Two Eagle",
    headline: ["From your order", "to the ranch"],
    item: "The Virgil Two Eagle",
    price: "$20",
    copy: [
      "Our Giving Back project starts with one burger. The Virgil Two Eagle is a bison burger on a local sourdough bun, named for Lakota rancher Virgil Two Eagle, Sr.",
      "Proceeds go toward supporting Native buffalo ranchers, like Virgil on the Pine Ridge Indian Reservation in South Dakota and Lucille Contreras of the Texas Tribal Buffalo Project, who are bringing buffalo back to their homelands.",
    ],
    stat: { value: "100+", label: "buffalo in the care of the ranchers we support, across South Dakota and Texas" },
    cta: { label: "Learn about the project", href: "#the-ranchers" },
    image: "/giving-back/burger.webp",
    imageMobile: "/giving-back/burger-mobile.webp",
    imageAlt: "A bison burger on a glossy bun beside hand cut fries on parchment and a walnut board",
  },
  people: {
    eyebrow: "The ranchers",
    headline: "Meet the people behind the buffalo",
    intro: "Lakota and Lipan Apache ranchers caring for buffalo, the land and the next generation.",
    // `id` matches a profile in `ranchers`: the card uses its portrait, and Read more opens the full profile
    cards: [
      {
        id: "virgil",
        org: "Two Eagle Buffalo Ranch",
        blurb: "Lakota rancher caring for a 100% grass fed, grass finished herd on the Pine Ridge Indian Reservation.",
        stats: [{ value: "70+", label: "buffalo in his care" }, { value: "3,000", label: "acres on Pine Ridge" }],
      },
      {
        id: "lucille",
        org: "Texas Tribal Buffalo Project",
        blurb: "Lipan Apache rancher returning buffalo to her ancestral homeland in South Texas.",
        stats: [{ value: "30+", label: "buffalo in her care" }, { value: "2", label: "ranches in Texas" }],
      },
    ],
  },
};
