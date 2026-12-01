export type Team = {
  slug: string;
  name: string;
  people: number;
  group: "Workshop" | "Office";
  image: string;
  summary: string;
  day: string[];
  worksOn: string[];
  lead: Person;
};

export type Person = {
  name: string;
  role: string;
  image: string;
  proof: string;
  message: string;
};

export const ceo: Person & { letter: string[] } = {
  name: "Ida Holt",
  role: "Chief Executive",
  image: "people/ceo-ida-holt",
  proof: "Third generation of the Holt family at Marenholt",
  message: "A good piece of furniture is a long conversation with a tree.",
  letter: [
    "My grandmother built boats. She used to say that wood will tell you what it wants to do, if you bend it slowly enough. She started making furniture in 1971 because a client wanted a cabinet with the curve of a hull, and she couldn't think of a reason why not.",
    "We are a very different company now. We have 670 people, four shops and machines she would have loved. We also still have a woman in the timber yard reading boards by hand, and a room in Funen where nothing is allowed but chisels.",
    "Both of those rooms matter. Our machines let us bring water and stone into furniture that families can live with and buildings can trust. Our hands make the pieces that will only ever exist once. You will meet the people who do this on these pages. I hope you'll want to meet them in person, or work beside them.",
  ],
};

export const founder = {
  name: "Maren Holt",
  years: "1931–2009",
  image: "story/founder-maren-holt",
};

export const teams: Team[] = [
  {
    slug: "workshop-makers", name: "Workshop makers", people: 230, group: "Workshop", image: "teams/workshop-makers",
    summary: "They assemble, fit, sand and oil every Collection piece, and they're the last people to touch it before it leaves Funen.",
    day: ["Fit machined parts and check every joint against the drawing", "Sand curved surfaces by hand, because no machine can yet feel a curve", "Oil and finish each piece, then sign its passport"],
    worksOn: ["canyon-table", "tide-sideboard", "swell-wardrobe"],
    lead: { name: "Henrik Lund", role: "Head of Workshop", image: "people/lead-henrik-lund", proof: "31 years in the craft", message: "The machine gets it right to a tenth of a millimetre. We make sure you want to touch it." },
  },
  {
    slug: "cnc-machines", name: "CNC and machines", people: 90, group: "Workshop", image: "teams/cnc-machines",
    summary: "Programmers and experienced operators who turn a designer's curves into tool paths, and run our five-axis machines around the clock.",
    day: ["Scan each board and place the cut around its grain", "Program and simulate tool paths before any wood is touched", "Run, measure and maintain eleven CNC machines"],
    worksOn: ["tide-sideboard", "ripple-fronts", "frozen-lake-desk"],
    lead: { name: "Jonas Weber", role: "Head of Machine Production", image: "people/lead-jonas-weber", proof: "Programmed the carved doors of the Tide Sideboard", message: "We don't try to copy the hand. We try to do what a hand could never repeat 400 times." },
  },
  {
    slug: "atelier-carvers", name: "Atelier hand carvers", people: 45, group: "Workshop", image: "teams/atelier-carvers",
    summary: "Master carvers who make the one-of-a-kind pieces entirely with hand tools. Nothing they make is ever made again.",
    day: ["Meet the client and walk the room the piece will live in", "Carve with gouges, mallets and spokeshaves, with no power tools", "Train one apprentice each, for at least four years"],
    worksOn: ["seed-cabinet", "root-table", "feather-chair"],
    lead: { name: "Giovanni Ferri", role: "Master of the Atelier", image: "people/lead-giovanni-ferri", proof: "Master carver of the Seed Cabinet, 1,400 hours", message: "When a piece is finished, I burn the drawing. The client should own the only one." },
  },
  {
    slug: "timber-selection", name: "Timber selection", people: 40, group: "Workshop", image: "teams/timber-selection",
    summary: "They walk the forests, choose single trees, and read every board that comes into the yard. They reject about one in three.",
    day: ["Walk the forests with our foresters and choose standing trees", "Saw each log and stack it in its original order to dry", "Match boards from the same tree to the same piece"],
    worksOn: ["root-table", "wave-boardroom-table", "canyon-table"],
    lead: { name: "Erik Sandberg", role: "Head of Timber", image: "people/lead-erik-sandberg", proof: "24 years choosing trees and wood", message: "A tree takes 150 years to grow. I can give it an afternoon before we decide." },
  },
  {
    slug: "delivery-installation", name: "Delivery and installation", people: 85, group: "Workshop", image: "teams/delivery-installation",
    summary: "Every piece, everywhere, delivered and installed by our own people at no charge. They bring the shoe covers.",
    day: ["Build a custom crate for each piece", "Drive and fly with it, across Europe and beyond", "Install, level and adjust it, then leave nothing behind"],
    worksOn: ["nautilus-stair", "stream-bedroom-set", "swell-wardrobe"],
    lead: { name: "Tomasz Zielinski", role: "Head of Installation", image: "people/lead-tomasz-zielinski", proof: "19 years installing in homes and large buildings", message: "The client only remembers two people: whoever designed it, and whoever scratched their floor. Nobody remembers us. That's the job." },
  },
  {
    slug: "contract-projects", name: "Contract projects", people: 60, group: "Office", image: "teams/contract-projects",
    summary: "Young project leaders who work with building companies and architects from first drawing to the last apartment handed over.",
    day: ["Read the building programme and price the work", "Build a full-size sample room on site", "Schedule production and installation against the construction programme"],
    worksOn: ["ripple-fronts", "dune-wall-panels", "stream-bedroom-set"],
    lead: { name: "Clara Moreau", role: "Head of Contract", image: "people/lead-clara-moreau", proof: "Led furniture for a 400-apartment project, delivered on time", message: "A building has no patience. If the kitchens are a week late, 300 other people are too." },
  },
  {
    slug: "design-studio", name: "Design studio", people: 35, group: "Office", image: "teams/design-studio",
    summary: "They start with something in nature and keep drawing until the idea becomes a thing you can open, sit on or eat from.",
    day: ["Study the natural form, often by going to see it", "Make small models by hand, then model the piece on screen", "Sit in the workshop until the piece is actually buildable"],
    worksOn: ["tide-sideboard", "wheat-screen", "pebble-coffee-tables"],
    lead: { name: "Mika Virtanen", role: "Head of Design", image: "people/lead-mika-virtanen", proof: "Designer of the Tide Sideboard", message: "We don't decorate furniture with nature. The shape has to be the reason it works." },
  },
  {
    slug: "shops", name: "Shops", people: 40, group: "Office", image: "teams/shops",
    summary: "Sales and interior advisers in Copenhagen, Paris, Milan and Vienna, who know each piece, each wood and often each client's floor plan.",
    day: ["Show clients the sample pieces and the wood library", "Visit homes to measure and plan", "Stay in touch from first visit to the day of installation"],
    worksOn: ["swell-wardrobe", "rain-cabinet", "wheat-screen"],
    lead: { name: "Sofia Keller", role: "Head of Shops", image: "people/lead-sofia-keller", proof: "Opened our Milan and Vienna shops", message: "Nobody buys a €20,000 table from a brochure. They buy it after putting their hand on it." },
  },
  {
    slug: "digital-hiring", name: "Digital and hiring", people: 25, group: "Office", image: "teams/digital-hiring",
    summary: "Developers, designers and recruiters who build this website and the online shop, and find the next generation of makers.",
    day: ["Build and test the website, shop and internal tools", "Tell the story of what the workshop does", "Find and welcome new colleagues, including apprentices"],
    worksOn: ["tide-sideboard", "canyon-table"],
    lead: { name: "Lena Sato", role: "Head of Digital and Hiring", image: "people/lead-lena-sato", proof: "Built the company's online shop", message: "Our job is making people curious enough to get on a train to Funen." },
  },
  {
    slug: "finance-legal", name: "Finance and legal", people: 20, group: "Office", image: "teams/finance-legal",
    summary: "They look after the money and the contracts: building agreements, Atelier client deposits, salaries, taxes and suppliers.",
    day: ["Plan payment schedules for building contracts", "Handle Atelier deposits and client confidentiality", "Pay 670 people and every supplier on time"],
    worksOn: ["ripple-fronts", "nautilus-stair"],
    lead: { name: "Nora Lindqvist", role: "Head of Finance and Legal", image: "people/lead-nora-lindqvist", proof: "Manages contracts for projects worth millions", message: "Everyone here gets to make something beautiful, because somebody read the contract." },
  },
];

export const totalPeople = teams.reduce((sum, team) => sum + team.people, 0);
export const getTeam = (slug: string) => teams.find((team) => team.slug === slug);

export const timeline = [
  { year: "1962", title: "A boatyard on Funen", text: "Maren Holt opens a small yard on the south coast of Funen, building wooden boats. She learns what every boat builder knows: wood will follow the water if you bend it slowly.", image: "story/boatyard-1962" },
  { year: "1971", title: "The first cabinet", text: "A sailing client asks her for a cabinet with the curve of his hull. She makes it from the same steamed oak ribs. Six more clients ask for the same, and none of them gets the same.", image: "" },
  { year: "1988", title: "Nature becomes the rule", text: "Her son Anders joins and sets one rule for every design: the shape has to come from something in nature, and the piece has to work because of it. The rule still stands.", image: "" },
  { year: "2004", title: "The first building", text: "A Copenhagen developer orders carved oak fronts for 60 apartments. The team buy their first CNC machine, and the contract business begins.", image: "" },
  { year: "2016", title: "Four shops", text: "Copenhagen, then Paris, Milan and Vienna. Each shop holds samples, because nobody should have to imagine how this wood feels.", image: "" },
  { year: "Today", title: "Machines and hands", text: "670 people in ten teams on the same stretch of coast. The original boat shed still stands beside the workshop, and the Atelier works next door to it.", image: "story/funen-workshop-today" },
];

export const processSteps = [
  { title: "Choosing the tree", image: "process/choosing-tree", who: "Timber selection", text: "We choose single trees while they're standing, and we work with foresters who plant more than they fell." },
  { title: "Drying the timber", image: "process/timber-drying", who: "Timber selection", text: "Each log is sawn and stacked in its original order. It dries for at least two years in open air, one year for every 25 mm of thickness." },
  { title: "Designing the shape", image: "process/design-drawing", who: "Design studio", text: "Every design starts with something in nature. It stays a pencil line and a small wooden model long before it reaches a screen." },
];

export const makingRoutes = {
  machine: {
    label: "Machine",
    title: "Collection and Contract",
    summary: "Precision at any scale. The machine cuts, and people finish.",
    image: "process/cnc-machine-carving",
    steps: [
      { title: "Scan", text: "Each board is scanned, and the cut is placed around its grain." },
      { title: "Carve", text: "Five-axis CNC machines carve the shape to a tenth of a millimetre." },
      { title: "Finish", text: "Workshop makers sand and oil every surface by hand and fit every joint." },
    ],
  },
  hand: {
    label: "Hand",
    title: "Atelier",
    summary: "No machines at all. One client, one piece, one set of hands.",
    image: "process/hand-shaping",
    steps: [
      { title: "Listen", text: "A master carver meets the client and walks the room." },
      { title: "Carve", text: "Gouges, mallets and spokeshaves, for 1,000 hours or more." },
      { title: "Sign", text: "The drawing is destroyed, and the piece gets a signed certificate." },
    ],
  },
};

export const closingSteps = [
  { title: "Oiling the surface", image: "process/oil-finishing", who: "Workshop makers", text: "Natural oil, rubbed in by hand and built up in thin coats, so the wood still feels like wood." },
  { title: "Installing it for you", image: "process/installation", who: "Delivery and installation", text: "Our own people bring it to your home or building, anywhere, and fit it at no charge. It's not finished until they say so." },
];

export const rejections = [
  { label: "Boards rejected at selection", value: "1 in 3" },
  { label: "Minimum air drying", value: "2 years" },
  { label: "Largest gap allowed in a Collection joint", value: "0.1 mm" },
  { label: "Times an Atelier piece may be repeated", value: "0" },
];

export const machineRoom = [
  { number: "11", title: "Five-axis CNC machines", text: "They cut in any direction, which is what lets a wave cross four doors without a break." },
  { number: "0.1 mm", title: "Working tolerance", text: "Close enough that a pattern runs across a joint, and across 400 kitchens." },
  { number: "100%", title: "Boards scanned", text: "Every board is scanned before cutting, so the shape can be placed around the grain, not across it." },
  { number: "1", title: "Digital model per piece", text: "From the first model to the machine to the installer's tablet, everyone works from the same file." },
];

export const woods = [
  { slug: "oak", name: "European oak", image: "wood/oak", tone: "oak" as const, origin: "Denmark and Burgundy", character: "Strong and honest, with silver flecks when cut through the rays.", usedIn: "Swell Wardrobe, Dune Wall Panels" },
  { slug: "ash", name: "European ash", image: "wood/ash", tone: "ash" as const, origin: "Funen and Jutland, Denmark", character: "Pale and springy, and the best wood we know for steam bending.", usedIn: "Nest Daybed, Wheat Screen" },
  { slug: "walnut", name: "American black walnut", image: "wood/walnut", tone: "walnut" as const, origin: "Pennsylvania, United States", character: "Deep chocolate with purple shadows. It carves like butter.", usedIn: "Canyon Table, Ammonite Desk" },
  { slug: "elm", name: "European elm", image: "wood/elm", tone: "elm" as const, origin: "Burgundy, France", character: "Wild, interlocked grain that resists splitting and refuses to be calm.", usedIn: "Root Table, Storm Cabinet" },
  { slug: "cherry", name: "European cherry", image: "wood/cherry", tone: "elm" as const, origin: "Carinthia, Austria", character: "Fine and warm, and it deepens to red over the years in daylight.", usedIn: "By commission" },
  { slug: "bog-oak", name: "Bog oak", image: "wood/bog-oak", tone: "bog" as const, origin: "Lolland, Denmark", character: "Oak that has lain in peat for thousands of years, turning almost black. Very rare.", usedIn: "Seed Cabinet, Cave Bar Cabinet" },
];

export const shops = [
  { slug: "copenhagen", city: "Copenhagen", image: "shops/copenhagen", place: "Harbour warehouse, Christianshavn quarter", hours: "Tuesday to Saturday, 10–18", features: "canyon-table", advisers: 12, text: "Our first shop, in an old harbour warehouse with heavy beams and arched windows onto the canal. It holds the full wood library and an Atelier sample room." },
  { slug: "paris", city: "Paris", image: "shops/paris", place: "Ground floor, 7th arrondissement", hours: "Tuesday to Saturday, 11–19", features: "swell-wardrobe", advisers: 10, text: "Tall windows and old parquet. The wardrobes and beds live here, and our advisers will come and measure your rooms." },
  { slug: "milan", city: "Milan", image: "shops/milan", place: "1930s courtyard building, Brera district", hours: "Monday to Saturday, 10–19", features: "rain-cabinet", advisers: 10, text: "Green terrazzo and slim round columns, opening onto a quiet courtyard. It's also where we meet architects during the furniture fair." },
  { slug: "vienna", city: "Vienna", image: "shops/vienna", place: "Apartment building, 1st district", hours: "Tuesday to Saturday, 10–18", features: "wheat-screen", advisers: 8, text: "High ceilings and tall paired doors, with rooms laid out as rooms, so you can see how our pieces live together." },
];
export const getShop = (slug: string) => shops.find((shop) => shop.slug === slug);

export const workshops = [
  { slug: "machine-hall", name: "Machine hall", image: "teams/cnc-machines", tone: "smoked" as const, team: "cnc-machines", place: "Funen, Denmark", makes: "Collection and Contract, carved on eleven five-axis machines", visits: "Tuesday and Thursday, 10:00 and 14:00", book: "Book a visit", text: "Eleven five-axis machines, running around the clock behind glass. This is where a designer's curve becomes a wave that crosses four doors without a break.", see: ["A board being scanned, so the cut can be placed around its grain", "A machine carving a door to a tenth of a millimetre", "The programmers checking each tool path on screen before any wood is touched"] },
  { slug: "makers-workshop", name: "Makers' workshop", image: "teams/workshop-makers", tone: "oak" as const, team: "workshop-makers", place: "Funen, Denmark", makes: "Every Collection and Contract piece, fitted, sanded and oiled by hand", visits: "Tuesday and Thursday, 10:00 and 14:00", book: "Book a visit", text: "The longest room we have, under a roof full of daylight. Everything the machines cut comes here to be fitted, sanded and oiled by the people who sign its passport.", see: ["Machined parts being fitted and checked against the drawing", "Curved surfaces being sanded by hand, because no machine can yet feel a curve", "Thin coats of natural oil going on, and a passport being signed"] },
  { slug: "atelier-room", name: "Atelier room", image: "teams/atelier-carvers", tone: "walnut" as const, team: "atelier-carvers", place: "Funen, Denmark, next to the old boat shed", makes: "Atelier pieces, carved with hand tools alone", visits: "By invitation, for clients and on request", book: "Request an invitation", text: "Fifty metres from the machines, and no machine has ever been inside. Master carvers work here with gouges and mallets, each on one piece, for a year or more.", see: ["A piece that will only ever exist once, part of the way through", "A master carver teaching one apprentice", "The old boat shed next door, where the company began in 1962"] },
  { slug: "timber-yard", name: "Timber yard", image: "process/timber-drying", tone: "ash" as const, team: "timber-selection", place: "Funen, Denmark", makes: "Every board we use, sawn, stacked and read by hand", visits: "First Saturday of each month, 11:00", book: "Book a visit", text: "Open-air stacks, each log kept in its original order, drying for at least two years. Our timber team reads every board here and rejects about one in three.", see: ["Logs stacked board by board in the order they were sawn", "Boards from one tree being matched to one piece", "The pile of rejected boards that goes to the apprentices"] },
];
export const getWorkshop = (slug: string) => workshops.find((workshop) => workshop.slug === slug);

export type Job = {
  slug: string;
  title: string;
  team: string;
  path: "Workshop" | "Office";
  location: string;
  type: string;
  salary: string;
  salaryMin: number;
  salaryMax: number;
  summary: string;
  duties: string[];
  needs: string[];
};

export const jobs: Job[] = [
  { slug: "furniture-maker", title: "Furniture maker", team: "workshop-makers", path: "Workshop", location: "Funen, Denmark", type: "Full-time", salary: "€52,000–€68,000", salaryMin: 52000, salaryMax: 68000, summary: "Fit, sand and finish Collection pieces alongside some of Europe's best makers.", duties: ["Assemble and fit machined parts to drawing", "Sand and oil curved surfaces by hand", "Sign the piece passport for your work"], needs: ["A trade qualification in furniture or joinery", "At least three years at the bench", "Patience with curved surfaces"] },
  { slug: "cnc-programmer", title: "CNC programmer", team: "cnc-machines", path: "Workshop", location: "Funen, Denmark", type: "Full-time", salary: "€58,000–€76,000", salaryMin: 58000, salaryMax: 76000, summary: "Turn a designer's model into tool paths for five-axis machines.", duties: ["Program and simulate five-axis tool paths", "Work with designers on what can be cut", "Improve cutting times without losing surface quality"], needs: ["Experience with 5-axis CAM software", "An understanding of how wood moves", "Good 3D modelling skills"] },
  { slug: "apprentice-carver", title: "Apprentice carver", team: "atelier-carvers", path: "Workshop", location: "Funen, Denmark", type: "Four-year apprenticeship", salary: "€31,000–€42,000", salaryMin: 31000, salaryMax: 42000, summary: "Learn hand carving from a master, one on one, for four years.", duties: ["Learn to sharpen, then to cut, then to carve", "Assist on Atelier commissions", "Complete a journey piece in your fourth year"], needs: ["No experience necessary", "Show us something you've made", "A willingness to spend your first year sharpening"] },
  { slug: "installer", title: "Furniture installer", team: "delivery-installation", path: "Workshop", location: "Based in Funen, travel in Europe", type: "Full-time", salary: "€48,000–€62,000", salaryMin: 48000, salaryMax: 62000, summary: "Be the last pair of hands, and the person the client meets.", duties: ["Deliver and install in homes and large buildings", "Adjust and level every piece on site", "Look after the client's home as if it were your own"], needs: ["Experience in fitted furniture or joinery", "A driving licence", "Calm, tidy habits and good manners"] },
  { slug: "project-lead-contract", title: "Project lead, contract", team: "contract-projects", path: "Office", location: "Copenhagen, Denmark", type: "Full-time", salary: "€56,000–€74,000", salaryMin: 56000, salaryMax: 74000, summary: "Run furniture for large buildings, from price to handover.", duties: ["Price and plan building projects", "Coordinate production with the construction programme", "Lead sample rooms and site handover"], needs: ["A background in architecture, engineering or construction", "Two or more years of project work", "Confidence on a building site"] },
  { slug: "furniture-designer", title: "Furniture designer", team: "design-studio", path: "Office", location: "Funen, Denmark", type: "Full-time", salary: "€50,000–€66,000", salaryMin: 50000, salaryMax: 66000, summary: "Find the next form in nature, then make it work as furniture.", duties: ["Research forms in nature", "Model by hand and on screen", "Work beside makers and programmers until it is buildable"], needs: ["A portfolio showing built work", "Strong 3D modelling and drawing skills", "An interest in how things are made"] },
  { slug: "frontend-developer", title: "Frontend developer", team: "digital-hiring", path: "Office", location: "Copenhagen or remote in the EU", type: "Full-time", salary: "€58,000–€78,000", salaryMin: 58000, salaryMax: 78000, summary: "Build a website as carefully as the furniture it shows.", duties: ["Build with Next.js and Tailwind", "Maintain Shopify and WordPress integrations", "Care about motion, speed and accessibility"], needs: ["Strong React and TypeScript skills", "Experience with headless commerce or CMS", "A good eye for type and movement"] },
  { slug: "financial-controller", title: "Financial controller", team: "finance-legal", path: "Office", location: "Funen, Denmark", type: "Full-time", salary: "€60,000–€80,000", salaryMin: 60000, salaryMax: 80000, summary: "Keep building contracts, deposits and reporting in order.", duties: ["Plan payment schedules for building contracts", "Prepare monthly reporting", "Work with project leads on pricing"], needs: ["A degree in finance or accounting", "Experience with long-term contracts", "Clear communication with non-finance colleagues"] },
];
export const getJob = (slug: string) => jobs.find((job) => job.slug === slug);

export const careerPaths = {
  Workshop: ["Apprentice", "Craftsperson", "Master"],
  Office: ["Junior", "Specialist", "Project lead"],
};

export const hiringSteps = [
  { title: "Send us your work", text: "A short application, plus something you've made or done. We don't ask for a cover letter." },
  { title: "A conversation", text: "Forty-five minutes on video with the team lead. We reply to everyone within ten working days." },
  { title: "A day with us", text: "Come to Funen, or the team's office, for a paid day working with the team." },
  { title: "Our answer", text: "You get a decision within a week, and you get the reasons either way." },
];

export type Article = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  author: string;
  image: string;
  body: string[];
};

export const articles: Article[] = [
  { slug: "why-we-stack-wood", title: "Why we stack wood like sediment", dek: "The strange physics behind the Canyon Table's contour lines.", date: "2026-09-18", author: "Mika Virtanen", image: "collection/canyon-table-closeup", body: ["Cut a curve through a stack of flat layers and each layer's edge becomes a line that wanders across the surface. It's why canyon walls look the way they do, and it's why contour maps work.", "On the Canyon Table we take advantage of it. The layers are dead level, but the carved wall makes them swell and narrow. The curves in the stripes aren't drawn at all. They're just what happens when you cut.", "The hard part is the glue line. It has to be thin enough to disappear, across 38 layers, in a table that weighs 250 kilos. That part took us the better part of a year."] },
  { slug: "one-board-in-three", title: "We reject one board in three", dek: "A day in the timber yard with Erik Sandberg.", date: "2026-07-02", author: "Lena Sato", image: "process/timber-drying", body: ["Erik doesn't use the moisture meter first. He walks down the stack, looks along the board and then puts a hand on it.", "About a third of what arrives never becomes furniture. Some of it has moved while drying. Some of it has a pattern that simply won't suit the piece. The rejected boards go to the apprentices, who need something to practise on.", "The meter comes out at the end, to confirm what he already thinks. In 24 years, he says, it has disagreed with him only a few times. He has kept count."] },
  { slug: "the-room-with-no-machines", title: "The room with no machines", dek: "Why the Atelier stays hand-only, 50 metres from eleven CNC routers.", date: "2026-05-11", author: "Ida Holt", image: "teams/atelier-carvers", body: ["People ask why we don't let the Atelier rough out their work on the CNC. It would save hundreds of hours. Nobody would see the difference, or so they say.", "The carvers would. A gouge tells you what the wood is doing, and that information changes the piece. Halfway through the Root Table, Giovanni found the grain turned against him in one root, and he moved the whole fork. No machine would have noticed.", "So the door stays shut. On one side, we do what only machines can do. On the other, we do what only hands can."] },
];
export const getArticle = (slug: string) => articles.find((article) => article.slug === slug);

export const natureShapes = {
  Water: "Waves, rain, ice, tides and deltas",
  Forest: "Roots, bark, seeds and canopies",
  Stone: "Strata, pebbles and sea caves",
  Wind: "Dunes, feathers and bending wheat",
  Mountain: "Ridges, contours and glaciers",
};

export const natureImages = {
  Water: "nature/water",
  Forest: "nature/forest",
  Stone: "nature/stone",
  Wind: "nature/wind",
  Mountain: "nature/mountain",
};
