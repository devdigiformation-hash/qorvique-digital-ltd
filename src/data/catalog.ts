export interface Category {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  featuredWide?: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  priceGbp: number;
  shortDesc: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  image: string;
  imageAlt: string;
  badge: string;
  featuredRank?: number;
  newestRank: number;
}

export const CATEGORIES: Category[] = [
  {
    id: "hk",
    slug: "home-kitchen",
    name: "Home & Kitchen",
    tagline: "Cooking, prep and pantry essentials",
    description:
      "Practical kitchenware, airtight pantry storage, prep tools and daily cooking staples curated for British kitchens.",
    image: "/images/categories/home-kitchen.webp",
    imageAlt: "Home & Kitchen department essentials on a bright worktop",
    featuredWide: true,
  },
  {
    id: "os",
    slug: "organisation-storage",
    name: "Organisation & Storage",
    tagline: "Boxes, bags and racks that tidy any space",
    description:
      "Stackable containers, woven shelf baskets, under-bed bags and hallway shoe racks built to bring calm order to every room.",
    image: "/images/categories/organisation-storage.webp",
    imageAlt: "Organisation & Storage department woven baskets and shelving",
  },
  {
    id: "hl",
    slug: "household-lifestyle",
    name: "Household & Lifestyle",
    tagline: "Cleaning and daily home care",
    description:
      "Dependable cleaning cloths, extendable floor mops, laundry baskets and sink-side accessories for effortless home upkeep.",
    image: "/images/categories/household-lifestyle.webp",
    imageAlt: "Household & Lifestyle soap dispensers and folded microfibre cloths",
  },
  {
    id: "go",
    slug: "garden-outdoor",
    name: "Garden & Outdoor",
    tagline: "Tools and touches for outdoor living",
    description:
      "Reliable British garden hand tools, watering cans, spray nozzles, outdoor planters and solar pathway lighting.",
    image: "/images/categories/garden-outdoor.webp",
    imageAlt: "Garden & Outdoor potting bench with terracotta pots, tools and watering can",
  },
  {
    id: "of",
    slug: "office-stationery",
    name: "Office & Stationery",
    tagline: "Notebooks, pens and desk order",
    description:
      "Hardcover notebooks, smooth everyday pens, desktop file racks and modular organisers designed for focused study and work.",
    image: "/images/categories/office-stationery.webp",
    imageAlt: "Office & Stationery oak desk with notebooks, pens and file organiser",
  },
  {
    id: "el",
    slug: "electronics-accessories",
    name: "Electronics & Accessories",
    tagline: "Cables, stands and everyday tech helpers",
    description:
      "Braided USB-C cables, foldable device stands, wireless peripherals, multi-port hubs and neat cable management solutions.",
    image: "/images/categories/electronics-accessories.webp",
    imageAlt: "Electronics & Accessories aluminium laptop stand and modern workspace setup",
  },
  {
    id: "pe",
    slug: "personal-everyday",
    name: "Personal & Everyday",
    tagline: "Bottles, bags and carry essentials",
    description:
      "Insulated flasks, compact travel umbrellas, durable canvas totes and structured pouches for UK commutes and weekends away.",
    image: "/images/categories/personal-everyday.webp",
    imageAlt: "Personal & Everyday insulated reusable water bottles",
  },
];

export const PRODUCTS: Product[] = [
  // ==================== HOME & KITCHEN (5) ====================
  {
    id: "hk1",
    slug: "airtight-food-storage-container-set",
    sku: "QVD-HK-001",
    title: "Airtight Food Storage Container Set",
    categorySlug: "home-kitchen",
    categoryName: "Home & Kitchen",
    priceGbp: 24.99,
    shortDesc:
      "Clear containers with sealing lids to keep pasta, grains and dry foods organised and visible in the pantry.",
    description:
      "Designed for uncluttered UK kitchen cupboards, this graduated container set keeps dry ingredients sealed against moisture while letting you check stock levels at a glance.",
    highlights: [
      "Silicone-rimmed airtight lids lock out pantry humidity",
      "Crystal-clear BPA-free bodies for instant ingredient checks",
      "Modular stackable footprints save cupboard depth",
      "Ideal for pasta, rice, flour, oats, coffee and pulses",
    ],
    specs: [
      { label: "Department", value: "Home & Kitchen" },
      { label: "Materials", value: "BPA-free food-grade polymer & silicone seal" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-hk-001.webp",
    imageAlt: "Airtight Food Storage Container Set on kitchen counter",
    badge: "Demo Preview",
    featuredRank: 1,
    newestRank: 35,
  },
  {
    id: "hk2",
    slug: "stainless-steel-cooking-utensil-set",
    sku: "QVD-HK-002",
    title: "Stainless Steel Cooking Utensil Set",
    categorySlug: "home-kitchen",
    categoryName: "Home & Kitchen",
    priceGbp: 22.5,
    shortDesc:
      "A core set of everyday cooking utensils in brushed stainless steel for prep, serving and stovetop cooking.",
    description:
      "Balanced stainless steel utensils with smooth ergonomic handles and hanging loops, built to withstand daily frying, sautéing, draining and serving.",
    highlights: [
      "Rust-resistant 304 stainless steel heads",
      "Includes slotted turner, ladle, solid spoon, skimmer and whisk",
      "Heat-resistant one-piece construction with hanging eyelets",
      "Dishwasher safe for quick evening clean-up",
    ],
    specs: [
      { label: "Department", value: "Home & Kitchen" },
      { label: "Materials", value: "Brushed stainless steel" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-hk-002.webp",
    imageAlt: "Stainless Steel Cooking Utensil Set",
    badge: "Demo Preview",
    newestRank: 34,
  },
  {
    id: "hk3",
    slug: "non-slip-chopping-board-set",
    sku: "QVD-HK-003",
    title: "Non-Slip Chopping Board Set",
    categorySlug: "home-kitchen",
    categoryName: "Home & Kitchen",
    priceGbp: 18.99,
    shortDesc:
      "A practical set of chopping boards for separating prep tasks, with grippy edges for steadier slicing.",
    description:
      "Colour-coded prep boards featuring perimeter juice grooves and non-slip corner grips so your worktop stays clean and steady during meal preparation.",
    highlights: [
      "Separate boards help keep vegetables, meat and bread distinct",
      "Textured rubberised edges reduce sliding on granite or laminate",
      "Deep perimeter channels catch fruit and roast juices",
      "Knife-friendly surface that resists deep scoring",
    ],
    specs: [
      { label: "Department", value: "Home & Kitchen" },
      { label: "Materials", value: "High-density PP with TPE grip trim" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-hk-003.webp",
    imageAlt: "Non-Slip Chopping Board Set on kitchen counter",
    badge: "Demo Preview",
    newestRank: 33,
  },
  {
    id: "hk4",
    slug: "lock-seal-glass-pantry-jars",
    sku: "QVD-HK-004",
    title: "Lock-Seal Glass Pantry Jars (Set of 2)",
    categorySlug: "home-kitchen",
    categoryName: "Home & Kitchen",
    priceGbp: 21.99,
    shortDesc:
      "Thick clip-top glass pantry canisters with stainless wire bails and silicone rings for dry staples.",
    description:
      "Clear borosilicate-feel bail-lid jars designed to keep fusilli, oats, coarse salt and coffee beans airtight while warming open kitchen shelves.",
    highlights: [
      "Stainless steel lever-lock bail keeps dry goods dry",
      "Replaceable food-grade silicone gasket ring seals out humidity",
      "Wide mouth accommodates scoops and measuring spoons easily",
      "Dishwasher safe glass jar body with removable gasket",
    ],
    specs: [
      { label: "Department", value: "Home & Kitchen" },
      { label: "Materials", value: "Clear sodalime glass, steel clasp & silicone gasket" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-hk-004.webp",
    imageAlt: "Clip-top Lock-Seal Glass Pantry Jars filled with pasta and oats on oak shelf",
    badge: "Demo Preview",
    newestRank: 32,
  },
  {
    id: "hk5",
    slug: "digital-kitchen-measuring-scale",
    sku: "QVD-HK-005",
    title: "Digital Kitchen Measuring Scale",
    categorySlug: "home-kitchen",
    categoryName: "Home & Kitchen",
    priceGbp: 16.5,
    shortDesc:
      "A slim stainless-top digital scale for weighing baking ingredients, coffee beans and portions accurately.",
    description:
      "Compact precision kitchen scale with a crisp backlit LCD readout, instant tare zeroing and seamless switching between grams, kilograms, ounces and millilitres.",
    highlights: [
      "High-precision 1 g increments up to 5 kg capacity",
      "Instant Tare button for weighing directly inside mixing bowls",
      "Brushed stainless platform wipes clean in seconds",
      "Slim profile tucks neatly beside cookbooks or in a drawer",
    ],
    specs: [
      { label: "Department", value: "Home & Kitchen" },
      { label: "Materials", value: "Stainless steel top & ABS housing" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-hk-005.webp",
    imageAlt: "Digital Kitchen Measuring Scale",
    badge: "Demo Preview",
    newestRank: 31,
  },

  // ==================== ORGANISATION & STORAGE (5) ====================
  {
    id: "os1",
    slug: "stackable-clear-storage-boxes",
    sku: "QVD-OS-001",
    title: "Stackable Clear Storage Boxes",
    categorySlug: "organisation-storage",
    categoryName: "Organisation & Storage",
    priceGbp: 26.99,
    shortDesc:
      "Transparent stackable boxes with snap-lock lids for wardrobes, utility cupboards and loft shelves.",
    description:
      "Cleanly proportioned storage totes that stack securely without bowing, allowing you to see seasonal clothing, cables or stationery without unstacking.",
    highlights: [
      "Clear sides remove guesswork when searching cupboards",
      "Recessed lids lock stacked boxes neatly in place",
      "Reinforced side latches keep dust and damp out",
      "Nestable when empty to save storage room",
    ],
    specs: [
      { label: "Department", value: "Organisation & Storage" },
      { label: "Materials", value: "Recyclable polypropylene" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-os-001.webp",
    imageAlt: "Stackable Clear Storage Boxes on closet shelf",
    badge: "Demo Preview",
    featuredRank: 2,
    newestRank: 30,
  },
  {
    id: "os2",
    slug: "woven-seagrass-shelf-baskets",
    sku: "QVD-OS-002",
    title: "Woven Seagrass Shelf Baskets",
    categorySlug: "organisation-storage",
    categoryName: "Organisation & Storage",
    priceGbp: 24.5,
    shortDesc:
      "Twin natural woven storage baskets with cut-out handles sized cleanly for wardrobe and alcove shelves.",
    description:
      "Hand-woven seagrass storage hampers that soften dark timber shelving while keeping knitwear, belts, pouches and everyday bits tidy.",
    highlights: [
      "Cut-out carry handles make pulling from high shelves effortless",
      "Natural woven fibre brings warmth to closets and hallways",
      "Structured base holds shape cleanly under daily weight",
      "Sized in pairs for balanced cupboard symmetry",
    ],
    specs: [
      { label: "Department", value: "Organisation & Storage" },
      { label: "Materials", value: "Natural woven seagrass over wire frame" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-os-002.webp",
    imageAlt: "Pair of Woven Seagrass Shelf Baskets arranged on timber shelf",
    badge: "Demo Preview",
    newestRank: 29,
  },
  {
    id: "os3",
    slug: "natural-pantry-utility-basket",
    sku: "QVD-OS-003",
    title: "Natural Pantry & Shelf Utility Basket",
    categorySlug: "organisation-storage",
    categoryName: "Organisation & Storage",
    priceGbp: 18.99,
    shortDesc:
      "Sturdy woven storage basket with raised loop handles for open kitchen shelves, bathrooms and consoles.",
    description:
      "Compact tactile storage caddy woven from thick natural reeds with high side walls to group packets, towels or desk supplies cleanly.",
    highlights: [
      "Raised braided ear handles for one-handed carry",
      "Tapered rectangular footprint fits 25 cm open shelves",
      "Soft natural finish protects lacquered oak surfaces",
      "Pairs seamlessly with glass jars and linen bins",
    ],
    specs: [
      { label: "Department", value: "Organisation & Storage" },
      { label: "Materials", value: "Woven natural reed & seagrass blend" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-os-003.webp",
    imageAlt: "Natural Pantry & Shelf Utility Basket on solid oak shelf",
    badge: "Demo Preview",
    newestRank: 28,
  },
  {
    id: "os4",
    slug: "wardrobe-hanging-organiser-set",
    sku: "QVD-OS-004",
    title: "Wardrobe Rail & Shelf Organiser Kit",
    categorySlug: "organisation-storage",
    categoryName: "Organisation & Storage",
    priceGbp: 22.0,
    shortDesc:
      "Coordinated wardrobe rails, wide-shoulder hangers and shelf cubbies that bring order to seasonal coats and knits.",
    description:
      "Tailored bedroom storage accessories designed to prevent shoulder dimples on wool jumpers while grouping handbags neatly on upper cubbies.",
    highlights: [
      "Contoured white hangers prevent stretching delicate knitwear",
      "Matching wireframe desk/shelf caddy for scarves or belts",
      "Bright neutral tones keep dim wardrobes easy to scan",
      "Modular layout scales cleanly across UK built-in cupboards",
    ],
    specs: [
      { label: "Department", value: "Organisation & Storage" },
      { label: "Materials", value: "Lacquered hardwood hangers & coated wire basket" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-os-004.webp",
    imageAlt: "Clean neutral Wardrobe Rail & Shelf Organiser Kit",
    badge: "Demo Preview",
    newestRank: 27,
  },
  {
    id: "os5",
    slug: "multi-tier-shoe-storage-rack",
    sku: "QVD-OS-005",
    title: "Multi-Tier Shoe Storage Rack",
    categorySlug: "organisation-storage",
    categoryName: "Organisation & Storage",
    priceGbp: 29.99,
    shortDesc:
      "A slim hallway shoe rack that keeps everyday trainers, boots and slippers tidy and off the floor.",
    description:
      "Powder-coated steel frame shoe organiser built for narrow British hallways and coat cupboards, offering open airflow and quick tool-light assembly.",
    highlights: [
      "Slim footprint fits neatly behind doors or narrow landings",
      "Elevated bottom tier keeps floor clear for vacuuming",
      "Powder-coated tubes resist scuffs from muddy soles",
      "Configurable tier spacing accommodates taller ankle boots",
    ],
    specs: [
      { label: "Department", value: "Organisation & Storage" },
      { label: "Materials", value: "Powder-coated steel & polymer connectors" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-os-005.webp",
    imageAlt: "Multi-Tier Shoe Storage Rack in entryway",
    badge: "Demo Preview",
    featuredRank: 8,
    newestRank: 26,
  },

  // ==================== HOUSEHOLD & LIFESTYLE (5) ====================
  {
    id: "hl1",
    slug: "microfibre-cleaning-cloth-set",
    sku: "QVD-HL-001",
    title: "Microfibre Cleaning Cloth Set",
    categorySlug: "household-lifestyle",
    categoryName: "Household & Lifestyle",
    priceGbp: 9.99,
    shortDesc:
      "A multipack of soft lint-free microfibre cloths for worktops, mirrors, taps and screens — machine washable.",
    description:
      "Dense microfibre weave lifts dust, fingerprints and grease using minimal spray, leaving stainless steel appliances, mirrors and glazed tiles streak-free.",
    highlights: [
      "Colour-coded pack separates kitchen, bathroom and glass use",
      "Lint-free ultra-fine fibres polish chrome and mirrors cleanly",
      "Overlocked edges withstand dozens of 40°C washes",
      "Generous 35 × 35 cm size handles big daily wipe-downs",
    ],
    specs: [
      { label: "Department", value: "Household & Lifestyle" },
      { label: "Materials", value: "80% polyester / 20% polyamide microfibre" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-hl-001.webp",
    imageAlt: "Microfibre Cleaning Cloth Set folded neatly",
    badge: "Demo Preview",
    newestRank: 25,
  },
  {
    id: "hl2",
    slug: "extendable-floor-mop",
    sku: "QVD-HL-002",
    title: "Extendable Floor Mop",
    categorySlug: "household-lifestyle",
    categoryName: "Household & Lifestyle",
    priceGbp: 23.99,
    shortDesc:
      "A 360° flat mop with a telescopic handle for tiles, LVT and engineered oak — reaches cleanly under sofas.",
    description:
      "Lightweight swivel-head floor mop featuring machine-washable microfibre pads and an ergonomic telescopic pole that adapts to your height.",
    highlights: [
      "Low-clearance 360° swivel head glides under beds and plinths",
      "Telescopic steel pole locks securely without twisting loose",
      "Includes washable microfibre pads suitable for damp or dry sweeps",
      "Integrated hanging loop fits neatly inside utility cupboards",
    ],
    specs: [
      { label: "Department", value: "Household & Lifestyle" },
      { label: "Materials", value: "Stainless steel handle, PP head & microfibre pad" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-hl-002.webp",
    imageAlt: "Extendable Floor Mop cleaning wooden floor",
    badge: "Demo Preview",
    featuredRank: 7,
    newestRank: 24,
  },
  {
    id: "hl3",
    slug: "collapsible-laundry-basket",
    sku: "QVD-HL-003",
    title: "Collapsible Laundry Basket",
    categorySlug: "household-lifestyle",
    categoryName: "Household & Lifestyle",
    priceGbp: 17.5,
    shortDesc:
      "Space-saving pop-down laundry hamper that tucks beside your washing machine when not loaded.",
    description:
      "Designed for compact UK flats and utility rooms, this flexible TPE-and-PP basket collapses to 7 cm flat while supporting full wet wash loads comfortably.",
    highlights: [
      "Folds down to under 8 cm to slide beside appliances",
      "Ergonomic wide-grip handles make stair carries steadier",
      "Ventilated side slots help prevent damp laundry odours",
      "Wipe-clean waterproof tub holds soaked hand-wash items",
    ],
    specs: [
      { label: "Department", value: "Household & Lifestyle" },
      { label: "Materials", value: "PP rim/base & flexible TPE fold walls" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-hl-003.webp",
    imageAlt: "Collapsible Laundry Basket in bright utility room",
    badge: "Demo Preview",
    newestRank: 23,
  },
  {
    id: "hl4",
    slug: "beechwood-scrub-brush-caddy",
    sku: "QVD-HL-004",
    title: "Beechwood Scrub Brush & Sink Set",
    categorySlug: "household-lifestyle",
    categoryName: "Household & Lifestyle",
    priceGbp: 14.49,
    shortDesc:
      "Natural stiff-bristle beechwood pot brush paired with refillable glass & ceramic sink dispensers.",
    description:
      "Plastic-light sink-side upkeep kit featuring a contoured beechwood scrubbing brush with leather hanging loop and calm neutral pump bottles.",
    highlights: [
      "Stiff tampico plant bristles tackle pans without scratching steel",
      "Oiled European beechwood handle ages gracefully in damp zones",
      "Includes matching bamboo tray to catch countertop moisture",
      "Refillable pumps swap effortlessly between washing-up liquid and hand soap",
    ],
    specs: [
      { label: "Department", value: "Household & Lifestyle" },
      { label: "Materials", value: "Beechwood, plant fibre bristles, bamboo & amber glass" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-hl-004.webp",
    imageAlt: "Beechwood Scrub Brush & Sink Set beside amber glass dispensers",
    badge: "Demo Preview",
    newestRank: 22,
  },
  {
    id: "hl5",
    slug: "bathroom-soap-dispenser-set",
    sku: "QVD-HL-005",
    title: "Bathroom Soap Dispenser Set",
    categorySlug: "household-lifestyle",
    categoryName: "Household & Lifestyle",
    priceGbp: 19.99,
    shortDesc:
      "Refillable matching dispensers with bamboo tray that keep hand wash and lotion tidy beside the basin.",
    description:
      "Calm minimalist refillable pump bottles paired with a moisture-sealed tray, replacing disposable plastic bottles on kitchen sinks and bathroom basins.",
    highlights: [
      "Refillable wide-neck bottles cut single-use soap plastic",
      "Smooth non-drip stainless pump mechanisms",
      "Coordinated tray collects drips and protects worktops",
      "Minimalist silhouette suits modern and period UK interiors",
    ],
    specs: [
      { label: "Department", value: "Household & Lifestyle" },
      { label: "Materials", value: "Thick amber glass / stoneware & bamboo tray" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-hl-005.webp",
    imageAlt: "Bathroom Soap Dispenser Set on sink counter",
    badge: "Demo Preview",
    newestRank: 21,
  },

  // ==================== GARDEN & OUTDOOR (5) ====================
  {
    id: "go1",
    slug: "garden-hand-tool-set",
    sku: "QVD-GO-001",
    title: "Garden Hand Tool Set",
    categorySlug: "garden-outdoor",
    categoryName: "Garden & Outdoor",
    priceGbp: 24.5,
    shortDesc:
      "Essential stainless-steel trowel, transplanter fork and cultivator built for British borders, raised beds and pots.",
    description:
      "Heavy-gauge stainless blades with smooth contoured ash wood handles that shrug off damp British clay soil and resist bending under tough roots.",
    highlights: [
      "Rust-resistant mirror-polished stainless heads shed damp soil",
      "Contoured ergonomic handles reduce wrist fatigue during potting",
      "Depth markings etched on transplanter blade for bulb planting",
      "Leather hanging loops for neat shed or garage storage",
    ],
    specs: [
      { label: "Department", value: "Garden & Outdoor" },
      { label: "Materials", value: "Stainless steel heads & turned hardwood handles" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-go-001.webp",
    imageAlt: "Garden Hand Tool Set on wooden potting bench",
    badge: "Demo Preview",
    newestRank: 20,
  },
  {
    id: "go2",
    slug: "watering-can",
    sku: "QVD-GO-002",
    title: "Long-Spout Garden Watering Can",
    categorySlug: "garden-outdoor",
    categoryName: "Garden & Outdoor",
    priceGbp: 18.99,
    shortDesc:
      "A balanced watering can for patio pots and flowerbeds, featuring a removable brass-style rose head.",
    description:
      "Easy-pour outdoor and greenhouse watering can engineered for balanced wrist weight when full, with a fine rose sprinkler for seedlings and a clean spout without it.",
    highlights: [
      "Removable fine-spray rose protects delicate seedlings",
      "Long curved spout reaches the back of deep patio planters",
      "Top folding handle and rear grip give controlled pouring",
      "Weather-resistant finish handles year-round garden storage",
    ],
    specs: [
      { label: "Department", value: "Garden & Outdoor" },
      { label: "Materials", value: "Powder-coated steel / UV-stabilised body" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-go-002.webp",
    imageAlt: "Classic green watering can beside potted plants",
    badge: "Demo Preview",
    newestRank: 19,
  },
  {
    id: "go3",
    slug: "terracotta-herb-patio-planters",
    sku: "QVD-GO-003",
    title: "Terracotta Herb & Patio Planters",
    categorySlug: "garden-outdoor",
    categoryName: "Garden & Outdoor",
    priceGbp: 19.99,
    shortDesc:
      "Breathable classic terracotta pots shaped for rosemary, thyme, bays and sunny courtyard windowsills.",
    description:
      "Traditional kiln-fired clay pots whose porous walls regulate root moisture naturally, keeping Mediterranean kitchen herbs healthy through UK summers.",
    highlights: [
      "Porous terracotta walls prevent root rot after heavy rain",
      "Base drainage hole lets excess rainwater escape cleanly",
      "Timeless English cottage silhouette suits stone steps and patios",
      "Ideal size for culinary rosemary, mint, sage or spring bulbs",
    ],
    specs: [
      { label: "Department", value: "Garden & Outdoor" },
      { label: "Materials", value: "Kiln-fired unglazed terracotta clay" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-go-003.webp",
    imageAlt: "Terracotta Herb & Patio Planters with fresh rosemary on garden bench",
    badge: "Demo Preview",
    newestRank: 18,
  },
  {
    id: "go4",
    slug: "solar-garden-path-lights",
    sku: "QVD-GO-004",
    title: "Solar Garden Path Lights",
    categorySlug: "garden-outdoor",
    categoryName: "Garden & Outdoor",
    priceGbp: 27.99,
    shortDesc:
      "Weatherproof solar stake lights that charge by day and softly illuminate garden paths and borders after dusk.",
    description:
      "Wire-free IP65 outdoor solar bollards that switch on automatically at twilight, casting warm architectural pools of light along gravel paths, lawns and steps.",
    highlights: [
      "Auto dusk-to-dawn sensor — zero mains wiring required",
      "IP65 weather sealing designed for British rain and frost",
      "Warm white 3000K LED glow creates inviting garden contrast",
      "Simple ground-stake assembly installs in minutes",
    ],
    specs: [
      { label: "Department", value: "Garden & Outdoor" },
      { label: "Materials", value: "Weather-sealed polycarbonate & stainless stake" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-go-004.webp",
    imageAlt: "Solar Garden Path Lights glowing beside herb planters",
    badge: "Demo Preview",
    featuredRank: 3,
    newestRank: 17,
  },
  {
    id: "go5",
    slug: "slate-square-patio-planters",
    sku: "QVD-GO-005",
    title: "Slate Square Patio Planters (Pair)",
    categorySlug: "garden-outdoor",
    categoryName: "Garden & Outdoor",
    priceGbp: 26.5,
    shortDesc:
      "Architectural dark stone-effect patio planters for basil, thyme, bay and doorstep evergreens.",
    description:
      "Clean matte charcoal-slate planters with subtle mineral veining, built to frame courtyards, balconies and kitchen garden potting benches.",
    highlights: [
      "Pre-drilled drainage bases prevent waterlogging in UK rain",
      "Frost- and UV-resistant mineral-composite walls",
      "Dark slate texture pairs naturally with oak decking and Cotswold stone",
      "Ideal compact square footprint for thyme, basil or mint",
    ],
    specs: [
      { label: "Department", value: "Garden & Outdoor" },
      { label: "Materials", value: "Matte mineral-composite slate blend" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-go-005.webp",
    imageAlt: "Pair of Slate Square Patio Planters planted with fresh herbs",
    badge: "Demo Preview",
    newestRank: 16,
  },

  // ==================== OFFICE & STATIONERY (5) ====================
  {
    id: "of1",
    slug: "a5-hardcover-notebook-set",
    sku: "QVD-OF-001",
    title: "A5 Hardcover Notebook Set",
    categorySlug: "office-stationery",
    categoryName: "Office & Stationery",
    priceGbp: 14.99,
    shortDesc:
      "Smart lay-flat A5 hardcover notebooks with thick fountain-friendly pages for meetings, study and notes.",
    description:
      "Thread-bound linen-textured notebooks featuring 100 gsm cream paper, ribbon bookmarks and an elastic closure strap for clean everyday note-taking.",
    highlights: [
      "100 gsm bleed-resistant pages handle rollerballs and fountain pens",
      "180° lay-flat stitched binding makes writing effortless",
      "Includes matching ribbon bookmark and rear pocket",
      "Compact A5 size fits laptop sleeves and everyday bags",
    ],
    specs: [
      { label: "Department", value: "Office & Stationery" },
      { label: "Materials", value: "Cloth-wrapped board & 100 gsm ivory paper" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-of-001.webp",
    imageAlt: "A5 Hardcover Notebook Set on oak desk",
    badge: "Demo Preview",
    featuredRank: 4,
    newestRank: 15,
  },
  {
    id: "of2",
    slug: "ballpoint-pen-multipack",
    sku: "QVD-OF-002",
    title: "Precision Ballpoint Pen Multipack",
    categorySlug: "office-stationery",
    categoryName: "Office & Stationery",
    priceGbp: 8.99,
    shortDesc:
      "Smooth quick-dry 0.7 mm black and blue ballpoint pens weighted for long writing sessions.",
    description:
      "Matte-barrel retractable ballpoint pens engineered with low-viscosity ink for crisp smudge-free writing across notebooks, planners and shipping labels.",
    highlights: [
      "Quick-drying ink avoids left-handed smudging",
      "Balanced soft-touch barrel with sturdy pocket clip",
      "Reliable 0.7 mm fine-medium nib glides without skipping",
      "Multipack keeps pens stocked at desks, bags and kitchen drawers",
    ],
    specs: [
      { label: "Department", value: "Office & Stationery" },
      { label: "Materials", value: "Matte polycarbonate barrel & steel clip" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-of-002.webp",
    imageAlt: "Precision Ballpoint Pen Multipack beside open notebook",
    badge: "Demo Preview",
    newestRank: 14,
  },
  {
    id: "of3",
    slug: "desktop-file-organiser",
    sku: "QVD-OF-003",
    title: "Desktop File Organiser",
    categorySlug: "office-stationery",
    categoryName: "Office & Stationery",
    priceGbp: 22.99,
    shortDesc:
      "An upright multi-section file holder keeping A4 folders, letters and notebooks neat and upright.",
    description:
      "Powder-coated mesh and solid steel vertical file sorter that saves desk surface area while keeping active client folders and post immediately visible.",
    highlights: [
      "Holds A4 ring binders, clipboards, post and laptops upright",
      "Non-slip silicone base pads protect wooden desks",
      "Open front geometry makes file retrieval fast",
      "Arrives ready for quick slide-lock assembly",
    ],
    specs: [
      { label: "Department", value: "Office & Stationery" },
      { label: "Materials", value: "Powder-coated steel & oak trim accent" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-of-003.webp",
    imageAlt: "Desktop File Organiser holding neat A4 folders",
    badge: "Demo Preview",
    newestRank: 13,
  },
  {
    id: "of4",
    slug: "sticky-note-page-marker-set",
    sku: "QVD-OF-004",
    title: "Sticky Note & Page Marker Set",
    categorySlug: "office-stationery",
    categoryName: "Office & Stationery",
    priceGbp: 7.49,
    shortDesc:
      "Assorted neutral and muted pastel sticky notes and index tabs for study textbooks and document review.",
    description:
      "Cleanly boxed sticky note kit combining square reminder pads, ruled to-do strips and translucent page flags that reposition cleanly without tearing paper.",
    highlights: [
      "Clean-release adhesive leaves zero sticky residue",
      "Muted palette keeps workspace notes legible and calm",
      "Includes narrow index flags for folders and reference books",
      "Compact desk tray keeps every size stacked neatly",
    ],
    specs: [
      { label: "Department", value: "Office & Stationery" },
      { label: "Materials", value: "FSC-certified matte paper & removable adhesive" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-of-004.webp",
    imageAlt: "Sticky Note & Page Marker Set on desk",
    badge: "Demo Preview",
    newestRank: 12,
  },
  {
    id: "of5",
    slug: "daily-notes-desk-pad-set",
    sku: "QVD-OF-005",
    title: "Daily Notes & Agenda Desk Pad Set",
    categorySlug: "office-stationery",
    categoryName: "Office & Stationery",
    priceGbp: 12.99,
    shortDesc:
      "Lined daily priority list and TODAY tear-off desk pads for clear task focus beside your keyboard.",
    description:
      "Structured 120 gsm matte desk pads printed in clean slate-and-amber tones so key daily priorities stay visible next to notebooks without screen fatigue.",
    highlights: [
      "Twin slim pads separate daily priorities from quick call notes",
      "Thick uncoated paper handles gel, rollerball and pencil cleanly",
      "Sturdy cardboard backing stays flat beside keyboards",
      "Generous 50 tear-off sheets per pad for two months of daily planning",
    ],
    specs: [
      { label: "Department", value: "Office & Stationery" },
      { label: "Materials", value: "FSC 120 gsm uncoated matte paper & board backing" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-of-005.webp",
    imageAlt: "Daily Notes & Agenda Desk Pad Set beside pencils on green mat",
    badge: "Demo Preview",
    newestRank: 11,
  },

  // ==================== ELECTRONICS & ACCESSORIES (5) ====================
  {
    id: "el1",
    slug: "ergonomic-laptop-riser-stand",
    sku: "QVD-EL-001",
    title: "Ergonomic Aluminium Laptop Stand",
    categorySlug: "electronics-accessories",
    categoryName: "Electronics & Accessories",
    priceGbp: 29.99,
    shortDesc:
      "Elevated anodised aluminium swivel laptop stand lifting screens to comfortable eye level for clean UK desks.",
    description:
      "Weighted machined-alloy desktop stand that raises 13-to-16-inch laptops to reduce neck strain while opening airflow beneath warm processors.",
    highlights: [
      "Solid anodised column keeps typing steady with minimal wobble",
      "Open aluminium deck dissipates heat naturally during video calls",
      "Soft non-slip silicone pads protect laptop bases from scuffs",
      "Generous clearance beneath for tucking keyboards away",
    ],
    specs: [
      { label: "Department", value: "Electronics & Accessories" },
      { label: "Materials", value: "Anodised aluminium alloy & silicone grip strips" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-el-001.webp",
    imageAlt: "Ergonomic Aluminium Laptop Stand elevating laptop on desk",
    badge: "Demo Preview",
    newestRank: 10,
  },
  {
    id: "el2",
    slug: "nano-usb-wireless-adapter",
    sku: "QVD-EL-002",
    title: "Low-Profile USB Nano Receiver & Hub",
    categorySlug: "electronics-accessories",
    categoryName: "Electronics & Accessories",
    priceGbp: 12.99,
    shortDesc:
      "Flush-fit USB-A peripheral receiver engineered to stay plugged inside slim ultrabooks during travel.",
    description:
      "Ultra-compact matte wireless dongle and companion port protector sized to sit flush against laptop ports inside protective carry sleeves.",
    highlights: [
      "Flush micro profile avoids snagging inside backpack sleeves",
      "Stable low-latency 2.4 GHz link for desk keyboards and mice",
      "Plug-and-play driverless support across Windows, macOS and Linux",
      "Reinforced housing withstands thousands of travel cycles",
    ],
    specs: [
      { label: "Department", value: "Electronics & Accessories" },
      { label: "Materials", value: "Matte polycarbonate & gold-plated USB-A contacts" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-el-002.webp",
    imageAlt: "Low-Profile USB Nano Receiver fitted neatly to side of laptop",
    badge: "Demo Preview",
    newestRank: 9,
  },
  {
    id: "el3",
    slug: "aluminium-laptop-desk-mat-kit",
    sku: "QVD-EL-003",
    title: "Laptop Desk Tray & Cork Mat Bundle",
    categorySlug: "electronics-accessories",
    categoryName: "Electronics & Accessories",
    priceGbp: 24.49,
    shortDesc:
      "Brushed alloy workspace pad paired with cork-trimmed notebook surfaces for clean laptop study setups.",
    description:
      "Thoughtfully proportioned desk surface kit separating daily notebooks from warm laptop vents on minimalist studio tables.",
    highlights: [
      "Smooth silver-finish desk base improves mouse sensor tracking",
      "Companion cork-toned desk rest frames notebooks neatly",
      "Slim portable profile wipes clean in seconds",
      "Ideal pairing with external wireless peripherals",
    ],
    specs: [
      { label: "Department", value: "Electronics & Accessories" },
      { label: "Materials", value: "Brushed alloy surface & natural cork accent" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-el-003.webp",
    imageAlt: "Laptop Desk Tray & Cork Mat Bundle beside notebook and Ultrabook",
    badge: "Demo Preview",
    newestRank: 8,
  },
  {
    id: "el4",
    slug: "wireless-mouse",
    sku: "QVD-EL-004",
    title: "Ergonomic Wireless Mouse",
    categorySlug: "electronics-accessories",
    categoryName: "Electronics & Accessories",
    priceGbp: 19.99,
    shortDesc:
      "Whisper-quiet sculpted wireless mouse with dual 2.4 GHz USB receiver and precision optical tracking.",
    description:
      "Slim matte wireless mouse designed for quiet open-plan offices and home studies, delivering smooth tracking on wood or desk mats without cable clutter.",
    highlights: [
      "Quiet soft-click switches reduce office distraction",
      "Plug-and-play USB nano receiver stores inside battery bay",
      "Adjustable DPI sensitivity for spreadsheets or design work",
      "Smart auto-sleep extends single AA/rechargeable battery life",
    ],
    specs: [
      { label: "Department", value: "Electronics & Accessories" },
      { label: "Materials", value: "Matte ABS body & metallic scroll wheel" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-el-004.webp",
    imageAlt: "Ergonomic Wireless Mouse on wooden desk",
    badge: "Demo Preview",
    featuredRank: 5,
    newestRank: 7,
  },
  {
    id: "el5",
    slug: "multi-port-usb-hub",
    sku: "QVD-EL-005",
    title: "Multi-Port USB-C Hub",
    categorySlug: "electronics-accessories",
    categoryName: "Electronics & Accessories",
    priceGbp: 28.99,
    shortDesc:
      "Compact 6-in-1 aluminium USB-C adapter adding HDMI 4K display output, USB-A ports, SD card reader and PD pass-through.",
    description:
      "Precision milled space-grey USB-C hub turning a single laptop port into a clean single-cable workstation for monitors, thumb drives and camera SD cards.",
    highlights: [
      "4K HDMI output mirrors or extends external monitors cleanly",
      "Two high-speed USB 3.0 ports for mouse, keyboard or flash drives",
      "Integrated SD & microSD slots for fast photo transfers",
      "USB-C Power Delivery pass-through keeps laptops topped up",
    ],
    specs: [
      { label: "Department", value: "Electronics & Accessories" },
      { label: "Materials", value: "Bead-blasted aluminium chassis" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-el-005.webp",
    imageAlt: "Multi-Port USB-C Hub connected beside laptop",
    badge: "Demo Preview",
    newestRank: 6,
  },

  // ==================== PERSONAL & EVERYDAY (5) ====================
  {
    id: "pe1",
    slug: "insulated-reusable-water-bottle",
    sku: "QVD-PE-001",
    title: "Insulated Reusable Water Bottle",
    categorySlug: "personal-everyday",
    categoryName: "Personal & Everyday",
    priceGbp: 18.0,
    shortDesc:
      "Double-walled vacuum insulated stainless bottle keeping drinks icy for 24 hours or piping hot for 12.",
    description:
      "Powder-coated 500 ml stainless steel flask with a leak-proof screw lid, sized cleanly for standard car cup holders, bike cages and backpack side pockets.",
    highlights: [
      "Double-wall vacuum insulation prevents exterior condensation",
      "18/8 food-grade stainless interior retains zero metallic aftertaste",
      "Leak-proof silicone-gasketed cap survives upside-down bags",
      "Durable matte powder coat resists chips and scratches",
    ],
    specs: [
      { label: "Department", value: "Personal & Everyday" },
      { label: "Materials", value: "18/8 stainless steel & BPA-free cap" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-pe-001.webp",
    imageAlt: "Insulated Reusable Water Bottle",
    badge: "Demo Preview",
    featuredRank: 6,
    newestRank: 5,
  },
  {
    id: "pe2",
    slug: "carabiner-hiking-water-flask",
    sku: "QVD-PE-002",
    title: "Carabiner Loop Outdoor Water Flask",
    categorySlug: "personal-everyday",
    categoryName: "Personal & Everyday",
    priceGbp: 15.99,
    shortDesc:
      "Lightweight 600 ml single-wall aluminium carry flask with clip-on D-ring carabiner for daypack loops.",
    description:
      "Brushed pearl-white trail bottle with a leak-proof screw top and steel carabiner clip, ready for coastal walks, park runs and gym lockers.",
    highlights: [
      "Integrated steel carabiner clips directly to rucksack daisy chains",
      "Light weight reduces daypack load on long UK trails",
      "Loop handle lid stays clean even with gloved hands",
      "BPA-free internal lining keeps water crisp without plasticky aftertaste",
    ],
    specs: [
      { label: "Department", value: "Personal & Everyday" },
      { label: "Materials", value: "Anodised aluminium body & steel carabiner clip" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-pe-002.webp",
    imageAlt: "Carabiner Loop Outdoor Water Flask with steel D-ring clip",
    badge: "Demo Preview",
    newestRank: 4,
  },
  {
    id: "pe3",
    slug: "everyday-canvas-tote-bag",
    sku: "QVD-PE-003",
    title: "Heavyweight Everyday Canvas Tote Bag",
    categorySlug: "personal-everyday",
    categoryName: "Personal & Everyday",
    priceGbp: 14.0,
    shortDesc:
      "Heavy 14 oz natural cotton canvas tote with wide shoulder straps and an internal zip pocket for keys and cards.",
    description:
      "Structured daily carryall made for market runs, laptops and weekend errands, featuring reinforced box-stitched handles and a wide flat bottom gusset.",
    highlights: [
      "Thick 14 oz unbleached cotton canvas stands upright while packing",
      "Internal zipped security pocket holds phone, Oyster card and keys",
      "Reinforced cross-stitched straps distribute heavy shopping loads",
      "Machine washable cold for effortless long-term reuse",
    ],
    specs: [
      { label: "Department", value: "Personal & Everyday" },
      { label: "Materials", value: "100% heavy 14 oz natural cotton canvas" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-pe-003.webp",
    imageAlt: "Heavyweight Everyday Canvas Tote Bag",
    badge: "Demo Preview",
    newestRank: 3,
  },
  {
    id: "pe4",
    slug: "travel-toiletry-organiser",
    sku: "QVD-PE-004",
    title: "Structured Travel Toiletry Organiser",
    categorySlug: "personal-everyday",
    categoryName: "Personal & Everyday",
    priceGbp: 17.99,
    shortDesc:
      "Water-resistant wash bag with elastic bottle loops, mesh zip pockets and wipe-clean lining for overnight trips.",
    description:
      "Compact carry-on friendly toiletry pouch opening wide flat on hotel counters so toothbrushes, skincare bottles and grooming tools stay upright and dry.",
    highlights: [
      "Upright bottle loops prevent shampoo spills inside luggage",
      "Water-repellent exterior and wipe-clean interior lining",
      "Stowable hook hangs neatly on bathroom rails or doors",
      "Mesh divider pockets keep small razors and plasters visible",
    ],
    specs: [
      { label: "Department", value: "Personal & Everyday" },
      { label: "Materials", value: "Water-resistant ripstop nylon & PEVA liner" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-pe-004.webp",
    imageAlt: "Structured Travel Toiletry Organiser",
    badge: "Demo Preview",
    newestRank: 2,
  },
  {
    id: "pe5",
    slug: "soft-touch-commuter-flask",
    sku: "QVD-PE-005",
    title: "Soft-Touch Matte Commuter Flask",
    categorySlug: "personal-everyday",
    categoryName: "Personal & Everyday",
    priceGbp: 19.5,
    shortDesc:
      "Blush-matte stainless steel flask with wide easy-grip shoulder profile for Pilates, studios and train desks.",
    description:
      "Tactile powder-coated thermal flask that slips comfortably inside handbags while maintaining cold water or hot herbal infusions throughout the day.",
    highlights: [
      "Velvet matte coat stays slip-resistant with damp gym hands",
      "Brushed stainless twist cap forms an airtight silicone seal",
      "Slim silhouette fits train fold-down cup trays",
      "Double-wall body eliminates table condensation rings",
    ],
    specs: [
      { label: "Department", value: "Personal & Everyday" },
      { label: "Materials", value: "18/8 stainless steel & brushed screw cap" },
      { label: "Delivery", value: "Standard & Express UK options at launch" },
      { label: "Catalogue Status", value: "Demonstration preview (guide GBP price)" },
    ],
    image: "/images/products/qvd-pe-005.webp",
    imageAlt: "Soft-Touch Matte Commuter Flask held after workout",
    badge: "Demo Preview",
    newestRank: 1,
  },
];

export type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc" | "name-desc" | "newest";

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => typeof p.featuredRank === "number").sort(
    (a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99)
  );
}

export function getRelatedProducts(product: Product, count = 3): Product[] {
  return PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, count);
}

export function filterAndSortProducts(options: {
  products?: Product[];
  categorySlug?: string;
  query?: string;
  sort?: SortOption;
}): Product[] {
  const { products = PRODUCTS, categorySlug = "all", query = "", sort = "featured" } = options;
  const q = query.trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (categorySlug && categorySlug !== "all" && p.categorySlug !== categorySlug) {
      return false;
    }
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q)
    );
  });

  const sorted = [...filtered];
  switch (sort) {
    case "price-asc":
      sorted.sort((a, b) => a.priceGbp - b.priceGbp);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.priceGbp - a.priceGbp);
      break;
    case "name-asc":
      sorted.sort((a, b) => a.title.localeCompare(b.title, "en-GB"));
      break;
    case "name-desc":
      sorted.sort((a, b) => b.title.localeCompare(a.title, "en-GB"));
      break;
    case "newest":
      sorted.sort((a, b) => a.newestRank - b.newestRank);
      break;
    case "featured":
    default:
      sorted.sort((a, b) => {
        const ra = a.featuredRank ?? 999;
        const rb = b.featuredRank ?? 999;
        if (ra !== rb) return ra - rb;
        return a.newestRank - b.newestRank;
      });
      break;
  }
  return sorted;
}
