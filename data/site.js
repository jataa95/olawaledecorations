// Business details used across the site.
// Anything set to null is not shown yet. Fill it in when the details arrive.
export const site = {
  name: "Olawale Decorations Ltd.",
  shortName: "Olawale Decorations",
  tagline: "Interior & Exterior Designing",
  rcNumber: "2012982",
  city: "Lagos, Nigeria",
  address: null, // full street address from the business card
  hours: null, // e.g. "Mon–Sat 9:00–18:00"
  phone: "0706 809 8490",
  phoneHref: "tel:+2347068098490",
  whatsapp: "2347068098490", // digits only, international format
  email: null,
  socials: {
    tiktok: "https://www.tiktok.com/@olawale_konceptz",
    instagram: null,
    facebook: null,
  },
};

// Main navigation (menu card and footer).
export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const philosophy = [
  {
    no: "01",
    title: "Beyond the brief.",
    text: "You tell us what you want. We listen for what you haven't said yet: how the room is used, where the light falls, how it should feel at night. Then we design for all of it.",
    image: "/images/marble-hall-ceiling.webp",
  },
  {
    no: "02",
    title: "Room to propose.",
    text: "We plan the ceiling, the lighting and the feature walls together, so there is space to suggest ideas you may not have considered: a cove here, a mirror wall there.",
    image: "/images/chandelier-cove.webp",
  },
  {
    no: "03",
    title: "Always from a blank page.",
    text: "No two rooms are the same, so no two designs are. Every project starts fresh, measured on site and drawn around the space in front of us.",
    image: "/images/living-track-lights.webp",
  },
];

export const process = [
  { no: "01", title: "Site visit", text: "We visit, measure and talk through how you use the space." },
  { no: "02", title: "Design & quote", text: "A ceiling and lighting plan with a clear quote, before work starts." },
  { no: "03", title: "Build", text: "Our crew handles POP, wiring, lights, glass and finishing." },
  { no: "04", title: "Handover", text: "We clean up, test every light and walk you through the room." },
];

// Service lines, used on the home page and /services.
// `video` is a short muted loop from /public/projects, `poster` its still.
export const services = [
  {
    id: "ceilings",
    icon: "Layers",
    category: "Ceilings",
    title: "POP & false ceilings",
    text: "Layered POP ceilings, coves and custom curves designed around the room.",
    long: "The ceiling is the biggest surface in most rooms, and the one people notice last. We design it first: stepped and layered POP, rounded coves, floating panels and clean shadow lines, all drawn around the room's proportions and where the furniture will sit.",
    points: ["Stepped, layered and curved POP", "Floating panels and shadow gaps", "Double-height and stairwell ceilings", "Repairs and re-finishing"],
    image: "/images/marble-hall-ceiling.webp",
    video: "od-26",
  },
  {
    id: "lighting",
    icon: "Lightbulb",
    category: "Lighting",
    title: "Lighting design & installation",
    text: "Track, cove, linear LED and accent lighting, planned with the ceiling.",
    long: "Light is designed together with the ceiling, never added at the end. Magnetic track systems, linear light lines, warm LED coves, downlights and colour-changing accents are laid out on one plan and wired by our own crew.",
    points: ["Magnetic track & spot lighting", "Linear light lines and LED coves", "RGB and accent strips", "Chandeliers sourced and mounted"],
    image: "/images/living-track-lights.webp",
    video: "od-30",
  },
  {
    id: "walls",
    icon: "Frame",
    category: "Walls",
    title: "Feature walls & panelling",
    text: "TV walls, fluted panels, mirror walls and wall mouldings.",
    long: "Feature walls give a room its focal point. We build panelled and fluted TV walls, lit display niches, framed mirror walls and classic mouldings, finished to sit flush with the ceiling and lighting around them.",
    points: ["TV walls and fluted panels", "Framed mirror and glass walls", "Wall mouldings and wainscoting", "Lit display shelving"],
    image: "/images/fluted-wall.webp",
    video: "od-42",
  },
  {
    id: "kitchens",
    icon: "CookingPot",
    category: "Joinery",
    title: "Kitchens & wardrobes",
    text: "Fitted kitchens, built-in wardrobes and storage, made to measure.",
    long: "Fitted kitchens with under-cabinet lighting, full-height gloss wardrobes, bedroom headboard walls and open shelving, measured on site, set out with laser levels and installed by the same team that did the ceiling.",
    points: ["Fitted kitchens and worktops", "Built-in wardrobes and shelving", "Upholstered headboard walls", "Under-cabinet and shelf lighting"],
    image: "/images/kitchen-island.webp",
    video: "od-46",
  },
  {
    id: "interiors",
    icon: "Sofa",
    category: "Interiors",
    title: "Full interior fit-outs",
    text: "Homes, offices and retail spaces, from bare walls to move-in ready.",
    long: "For new builds and full renovations we take the whole interior: ceilings, lighting, walls, painting, stair finishes and joinery, coordinated as one job so you deal with one team and one schedule.",
    points: ["New-build homes and duplexes", "Offices and showrooms", "Boutiques and retail", "Spray painting and finishing"],
    image: "/images/hotel-entrance.webp",
    video: "od-45",
  },
  {
    id: "exteriors",
    icon: "Building2",
    category: "Exteriors",
    title: "Exterior finishing & facade lighting",
    text: "Facade finishes and lighting that make the outside look as good as the inside.",
    long: "Stone and brick-effect cladding, rendered facades, columns and architectural lighting that makes a building stand out after dark. The outside gets the same care as the living room.",
    points: ["Stone and tile cladding", "Columns and facade detailing", "Wall washers and light slots", "Gate and forecourt lighting"],
    image: "/projects/od-27.webp",
    video: "od-27",
  },
];

// Video projects for /work. Filter keys match `projectCategories`.
// Files live in /public/projects: od-XX.mp4 (full, muted), od-XX-loop.mp4 (6s preview), od-XX.webp (poster).
export const projectCategories = [
  { key: "all", label: "All" },
  { key: "ceilings", label: "Ceilings & lighting" },
  { key: "living", label: "Living spaces" },
  { key: "stairs", label: "Stairs & halls" },
  { key: "joinery", label: "Kitchens & wardrobes" },
  { key: "exteriors", label: "Exteriors" },
  { key: "commercial", label: "Commercial" },
  { key: "onsite", label: "On site" },
];

const projectList = [
  {
    id: "od-45",
    category: "living",
    type: "Residential",
    title: "Marble hall with gold cove ceiling",
    text: "Gold-lit layered coves and a crystal chandelier over a black marble floor, a panelled TV wall with light strips, arched openings into the dining room, and art and greenery to finish.",
    tags: ["Cove ceiling", "TV wall", "Full interior"],
    featured: true,
  },
  {
    id: "od-51",
    category: "joinery",
    type: "Residential",
    title: "Two-tone kitchen with island",
    text: "Gloss taupe units under white quartz worktops, a fluted island, built-in ovens and a pot-filler tap, with warm LED lines under the cabinets and a cove ceiling above.",
    tags: ["Fitted kitchen", "Kitchen island", "Under-cabinet LED"],
    featured: true,
  },
  {
    id: "od-53",
    category: "commercial",
    type: "Commercial",
    title: "Hotel reception and lounge",
    text: "A glass-fronted entrance into a reception with a marble-look desk and backlit sign, crystal chandeliers, cove lighting and framed art along the walls.",
    tags: ["Hospitality", "Reception desk", "Cove lighting"],
    featured: true,
  },
  {
    id: "od-50",
    category: "exteriors",
    type: "Residential",
    title: "Duplex with a pool deck",
    text: "A two-storey duplex in crisp white render with stone-clad pillars and black glass balconies, set around a tiled pool and red-and-charcoal stamped concrete.",
    tags: ["Exterior finishing", "Stone cladding", "Pool deck"],
    featured: true,
  },
  {
    id: "od-42",
    category: "living",
    type: "Residential",
    title: "Fluted wall and crystal chandelier",
    text: "A crystal chandelier hung between warm LED cove lines, a full-height black fluted wall, frameless glass doors and a lit display unit going in beside the TV panel.",
    tags: ["TV wall", "Display shelves", "Fluted panels"],
    featured: true,
  },
  {
    id: "od-27",
    category: "exteriors",
    type: "Residential",
    title: "Duplex facade, lit for the night",
    text: "A three-storey duplex with vertical light slots, warm wall washers and blue accent lines. Designed so the building looks as finished at 9pm as it does at noon.",
    tags: ["Facade lighting", "Exterior finishing"],
    featured: true,
  },
  {
    id: "od-26",
    category: "ceilings",
    type: "Residential",
    title: "Rounded cove ceiling",
    text: "Soft-cornered layered POP with warm LED coves tracing every step, and downlights washing the walls below. The whole ceiling looks like it is floating.",
    tags: ["POP ceiling", "LED cove", "Downlights"],
  },
  {
    id: "od-30",
    category: "living",
    type: "Residential",
    title: "Living room with track lighting",
    text: "Black magnetic tracks and linear lights drawn across a clean white ceiling, over a curved white sofa set, warm curtains and a wall-mounted TV.",
    tags: ["Track lighting", "Linear lights", "Living room"],
  },
  {
    id: "od-41",
    category: "living",
    type: "Residential",
    title: "Living, dining and gallery hallway",
    text: "A track-lit lounge, slatted wood TV wall and dining corner, leading into a long gallery hallway lit by linear ceiling lines and framed art.",
    tags: ["Track lighting", "Slatted TV wall", "Hallway"],
  },
  {
    id: "od-29",
    category: "stairs",
    type: "Residential",
    title: "Crystal cascade stairwell",
    text: "A raindrop crystal chandelier dropping through the stairwell, white wall mouldings and LED strip lines running along the stair edges.",
    tags: ["Chandelier", "Wall mouldings", "Stair lighting"],
  },
  {
    id: "od-44",
    category: "commercial",
    type: "Commercial",
    title: "Fashion boutique fit-out",
    text: "A retail space for a clothing brand: track spotlights over the rails, a lit cove ceiling, an arched full-length mirror and finishes that let the clothes stand out.",
    tags: ["Retail", "Track lighting", "Mirror"],
  },
  {
    id: "od-28",
    category: "ceilings",
    type: "Residential",
    title: "Cove lines and a gold chandelier",
    text: "Long linear coves running across the ceiling, a frameless glass stair balustrade and a gold drum chandelier anchoring the hall.",
    tags: ["LED cove", "Chandelier", "Glass balustrade"],
  },
  {
    id: "od-33",
    category: "living",
    type: "Residential",
    title: "TV wall, pendants and mirror grid",
    text: "A panelled TV wall with flush lighting, a row of five pendant drops on a ceiling track, and a black-framed mirror grid that doubles the room.",
    tags: ["TV wall", "Pendants", "Mirror wall"],
  },
  {
    id: "od-36",
    category: "stairs",
    type: "Residential",
    title: "Staircase with laser-cut railing",
    text: "A patterned black metal balustrade, white panel mouldings up the walls, and a light-line detail in the landing ceiling pointing the way up.",
    tags: ["Staircase", "Wall mouldings", "Linear lights"],
  },
  {
    id: "od-39",
    category: "stairs",
    type: "Residential",
    title: "Stair and hall lighting",
    text: "LED-lit stair edges and a glass balustrade, leading into a hall with a layered POP ceiling and colour-changing cove lighting.",
    tags: ["Stair lighting", "RGB cove", "POP ceiling"],
  },
  {
    id: "od-46",
    category: "joinery",
    type: "Residential",
    title: "Kitchen with under-cabinet lighting",
    text: "Gloss white units, still in their protective film, with warm LED strips under every wall cabinet, a stone worktop and an inset sink.",
    tags: ["Fitted kitchen", "Under-cabinet LED"],
  },
  {
    id: "od-52",
    category: "joinery",
    type: "Residential",
    title: "Full-height gloss wardrobes",
    text: "Floor-to-ceiling white gloss wardrobes with black-and-gold handles and an open shelving bay, fitted wall to wall.",
    tags: ["Wardrobes", "Shelving"],
  },
  {
    id: "od-34",
    category: "joinery",
    type: "Residential",
    title: "Bedroom wardrobes and headboard wall",
    text: "An upholstered curved headboard wall, full-height gloss wardrobes with black handles, and open shelving with built-in light.",
    tags: ["Wardrobes", "Headboard wall", "Shelving"],
  },
  {
    id: "od-24",
    category: "exteriors",
    type: "Residential",
    title: "Bungalow, ready for handover",
    text: "A new bungalow with a hipped roof, cream render and a wide paved forecourt, photographed on handover day.",
    tags: ["Exterior finishing"],
  },
  {
    id: "od-32",
    category: "exteriors",
    type: "Residential",
    title: "Bungalow with stone cladding",
    text: "Stone-clad columns, a brick-effect band under the eaves, dark green glass balustrades and wall lanterns under a black shingle roof, with the crew doing the final checks.",
    tags: ["Stone cladding", "Columns", "Exterior"],
  },
  {
    id: "od-35",
    category: "exteriors",
    type: "Residential",
    title: "Contemporary terrace facade",
    text: "A narrow multi-storey build finished in crisp black and white cladding, with rooftop solar panels in view from above.",
    tags: ["Facade", "Cladding"],
  },
  {
    id: "od-54",
    category: "ceilings",
    type: "Work in progress",
    title: "Stepped POP, before the paint",
    text: "A freshly set stepped POP ceiling over bare block walls, with the crew still finishing the edges. The shape is all there before a drop of paint.",
    tags: ["POP ceiling", "Crew"],
  },
  {
    id: "od-31",
    category: "onsite",
    type: "Behind the scenes",
    title: "From cutting to ceiling",
    text: "Our crew measuring and cutting panels on the floor, then the reveal: a finished POP ceiling lit in blue and warm gold.",
    tags: ["Crew", "POP ceiling", "RGB lighting"],
  },
  {
    id: "od-37",
    category: "onsite",
    type: "Behind the scenes",
    title: "Wardrobes going in",
    text: "Built-in wardrobes and shelving being assembled and fixed by our crew, finished under a gold ring chandelier.",
    tags: ["Crew", "Wardrobes", "Chandelier"],
  },
  {
    id: "od-43",
    category: "onsite",
    type: "Behind the scenes",
    title: "Setting out a kitchen",
    text: "Setting out a new kitchen with laser levels before the units arrive. Every line is marked before anything is fixed to the wall.",
    tags: ["Crew", "Kitchen", "Setting out"],
  },
  {
    id: "od-38",
    category: "onsite",
    type: "Behind the scenes",
    title: "Spraying the final coat",
    text: "Floors sheeted, linear lights already in, walls getting their final sprayed coat. Clean finishing is planned, not hoped for.",
    tags: ["Crew", "Spray painting"],
  },
  {
    id: "od-40",
    category: "onsite",
    type: "Behind the scenes",
    title: "Finishing the hall",
    text: "Spray-painting a long hall under a ceiling of parallel light lines, with the fluted TV wall waiting at the end.",
    tags: ["Crew", "Finishing", "Linear lights"],
  },
];

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Each project gets a URL slug for /work/[slug].
export const projects = projectList.map((p) => ({ ...p, slug: slugify(p.title) }));

export const categoryLabel = Object.fromEntries(projectCategories.map((c) => [c.key, c.label]));

export const faqs = [
  {
    q: "Do you only work in Lagos?",
    a: "Lagos is home, but we take projects across Nigeria. Tell us where the site is and we will talk it through.",
  },
  {
    q: "How does pricing work?",
    a: "After a site visit we send a clear quote covering design, materials and labour, so you know the cost before any work starts.",
  },
  {
    q: "Can you work on a building that is still under construction?",
    a: "Yes, and it is often the best time to bring us in. We can plan ceiling heights, light points and wiring before the plastering is done.",
  },
  {
    q: "How long does a typical ceiling and lighting job take?",
    a: "It depends on the size of the house and the design, but a single room is usually days, not weeks. Your quote includes a timeline.",
  },
  {
    q: "Do you handle the electrical work for the lights?",
    a: "Yes. Our crew wires and tests every fitting we install, then walks you through the switches and settings at handover.",
  },
  {
    q: "Do you take commercial jobs?",
    a: "We do. Shops, offices, showrooms and boutiques get the same attention to ceilings, lighting and finishes as homes.",
  },
];

export const works = [
  { src: "/images/marble-hall-tv.webp", title: "Marble hall", caption: "Panelled TV wall under gold-lit coves", alt: "Marble hall with a panelled TV wall, gold LED coves and a crystal chandelier" },
  { src: "/images/marble-hall-ceiling.webp", title: "Layered cove ceiling", caption: "Gold light tracing every step of the ceiling", alt: "Layered POP ceiling with gold LED coves over a black marble floor" },
  { src: "/images/marble-hall-chandelier.webp", title: "Hall and dining", caption: "Crystal chandelier, arches and a mirror wall", alt: "Hall with a crystal chandelier, arched openings and a black marble floor" },
  { src: "/images/chandelier-cove.webp", title: "Chandelier between coves", caption: "A crystal chandelier hung between two light lines", alt: "Crystal chandelier between warm LED cove lines beside a black fluted wall" },
  { src: "/images/fluted-wall.webp", title: "Fluted wall and glass doors", caption: "Full-height black fluting with frameless glass", alt: "Black fluted feature wall with frameless glass doors" },
  { src: "/images/stair-chandelier.webp", title: "Stairwell chandelier", caption: "A cascade of crystal through the stairwell", alt: "Crystal chandelier dropping through a white stairwell with mouldings" },
  { src: "/images/kitchen-island.webp", title: "Two-tone kitchen", caption: "Fluted island, quartz tops and LED lines", alt: "Kitchen with gloss taupe units, white quartz worktops and a fluted island" },
  { src: "/images/kitchen-units.webp", title: "Kitchen units", caption: "Built-in ovens and under-cabinet light", alt: "Crew member fitting a pull-down rack in a kitchen with built-in ovens" },
  { src: "/images/hotel-entrance.webp", title: "Hotel entrance", caption: "Glass front, chandeliers and a lit reception", alt: "Glass-fronted hotel entrance with chandeliers and a marble-look reception desk" },
  { src: "/images/hotel-desk.webp", title: "Reception desk", caption: "Marble-look desk with a backlit sign", alt: "Marble-look hotel reception desk with a warm backlit sign" },
  { src: "/images/living-track-lights.webp", title: "Living room", caption: "Track lights, curtains and a curved sofa", alt: "Living room with black track lights, full-height curtains and a white sofa" },
  { src: "/images/gallery-hallway.webp", title: "Gallery hallway", caption: "Linear light lines and framed art", alt: "Long hallway with linear ceiling lights and framed art" },
  { src: "/images/facade-night.webp", title: "Duplex facade at night", caption: "Light slots and wall washers after dark", alt: "Three-storey duplex facade lit with vertical light slots at night" },
  { src: "/images/duplex-balcony.webp", title: "Duplex with pool deck", caption: "White render, stone pillars and glass balconies", alt: "White duplex with stone-clad pillars and black glass balconies" },
  { src: "/images/bungalow.webp", title: "Bungalow forecourt", caption: "Stone cladding and a paved forecourt", alt: "Bungalow with stone-clad columns and a wide paved forecourt" },
  { src: "/images/wardrobes.webp", title: "Gloss wardrobes", caption: "Floor-to-ceiling, wall to wall", alt: "White gloss wardrobes with black and gold handles" },
  { src: "/images/mirror-wall-2.webp", title: "Mirror panel wall", caption: "Black-framed mirror wall reflecting the lit ceiling", alt: "Black-framed mirror panel wall reflecting a lit ceiling" },
  { src: "/images/track-lights-2.webp", title: "Linear light layout", caption: "Track and linear lights drawn as one composition", alt: "Linear track lighting layout on a ceiling" },
  { src: "/images/team-install.webp", title: "On site", caption: "Our crew fitting a glass panel", alt: "Two crew members fitting a glass panel" },
];

// WhatsApp link with a message already typed, so a visitor only has to press send.
export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
