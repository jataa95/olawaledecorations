// Business details used across the site.
// Anything set to null is not shown yet. Fill it in when the details arrive.
export const site = {
  name: "Olawale Decorations Ltd.",
  shortName: "Olawale Decorations",
  tagline: "Interior & Exterior Designing",
  rcNumber: "2012982",
  city: "Abeokuta, Ogun State",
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

// Main navigation (header bar on desktop, full-screen menu on phones).
export const nav = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/works" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Grouped links for the full-screen menu and footer.
export const menu = [
  {
    title: "Works",
    links: [
      { label: "All projects", href: "/works" },
      { label: "Ceilings & lighting", href: "/works?c=ceilings" },
      { label: "Living spaces", href: "/works?c=living" },
      { label: "Exteriors", href: "/works?c=exteriors" },
      { label: "On site", href: "/works?c=onsite" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "POP & false ceilings", href: "/services#ceilings" },
      { label: "Lighting design", href: "/services#lighting" },
      { label: "Walls & joinery", href: "/services#walls" },
      { label: "Kitchens & wardrobes", href: "/services#kitchens" },
      { label: "Exterior finishing", href: "/services#exteriors" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "How we work", href: "/about#process" },
      { label: "Studio", href: "/about#studio" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/contact#faq" },
    ],
  },
];

export const philosophy = [
  {
    no: "01",
    title: "Beyond the brief.",
    text: "You tell us what you want. We listen for what you haven't said yet: how the room is used, where the light falls, how it should feel at night. Then we design for all of it.",
    image: "/images/living-hall-2.webp",
  },
  {
    no: "02",
    title: "Room to propose.",
    text: "We plan the ceiling, the lighting and the feature walls together, so there is space to suggest ideas you may not have considered: a cove here, a mirror wall there.",
    image: "/images/stepped-ceiling.webp",
  },
  {
    no: "03",
    title: "Always from a blank page.",
    text: "No two rooms are the same, so no two designs are. Every project starts fresh, measured on site and drawn around the space in front of us.",
    image: "/images/track-lights-1.webp",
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
    category: "Ceilings",
    title: "POP & false ceilings",
    text: "Layered POP ceilings, coves and custom curves designed around the room.",
    long: "The ceiling is the biggest surface in most rooms, and the one people notice last. We design it first: stepped and layered POP, rounded coves, floating panels and clean shadow lines, all drawn around the room's proportions and where the furniture will sit.",
    points: ["Stepped, layered and curved POP", "Floating panels and shadow gaps", "Double-height and stairwell ceilings", "Repairs and re-finishing"],
    image: "/images/living-hall-3.webp",
    video: "od-26",
  },
  {
    id: "lighting",
    category: "Lighting",
    title: "Lighting design & installation",
    text: "Track, cove, linear LED and accent lighting, planned with the ceiling.",
    long: "Light is designed together with the ceiling, never added at the end. Magnetic track systems, linear light lines, warm LED coves, downlights and colour-changing accents are laid out on one plan and wired by our own crew.",
    points: ["Magnetic track & spot lighting", "Linear light lines and LED coves", "RGB and accent strips", "Chandeliers sourced and mounted"],
    image: "/images/track-lights-2.webp",
    video: "od-30",
  },
  {
    id: "walls",
    category: "Walls",
    title: "Feature walls & panelling",
    text: "TV walls, fluted panels, mirror walls and wall mouldings.",
    long: "Feature walls give a room its focal point. We build panelled and fluted TV walls, lit display niches, framed mirror walls and classic mouldings, finished to sit flush with the ceiling and lighting around them.",
    points: ["TV walls and fluted panels", "Framed mirror and glass walls", "Wall mouldings and wainscoting", "Lit display shelving"],
    image: "/images/mirror-wall-1.webp",
    video: "od-42",
  },
  {
    id: "kitchens",
    category: "Joinery",
    title: "Kitchens & wardrobes",
    text: "Fitted kitchens, built-in wardrobes and storage, made to measure.",
    long: "Fitted kitchens with under-cabinet lighting, full-height gloss wardrobes, bedroom headboard walls and open shelving, measured on site, set out with laser levels and installed by the same team that did the ceiling.",
    points: ["Fitted kitchens and worktops", "Built-in wardrobes and shelving", "Upholstered headboard walls", "Under-cabinet and shelf lighting"],
    image: "/images/living-hall-6.webp",
    video: "od-46",
  },
  {
    id: "interiors",
    category: "Interiors",
    title: "Full interior fit-outs",
    text: "Homes, offices and retail spaces, from bare walls to move-in ready.",
    long: "For new builds and full renovations we take the whole interior: ceilings, lighting, walls, painting, stair finishes and joinery, coordinated as one job so you deal with one team and one schedule.",
    points: ["New-build homes and duplexes", "Offices and showrooms", "Boutiques and retail", "Spray painting and finishing"],
    image: "/images/living-hall-4.webp",
    video: "od-45",
  },
  {
    id: "exteriors",
    category: "Exteriors",
    title: "Exterior finishing & facade lighting",
    text: "Facade finishes and lighting that make the outside look as good as the inside.",
    long: "Stone and brick-effect cladding, rendered facades, columns and architectural lighting that makes a building stand out after dark. The outside gets the same care as the living room.",
    points: ["Stone and tile cladding", "Columns and facade detailing", "Wall washers and light slots", "Gate and forecourt lighting"],
    image: "/videos/site-exterior.jpg",
    video: "od-27",
  },
];

// Video projects for /works. Filter keys match `projectCategories`.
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

export const projects = [
  {
    id: "od-26",
    category: "ceilings",
    type: "Residential",
    title: "Rounded cove ceiling",
    text: "Soft-cornered layered POP with warm LED coves tracing every step, and downlights washing the walls below. The whole ceiling looks like it is floating.",
    tags: ["POP ceiling", "LED cove", "Downlights"],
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
    id: "od-30",
    category: "living",
    type: "Residential",
    title: "Living room with track lighting",
    text: "Black magnetic tracks and linear lights drawn across a clean white ceiling, over a curved white sofa set, warm curtains and a wall-mounted TV.",
    tags: ["Track lighting", "Linear lights", "Living room"],
    featured: true,
  },
  {
    id: "od-45",
    category: "living",
    type: "Residential",
    title: "Marble hall with gold cove ceiling",
    text: "Gold-lit layered coves over a black marble floor, a panelled TV wall with mirror strips, and art and greenery to finish the space.",
    tags: ["Cove ceiling", "TV wall", "Full interior"],
    featured: true,
  },
  {
    id: "od-25",
    category: "ceilings",
    type: "Residential",
    title: "Clean POP, layer by layer",
    text: "Nested square POP details with a crystal centre light, carried up through a double-height stairwell. Sharp edges, straight lines, no shortcuts.",
    tags: ["POP ceiling", "Stairwell"],
  },
  {
    id: "od-41",
    category: "living",
    type: "Residential",
    title: "Living, dining and gallery hallway",
    text: "A track-lit lounge, slatted wood TV wall and dining corner, leading into a long gallery hallway lit by linear ceiling lines and framed art.",
    tags: ["Track lighting", "Slatted TV wall", "Hallway"],
    featured: true,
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
    id: "od-42",
    category: "living",
    type: "Residential",
    title: "Display niches and feature TV wall",
    text: "Lit display shelving for collectibles, black fluted panels, a framed glass door and a floating TV console, tied together with linear ceiling lights.",
    tags: ["TV wall", "Display shelves", "Fluted panels"],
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
    id: "od-44",
    category: "commercial",
    type: "Commercial",
    title: "Fashion boutique fit-out",
    text: "A retail space for a clothing brand: track spotlights over the rails, a lit cove ceiling, an arched full-length mirror and finishes that let the clothes stand out.",
    tags: ["Retail", "Track lighting", "Mirror"],
    featured: true,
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
    text: "Stone-clad columns, a brick-effect band under the eaves, dark green glass balustrades and wall lanterns under a black shingle roof.",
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
    title: "Kitchen loading",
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

export const faqs = [
  {
    q: "Do you only work in Abeokuta?",
    a: "Abeokuta and the rest of Ogun State is home, but we take projects across Nigeria. Tell us where the site is and we will talk it through.",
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
  { src: "/images/living-hall-4.webp", title: "Living hall, Abeokuta", caption: "Layered POP ceiling, warm LED coves and a crystal chandelier", alt: "Living hall with layered POP ceiling, LED coves and a crystal chandelier" },
  { src: "/images/mirror-wall-2.webp", title: "Mirror panel wall", caption: "Black-framed mirror wall reflecting the lit ceiling", alt: "Black-framed mirror panel wall reflecting a lit ceiling" },
  { src: "/images/track-lights-3.webp", title: "Track lighting", caption: "Magnetic track lights laid out on a clean white ceiling", alt: "Black magnetic track lights on a white ceiling" },
  { src: "/images/stepped-ceiling.webp", title: "Stepped cove ceiling", caption: "Square stepped ceiling with warm cove light", alt: "Stepped square ceiling with warm LED cove and blue centre light" },
  { src: "/images/living-hall-2.webp", title: "Curved ceiling details", caption: "Sweeping curves and linear light over a marble floor", alt: "Living room with curved ceiling details and mirror wall" },
  { src: "/images/chandelier-install.webp", title: "Bubble chandelier", caption: "Glass bubble chandelier fitted by our crew", alt: "Team installing a bubble glass chandelier" },
  { src: "/images/living-hall-1.webp", title: "Marble hall", caption: "Wide hall finished with POP, lights and mirror wall", alt: "Wide view of a finished hall with marble floors" },
  { src: "/images/track-lights-2.webp", title: "Linear light layout", caption: "Track and linear lights drawn as one composition", alt: "Linear track lighting layout on a ceiling" },
  { src: "/images/living-hall-5.webp", title: "Crystal chandelier fit", caption: "Chandelier set into a layered POP ceiling", alt: "Crystal chandelier being fitted into a POP ceiling" },
  { src: "/images/team-install.webp", title: "On site", caption: "Our crew mounting a mirror panel", alt: "Olawale Decorations crew mounting a mirror panel" },
  { src: "/images/stepped-ceiling-install.webp", title: "Ceiling in progress", caption: "Our crew fitting a stepped cove ceiling", alt: "Crew working on a stepped ceiling with cove lighting" },
  { src: "/images/mirror-wall-1.webp", title: "Entrance mirror wall", caption: "Mirror wall greeting guests at the entrance", alt: "Mirror wall in a hall with a decorative plant" },
  { src: "/images/track-lights-1.webp", title: "Staircase lighting", caption: "Track lights over a stairwell", alt: "Track lighting above a staircase" },
  { src: "/images/living-hall-6.webp", title: "Feature ceiling", caption: "Curved light details framing the room", alt: "Ceiling with curved light features" },
];

export const news = [
  { date: "2026.11.06", category: "Notice", title: "Our new website is live." },
];
