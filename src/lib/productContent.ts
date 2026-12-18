import type { ProductReviewsData } from "./judgeme.server";

export const SITE_URL = "https://kazevo.store";

export interface ProductPageContent {
  /** Route path, e.g. "/football-bag" */
  path: string;
  /** Shopify product handle */
  handle: string;
  /** Display name used in copy and structured data */
  name: string;
  /** Small pill above the H1 */
  eyebrow: string;
  /** H1 rendered as three coloured fragments */
  headline: [string, string, string];
  /** Paragraph under the H1 */
  intro: string;
  /** Four short checkmark bullets next to the buy button */
  bullets: string[];
  /** Benefit cards */
  benefits: Array<{ title: string; body: string }>;
  /** Section heading + subheading above the benefit cards */
  benefitsHeading: string;
  benefitsSub: string;
  /** Technical specs table rows */
  specs: Array<[string, string]>;
  faqs: Array<{ q: string; a: string }>;
  /** Closing CTA */
  ctaHeadline: string;
  ctaSub: string;
  /** Optional pre-order campaign settings */
  preorder?: {
    deadline: string;
    shipsBy: string;
    badgeText: string;
    closedMessage: string;
  };
  /** SEO */
  title: string;
  description: string;
  fallbackImage: string;
}

const CDN = "https://cdn.shopify.com/s/files/1/0744/5200/9121/files";

export const productPages = {
  "football-bag": {
    path: "/football-bag",
    handle: "欧美跨境女包晚宴包橄榄球造形趣味手提包聚会包单肩包批发",
    name: "kazevo Football-Shaped Hand Bag",
    eyebrow: "Party · Statement · Gift",
    headline: ["kazevo", "football-shaped", "hand bag"],
    intro:
      "An oval, football-silhouette handbag in printed PU — small enough for an evening out, loud enough to be the thing everyone asks about.",
    bullets: [
      "Playful oval football shape",
      "Printed PU shell, polyester lining",
      "Zip closure, structured body",
      "Five colourways",
    ],
    benefits: [
      {
        title: "A shape people notice",
        body: "The oval football silhouette reads as a design piece, not a novelty — structured, clean-stitched and photogenic from every angle.",
      },
      {
        title: "Printed PU, wipe-clean",
        body: "The PU shell holds its print and shrugs off spills, so a party bag still looks new the next weekend.",
      },
      {
        title: "Holds the essentials",
        body: "At 23 × 15 × 16 cm it swallows a phone, cardholder, keys, lipstick and a compact — the full going-out kit, nothing more.",
      },
      {
        title: "Firm body, zip-secure",
        body: "A hard-structured shell keeps the shape under a crowded table, and the full-length zip keeps everything where you left it.",
      },
      {
        title: "Hand or shoulder",
        body: "Carry it by hand for dinner, drop the strap for a bar or a game-day tailgate — one bag, two moods.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns if the colour isn't what you pictured.",
      },
    ],
    benefitsHeading: "The party bag that starts the conversation",
    benefitsSub:
      "Structured, printed and unapologetically fun — built for nights out, game days and gifting.",
    specs: [
      ["Material", "PU (polyurethane)"],
      ["Lining", "Polyester"],
      ["Shape", "Oval / football silhouette"],
      ["Closure", "Zipper"],
      ["Structure", "Hard, self-supporting body"],
      ["Dimensions", "23 × 15 × 16 cm (pink: 23 × 16 × 16 cm)"],
      ["Weight", "360 g"],
      ["Colours", "Brown, White, Black, Denim Blue, Pink"],
      ["Style", "Street / statement, printed"],
      ["Best for", "Evenings out, parties, game days, gifting"],
    ],
    faqs: [
      {
        q: "How much actually fits inside?",
        a: "A large phone, cardholder, keys, lipstick and a small compact sit comfortably. It's an evening bag, not a day bag.",
      },
      {
        q: "Is it real leather?",
        a: "No — it's a printed PU shell with a polyester lining, chosen so the football print stays sharp and wipes clean.",
      },
      {
        q: "Does it stand up on its own?",
        a: "Yes. The body is hard-structured, so it holds its oval shape on a table rather than slumping.",
      },
      {
        q: "How do I clean it?",
        a: "Wipe with a damp cloth and mild soap, then air dry. Avoid solvents, which can lift the print.",
      },
    ],
    ctaHeadline: "Make an entrance.",
    ctaSub: "Free worldwide shipping on every kazevo football-shaped hand bag.",
    title: "kazevo Football-Shaped Hand Bag | Statement Party Bag",
    description:
      "The kazevo Football-Shaped Hand Bag: printed PU oval party bag with polyester lining, zip closure and a structured 23 × 15 × 16 cm body. Five colourways, free worldwide shipping.",
    fallbackImage: `${CDN}/pomelli_photoshoot_image_1_1_0809_7.png?v=1786259368`,
  },

  "retro-leather-backpack": {
    path: "/retro-leather-backpack",
    handle: "跨境bags-2024新款时尚韩版简约双肩包-时尚休闲复古软皮背包",
    name: "kazevo Retro Soft Leather Backpack",
    eyebrow: "Commute · City · Travel",
    headline: ["kazevo", "retro soft", "leather backpack"],
    intro:
      "A soft-touch PU backpack with clean top-stitching and a breathable back panel — minimal enough for the office, warm enough for a weekend away.",
    bullets: [
      "Soft-touch PU, retro finish",
      "Breathable back panel",
      "Hidden zip pocket inside",
      "Only 390 g",
    ],
    benefits: [
      {
        title: "Soft leather look, light build",
        body: "Supple PU gives the depth of worn leather at 390 g, so nothing digs in on a long commute.",
      },
      {
        title: "Breathable against your back",
        body: "The ventilated back panel keeps air moving on warm platforms and packed trains.",
      },
      {
        title: "Organised, not fussy",
        body: "A zipped interior pocket for your passport and cards, a divider for a tablet, and a 3D outer pocket for the things you grab most.",
      },
      {
        title: "Clean top-stitched lines",
        body: "Visible saddle stitching along every seam — the detail that keeps a simple silhouette from looking plain.",
      },
      {
        title: "Zip-closed, medium structure",
        body: "A full zip main opening with a mid-firm body: it holds shape when empty, still packs down when full.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Quiet leather looks, everyday weight",
    benefitsSub: "Urban-simple styling with the pockets you actually use.",
    specs: [
      ["Material", "PU (soft-touch)"],
      ["Lining", "Polyester"],
      ["Weight", "390 g"],
      ["Closure", "Zipper"],
      ["Interior", "Zipped hidden pocket, divider layer"],
      ["Exterior", "3D structured outer pocket"],
      ["Back panel", "Breathable"],
      ["Structure", "Medium firmness"],
      ["Colours", "Light Brown, Dark Brown, Black"],
      ["Best for", "Commuting, city days, light travel"],
    ],
    faqs: [
      {
        q: "Will a laptop fit?",
        a: "A 13-inch laptop or tablet fits in the divider layer. For a 15-inch machine, look at the kazevo Functional School Backpack instead.",
      },
      {
        q: "Is the leather real?",
        a: "No — it's a soft-touch PU chosen for the retro finish, lower weight and easier care.",
      },
      {
        q: "Is it waterproof?",
        a: "The PU shell sheds light rain, but it isn't sealed. Wipe it dry after a downpour.",
      },
      {
        q: "How do I keep the finish?",
        a: "Wipe with a damp cloth, air dry away from direct heat, and avoid alcohol-based cleaners.",
      },
    ],
    ctaHeadline: "Simple lines. Soft finish.",
    ctaSub: "Free worldwide shipping on every kazevo Retro Soft Leather Backpack.",
    title: "kazevo Retro Soft Leather Backpack | 390g PU Commuter Pack",
    description:
      "The kazevo Retro Soft Leather Backpack: 390 g soft-touch PU commuter pack with breathable back panel, hidden zip pocket and 3D outer pocket. Three colours, free worldwide shipping.",
    fallbackImage: `${CDN}/O1CN01RnRmvE1DpsHqrxZ8V__2217508950266-0-cib.jpg?v=1786246992`,
  },

  "functional-school-backpack": {
    path: "/functional-school-backpack",
    handle: "unilulu户外机能风潮流徒步旅行背包多巴胺撞色轻量化运动双肩包",
    name: "kazevo Functional School Backpack",
    eyebrow: "School · Trail · Techwear",
    headline: ["kazevo", "functional", "school backpack"],
    intro:
      "A 130 g techwear pack in dopamine colour-blocks, with arc-shaped straps and two compartments — light enough to forget you're wearing it.",
    bullets: [
      "Just 130 g empty",
      "Arc-shaped shoulder straps",
      "Two-compartment layout",
      "Five colour-block combos",
    ],
    benefits: [
      {
        title: "Barely-there 130 g",
        body: "One of the lightest packs we carry: the weight you notice is the weight you packed, not the bag.",
      },
      {
        title: "Arc straps that follow you",
        body: "Curved shoulder straps sit along the shoulder line instead of cutting across it, spreading load on long walks.",
      },
      {
        title: "Two compartments, no digging",
        body: "Books and a jacket in the main space, small kit in the second layer — everything has a home.",
      },
      {
        title: "Colour-block that pops",
        body: "Five dopamine pairings — pink + green, khaki + blue, blue + green, purple + blue, purple + green.",
      },
      {
        title: "Polyester that takes a beating",
        body: "Tight-woven polyester with top-stitched seams handles lockers, trail dust and the bottom of a bus.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Techwear looks, feather weight",
    benefitsSub: "Built for the walk to school and the trail after it.",
    specs: [
      ["Material", "Polyester"],
      ["Lining", "Polyester"],
      ["Weight", "130 g"],
      ["Capacity", "Under 20 L"],
      ["Compartments", "2"],
      ["Carry system", "Arc-shaped shoulder straps"],
      ["Laptop", "Fits an 8-inch tablet"],
      ["Colours", "Pink + Green, Khaki + Blue, Blue + Green, Purple + Blue, Purple + Green"],
      ["Style", "Urban minimal / functional"],
      ["Best for", "School, day hikes, outdoor sport"],
    ],
    faqs: [
      {
        q: "How light is 130 g really?",
        a: "About the weight of a paperback. It's a lightweight day pack — for heavy textbook loads, the kazevo Large-Capacity styles are a better fit.",
      },
      {
        q: "Will a laptop fit?",
        a: "It's sized for tablets up to 8 inches plus books. A full-size laptop won't sit safely.",
      },
      {
        q: "Is it water resistant?",
        a: "The polyester shell sheds light drizzle. It isn't a sealed dry bag, so keep electronics in a pouch on wet days.",
      },
      {
        q: "Do the straps adjust?",
        a: "Yes — the arc straps adjust for both younger teens and adults.",
      },
    ],
    ctaHeadline: "Less bag. More day.",
    ctaSub: "Free worldwide shipping on every kazevo Functional School Backpack.",
    title: "kazevo Functional School Backpack | 130g Colour-Block Pack",
    description:
      "The kazevo Functional School Backpack: a 130 g polyester day pack with arc-shaped straps, two compartments and five dopamine colour-block combos. Free worldwide shipping.",
    fallbackImage: `${CDN}/pomelli_photoshoot_image_1_1_0809_17.png?v=1786259914`,
  },

  "jiumeiso-backpack": {
    path: "/jiumeiso-backpack",
    handle: "韩版ins小清新纯色背包大容量上课补习通勤女书包旅行轻便双肩包",
    name: "kazevo Jiumeiso Backpack",
    eyebrow: "Study · Commute · Travel",
    headline: ["kazevo", "Jiumeiso", "backpack"],
    intro:
      "A soft-toned nylon pack in five colours and two sizes — breathable, ultralight and built to carry a full study day without pulling on your shoulders.",
    bullets: [
      "Breathable ultralight nylon",
      "Two sizes: small and big",
      "Arc straps for load relief",
      "Five muted colourways",
    ],
    benefits: [
      {
        title: "Pick your size",
        body: "Small for class and errands, big for a full timetable plus a laptop sleeve, gym kit and lunch.",
      },
      {
        title: "Load taken off your shoulders",
        body: "Arc-shaped straps plus a load-relief build spread weight across the back instead of hanging off two points.",
      },
      {
        title: "Breathable nylon",
        body: "Light, airy nylon with a polyester lining — no sweat patch after a long walk between buildings.",
      },
      {
        title: "Calm colours that go with everything",
        body: "Yellow, cream, green, pink and black in soft, unsaturated tones — clean enough for a lecture hall or an office.",
      },
      {
        title: "Everyday capacity",
        body: "Room for A4 folders, a water bottle and a jacket, with stitched seams that hold the shape when it's full.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Quiet colour, serious capacity",
    benefitsSub: "The clean everyday pack for class, tutoring and the commute in between.",
    specs: [
      ["Material", "Nylon"],
      ["Lining", "Polyester"],
      ["Functions", "Breathable, ultralight, load-relieving"],
      ["Carry system", "Arc-shaped shoulder straps"],
      ["Sizes", "Small and Big"],
      ["Colours", "Yellow, Cream, Green, Pink, Black"],
      ["Pattern", "Letter print"],
      ["Style", "Street / minimal"],
      ["Best for", "School, tutoring, commuting, light travel"],
    ],
    faqs: [
      {
        q: "What's the difference between small and big?",
        a: "Small suits a tablet, notebooks and daily kit. Big adds room for a laptop, A4 folders and a change of clothes.",
      },
      {
        q: "Can it carry heavy textbooks?",
        a: "Yes — the arc straps and load-relief back are designed for full book loads. Pack heaviest items closest to your back.",
      },
      {
        q: "Is the fabric water resistant?",
        a: "Nylon sheds light rain well, but it isn't sealed. Use a cover in sustained downpours.",
      },
      {
        q: "How do I wash it?",
        a: "Hand wash with cool water and mild soap, then air dry. Skip the tumble dryer.",
      },
    ],
    ctaHeadline: "Carry the whole day.",
    ctaSub: "Free worldwide shipping on every kazevo Jiumeiso Backpack.",
    title: "kazevo Jiumeiso Backpack | Lightweight Nylon School Pack",
    description:
      "The kazevo Jiumeiso Backpack: breathable ultralight nylon in five muted colours and two sizes, with arc-shaped load-relief straps for school and commuting. Free worldwide shipping.",
    fallbackImage: `${CDN}/pomelli_photoshoot_image_1_1_0809_19.png?v=1786260691`,
  },

  "color-block-kids-backpack": {
    path: "/color-block-kids-backpack",
    handle: "2026新款儿童书包多巴胺撞色学院风小背包休闲双肩包幼儿园女孩背",
    name: "kazevo Color-Block Kids Backpack",
    eyebrow: "Ages 3–6 · Preschool",
    headline: ["kazevo", "color-block", "kids backpack"],
    intro:
      "A preppy little nylon pack in five dopamine colours, sized for preschool shoulders and built with load-relieving arc straps.",
    bullets: [
      "Sized for ages 3–6",
      "Load-relieving arc straps",
      "Light nylon shell",
      "Five bright colours",
    ],
    benefits: [
      {
        title: "Made small on purpose",
        body: "A compact body proportioned to a preschooler's back, so it doesn't swing at the hips or push them forward.",
      },
      {
        title: "Kinder on growing shoulders",
        body: "Arc-shaped, load-relieving straps spread the weight of a lunchbox and a change of clothes across the whole shoulder.",
      },
      {
        title: "Colours they'll actually pick",
        body: "Light pink, yellow, dark pink, brown and black — bright college-style colour-blocking that's easy to spot on a peg rail.",
      },
      {
        title: "Nylon that survives the playground",
        body: "Tight nylon with a polyester lining wipes clean after the sandpit, the paint table and the puddle on the way home.",
      },
      {
        title: "Simple for small hands",
        body: "Wide zip pulls and one main compartment mean they can open and close it themselves.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Their first proper backpack",
    benefitsSub: "Light, bright and sized for little shoulders — no hand-me-down bulk.",
    specs: [
      ["Material", "Nylon"],
      ["Lining", "Polyester"],
      ["Function", "Load-relieving"],
      ["Carry system", "Arc-shaped shoulder straps"],
      ["Age range", "Preschool / kindergarten (approx. 3–6)"],
      ["Colours", "Pink, Yellow, Dark Pink, Brown, Black"],
      ["Pattern", "Colour-block, college style"],
      ["Style", "Playful / preppy"],
      ["Best for", "Preschool, nursery, days out"],
    ],
    faqs: [
      {
        q: "What age is this for?",
        a: "It's proportioned for preschool and kindergarten — roughly ages 3 to 6. For primary school, look at the kazevo Ultra-Light Kids Backpack.",
      },
      {
        q: "Will A4 folders fit?",
        a: "No — this is a small preschool size for a lunchbox, a water bottle and spare clothes.",
      },
      {
        q: "Can it be washed?",
        a: "Wipe the nylon shell with a damp cloth and mild soap, then air dry. Avoid the washing machine.",
      },
      {
        q: "Are the straps adjustable?",
        a: "Yes, so the bag can be set high on the back and grow with them for a season or two.",
      },
    ],
    ctaHeadline: "Big colour. Little pack.",
    ctaSub: "Free worldwide shipping on every kazevo Color-Block Kids Backpack.",
    title: "kazevo Color-Block Kids Backpack | Preschool Nylon Pack",
    description:
      "The kazevo Color-Block Kids Backpack: a light nylon preschool pack with load-relieving arc straps in five dopamine colours, sized for ages 3–6. Free worldwide shipping.",
    fallbackImage: `${CDN}/O1CN01ikamVK1nqdHhPZfz1__2216563525141-0-cib.jpg?v=1786165347`,
  },

  "ultra-light-kids-backpack": {
    path: "/ultra-light-kids-backpack",
    handle: "书包女2025新款小学生减负1-3-6年级儿童可爱痛包学生超轻双肩包",
    name: "kazevo Ultra-Light Kids Backpack",
    eyebrow: "Grades 1–6 · Primary School",
    headline: ["kazevo", "ultra-light", "kids backpack"],
    intro:
      "A waterproof Oxford school pack built around one idea: take weight off a primary schooler's back. Arc straps, load relief and heart-print detailing.",
    bullets: [
      "Waterproof Oxford fabric",
      "Load-relieving arc straps",
      "Sized for grades 1–6",
      "Pink, Purple, Blue",
    ],
    benefits: [
      {
        title: "Built to reduce the load",
        body: "The whole pack is engineered around load relief — arc straps, a shaped back and a body that keeps books close to the spine.",
      },
      {
        title: "Waterproof Oxford shell",
        body: "Oxford fabric with a waterproof finish keeps homework dry through the walk home in the rain.",
      },
      {
        title: "Room for a full timetable",
        body: "A4 books, folders, a lunchbox and a bottle all fit without forcing the zip.",
      },
      {
        title: "Details they love",
        body: "Heart motifs and printed accents in pink, purple and blue — cute enough to want, plain enough to last a few years.",
      },
      {
        title: "Wipe-clean lining",
        body: "The polyester lining wipes out after a leaky bottle instead of soaking through to the books.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Lighter on their back, every school day",
    benefitsSub: "A waterproof primary-school pack that carries a full timetable without the strain.",
    specs: [
      ["Material", "Oxford fabric"],
      ["Lining", "Polyester"],
      ["Function", "Waterproof, load-relieving"],
      ["Carry system", "Arc-shaped shoulder straps"],
      ["Age range", "Primary school, grades 1–6"],
      ["Colours", "Pink, Purple, Blue"],
      ["Pattern", "Hearts, print accents, top-stitching"],
      ["Style", "Playful / cute"],
      ["Best for", "School days, tutoring, after-school clubs"],
    ],
    faqs: [
      {
        q: "Is it really waterproof?",
        a: "The Oxford shell has a waterproof finish that keeps rain off books on a normal walk home. Seams aren't sealed, so it isn't a dry bag.",
      },
      {
        q: "Will A4 folders fit?",
        a: "Yes — the main compartment takes A4 books and folders flat.",
      },
      {
        q: "What age is it for?",
        a: "Primary school, roughly grades 1 to 6. For preschool, the Color-Block Kids Backpack is a better size.",
      },
      {
        q: "How do I clean it?",
        a: "Wipe with a damp cloth and mild soap, then air dry. Avoid the machine so the waterproof finish lasts.",
      },
    ],
    ctaHeadline: "Take the weight off.",
    ctaSub: "Free worldwide shipping on every kazevo Ultra-Light Kids Backpack.",
    title: "kazevo Ultra-Light Kids Backpack | Waterproof School Bag",
    description:
      "The kazevo Ultra-Light Kids Backpack: waterproof Oxford school bag with load-relieving arc straps, sized for grades 1–6 in pink, purple and blue. Free worldwide shipping.",
    fallbackImage: `${CDN}/pomelli_photoshoot_image_1_1_0809_3.png?v=1786261212`,
  },

  "crossbody-waist-bag": {
    path: "/crossbody-waist-bag",
    handle: "超便宜爆款可爱斜挎腰包日系新款清新百搭小包包女森系少女化妆包",
    name: "kazevo Crossbody Waist Bag – Japanese Style",
    eyebrow: "Everyday · Festival · Travel",
    headline: ["kazevo", "crossbody", "waist bag"],
    intro:
      "A soft canvas dumpling-shaped bag you can wear crossbody or at the waist — pin-friendly, roomy for its size and impossible to overthink.",
    bullets: [
      "Soft canvas, PU lining",
      "Crossbody or waist carry",
      "Zip pocket inside",
      "Pin and badge friendly",
    ],
    benefits: [
      {
        title: "Two ways to wear it",
        body: "Sling it across the chest or cinch it at the waist — the single adjustable strap does both without a swap.",
      },
      {
        title: "Soft canvas that packs flat",
        body: "The soft body squashes into a suitcase and springs back, so it travels as a second bag without taking room.",
      },
      {
        title: "Make it yours",
        body: "The flat canvas face is built for pins, badges and patches — the base for an itabag or a festival build.",
      },
      {
        title: "Bigger than it looks",
        body: "The dumpling shape opens wide: phone, wallet, sunglasses, a compact and a small bottle of water all fit.",
      },
      {
        title: "Zip pocket inside",
        body: "An interior zipped layer keeps cards and keys separate from loose make-up.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Small bag, no compromises",
    benefitsSub: "Japanese-style canvas that works for errands, festivals and travel days.",
    specs: [
      ["Material", "Canvas"],
      ["Lining", "PU"],
      ["Shape", "Dumpling / rounded crossbody"],
      ["Closure", "Zipper"],
      ["Carry", "Crossbody or waist, single adjustable strap"],
      ["Interior", "Zipped divider pocket"],
      ["Exterior", "3D structured outer pocket"],
      ["Structure", "Soft"],
      ["Colours", "Yellow, Lime Green, Light Purple, Pink"],
      ["Best for", "Everyday carry, festivals, travel, make-up"],
    ],
    faqs: [
      {
        q: "Do the badges come with it?",
        a: "No — the bag ships plain so you can pin your own. The flat canvas face is made for it.",
      },
      {
        q: "Can I wear it as a belt bag?",
        a: "Yes. The strap adjusts short enough to sit at the waist and long enough for a crossbody drop.",
      },
      {
        q: "Will a large phone fit?",
        a: "Yes — a Pro Max-size phone fits easily alongside a wallet and keys.",
      },
      {
        q: "How do I clean canvas?",
        a: "Spot clean with mild soap and cool water, then air dry. Don't machine wash — the PU lining doesn't like it.",
      },
    ],
    ctaHeadline: "Grab it and go.",
    ctaSub: "Free worldwide shipping on every kazevo Crossbody Waist Bag.",
    title: "kazevo Crossbody Waist Bag | Japanese Style Canvas Bag",
    description:
      "The kazevo Crossbody Waist Bag: soft canvas dumpling bag with PU lining, zip pocket and crossbody or waist carry. Four colours, pin-friendly, free worldwide shipping.",
    fallbackImage: `${CDN}/pomelli_photoshoot_image_1_1_0809_27.png?v=1786261017`,
  },

  "football-fan-leather-crossbody": {
    path: "/football-fan-leather-crossbody",
    handle: "新款疯马皮橄榄球包男士复古斜挎小包真皮单肩包休闲牛皮胸包男包",
    name: "kazevo Football Fan Leather Crossbody Bag",
    eyebrow: "Leather · Retro · Everyday",
    headline: ["kazevo", "football fan", "leather crossbody"],
    intro:
      "A full-grain cowhide crossbody shaped like a football, finished in crazy-horse leather that darkens and patinas the more you carry it.",
    bullets: [
      "Full-grain cowhide, crazy-horse finish",
      "Riveted retro hardware",
      "31 × 14 × 13 cm, 450 g",
      "Ten leather colourways",
    ],
    benefits: [
      {
        title: "Real full-grain cowhide",
        body: "Top-layer hide, not split or bonded leather — it creases where you fold it and softens instead of cracking.",
      },
      {
        title: "Crazy-horse patina",
        body: "The waxed crazy-horse finish shifts tone with wear, so scuffs read as character rather than damage.",
      },
      {
        title: "Football silhouette, done seriously",
        body: "The oval game-day shape is cut in leather with clean panel seams and rivets — a fan piece you can wear to dinner.",
      },
      {
        title: "Light for leather",
        body: "450 g across a 31 × 14 × 13 cm body: phone, wallet, keys, cables and a compact camera without the shoulder ache.",
      },
      {
        title: "Crossbody or chest carry",
        body: "Wear it long across the body or shortened as a chest bag — the strap adjusts for either, hands free both ways.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Game-day shape. Heirloom leather.",
    benefitsSub: "Vintage-cut cowhide built to age well season after season.",
    specs: [
      ["Material", "Full-grain cowhide (crazy-horse finish)"],
      ["Lining", "Poly-cotton"],
      ["Dimensions", "31 × 14 × 13 cm"],
      ["Weight", "450 g"],
      ["Hardware", "Rivets, metal zip pulls"],
      ["Carry", "Adjustable crossbody / chest strap"],
      ["Style", "Retro Americana"],
      ["Colours", "Black, Elephant Grain, Vintage Brown, Vintage Brown Light, Light Grey, Grain Brown, Horse Brown, Mocha Brown, Brown, Amber Grain"],
      ["Best for", "Daily carry, game days, travel"],
    ],
    faqs: [
      {
        q: "Is this genuine leather?",
        a: "Yes — full-grain top-layer cowhide with a waxed crazy-horse finish, lined in poly-cotton.",
      },
      {
        q: "Will it hold a large phone?",
        a: "Comfortably. A Pro Max-sized phone, cardholder, keys and cables all fit with room to spare.",
      },
      {
        q: "Why do the colours look slightly different in photos?",
        a: "Crazy-horse leather takes dye unevenly by design, so every piece varies a little. That variation is the finish, not a flaw.",
      },
      {
        q: "How should I care for it?",
        a: "Wipe with a dry cloth and treat occasionally with leather balm. Scratches buff out with your thumb.",
      },
    ],
    ctaHeadline: "Carry the game.",
    ctaSub: "Free worldwide shipping on every kazevo Football Fan Leather Crossbody Bag.",
    title: "kazevo Football Fan Leather Crossbody Bag | Full-Grain Cowhide",
    description:
      "The kazevo Football Fan Leather Crossbody Bag: 450 g full-grain crazy-horse cowhide crossbody, 31 × 14 × 13 cm, riveted retro hardware and ten colourways. Free worldwide shipping.",
    fallbackImage: `${CDN}/O1CN01JZlbUz1J3DgHol7Eb__2257160972-0-cib.jpg?v=1786251892`,
  },

  "outdoor-hiking-backpack": {
    path: "/outdoor-hiking-backpack",
    handle: "unilulu轻便撞色户外徒步多巴胺登山双肩包2026新款出行休闲背包",
    name: "kazevo Outdoor Hiking Backpack",
    eyebrow: "Hiking · Camping · Cycling",
    headline: ["kazevo", "outdoor", "hiking backpack"],
    intro:
      "A colour-blocked nylon daypack built for trails, campsites and bike commutes — 500 g, under 20 litres, and shaped to sit still while you move.",
    bullets: [
      "Ripstop-feel nylon shell",
      "Curved ergonomic shoulder straps",
      "Under 20 L day capacity",
      "Three dopamine colourways",
    ],
    benefits: [
      {
        title: "Nylon that takes a beating",
        body: "The nylon shell shrugs off branch scrapes, granite and gravel far better than the polyester packs at this weight.",
      },
      {
        title: "Curved straps that follow you",
        body: "Contoured shoulder straps track the shape of your shoulders, so the load stays centred on a scramble instead of swinging.",
      },
      {
        title: "Day-hike sized",
        body: "Under 20 litres: water, a shell layer, snacks, a first-aid kit and a camera — everything a day out needs, nothing you'd regret carrying.",
      },
      {
        title: "500 g on your back",
        body: "Half a kilo empty means the pack disappears once it's loaded and you're an hour into the climb.",
      },
      {
        title: "Colour blocks you can spot",
        body: "Purple-pink, pink-green and coffee-khaki — high-contrast panels that read on a trail and in a group photo.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Light enough to forget. Tough enough to trust.",
    benefitsSub: "A dopamine-coloured daypack for hiking, camping and cycling.",
    specs: [
      ["Material", "Nylon"],
      ["Lining", "Polyester"],
      ["Capacity", "Under 20 L"],
      ["Weight", "500 g"],
      ["Harness", "Curved ergonomic shoulder straps"],
      ["Pattern", "Solid colour blocks"],
      ["Activities", "Hiking, camping, cycling"],
      ["Colours", "Purple with Pink, Pink with Green, Coffee Khaki"],
      ["Best for", "Day hikes, weekend camps, bike commutes"],
    ],
    faqs: [
      {
        q: "Is it big enough for an overnight trip?",
        a: "It's a sub-20 L daypack. Great for a full day out or a light overnight with compact gear, but not a multi-day load.",
      },
      {
        q: "Is it waterproof?",
        a: "The nylon shell sheds light rain and splash. For sustained downpours use a rain cover or a dry bag inside.",
      },
      {
        q: "Will it fit a laptop?",
        a: "A tablet or small 8-inch device fits. For a full laptop, look at the kazevo Functional School Backpack.",
      },
      {
        q: "How do I clean it?",
        a: "Hand wash with mild soap in cool water and air dry. Skip the machine and the tumble dryer.",
      },
    ],
    ctaHeadline: "Go further, carry less.",
    ctaSub: "Free worldwide shipping on every kazevo Outdoor Hiking Backpack.",
    title: "kazevo Outdoor Hiking Backpack | 500g Nylon Daypack",
    description:
      "The kazevo Outdoor Hiking Backpack: 500 g nylon daypack under 20 L with curved ergonomic straps, built for hiking, camping and cycling. Three colourways, free worldwide shipping.",
    fallbackImage: `${CDN}/pomelli_photoshoot_image_1_1_0810_29.png?v=1786337000`,
  },

  "mini-crossbody-bag": {
    path: "/mini-crossbody-bag",
    handle: "unilulu户外多巴胺单肩斜挎小方包露营徒步亲子小挎包轻量手机包",
    name: "kazevo Mini Crossbody Bag",
    eyebrow: "Phone · Trail · Everyday",
    headline: ["kazevo", "mini", "crossbody bag"],
    intro:
      "A 120 g square crossbody sized for a phone, a card and a key — the bag you take when you don't want to take a bag.",
    bullets: [
      "Just 120 g",
      "Dedicated phone and card pockets",
      "Single adjustable strap",
      "Four dopamine colours",
    ],
    benefits: [
      {
        title: "Barely there at 120 g",
        body: "Lighter than the phone inside it. You'll forget it's on until you reach for your card.",
      },
      {
        title: "Two pockets, zero rummaging",
        body: "A padded phone sleeve and a separate card pocket keep the two things you actually reach for apart.",
      },
      {
        title: "Small enough to say yes",
        body: "Camping, a festival, a school run, a walk with the kids — the horizontal square shape sits flat and never swings.",
      },
      {
        title: "Zip-closed and secure",
        body: "A full-length zip across the top keeps everything in when you crouch, climb or carry a toddler.",
      },
      {
        title: "Colours that pop",
        body: "Pink, yellow, blue and grey — bright enough to find in a tent, plain enough for the office run.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "The smallest bag you'll wear the most",
    benefitsSub: "Phone, card, key. Nothing else, nothing missing.",
    specs: [
      ["Material", "Polyester"],
      ["Lining", "Polyester"],
      ["Weight", "120 g"],
      ["Shape", "Horizontal square, small"],
      ["Closure", "Zipper"],
      ["Interior", "Phone pocket, card pocket"],
      ["Strap", "Single adjustable shoulder strap"],
      ["Colours", "Pink, Yellow, Blue, Grey"],
      ["Best for", "Walks, camping, travel days, kids' outings"],
    ],
    faqs: [
      {
        q: "Will a large phone fit?",
        a: "Yes — the phone pocket takes a Pro Max or Ultra-sized handset, plus a card and a key alongside it.",
      },
      {
        q: "Is the strap adjustable?",
        a: "It is. Wear it long across the body or shortened on the shoulder.",
      },
      {
        q: "Is it suitable for kids?",
        a: "It's a favourite for family hikes — light, simple to open, and small enough for a child to carry their own snack and card.",
      },
      {
        q: "How do I clean it?",
        a: "Spot clean with mild soap and a damp cloth, then air dry.",
      },
    ],
    ctaHeadline: "Travel light. Really light.",
    ctaSub: "Free worldwide shipping on every kazevo Mini Crossbody Bag.",
    title: "kazevo Mini Crossbody Bag | 120g Lightweight Phone Bag",
    description:
      "The kazevo Mini Crossbody Bag: a 120 g polyester crossbody with phone and card pockets, zip closure and an adjustable strap. Four colours, free worldwide shipping.",
    fallbackImage: `${CDN}/pomelli_photoshoot_image_1_1_0810_20.png?v=1786337184`,
  },
  "boge-wade-school-backpack": {
    path: "/boge-wade-school-backpack",
    handle: "unilulu户外日常通勤户外女生糖果配色书包旅行双肩包多巴胺背包",
    name: "kazevo Boge Wade School Backpack",
    eyebrow: "School · Commute · Everyday",
    headline: ["kazevo", "Boge Wade", "school backpack"],
    intro:
      "A 350 g nylon pack in a green-and-blue candy colourway — two compartments, curved straps and just enough room for a school day or a commute.",
    bullets: [
      "Light 350 g nylon build",
      "Two main compartments",
      "Curved ergonomic straps",
      "Fits an 8-inch tablet",
    ],
    benefits: [
      {
        title: "Light before you even pack it",
        body: "350 g of nylon means the bag itself never counts against what you're carrying — books, laptop sleeve, lunch, all of it.",
      },
      {
        title: "Curved straps that follow you",
        body: "Arc-shaped shoulder straps sit along the line of the shoulder instead of cutting across it, so a full pack stays comfortable on a long walk.",
      },
      {
        title: "Two compartments, no digging",
        body: "Keep books in the back and daily bits in the front — you stop unpacking the whole bag to find one thing.",
      },
      {
        title: "Candy colour-block",
        body: "A green and blue panel split that reads sporty in daylight and easy to spot in a pile of identical black bags.",
      },
      {
        title: "Nylon that shrugs things off",
        body: "Tight-woven nylon with a polyester lining takes chair scuffs, locker rails and damp mornings without looking tired.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "A school pack that behaves like a day pack",
    benefitsSub: "Light nylon, two compartments and colour you can actually find.",
    specs: [
      ["Material", "Nylon"],
      ["Lining", "Polyester"],
      ["Weight", "350 g"],
      ["Capacity", "Under 20 L"],
      ["Device", "Fits up to an 8-inch tablet"],
      ["Compartments", "2"],
      ["Straps", "Curved ergonomic shoulder straps"],
      ["Colour", "Green / Blue colour-block"],
      ["Best for", "School, commuting, casual travel"],
    ],
    faqs: [
      {
        q: "Will A4 folders fit?",
        a: "Yes — the main compartment takes A4 books and folders upright, with the front section left for smaller items.",
      },
      {
        q: "Does it hold a laptop?",
        a: "It's sized for tablets up to about 8 inches and slim documents rather than a full-size laptop.",
      },
      {
        q: "Is it water resistant?",
        a: "The nylon shell handles light rain and splashes. For a downpour, keep electronics in a pouch inside.",
      },
      {
        q: "How do I clean it?",
        a: "Wipe with a damp cloth and mild soap, then air dry away from direct heat.",
      },
    ],
    ctaHeadline: "Pack light. Show up bright.",
    ctaSub: "Free worldwide shipping on every kazevo Boge Wade School Backpack.",
    title: "kazevo Boge Wade School Backpack | 350g Nylon School Pack",
    description:
      "The kazevo Boge Wade School Backpack: a 350 g nylon pack under 20 L with two compartments, curved ergonomic straps and a green-blue colour-block finish. Free worldwide shipping.",
    fallbackImage: `${CDN}/9aWFPEhGfWP0FUAnUpqOZ.png?v=1786531527`,
  },

  "denim-water-bottle-bag": {
    path: "/denim-water-bottle-bag",
    handle: "unilulu插画师联名牛仔系列休闲户外山系可爱水杯包便携斜挎包",
    name: "kazevo Denim Water Bottle Bag",
    eyebrow: "Trail · Campus · Everyday",
    headline: ["kazevo", "denim", "water bottle bag"],
    intro:
      "A 200 g Oxford-fabric bottle sling from our illustrator collab — carries your drink and your phone, and nothing you didn't ask for.",
    bullets: [
      "Only 200 g",
      "Upright bottle-shaped body",
      "Dedicated phone slot",
      "Two illustrated denim prints",
    ],
    benefits: [
      {
        title: "Built around a bottle",
        body: "The upright square shape holds a standard bottle steady instead of letting it tip and swing while you walk.",
      },
      {
        title: "Phone stays separate",
        body: "An inner phone slot keeps your screen away from a cold, damp bottle — no more wiping condensation off your handset.",
      },
      {
        title: "Illustrator collab prints",
        body: "Denim Bichon and Denim Kitten are drawn artwork, not clip art — small enough to be charming, not costume.",
      },
      {
        title: "Oxford fabric, easy life",
        body: "Tough Oxford cloth with a polyester lining wipes clean after a picnic, a hike or a spill.",
      },
      {
        title: "Zip-closed and hands-free",
        body: "Full zip across the top and an adjustable crossbody strap: your hands stay free for trekking poles or a toddler.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "The smallest bag on the trail",
    benefitsSub: "Bottle, phone, card. That's the whole job — done in 200 g.",
    specs: [
      ["Material", "Oxford fabric"],
      ["Lining", "Polyester"],
      ["Weight", "200 g"],
      ["Shape", "Upright square / bottle sling"],
      ["Closure", "Zipper"],
      ["Interior", "Phone slot"],
      ["Carry", "Adjustable crossbody strap"],
      ["Colours", "Denim Bichon, Denim Kitten"],
      ["Best for", "Hiking, camping, campus, day trips"],
    ],
    faqs: [
      {
        q: "What size bottle fits?",
        a: "A standard 500–750 ml bottle sits upright with room to zip the top closed.",
      },
      {
        q: "Can I wear it as a shoulder bag?",
        a: "Yes — the strap adjusts from crossbody length to a shorter shoulder carry.",
      },
      {
        q: "Is the print printed or stitched?",
        a: "It's a printed illustrator design on denim-look Oxford fabric, finished with clean top-stitching.",
      },
      {
        q: "How do I clean it?",
        a: "Spot clean with mild soap and a damp cloth, then air dry.",
      },
    ],
    ctaHeadline: "Carry the water. Skip the bag.",
    ctaSub: "Free worldwide shipping on every kazevo Denim Water Bottle Bag.",
    title: "kazevo Denim Water Bottle Bag | 200g Bottle Sling",
    description:
      "The kazevo Denim Water Bottle Bag: a 200 g Oxford-fabric bottle sling with a phone slot, zip closure and illustrator-collab denim prints. Free worldwide shipping.",
    fallbackImage: `${CDN}/pomelli_photoshoot_image_1_1_0812_19.png?v=1786531330`,
  },

  "dopamine-chest-bag": {
    path: "/dopamine-chest-bag",
    handle: "unilulu休闲户外运动胸包多功能时尚潮流旅行登山包多巴胺斜挎包",
    name: "kazevo Dopamine Crossbody Chest Bag",
    eyebrow: "Trail · Travel · City",
    headline: ["kazevo", "dopamine", "crossbody chest bag"],
    intro:
      "A 200 g nylon chest bag with a phone pocket and a card pocket — worn high across the chest so nothing bounces while you move.",
    bullets: [
      "200 g nylon build",
      "Phone and card pockets",
      "Chest or crossbody carry",
      "Blue, white and black",
    ],
    benefits: [
      {
        title: "Sits still when you move",
        body: "Worn high on the chest, the strap keeps the bag locked against you — no swing on a run for the train or a scramble uphill.",
      },
      {
        title: "Two pockets, sorted",
        body: "A phone pocket and a separate card pocket mean the two things you reach for most never end up under everything else.",
      },
      {
        title: "Nylon that keeps its shape",
        body: "Tight nylon with a polyester lining stays neat instead of slumping once you take your phone out.",
      },
      {
        title: "Three quiet colours",
        body: "Blue, white and black — sporty enough for a trail, plain enough to wear to work over a jacket.",
      },
      {
        title: "One zip, done",
        body: "A single full-length zip opens the whole bag, so you can get in one-handed with the other on a rail or a pole.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Everything you need, nothing you don't",
    benefitsSub: "A 200 g chest bag for travel days, trails and the walk to work.",
    specs: [
      ["Material", "Nylon"],
      ["Lining", "Polyester"],
      ["Weight", "200 g"],
      ["Closure", "Zipper"],
      ["Interior", "Phone pocket, card pocket"],
      ["Carry", "Chest strap or crossbody"],
      ["Structure", "Medium — holds shape"],
      ["Colours", "Blue, White, Black"],
      ["Best for", "Hiking, travel, commuting, festivals"],
    ],
    faqs: [
      {
        q: "Will a large phone fit?",
        a: "Yes — a Pro Max or Ultra-sized handset sits in the phone pocket with cards and keys alongside.",
      },
      {
        q: "Can I wear it as a sling instead?",
        a: "You can. Lengthen the strap and it wears as a standard crossbody over one shoulder.",
      },
      {
        q: "Is it water resistant?",
        a: "The nylon shell handles light rain and splashes; it isn't fully waterproof.",
      },
      {
        q: "Does it fit over a jacket?",
        a: "Yes — the strap adjusts long enough to sit over a winter coat.",
      },
    ],
    ctaHeadline: "Hands free. Head up.",
    ctaSub: "Free worldwide shipping on every kazevo Dopamine Crossbody Chest Bag.",
    title: "kazevo Dopamine Crossbody Chest Bag | 200g Nylon Sling",
    description:
      "The kazevo Dopamine Crossbody Chest Bag: a 200 g nylon chest bag with phone and card pockets, zip closure and chest or crossbody carry. Free worldwide shipping.",
    fallbackImage: `${CDN}/pomelli_photoshoot_image_1_1_0812_5.png?v=1786530824`,
  },

  "large-capacity-backpack": {
    path: "/large-capacity-backpack",
    handle: "unilulu大容量通勤户外运动登山休闲双肩包简约时尚潮流山系背包",
    name: "kazevo Large-Capacity Backpack",
    eyebrow: "Commute · Outdoor · Travel",
    headline: ["kazevo", "large-capacity", "backpack"],
    intro:
      "A 280 g polyester pack with two compartments and curved straps — mountain-style looks, commuter-friendly weight, and a charm on the front.",
    bullets: [
      "Just 280 g",
      "Two roomy compartments",
      "Curved ergonomic straps",
      "Wisteria Purple or Beeswax Yellow",
    ],
    benefits: [
      {
        title: "Capacity without the bulk",
        body: "280 g of polyester carrying a full day's kit — the bag disappears and what's inside is all you feel.",
      },
      {
        title: "Two compartments that stay tidy",
        body: "Split your laptop sleeve and books from chargers, snacks and a jacket so nothing has to be unpacked to reach anything.",
      },
      {
        title: "Curved straps for long days",
        body: "Arc-shaped shoulder straps follow your shoulder line instead of cutting across it, which matters by hour three.",
      },
      {
        title: "Mountain-style, city-ready",
        body: "Clean top-stitched panels in Wisteria Purple or Beeswax Yellow: at home on a trail path and in an office lift.",
      },
      {
        title: "A charm on the front",
        body: "Each pack ships with a hanging pouch charm — colour sent at random, so yours is a small surprise.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Room for the day, weight of nothing",
    benefitsSub: "A 280 g two-compartment pack for commutes, hikes and weekends.",
    specs: [
      ["Material", "Polyester"],
      ["Lining", "Polyester"],
      ["Weight", "280 g"],
      ["Capacity", "Under 20 L"],
      ["Device", "Fits up to an 8-inch tablet"],
      ["Compartments", "2"],
      ["Straps", "Curved ergonomic shoulder straps"],
      ["Colours", "Wisteria Purple, Beeswax Yellow"],
      ["Extras", "Hanging pouch charm (colour sent at random)"],
      ["Best for", "Commuting, hiking, travel"],
    ],
    faqs: [
      {
        q: "How much does it actually hold?",
        a: "Under 20 L — a tablet, A4 books, a light jacket, a bottle and daily bits with room to spare.",
      },
      {
        q: "Can I choose the charm colour?",
        a: "No — the hanging pouch charm is sent at random, which is part of the fun.",
      },
      {
        q: "Is it water resistant?",
        a: "The polyester shell handles light rain and splashes; it isn't rated waterproof.",
      },
      {
        q: "Is it unisex?",
        a: "Yes. The strap range and neutral silhouette suit all frames.",
      },
    ],
    ctaHeadline: "More room. Less weight.",
    ctaSub: "Free worldwide shipping on every kazevo Large-Capacity Backpack.",
    title: "kazevo Large-Capacity Backpack | 280g Lightweight Daypack",
    description:
      "The kazevo Large-Capacity Backpack: a 280 g polyester pack under 20 L with two compartments, curved ergonomic straps and a free hanging charm. Free worldwide shipping.",
    fallbackImage: `${CDN}/pomelli_photoshoot_image_1_1_0812_26.png?v=1786530680`,
  },

  "insulated-drinks-tote": {
    path: "/insulated-drinks-tote",
    handle: "跨境户外露营收纳袋红酒袋大容量隔热便携野餐包条纹手提包",
    name: "Kazevo Insulated Storage Tote",
    eyebrow: "Beach · Club · Festival",
    headline: ["kazevo", "insulated", "drinks tote"],
    intro:
      "A 30 L insulated Oxford tote that keeps your own drinks cold for hours — pour, zip, carry. Folds flat when the night is over.",
    bullets: [
      "30 L insulated capacity",
      "Waterproof lined, leak-resistant",
      "Folds flat, only 460 g",
      "Striped black, red or blue",
    ],
    benefits: [
      {
        title: "Bring your own drinks",
        body: "30 litres swallows bottles, cans, mixers and ice in one trip — beach bar prices stay at the beach bar.",
      },
      {
        title: "Cold long after you arrive",
        body: "A thermal-foil insulated lining slows the melt, so what you poured in at home is still cold when the sun goes down.",
      },
      {
        title: "Pour straight in",
        body: "The waterproof lining takes loose ice, water and spills. Fill it, zip it, wipe it out afterwards — no soggy bag.",
      },
      {
        title: "Wine bottles stand upright",
        body: "42.5 cm of height means bottles travel standing rather than rolling around and clinking against each other.",
      },
      {
        title: "Folds flat for the way home",
        body: "460 g and fully collapsible — it packs down into a suitcase, a car boot or under a club table.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Your drinks, your prices, still cold",
    benefitsSub: "A 30 L insulated tote built for beach days, pool parties and pre-club rounds.",
    specs: [
      ["Material", "Oxford fabric"],
      ["Lining", "Insulated thermal foil, waterproof"],
      ["Capacity", "30 L"],
      ["Weight", "460 g"],
      ["Dimensions", "42.5 × 33 × 5 cm (folded)"],
      ["Closure", "Zipper"],
      ["Features", "Foldable, water-fill safe, portable handles"],
      ["Colours", "Black/White, Red/White, Blue/White stripe"],
      ["Best for", "Beach, club, picnics, camping, wine carry"],
    ],
    faqs: [
      {
        q: "How long does it keep drinks cold?",
        a: "With ice or frozen packs inside, expect several hours of cold — a full beach afternoon in most climates.",
      },
      {
        q: "Can I pour liquid or loose ice straight in?",
        a: "Yes. The lining is waterproof and the zip closes over it, so loose ice and melt water stay inside.",
      },
      {
        q: "How many bottles fit?",
        a: "Around 30 L — roughly six wine bottles standing upright, or a couple of dozen cans with ice.",
      },
      {
        q: "Is it easy to store?",
        a: "It folds flat to 42.5 × 33 × 5 cm and weighs 460 g, so it slides into a suitcase or under a car seat.",
      },
    ],
    ctaHeadline: "Pour it in. Keep it cold.",
    ctaSub: "Free worldwide shipping on every Kazevo Insulated Storage Tote.",
    title: "Kazevo Insulated Storage Tote | 30L Cooler Bag for Beach & Club",
    description:
      "The Kazevo Insulated Storage Tote: a 30 L waterproof-lined, foldable cooler bag that keeps your own drinks cold at the beach, the pool or the club. Free worldwide shipping.",
    fallbackImage: `${CDN}/O1CN01CkWpvJ2FhIMOS7XAA__2215487308911-0-cib.jpg?v=1786623555`,
  },

  "clear-pvc-backpack": {
    path: "/clear-pvc-backpack",
    handle: "透明pvc双肩背包学生时尚背包休闲大容量书包百搭防轻便清新甜美",
    name: "Kazevo Transparent PVC Backpack",
    eyebrow: "Stadium · Campus · Work",
    headline: ["kazevo", "transparent", "pvc backpack"],
    intro:
      "A see-through PVC backpack that walks straight through clear-bag security — stadiums, festivals, campus and warehouse checks — without emptying your pockets at the gate.",
    bullets: [
      "Clear PVC, security-check friendly",
      "Large main compartment",
      "Padded adjustable shoulder straps",
      "Four tinted colourways",
    ],
    benefits: [
      {
        title: "Straight through the gate",
        body: "Clear-bag policies at stadiums, arenas and festivals exist to speed up entry. A fully transparent pack means the guard sees everything at a glance and waves you through.",
      },
      {
        title: "Everyday capacity, not a novelty pouch",
        body: "This is a full-size backpack, not a token clear tote — books, a laptop sleeve, a hoodie and a water bottle all go in the main compartment.",
      },
      {
        title: "Padded straps, not plastic cord",
        body: "Wide padded adjustable straps spread the load across your shoulders, which is exactly what budget clear bags cut to hit their price.",
      },
      {
        title: "Nothing gets lost inside",
        body: "You can see the whole contents without unzipping — keys, cards and chargers stop disappearing into a dark bottom corner.",
      },
      {
        title: "Wipes clean in seconds",
        body: "Spilled drinks, sand and stadium floors wipe straight off PVC with a damp cloth. No fabric to stain, no smell to keep.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns if the tint isn't the one you pictured.",
      },
    ],
    benefitsHeading: "The clear bag that still works as a backpack",
    benefitsSub:
      "Built for stadium and campus clear-bag rules — with the straps, capacity and finish that budget PVC packs skip.",
    specs: [
      ["Material", "Transparent PVC, waterproof"],
      ["Style", "Twin-strap backpack"],
      ["Weight", "280 g empty"],
      ["Straps", "Padded, adjustable"],
      ["Closure", "Zip main compartment"],
      ["Colours", "Purple, Pink, Gray and Black transparent"],
      ["Best for", "Stadiums, festivals, campus, work security checks"],
    ],
    faqs: [
      {
        q: "Will it pass a stadium clear-bag policy?",
        a: "It is fully transparent PVC, which is what most clear-bag policies ask for. Venues differ on maximum size, so check your venue's published dimensions before game day.",
      },
      {
        q: "Does PVC crack over time?",
        a: "PVC stiffens in cold and softens in heat. Avoid folding it hard when cold, don't leave it packed flat in a hot car, and it will keep its shape season after season.",
      },
      {
        q: "Does it smell of plastic when it arrives?",
        a: "New PVC has a faint plastic smell from packaging. Unzip it and air it out for a day and it fades.",
      },
      {
        q: "How do I keep the zip running smoothly?",
        a: "Grit is the enemy of any zip on a beach or stadium bag. Rinse sand off the teeth and dry it before storing.",
      },
    ],
    ctaHeadline: "See-through. Walk straight in.",
    ctaSub: "Free worldwide shipping on every Kazevo Transparent PVC Backpack.",
    title: "Kazevo Transparent PVC Backpack | Clear Stadium & Campus Bag",
    description:
      "A clear PVC backpack built for stadium, festival and campus clear-bag policies: full-size main compartment, padded adjustable straps, four tinted colours. Free worldwide shipping.",
    fallbackImage: `${CDN}/O1CN012LSkPz1cMtcrSlZMv__3339923587-0-cib.jpg?v=1787145682`,
  },

  "garment-storage-bag": {
    path: "/garment-storage-bag",
    handle: "亚马逊热销旅行服装收纳袋无纺布服装袋防尘悬挂西装套礼服防尘罩",
    name: "Kazevo Garment Storage Bag",
    eyebrow: "Travel · Closet · Suits & Gowns",
    headline: ["kazevo", "garment", "storage bag"],
    intro:
      "A breathable non-woven garment bag that hangs a suit, coat or gown on its own hanger and keeps the dust off — in the wardrobe or in the back of the car.",
    bullets: [
      "Breathable non-woven fabric",
      "Hangs on your own hanger",
      "Two sizes: 110 × 60 cm and 152 × 60 cm",
      "Full-length zip closure",
    ],
    benefits: [
      {
        title: "Dust off, air in",
        body: "Non-woven fabric blocks dust and light while still letting the garment breathe — the reason tailors use fabric covers instead of sealed plastic.",
      },
      {
        title: "Two lengths, two jobs",
        body: "110 × 60 cm covers suits, jackets and shirts. 152 × 60 cm takes floor-length gowns, long coats and wedding dresses without the hem bunching.",
      },
      {
        title: "Straight onto your own hanger",
        body: "The hanger opening at the top means nothing gets re-folded. Slide it over what's already hanging and zip.",
      },
      {
        title: "Folds down to nothing",
        body: "Empty, it folds flat into a drawer or a suitcase pocket — take it with you and hang the suit the moment you check in.",
      },
      {
        title: "Honest about what it is",
        body: "This is a dust and dirt cover, not a waterproof case. It shields hanging clothes in a wardrobe or a car; it isn't built for a downpour or heavy shoes in the bottom.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Keep the suit sharp between wears",
    benefitsSub:
      "A breathable, hangable garment cover for wardrobe storage and travel — in a suit length and a gown length.",
    specs: [
      ["Material", "Non-woven fabric"],
      ["Sizes", "110 × 60 cm (200 g), 152 × 60 cm (250 g)"],
      ["Closure", "Full-length zip"],
      ["Opening", "Top hanger opening"],
      ["Protection", "Dust-proof, moisture-resistant and breathable (not waterproof)"],
      ["Best for", "Suits, formalwear, coats and gowns — wardrobe, travel, exhibitions and studio wardrobe"],
    ],
    faqs: [
      {
        q: "Which size do I need?",
        a: "110 × 60 cm fits suits, blazers, shirts and short coats. Choose 152 × 60 cm for gowns, wedding dresses and full-length coats.",
      },
      {
        q: "Is it waterproof?",
        a: "No. It is dust-proof and breathable. It protects hanging clothes from dust, light and dirt in a wardrobe or car, but it is not a rain cover.",
      },
      {
        q: "Can I store shoes in the bottom?",
        a: "We don't recommend it. Non-woven fabric is light by design; heavy items hanging in the base strain the seams. Keep it to garments.",
      },
      {
        q: "Will my clothes crease inside?",
        a: "No. The garment stays on its own hanger at full length, so it hangs exactly as it would in the wardrobe.",
      },
    ],
    ctaHeadline: "Hang it. Zip it. Forget about dust.",
    ctaSub: "Free worldwide shipping on every Kazevo Garment Storage Bag.",
    title: "Kazevo Garment Storage Bag | Breathable Suit & Dress Cover",
    description:
      "A breathable non-woven garment bag for suits, coats and gowns, in 110 × 60 cm and 152 × 60 cm. Dust-proof, hangs on your own hanger, folds flat for travel. Free worldwide shipping.",
    fallbackImage: `${CDN}/O1CN01XshwiA1fDgiVGNl9U__2605413973-0-cib.jpg?v=1787145244`,
  },

  "corduroy-tote-bag": {
    path: "/corduroy-tote-bag",
    handle: "飞泓跨境格子托特包高颜值大容量灯芯绒单肩包休闲旅行便携手提包",
    name: "Kazevo Plaid Corduroy Tote Bag",
    eyebrow: "Everyday · Campus · Weekend",
    headline: ["kazevo", "plaid corduroy", "tote bag"],
    intro:
      "A soft corduroy shoulder tote with real depth to it — laptop, notebook, lunch and a jumper — in ten prints that don't look like everyone else's canvas bag.",
    bullets: [
      "Soft corduroy outer, polyester lining",
      "Padded laptop slot inside",
      "Zip top with four interior pockets",
      "Ten prints and colourways",
    ],
    benefits: [
      {
        title: "Corduroy, not plain canvas",
        body: "The ribbed corduroy texture reads warmer and more considered than a flat cotton tote — it dresses up a plain outfit instead of just carrying things.",
      },
      {
        title: "A laptop slot, not just a hole",
        body: "There is a dedicated laptop compartment against the back panel, so your machine stops sliding around loose against your water bottle.",
      },
      {
        title: "Four pockets that end the rummage",
        body: "Inside: a laptop slot, a phone pocket, a hidden zip pocket and a zip divider pocket. Keys, cards and cable stay where you put them.",
      },
      {
        title: "Zips shut at the top",
        body: "A full zip closure across the opening — the thing most open-top totes skip — so nothing tips out on a bus seat or a bike.",
      },
      {
        title: "Ten ways to pick yours",
        body: "Black, beige, pink, blue, green, black and white, green and white, khaki plaid, strawberry and blue floral — plain or loud, your call.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns if the print isn't right in person.",
      },
    ],
    benefitsHeading: "The tote you'll actually reach for",
    benefitsSub:
      "Soft corduroy, a real laptop slot and four interior pockets — in ten prints from plain black to blue floral.",
    specs: [
      ["Material", "Corduroy outer, polyester lining"],
      ["Style", "Twin-strap shoulder tote, horizontal square shape"],
      ["Weight", "650 g empty"],
      ["Closure", "Zip top"],
      ["Inside", "Laptop slot, phone pocket, hidden zip pocket, zip divider pocket"],
      ["Capacity", "Large — laptop, notebook, bottle and layers"],
      ["Colours", "Black, Beige, Pink, Blue, Green, Black/White, Green/White, Khaki Plaid, Strawberry, Blue Floral"],
      ["Best for", "Campus, commuting, shopping, weekends, travel"],
    ],
    faqs: [
      {
        q: "Does a laptop fit?",
        a: "Yes — there is a dedicated laptop slot against the back panel sized for a standard 14–15\" machine, with room left for a notebook alongside.",
      },
      {
        q: "How do I clean corduroy?",
        a: "Spot-clean with a damp cloth and mild soap, then air-dry. Avoid a hot machine wash, which flattens the rib.",
      },
      {
        q: "Is it a shoulder bag or a hand carry?",
        a: "Both. The strap drop is long enough to sit on the shoulder over a coat, and short enough to carry in the hand.",
      },
      {
        q: "Are the plaid prints the same on every bag?",
        a: "Patterned fabric is cut from a roll, so the exact placement of the plaid or floral varies slightly bag to bag.",
      },
    ],
    ctaHeadline: "Soft corduroy. Serious capacity.",
    ctaSub: "Free worldwide shipping on every Kazevo Plaid Corduroy Tote Bag.",
    preorder: {
      deadline: "2026-09-30T23:59:59+07:00",
      shipsBy: "3 October 2026",
      badgeText: "Pre-order",
      closedMessage: "Pre-order ended",
    },
    title: "Kazevo Plaid Corduroy Tote Bag | Large-Capacity Shoulder Tote",
    description:
      "A soft corduroy shoulder tote with room for a laptop, notebook and layers, in ten prints from plain black to blue floral. Free worldwide shipping and 7-day returns.",
    fallbackImage: `${CDN}/O1CN019fAzI62Caw8q7BBEk__2217126688491-0-cib.jpg?v=1787145242`,
  },

  "canvas-tote-bag": {
    path: "/canvas-tote-bag",
    handle: "跨境帆布大容量托特包包女2024新款春季单肩斜挎手提包休闲通勤包",
    name: "Kazevo Large-Capacity Canvas Tote Bag",
    eyebrow: "Commute · Campus · Everyday",
    headline: ["kazevo", "large-capacity", "canvas tote"],
    intro:
      "A soft canvas shoulder tote with a magnetic snap top and a zip pocket inside — roomy enough for a real day, light enough to forget you're carrying it. Seven quiet colours that go with everything you own.",
    bullets: [
      "Canvas outer, polyester lining",
      "Magnetic snap closure",
      "Interior zip pocket",
      "Just 300 g empty",
    ],
    benefits: [
      {
        title: "Roomy for a real day",
        body: "A folder, a book, a water bottle, gym kit and the groceries you pick up on the way home — a mid-size tote sized for daily carry rather than a weekend away.",
      },
      {
        title: "Snaps shut, no zip to fight",
        body: "A magnetic snap at the top closes with one hand and keeps the opening from gaping — quicker than a zip when your arms are full.",
      },
      {
        title: "One pocket that matters",
        body: "An interior zip pocket keeps your phone, keys and cards off the bottom, so you're not digging through the whole bag at the ticket barrier.",
      },
      {
        title: "Canvas that takes a beating",
        body: "Canvas creases and softens instead of cracking, so the bag looks better after a year of use than it did in week one. Topstitched seams hold the shape.",
      },
      {
        title: "Colours that don't fight your outfit",
        body: "Cream, gray, black, pink, khaki, green and blue — neutral enough for an office, warm enough for a weekend.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere, with 7-day returns.",
      },
    ],
    benefitsHeading: "Big canvas, small effort",
    benefitsSub:
      "A soft 300 g canvas tote for commuting and campus — magnetic snap top, interior zip pocket, seven colours.",
    specs: [
      ["Material", "Canvas outer, polyester lining"],
      ["Style", "Single-strap shoulder tote, horizontal square shape"],
      ["Weight", "300 g empty"],
      ["Closure", "Magnetic snap"],
      ["Inside", "One interior zip pocket, inner patch pocket"],
      ["Size", "Mid-size — one size fits all"],
      ["Colours", "Cream, Gray, Black, Pink, Khaki, Green, Blue"],
      ["Best for", "Commuting, campus, shopping, travel"],
    ],
    faqs: [
      {
        q: "How is it carried?",
        a: "It has a single shoulder strap, so it sits on the shoulder or hangs in the hand. It isn't an adjustable crossbody — for hands-free carry over the body, look at our sling.",
      },
      {
        q: "Will a laptop fit?",
        a: "There is no padded laptop slot in this tote. A slim 13\" machine in its own sleeve will go in the main compartment; if you carry a laptop daily, the Plaid Corduroy Tote has a dedicated laptop pocket.",
      },
      {
        q: "How do I wash canvas?",
        a: "Spot-clean with mild soap and cold water, then air-dry out of direct sun. Skip the tumble dryer so the shape holds.",
      },
      {
        q: "Does the pale canvas mark easily?",
        a: "Cream and khaki show marks sooner than black or gray, but they spot-clean well. Pick a darker colour if it will live on train floors.",
      },
    ],
    ctaHeadline: "Everything you carry. One canvas tote.",
    ctaSub: "Free worldwide shipping on every Kazevo Large-Capacity Canvas Tote Bag.",
    title: "Kazevo Canvas Tote Bag | Soft 300 g Shoulder Tote",
    description:
      "A soft canvas shoulder tote for commuting and campus: magnetic snap top, interior zip pocket, 300 g, seven everyday colours. Free worldwide shipping and 7-day returns.",
    fallbackImage: `${CDN}/O1CN01uMiTJI1Bs2xD4cceP__0-0-cib.jpg?v=1787145239`,
  },
  "colour-block-waist-chest-bag": {
    path: "/colour-block-waist-chest-bag",
    handle: "kazevo-colour-block-lightweight-portable-waist-chest-bag",
    name: "Kazevo Colour-Block Lightweight Portable Waist Chest Bag",
    eyebrow: "Hands-free · Everyday · Travel",
    headline: ["kazevo", "colour-block", "waist chest bag"],
    intro:
      "A small half-moon bag in bold colour-block tones. Wear it across the body, on the chest or at the waist and keep your hands free.",
    bullets: [
      "Lightweight and portable",
      "Crossbody, chest or waist wear",
      "Zip-close front",
      "Three colourways",
    ],
    benefits: [
      {
        title: "Three ways to wear it",
        body: "Sling it across the body, pull it up onto the chest or clip it round the waist — one bag for the walk, the ride and the queue.",
      },
      {
        title: "Light enough to forget",
        body: "A lightweight, portable build that carries the essentials without weighing a shoulder down.",
      },
      {
        title: "Colour-block, kazevo style",
        body: "Contrast panels and cord details give a small bag a lot of personality.",
      },
      {
        title: "Zipped and secure",
        body: "Zip closures keep your phone, cards and keys where you put them.",
      },
      {
        title: "Pick your mood",
        body: "Obsidian Black for everything, Sky Blue for sunny days, Dusk Purple when you want to be seen.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere we deliver, backed by our 30-day return policy.",
      },
    ],
    benefitsHeading: "Small bag, loud colours",
    benefitsSub: "A lightweight colour-block bag you can wear three ways.",
    specs: [
      ["Style", "Half-moon waist / chest bag"],
      ["Carry", "Crossbody, chest or waist"],
      ["Closure", "Zip"],
      ["Colours", "Obsidian Black, Sky Blue, Dusk Purple"],
      ["Best for", "Everyday carry, travel, walks"],
      ["Shipping", "Free worldwide"],
    ],
    faqs: [
      {
        q: "How can I wear it?",
        a: "Three ways: across the body, on the chest or around the waist.",
      },
      {
        q: "Which colours does it come in?",
        a: "Obsidian Black, Sky Blue and Dusk Purple. Tap a colour on this page to see that exact bag.",
      },
      {
        q: "How long does delivery take?",
        a: "Orders are processed in 1–3 business days. Delivery is usually 7–12 business days to the United States, 8–15 to Canada and 10–20 to other international destinations. Shipping is free worldwide.",
      },
      {
        q: "Can I return it?",
        a: "Yes — we have a 30-day return policy. Email info@solarah.net to start a return; the full conditions are on our refund policy page.",
      },
    ],
    ctaHeadline: "Hands free. Colour on.",
    ctaSub: "Free worldwide shipping on every Kazevo Colour-Block Waist Chest Bag.",
    title: "Kazevo Colour-Block Waist Chest Bag | Lightweight Crossbody",
    description:
      "A lightweight colour-block bag worn crossbody, on the chest or at the waist. Three colourways: Obsidian Black, Sky Blue, Dusk Purple. Free worldwide shipping.",
    fallbackImage: `${CDN}/0001-2679041224071408090.png?v=1797339210&width=1200`,
  },

  "large-gym-travel-bag": {
    path: "/large-gym-travel-bag",
    handle: "kazevo-large-gym-luggage-travel-bag",
    name: "Kazevo Large Gym Luggage Travel Bag",
    eyebrow: "Gym · Weekend · Travel",
    headline: ["kazevo", "large gym", "travel bag"],
    intro:
      "A large, lightweight barrel bag for the gym and for trips away. Carry it on one shoulder or across the body.",
    bullets: [
      "Large capacity",
      "Lightweight design",
      "Shoulder or crossbody carry",
      "Five colourways",
    ],
    benefits: [
      {
        title: "Room for the whole kit",
        body: "A large main compartment sized for gym gear or a short trip's worth of clothes.",
      },
      {
        title: "Light before you pack it",
        body: "The lightweight build means the weight you carry is your stuff, not the bag.",
      },
      {
        title: "Two ways to carry",
        body: "Hang it from one shoulder or wear it across the body when your hands are full.",
      },
      {
        title: "Quick-reach front pocket",
        body: "A zipped pocket on the front keeps small things from sinking to the bottom.",
      },
      {
        title: "Five colours",
        body: "Yellow, Purple, Black, Blue and Green — soft tones that still stand out in a locker room.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere we deliver, backed by our 30-day return policy.",
      },
    ],
    benefitsHeading: "From the gym to the getaway",
    benefitsSub: "A large, lightweight bag that works for training days and travel days.",
    specs: [
      ["Style", "Barrel-shaped gym / travel bag"],
      ["Carry", "Single shoulder or crossbody"],
      ["Closure", "Zip"],
      ["Colours", "Yellow, Purple, Black, Blue, Green"],
      ["Best for", "Gym, weekends away, travel"],
      ["Shipping", "Free worldwide"],
    ],
    faqs: [
      {
        q: "How is it carried?",
        a: "On one shoulder or across the body.",
      },
      {
        q: "Which colours does it come in?",
        a: "Yellow, Purple, Black, Blue and Green. Tap a colour on this page to see that exact bag.",
      },
      {
        q: "How long does delivery take?",
        a: "Orders are processed in 1–3 business days. Delivery is usually 7–12 business days to the United States, 8–15 to Canada and 10–20 to other international destinations. Shipping is free worldwide.",
      },
      {
        q: "Can I return it?",
        a: "Yes — we have a 30-day return policy. Email info@solarah.net to start a return; the full conditions are on our refund policy page.",
      },
    ],
    ctaHeadline: "Pack big. Carry light.",
    ctaSub: "Free worldwide shipping on every Kazevo Large Gym Luggage Travel Bag.",
    title: "Kazevo Large Gym Travel Bag | Lightweight Shoulder Duffel",
    description:
      "A large, lightweight bag for the gym and travel, carried on the shoulder or crossbody. Five colourways. Free worldwide shipping.",
    fallbackImage: `${CDN}/0001-4892560441435842258.png?v=1797338699&width=1200`,
  },

  "foldable-dumpling-crossbody-bag": {
    path: "/foldable-dumpling-crossbody-bag",
    handle: "kazevo-foldable-dumpling-crossbody-bag",
    name: "Kazevo Foldable Dumpling Crossbody Bag",
    eyebrow: "Foldable · Playful · Everyday",
    headline: ["kazevo", "foldable dumpling", "crossbody bag"],
    intro:
      "A soft dumpling-shaped bag with a sporty look and an illustrated front pocket. It folds away when you don't need it and carries by hand, on the shoulder or across the body.",
    bullets: [
      "Folds away for storage",
      "Lightweight and portable",
      "Hand, shoulder or crossbody carry",
      "Four illustrated prints",
    ],
    benefits: [
      {
        title: "Folds down small",
        body: "The foldable design packs away flat, so it's easy to keep in a suitcase or a bigger bag as a spare.",
      },
      {
        title: "Three ways to carry",
        body: "Short handles for the hand, a long strap for the shoulder or across the body.",
      },
      {
        title: "Prints with a story",
        body: "Pink Pony, Green Wonderland, Pet House and Nara Deer — each with its own illustrated pocket and matching colour-block straps.",
      },
      {
        title: "Light and easy",
        body: "A lightweight, portable build for days when you're carrying it more than filling it.",
      },
      {
        title: "The dumpling shape",
        body: "A gathered top gives the soft, rounded silhouette that makes it look like nothing else on the street.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere we deliver, backed by our 30-day return policy.",
      },
    ],
    benefitsHeading: "Soft, sporty and a little bit silly",
    benefitsSub: "A foldable dumpling bag in four illustrated prints.",
    specs: [
      ["Style", "Foldable dumpling bag"],
      ["Carry", "Hand, shoulder or crossbody"],
      ["Storage", "Folds away when not in use"],
      ["Prints", "Pink Pony, Green Wonderland, Pet House, Nara Deer"],
      ["Best for", "Everyday carry, travel spare, outings"],
      ["Shipping", "Free worldwide"],
    ],
    faqs: [
      {
        q: "How can I carry it?",
        a: "By hand, on the shoulder or across the body.",
      },
      {
        q: "Does it really fold up?",
        a: "Yes — it has a foldable design, so it packs away when you're not using it.",
      },
      {
        q: "Which prints are there?",
        a: "Pink Pony, Green Wonderland, Pet House and Nara Deer. Tap a print on this page to see that exact bag.",
      },
      {
        q: "How long does delivery take?",
        a: "Orders are processed in 1–3 business days. Delivery is usually 7–12 business days to the United States, 8–15 to Canada and 10–20 to other international destinations. Shipping is free worldwide.",
      },
      {
        q: "Can I return it?",
        a: "Yes — we have a 30-day return policy. Email info@solarah.net to start a return; the full conditions are on our refund policy page.",
      },
    ],
    ctaHeadline: "Fold it. Sling it. Love it.",
    ctaSub: "Free worldwide shipping on every Kazevo Foldable Dumpling Crossbody Bag.",
    title: "Kazevo Foldable Dumpling Crossbody Bag | Four Prints",
    description:
      "A foldable dumpling-shaped bag with a sporty look, carried by hand, on the shoulder or crossbody. Four illustrated prints. Free worldwide shipping.",
    fallbackImage: `${CDN}/0001-5774140065726355881.png?v=1797336900&width=1200`,
  },

  "stylish-hiking-commuter-backpack": {
    path: "/stylish-hiking-commuter-backpack",
    handle: "kazevo-stylish-lightweight-hiking-commuter-backpack",
    name: "Kazevo Stylish Lightweight Hiking Commuter Backpack",
    eyebrow: "10L · Hike · Commute",
    headline: ["kazevo", "lightweight 10L", "commuter backpack"],
    intro:
      "A stylish, lightweight 10L backpack in warm colour-block tones — small enough for the daily commute, ready for a hike or a trip.",
    bullets: [
      "10L capacity",
      "Lightweight design",
      "For hiking, travel and commuting",
      "Four colourways",
    ],
    benefits: [
      {
        title: "10 litres, no more",
        body: "A compact 10L pack for the things you actually carry every day, without the bulk of a full-size backpack.",
      },
      {
        title: "Light on the shoulders",
        body: "A lightweight design that stays comfortable from the morning train to the afternoon trail.",
      },
      {
        title: "Trail look, city manners",
        body: "Colour-block panels and cord details borrow from hiking packs, in tones that still work with office clothes.",
      },
      {
        title: "Front pocket up top",
        body: "A zipped front pocket keeps the small things within reach.",
      },
      {
        title: "Four warm colourways",
        body: "Brown, Off-White, Almond Yellow and Brick Red.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere we deliver, backed by our 30-day return policy.",
      },
    ],
    benefitsHeading: "One small pack for weekdays and weekends",
    benefitsSub: "A lightweight 10L backpack for hiking, travel and the daily commute.",
    specs: [
      ["Style", "Colour-block daypack"],
      ["Capacity", "10L"],
      ["Closure", "Zip"],
      ["Colours", "Brown, Off-White, Almond Yellow, Brick Red"],
      ["Best for", "Hiking, travel, daily commuting"],
      ["Shipping", "Free worldwide"],
    ],
    faqs: [
      {
        q: "How big is it?",
        a: "It's a 10L backpack — a compact daypack rather than a full-size hiking pack.",
      },
      {
        q: "Which colours does it come in?",
        a: "Brown, Off-White, Almond Yellow and Brick Red, all in the 10L size. Tap a colour on this page to see that exact bag.",
      },
      {
        q: "How long does delivery take?",
        a: "Orders are processed in 1–3 business days. Delivery is usually 7–12 business days to the United States, 8–15 to Canada and 10–20 to other international destinations. Shipping is free worldwide.",
      },
      {
        q: "Can I return it?",
        a: "Yes — we have a 30-day return policy. Email info@solarah.net to start a return; the full conditions are on our refund policy page.",
      },
    ],
    ctaHeadline: "Small pack. Big days.",
    ctaSub: "Free worldwide shipping on every Kazevo Lightweight Hiking Commuter Backpack.",
    title: "Kazevo Lightweight 10L Hiking Commuter Backpack",
    description:
      "A stylish, lightweight 10L backpack for hiking, travel and commuting. Four colourways: Brown, Off-White, Almond Yellow, Brick Red. Free worldwide shipping.",
    fallbackImage: `${CDN}/0001-8747641722393050610.png?v=1797338108&width=1200`,
  },

  "small-underarm-shoulder-bag": {
    path: "/small-underarm-shoulder-bag",
    handle: "kazevo-small-underarm-shoulder-bag",
    name: "Kazevo Small Underarm Shoulder Bag",
    eyebrow: "Compact · Everyday · Evening",
    headline: ["kazevo", "small underarm", "shoulder bag"],
    intro:
      "A small, sleek underarm bag that also works on the shoulder or across the body — an everyday style that goes with almost anything.",
    bullets: [
      "Compact size",
      "Underarm, shoulder or crossbody wear",
      "Versatile everyday style",
      "Five colourways",
    ],
    benefits: [
      {
        title: "Tucks under the arm",
        body: "A compact shape that sits close to the body, out of the way and easy to keep an eye on.",
      },
      {
        title: "Three ways to wear it",
        body: "Under the arm, on the shoulder or across the body — change it with the outfit.",
      },
      {
        title: "Goes with everything",
        body: "A clean, versatile shape that works with jeans in the day and something smarter at night.",
      },
      {
        title: "Zip-top closure",
        body: "A zip along the top keeps your essentials inside.",
      },
      {
        title: "Five colours",
        body: "White, Pink, Green, Black and Silver.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere we deliver, backed by our 30-day return policy.",
      },
    ],
    benefitsHeading: "The little bag you'll reach for daily",
    benefitsSub: "A compact underarm bag that also wears on the shoulder or crossbody.",
    specs: [
      ["Style", "Small underarm bag"],
      ["Carry", "Underarm, shoulder or crossbody"],
      ["Closure", "Zip"],
      ["Colours", "White, Pink, Green, Black, Silver"],
      ["Best for", "Everyday wear, evenings out"],
      ["Shipping", "Free worldwide"],
    ],
    faqs: [
      {
        q: "How can I wear it?",
        a: "Under the arm, on the shoulder or across the body.",
      },
      {
        q: "Which colours does it come in?",
        a: "White, Pink, Green, Black and Silver. Tap a colour on this page to see that exact bag.",
      },
      {
        q: "How long does delivery take?",
        a: "Orders are processed in 1–3 business days. Delivery is usually 7–12 business days to the United States, 8–15 to Canada and 10–20 to other international destinations. Shipping is free worldwide.",
      },
      {
        q: "Can I return it?",
        a: "Yes — we have a 30-day return policy. Email info@solarah.net to start a return; the full conditions are on our refund policy page.",
      },
    ],
    ctaHeadline: "Small bag. Every day.",
    ctaSub: "Free worldwide shipping on every Kazevo Small Underarm Shoulder Bag.",
    title: "Kazevo Small Underarm Shoulder Bag | Five Colours",
    description:
      "A compact underarm bag that also wears on the shoulder or crossbody. Five colourways: White, Pink, Green, Black, Silver. Free worldwide shipping.",
    fallbackImage: `${CDN}/0001-7160122851157227823.png?v=1797337345&width=1200`,
  },

  "multifunction-trail-backpack": {
    path: "/multifunction-trail-backpack",
    handle: "kazevo-multifunction-colour-block-trail-backpack",
    name: "Kazevo Multifunction Colour-Block Trail Backpack",
    eyebrow: "Trail · Travel · Trips",
    headline: ["kazevo", "colour-block", "trail backpack"],
    intro:
      "A lightweight trail-style backpack in colour-block tones, made for hiking, travel and day trips.",
    bullets: [
      "Multifunction design",
      "Lightweight build",
      "For hiking, travel and trips",
      "Four colourways",
    ],
    benefits: [
      {
        title: "Trail style, everyday use",
        body: "Cord lacing down the sides and contrast panels give it the look of a proper trail pack.",
      },
      {
        title: "Light to carry",
        body: "A lightweight build keeps the pack itself out of the way on longer days.",
      },
      {
        title: "Made to multitask",
        body: "A multifunction design that moves from a hike to a city break to a day trip without changing bags.",
      },
      {
        title: "Front zip pocket",
        body: "A zipped pocket on the front for the things you want quickly.",
      },
      {
        title: "Four colourways",
        body: "Brown, Black, Light Grey and Purple — each with its own contrast accents.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere we deliver, backed by our 30-day return policy.",
      },
    ],
    benefitsHeading: "Colour for the trail",
    benefitsSub: "A lightweight, multifunction backpack for hiking, travel and trips.",
    specs: [
      ["Style", "Colour-block trail backpack"],
      ["Closure", "Zip"],
      ["Colours", "Brown, Black, Light Grey, Purple"],
      ["Best for", "Hiking, travel, day trips"],
      ["Shipping", "Free worldwide"],
    ],
    faqs: [
      {
        q: "What is it best for?",
        a: "Hiking, travel and day trips — it's a lightweight, multifunction pack.",
      },
      {
        q: "Which colours does it come in?",
        a: "Brown, Black, Light Grey and Purple. Tap a colour on this page to see that exact bag.",
      },
      {
        q: "How long does delivery take?",
        a: "Orders are processed in 1–3 business days. Delivery is usually 7–12 business days to the United States, 8–15 to Canada and 10–20 to other international destinations. Shipping is free worldwide.",
      },
      {
        q: "Can I return it?",
        a: "Yes — we have a 30-day return policy. Email info@solarah.net to start a return; the full conditions are on our refund policy page.",
      },
    ],
    ctaHeadline: "Go further. Go brighter.",
    ctaSub: "Free worldwide shipping on every Kazevo Multifunction Colour-Block Trail Backpack.",
    title: "Kazevo Colour-Block Trail Backpack | Lightweight Daypack",
    description:
      "A lightweight, multifunction trail-style backpack in colour-block tones for hiking, travel and trips. Four colourways. Free worldwide shipping.",
    fallbackImage: `${CDN}/0001-6093895640371756120.png?v=1797336271&width=1200`,
  },

  "bee-hiking-cycling-backpack": {
    path: "/bee-hiking-cycling-backpack",
    handle: "kazevo-lightweight-bee-hiking-cycling-backpack",
    name: "Kazevo Lightweight Bee Hiking Cycling Backpack",
    eyebrow: "Hike · Cycle · Gym",
    headline: ["kazevo", "lightweight bee", "cycling backpack"],
    intro:
      "A lightweight bee-design backpack in five bright colours, made for hiking and cycling — and just as happy at the gym or on a trip.",
    bullets: ["Bee-themed design", "Lightweight build", "For cycling, gym and travel", "Five colours"],
    benefits: [
      {
        title: "Built light",
        body: "A lightweight build that stays out of your way on the bike and on the trail.",
      },
      {
        title: "The bee design",
        body: "A slim, rounded shape in one bold colour — a pack that's easy to spot.",
      },
      {
        title: "Cord lacing up front",
        body: "Elastic cord across the front panel gives you somewhere to tuck a layer.",
      },
      {
        title: "Front zip pocket",
        body: "A zipped pocket on the front for the things you want quickly.",
      },
      {
        title: "Five colours",
        body: "Yellow, Purple, Green, Grey and Black.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere we deliver, backed by our 30-day return policy.",
      },
    ],
    benefitsHeading: "A small pack with a lot of buzz",
    benefitsSub: "A lightweight bee-design backpack for hiking, cycling, the gym and travel.",
    specs: [
      ["Style", "Bee-design hiking and cycling backpack"],
      ["Closure", "Zip"],
      ["Colours", "Yellow, Purple, Green, Grey, Black"],
      ["Best for", "Hiking, cycling, gym, travel"],
      ["Shipping", "Free worldwide"],
    ],
    faqs: [
      {
        q: "What is it best for?",
        a: "Hiking and cycling first — it's a lightweight pack that also suits the gym and travel.",
      },
      {
        q: "Which colours does it come in?",
        a: "Yellow, Purple, Green, Grey and Black. Tap a colour on this page to see that exact bag.",
      },
      {
        q: "How long does delivery take?",
        a: "Orders are processed in 1–3 business days. Delivery is usually 7–12 business days to the United States, 8–15 to Canada and 10–20 to other international destinations. Shipping is free worldwide.",
      },
      {
        q: "Can I return it?",
        a: "Yes — we have a 30-day return policy. Email info@solarah.net to start a return; the full conditions are on our refund policy page.",
      },
    ],
    ctaHeadline: "Light pack. Bright ride.",
    ctaSub: "Free worldwide shipping on every Kazevo Lightweight Bee Hiking Cycling Backpack.",
    title: "Kazevo Lightweight Bee Hiking & Cycling Backpack",
    description:
      "A lightweight bee-design backpack for hiking, cycling, the gym and travel. Five colours: Yellow, Purple, Green, Grey, Black. Free worldwide shipping.",
    fallbackImage: `${CDN}/0001-7224299460513553565.png?v=1797601788&width=1200`,
  },

  "colour-block-hiking-backpack": {
    path: "/colour-block-hiking-backpack",
    handle: "kazevo-colour-block-lightweight-hiking-backpack-2",
    name: "Kazevo Colour-Block Lightweight Hiking Backpack",
    eyebrow: "Hike · Mountain · Travel",
    headline: ["kazevo", "colour-block", "hiking backpack"],
    intro:
      "A lightweight colour-block backpack for hiking, mountain trips and travel, in three two-tone colourways.",
    bullets: ["Colour-block design", "Lightweight build", "Multi-functional use", "For hiking and travel"],
    benefits: [
      {
        title: "Two tones, one pack",
        body: "Each colourway pairs a deep main colour with a bright contrast panel.",
      },
      {
        title: "Light on the climb",
        body: "A lightweight build keeps the pack itself from adding to the load.",
      },
      {
        title: "Made to multitask",
        body: "Multi-functional by design — it moves from a hike to a mountain trip to a city break.",
      },
      {
        title: "Cord lacing up front",
        body: "Crossed elastic cord on the front panel holds a layer you've just taken off.",
      },
      {
        title: "Easy to keep clean",
        body: "Spot clean with a damp cloth.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere we deliver, backed by our 30-day return policy.",
      },
    ],
    benefitsHeading: "Colour that goes uphill",
    benefitsSub: "A lightweight, multi-functional backpack for hiking, mountain trips and travel.",
    specs: [
      ["Style", "Colour-block hiking backpack"],
      ["Closure", "Zip"],
      ["Colours", "Caramel Turmeric, Ink Black Moss Green, Misty Purple Deep Violet"],
      ["Best for", "Hiking, mountain trips, travel"],
      ["Care", "Spot clean with a damp cloth"],
      ["Shipping", "Free worldwide"],
    ],
    faqs: [
      {
        q: "What is it best for?",
        a: "Hiking, mountain trips and travel — it's a lightweight, multi-functional pack.",
      },
      {
        q: "Which colours does it come in?",
        a: "Caramel Turmeric, Ink Black Moss Green and Misty Purple Deep Violet. Tap a colour on this page to see that exact bag.",
      },
      {
        q: "How do I clean it?",
        a: "Spot clean with a damp cloth.",
      },
      {
        q: "How long does delivery take?",
        a: "Orders are processed in 1–3 business days. Delivery is usually 7–12 business days to the United States, 8–15 to Canada and 10–20 to other international destinations. Shipping is free worldwide.",
      },
      {
        q: "Can I return it?",
        a: "Yes — we have a 30-day return policy. Email info@solarah.net to start a return; the full conditions are on our refund policy page.",
      },
    ],
    ctaHeadline: "Two tones. One trail.",
    ctaSub: "Free worldwide shipping on every Kazevo Colour-Block Lightweight Hiking Backpack.",
    title: "Kazevo Colour-Block Lightweight Hiking Backpack",
    description:
      "A lightweight, multi-functional colour-block backpack for hiking, mountain trips and travel. Three two-tone colourways. Free worldwide shipping.",
    fallbackImage: `${CDN}/0001-5971172864971247256.png?v=1797601327&width=1200`,
  },

  "womens-lightweight-hiking-backpack": {
    path: "/womens-lightweight-hiking-backpack",
    handle: "kazevo-womens-lightweight-hiking-backpack",
    name: "Kazevo Women's Lightweight Hiking Backpack",
    eyebrow: "Hike · Travel · Commute",
    headline: ["kazevo", "women's lightweight", "hiking backpack"],
    intro:
      "A lightweight backpack for women in five soft colour-block tones — made for hiking and mountain trips, and easy to carry on a commute.",
    bullets: ["Lightweight build", "For hiking and mountain trips", "Works for travel and commuting", "Five colours"],
    benefits: [
      {
        title: "Light to carry",
        body: "A lightweight build for long days on your feet.",
      },
      {
        title: "Trail to train",
        body: "Made for hiking and mountain trips, and it works just as well for travel and commuting.",
      },
      {
        title: "Mesh front pocket",
        body: "A stretch-cord mesh pocket on the front for things you want to see and grab.",
      },
      {
        title: "Five soft colours",
        body: "Purple, Green, Blue, Khaki and Grey.",
      },
      {
        title: "Easy to keep clean",
        body: "Spot clean with a damp cloth.",
      },
      {
        title: "Free worldwide shipping",
        body: "Ships free anywhere we deliver, backed by our 30-day return policy.",
      },
    ],
    benefitsHeading: "Soft colours, proper pack",
    benefitsSub: "A lightweight women's backpack for hiking, travel and commuting.",
    specs: [
      ["Style", "Women's hiking backpack"],
      ["Closure", "Zip"],
      ["Colours", "Purple, Green, Blue, Khaki, Grey"],
      ["Best for", "Hiking, mountain trips, travel, commuting"],
      ["Care", "Spot clean with a damp cloth"],
      ["Shipping", "Free worldwide"],
    ],
    faqs: [
      {
        q: "What is it best for?",
        a: "Hiking and mountain trips, and it also works for travel and commuting.",
      },
      {
        q: "Which colours does it come in?",
        a: "Purple, Green, Blue, Khaki and Grey. Tap a colour on this page to see that exact bag.",
      },
      {
        q: "How do I clean it?",
        a: "Spot clean with a damp cloth.",
      },
      {
        q: "How long does delivery take?",
        a: "Orders are processed in 1–3 business days. Delivery is usually 7–12 business days to the United States, 8–15 to Canada and 10–20 to other international destinations. Shipping is free worldwide.",
      },
      {
        q: "Can I return it?",
        a: "Yes — we have a 30-day return policy. Email info@solarah.net to start a return; the full conditions are on our refund policy page.",
      },
    ],
    ctaHeadline: "Pack light. Go far.",
    ctaSub: "Free worldwide shipping on every Kazevo Women's Lightweight Hiking Backpack.",
    title: "Kazevo Women's Lightweight Hiking Backpack | Five Colours",
    description:
      "A lightweight women's backpack for hiking, mountain trips, travel and commuting. Five colours: Purple, Green, Blue, Khaki, Grey. Free worldwide shipping.",
    fallbackImage: `${CDN}/0001-5125622034712607327.png?v=1797600732&width=1200`,
  },
} satisfies Record<string, ProductPageContent>;

export type ProductPageKey = keyof typeof productPages;

/** Builds the head() payload for a product page route. */
export function buildProductHead(
  content: ProductPageContent,
  reviews: ProductReviewsData | undefined,
) {
  const url = `${SITE_URL}${content.path}`;

  const scripts: Array<{ type: string; children: string }> = [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    },
  ];

  const productLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: content.name,
    description: content.description,
    image: content.fallbackImage,
    brand: { "@type": "Brand", name: "kazevo by solarah" },
    url,
  };

  if (reviews && reviews.reviewCount > 0) {
    productLd["aggregateRating"] = {
      "@type": "AggregateRating",
      ratingValue: String(reviews.averageRating),
      reviewCount: String(reviews.reviewCount),
    };
  }

  scripts.push({ type: "application/ld+json", children: JSON.stringify(productLd) });

  return {
    meta: [
      { title: content.title },
      { name: "description", content: content.description },
      { property: "og:title", content: content.title },
      { property: "og:description", content: content.description },
      { property: "og:type", content: "product" },
      { property: "og:url", content: url },
      { property: "og:image", content: content.fallbackImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: content.fallbackImage },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts,
  };
}

/* ------------------------------------------------------------------ */
/* Cross-sell pairings: "one for him, one for her"                     */
/* ------------------------------------------------------------------ */

export interface CrossSellPair {
  /** Shopify handle of the partner product being offered */
  partnerHandle: string;
  /** Route path of the partner product page */
  partnerPath: string;
  /** Short display name for the partner */
  partnerName: string;
  /** Punchy headline for the offer card */
  headline: string;
  /** One line of persuasive copy */
  body: string;
  /** Button label */
  cta: string;
}

const FOOTBALL_BAG_HANDLE =
  "欧美跨境女包晚宴包橄榄球造形趣味手提包聚会包单肩包批发";
const FOOTBALL_CROSSBODY_HANDLE =
  "新款疯马皮橄榄球包男士复古斜挎小包真皮单肩包休闲牛皮胸包男包";

export const crossSellPairs: Record<string, CrossSellPair> = {
  [FOOTBALL_BAG_HANDLE]: {
    partnerHandle: FOOTBALL_CROSSBODY_HANDLE,
    partnerPath: "/football-fan-leather-crossbody",
    partnerName: "kazevo Football Fan Leather Crossbody Bag",
    headline: "Want to get one for your man?",
    body:
      "Same football spirit, made for him — full-grain crazy-horse leather that only looks better with every wear. Match your night-out bag with his everyday carry.",
    cta: "Add his to cart",
  },
  [FOOTBALL_CROSSBODY_HANDLE]: {
    partnerHandle: FOOTBALL_BAG_HANDLE,
    partnerPath: "/football-bag",
    partnerName: "kazevo Football-Shaped Hand Bag",
    headline: "Want to get one for your lady?",
    body:
      "The football hand bag is its perfect match — a playful, head-turning statement piece she'll actually use. One football for him, one for her.",
    cta: "Add hers to cart",
  },
};

export function getCrossSellFor(handles: string[]): CrossSellPair | null {
  for (const handle of handles) {
    const pair = crossSellPairs[handle];
    if (pair && !handles.includes(pair.partnerHandle)) return pair;
  }
  return null;
}

/** Shopify handles that are Chinese; every one has a dedicated English route. */
export const handleToPath: Record<string, string> = {
  ...Object.fromEntries(Object.values(productPages).map((p) => [p.handle, p.path])),
  "unilulu轻量户外徒步登山背包男女2026新款撞色多巴胺旅行双肩包": "/kazevo-mini",
  "彩色多巴胺户外运动包女大容量轻便休闲旅行书包防泼水登山双肩包": "/kazevo-outdoor",
  "篮球包篮球袋双肩单肩袋子排球足球背包网兜袋球网兜训练包收纳包": "/kazevo-sling",
};

/** Returns the pretty English URL for a Shopify handle, if one exists. */
export function getEnglishPath(handle: string): string | null {
  return handleToPath[handle] ?? null;
}

/* ------------------------------------------------------------------ */
/* Accessory add-ons: sold as upsells only, no dedicated pages         */
/* ------------------------------------------------------------------ */

export interface AccessoryUpsell {
  id: "pencil-case" | "thermos" | "bottle" | "tumbler";

  handle: string;
  name: string;
  pitch: string;
}

export const accessoryUpsells: AccessoryUpsell[] = [
  {
    id: "pencil-case",
    handle: "新款2026笔袋提手大容量多层高颜值ins风文具盒男孩女生款铅笔袋",
    name: "kazevo Multi-Layer Pencil Case",
    pitch: "Multi-layer case with a carry handle — pens, ruler and calculator, sorted.",
  },
  {
    id: "thermos",
    handle: "一键速开运动保温杯316不锈钢高颜值男女学生户外运动吸管保温杯",
    name: "kazevo One-Touch Sports Thermos",
    pitch: "316 stainless thermos with a one-touch lid — cold all day, hot all morning.",
  },
  {
    id: "bottle",
    handle: "新款潮男女超大容量塑料水杯太空杯便携学生提绳混批透明渐变吸管",
    name: "kazevo Gradient Water Bottle",
    pitch: "Large gradient bottle with a straw and carry cord — light enough to clip on.",
  },
  {
    id: "tumbler",
    handle: "跨境40oz二代大容量手柄车载冰霸杯304不锈钢保温杯汽车杯吸管杯",
    name: "40oz Insulated Tumbler with Handle",
    pitch: "40oz double-wall 304 stainless — 6–12 hours cold, straw lid, handle that fits the car holder.",
  },
];


/** Handles that must never appear as a browsable product (upsell only). */
export const accessoryHandles = accessoryUpsells.map((a) => a.handle);

export function isAccessoryHandle(handle: string): boolean {
  return accessoryHandles.includes(handle);
}

type AccessoryId = AccessoryUpsell["id"];

/**
 * Which accessories genuinely suit which bag. Order matters — the best match
 * is listed first. A product can have several; a product can have none.
 */
const accessoryMatchesByPath: Record<string, AccessoryId[]> = {
  // School and kids packs: stationery first, then something to drink from.
  "/functional-school-backpack": ["pencil-case", "thermos", "bottle"],
  "/jiumeiso-backpack": ["pencil-case", "bottle", "thermos"],
  "/color-block-kids-backpack": ["pencil-case", "bottle"],
  "/ultra-light-kids-backpack": ["pencil-case", "bottle"],
  "/boge-wade-school-backpack": ["pencil-case", "thermos", "bottle"],
  "/retro-leather-backpack": ["pencil-case", "bottle"],
  "/kazevo-mini": ["pencil-case", "bottle"],

  // Outdoor and commuter packs: hydration first.
  "/kazevo-outdoor": ["thermos", "tumbler", "bottle"],
  "/outdoor-hiking-backpack": ["thermos", "tumbler", "bottle"],
  "/large-capacity-backpack": ["thermos", "tumbler", "bottle"],
  "/kazevo-sling": ["thermos", "tumbler", "bottle"],

  // Bottle sling — the whole point is what goes in it.
  "/denim-water-bottle-bag": ["bottle", "thermos"],

  // Party cooler: a thermos rides along nicely, the plastic bottle doesn't.
  "/insulated-drinks-tote": ["thermos", "tumbler"],

  // Small bags: one light add-on only, nothing that outweighs the bag.
  "/dopamine-chest-bag": ["bottle"],
  "/crossbody-waist-bag": ["bottle"],
  "/mini-crossbody-bag": ["bottle"],

  // New trail / commuter packs and the gym bag: hydration first.
  "/stylish-hiking-commuter-backpack": ["thermos", "tumbler", "bottle"],
  "/multifunction-trail-backpack": ["thermos", "tumbler", "bottle"],
  "/large-gym-travel-bag": ["thermos", "tumbler", "bottle"],
  "/colour-block-waist-chest-bag": ["bottle"],
  "/foldable-dumpling-crossbody-bag": ["bottle"],
  "/bee-hiking-cycling-backpack": ["thermos", "tumbler", "bottle"],
  "/colour-block-hiking-backpack": ["thermos", "tumbler", "bottle"],
  "/womens-lightweight-hiking-backpack": ["thermos", "tumbler", "bottle"],
  "/small-underarm-shoulder-bag": [],

  // Fashion / match-day bags: no accessory pairs well, keep the page clean.
  "/football-bag": [],
  "/football-fan-leather-crossbody": [],
};

/** Sensible default when a handle isn't explicitly mapped. */
const defaultAccessoryIds: AccessoryId[] = ["thermos", "bottle", "tumbler"];


function accessoryIdsForHandle(handle: string): AccessoryId[] {
  const path = handleToPath[handle];
  if (path && path in accessoryMatchesByPath) return accessoryMatchesByPath[path]!;
  if (isAccessoryHandle(handle)) return [];
  return defaultAccessoryIds;
}

/**
 * Accessories worth offering alongside the given handles: the union of each
 * product's matches, in match order, minus anything already in the cart.
 */
export function getAccessoryUpsells(handles: string[]): AccessoryUpsell[] {
  const ids: AccessoryId[] = [];
  for (const handle of handles) {
    for (const id of accessoryIdsForHandle(handle)) {
      if (!ids.includes(id)) ids.push(id);
    }
  }
  return ids
    .map((id) => accessoryUpsells.find((a) => a.id === id)!)
    .filter((a) => !handles.includes(a.handle));
}
