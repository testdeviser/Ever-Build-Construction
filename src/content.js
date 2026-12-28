// PLACEHOLDER contact details: replace with the client's real ones before launch.
export const contact = {
  phone: '020 7946 0123',
  phoneHref: 'tel:+442079460123',
  email: 'hello@everbuild.example',
}

// PLACEHOLDER links: these open each site's front page. Paste the client's own page addresses,
// and delete the line for any network they do not use.
export const socials = [
  { icon: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/' },
  { icon: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/' },
  { icon: 'linkedin', name: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { icon: 'youtube', name: 'YouTube', href: 'https://www.youtube.com/' },
]

// Stock photos (Unsplash licence). Swap for the client's own project photos.
export const photo = (id, w, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`

export const services = [
  {
    id: 'building',
    slug: 'building-renovations',
    short: 'Building',
    name: 'Building & Renovations',
    text: 'Extensions, full rebuilds and whole-house renovations, from the groundwork to the last coat of paint.',
    items: ['Full house rebuilds', 'Home renovations', 'Extensions'],
    image: '1731168273756-e02cae42265b',
    alt: 'Tradesperson in a cap and gloves cutting board on a workbench beside a spirit level',
  },
  {
    id: 'kitchen',
    slug: 'kitchen-bathroom',
    short: 'Kitchen & bathroom',
    name: 'Kitchen & Bathroom',
    text: 'New layouts, fitting, tiling and finishing for the two rooms that work hardest.',
    items: ['Kitchen renovations', 'Bathroom renovations'],
    image: '1556912167-f556f1f39fdf',
    alt: 'Kitchen with a timber island, white tiles and globe pendant lights',
  },
  {
    id: 'roof',
    slug: 'roofing-loft-solutions',
    short: 'Roofing & loft',
    name: 'Roofing & Loft Solutions',
    text: 'Keep the weather out, then put the space underneath to good use.',
    items: ['Roofing', 'Loft storage', 'Loft installation'],
    image: '1635424824849-1b09bdcc55b1',
    alt: 'Roofer in a hi-vis top and safety harness working on a dark tiled roof',
  },
  {
    id: 'garden',
    slug: 'gardens-driveways',
    short: 'Garden & drive',
    name: 'Gardens & Driveways',
    text: 'Patios, paths, planting and parking that suit the house and drain properly.',
    items: ['Garden improvements', 'Driveway installation'],
    image: '1711098256574-7b497260cdc9',
    alt: 'Stone patio with a dining table behind a red brick house',
  },
  {
    id: 'windows',
    slug: 'windows-installation',
    short: 'Windows',
    name: 'Windows & Installation',
    text: 'New and replacement windows, chosen to match the age and style of your home.',
    items: ['Window installation', 'Window replacement'],
    image: '1775359924001-9cf0e5d3adf5',
    alt: 'Bright room with tall new white-framed windows looking out to trees',
  },
  {
    id: 'repairs',
    slug: 'repairs-maintenance',
    short: 'Repairs',
    name: 'Repairs & Maintenance',
    text: 'The small jobs that stop big ones: leaks, gutters, joinery, plaster and general upkeep.',
    items: ['Property repairs', 'Home maintenance'],
    image: '1595844730289-b248c919d6f9',
    alt: 'Tradesperson measuring a length of timber',
  },
]

export const steps = [
  { title: 'Talk it through', text: 'Tell us what you want to change. We ask about the property, your budget and your timing.', get: 'A clear idea of what is possible' },
  { title: 'Plan and quote', text: 'We agree the scope of work, look at the options and set out the costs in writing.', get: 'A written quote to consider' },
  { title: 'Build', text: 'Work gets underway in the agreed order, and we keep you up to date as it moves along.', get: 'Regular progress updates' },
  { title: 'Walk round together', text: 'We go through the finished work with you, room by room, and deal with anything outstanding.', get: 'A finished job you have checked' },
]

// `short` is the big answer. `guide` links to that entry of `guides`; otherwise `next` goes to the quote form with `pick` ticked.
export const faqs = [
  { q: 'Do you take on small jobs?', short: 'Yes', a: 'Repairs and maintenance is one of our six services, so a single leak or a sticking door is as welcome as a full renovation.', next: 'Tell us about it', pick: ['repairs'], image: '1595844730289-b248c919d6f9' },
  { q: 'Can one project cover several services?', short: 'Yes, many do', a: 'A kitchen extension can involve building work, windows, roofing and a new patio. Choose every service that applies when you ask for a quote.', next: 'Choose services', image: '1692890658969-9d1bf60e6111' },
  { q: 'Will I need planning permission?', short: 'It depends', a: 'Many smaller extensions and loft conversions in England are permitted development. Flats, listed buildings and conservation areas have tighter rules.', guide: 0, image: '1723321352470-5483ee2a6495' },
  { q: 'Do replacement windows need approval?', short: 'Yes', a: 'In England and Wales they must meet Building Regulations. Listed buildings, and some homes in conservation areas, may need consent as well.', next: 'Ask about windows', pick: ['windows'], image: '1775359924001-9cf0e5d3adf5' },
  { q: 'Can I pave my front garden?', short: 'Usually', a: 'In England, paving that lets water through, or drains to a lawn or border, does not normally need permission. Hard paving over five square metres that drains to the road does.', guide: 3, image: '1711098256574-7b497260cdc9' },
  { q: 'How much will my project cost?', short: 'It varies', a: 'Size, materials and the condition of the property all affect the price. Send us the details and we will talk it through before putting a quote together.', next: 'Get a free quote', image: '1682888813913-e13f18692019' },
]

// SAMPLE projects using stock photos. Replace title, image and alt with the client's own jobs,
// then set sample to false to remove the "Sample project" label.
export const projects = [
  { service: 'building', sample: true, title: 'Open-plan family extension', image: '1662557499734-36c037676f19', alt: 'Open-plan room with a grey kitchen island, dining table, rooflight and glazed doors' },
  { service: 'kitchen', sample: true, title: 'Two-tone fitted kitchen', image: '1631048498692-af6262577031', alt: 'Kitchen with white wall units, dark base units, brass handles and a window over the sink' },
  { service: 'roof', sample: true, title: 'New tiled roof and gables', image: '1710883727434-01c65fc14c76', alt: 'Detached brick house with a tiled roof, gables and a double garage' },
  { service: 'garden', sample: true, title: 'Garden room and paving', image: '1655109371498-30745747d279', alt: 'Pale paved garden with raised beds and a small timber summer house' },
  { service: 'windows', sample: true, title: 'Sash windows for a brick front', image: '1607900840367-a83dcd63296d', alt: 'Red brick house front with white sash windows and a pale front door' },
  { service: 'repairs', sample: true, title: 'Cottage row, made good', image: '1604166167486-af78ebd50897', alt: 'Row of red brick cottages with white windows and doors' },
  { service: 'building', sample: true, title: 'Rear extension with folding doors', image: '1740677833857-922c3bf2871b', alt: 'Bright rear extension with folding garden doors and two rooflights, nearly finished' },
  { service: 'garden', sample: true, title: 'Small garden, properly planned', image: '1719324924230-63781a3f18b9', alt: 'Garden with a lawn, pale paving, a painted shed and outdoor seating' },
  { service: 'kitchen', sample: true, title: 'Timber kitchen with island', image: '1600122272511-c85c3a0209f9', alt: 'Kitchen with tall timber units and a dark island with stools' },
  { service: 'roof', sample: true, title: 'Slate roof with a clean valley', image: '1711386953560-49244b9522ff', alt: 'Slate roof slopes meeting in a valley beside stone walls' },
  { service: 'repairs', sample: true, title: 'Outside walls, repaired and painted', image: '1612935089040-89195ef54677', alt: 'Large pale house surrounded by scaffolding' },
  { service: 'windows', sample: true, title: 'Pale sashes in red brick', image: '1773402208827-97c7cc7d4246', alt: 'Red brick wall with pale sash windows' },
]

// SAMPLE reviews for layout only. Replace stars, ticks, quote, name and place with real customers' words,
// then set sample to false to change the "Sample review" stamp to "Signed off". Never publish samples as real.
export const reviews = [
  { service: 'building', sample: true, stars: 5, ticks: ['Kept up to date', 'Agreed plan followed', 'Left tidy'], quote: 'We knew what was happening each week, and the new room feels like it was always part of the house.', name: 'Customer name', place: 'Town' },
  { service: 'kitchen', sample: true, stars: 5, ticks: ['Tiling checked', 'Everything working', 'Left tidy'], quote: 'The kitchen finally works for the whole family. The tiling is lovely and the worktops line up perfectly.', name: 'Customer name', place: 'Town' },
  { service: 'roof', sample: true, stars: 5, ticks: ['Photos shared', 'Options explained', 'Left tidy'], quote: 'They showed us photos of the problem, explained the options and left the garden as they found it.', name: 'Customer name', place: 'Town' },
  { service: 'garden', sample: true, stars: 5, ticks: ['Level paving', 'Drains well', 'Left tidy'], quote: 'The patio is level, it drains well and we have eaten outside every dry evening since.', name: 'Customer name', place: 'Town' },
  { service: 'windows', sample: true, stars: 5, ticks: ['Opens and locks', 'Plaster made good', 'Left tidy'], quote: 'The front of the house looks right again, and the bedrooms are much quieter at night.', name: 'Customer name', place: 'Town' },
  { service: 'repairs', sample: true, stars: 5, ticks: ['Gutter clear', 'Door eased', 'Left tidy'], quote: 'One visit sorted the gutter, a sticking door and the damp patch we had been putting off.', name: 'Customer name', place: 'Town' },
]

// Home guides. Planning rules are for England; recheck them before launch. `rules` shows the check-with-your-council line.
export const guides = [
  {
    service: 'building',
    rules: true,
    slug: 'extend-without-planning-permission',
    title: 'Can you extend without planning permission?',
    intro: 'Many single-storey extensions in England can go ahead under permitted development, if they stay inside set limits.',
    image: '1692890658969-9d1bf60e6111',
    alt: 'Rear extension mid-build with fresh plaster, a rooflight and folding doors',
    parts: [
      ['The usual size limits', 'A single-storey rear extension can normally reach 3 metres beyond the original rear wall, or 4 metres on a detached house. It must be no more than 4 metres high.'],
      ['Going further', 'You may be able to build up to 6 metres, or 8 metres on a detached house. The council has to consult your neighbours first.'],
      ['When the limits do not apply', 'Flats and maisonettes do not have these rights. Conservation areas, listed buildings and some newer estates have tighter rules.'],
      ['Building Regulations are separate', 'Most extensions need Building Regulations approval even when planning permission is not required. It covers structure, fire safety, insulation and drainage.'],
    ],
  },
  {
    service: 'kitchen',
    slug: 'before-pricing-a-kitchen',
    title: 'Five things to settle before pricing a kitchen',
    intro: 'A clear brief gets you a clearer quote. Sort these out before you choose a single door handle.',
    image: '1588854337236-6889d631faa8',
    alt: 'Dark fitted kitchen with a marble-effect worktop and timber floor',
    parts: [
      ['Is the layout staying?', 'Moving a sink, hob or boiler means moving pipes, cables or gas. Keeping them in place usually costs less.'],
      ['Are any walls coming out?', 'Find out early whether a wall is load bearing. It changes the design, the budget and the approvals you need.'],
      ['What is staying?', 'List the appliances, flooring and units you want to keep, with their sizes.'],
      ['Where do you need power?', 'Walk through a normal day and note every socket and light you reach for.'],
      ['How will you cook meanwhile?', 'Plan a temporary corner with a kettle, microwave and sink access before work begins.'],
    ],
  },
  {
    service: 'roof',
    slug: 'check-your-roof-from-the-ground',
    title: 'Check your roof without leaving the ground',
    intro: 'Ten minutes with a pair of binoculars, twice a year, can catch a small problem before it becomes a leak.',
    image: '1743292831470-44c75f2b9701',
    alt: 'Close view of overlapping dark roof slates',
    parts: [
      ['Look for gaps and slips', 'Slates or tiles that sit crooked, or lines that are no longer straight, are worth a closer look.'],
      ['Follow the edges', 'Check the ridge, the chimney and any join with a wall. Missing mortar and lifted lead let water in.'],
      ['Watch it in the rain', 'Overflowing gutters or a damp streak on the wall often mean a blockage or a failed joint.'],
      ['Then look in the loft', 'On a bright day, turn the light off and look for daylight. Feel for damp timber and check for stains.'],
      ['Leave the climbing to us', 'Do not go on the roof yourself. Photos taken from the ground are enough to start a conversation.'],
    ],
  },
  {
    service: 'garden',
    rules: true,
    slug: 'paving-a-front-garden',
    title: 'Paving a front garden the right way',
    intro: 'Where the rain goes decides whether you need permission, and whether you end up with a puddle by the door.',
    image: '1719324923613-ff0884b031ed',
    alt: 'Pale stone patio with garden furniture and a painted shed',
    parts: [
      ['Permeable is simplest', 'In England you do not normally need planning permission if the surface lets water through, or drains to a lawn or border.'],
      ['The five square metre rule', 'You will need permission to cover more than five square metres with hard paving that sends rainwater to the road.'],
      ['Crossing the pavement', 'A new driveway often needs a dropped kerb. The council must approve that separately.'],
      ['Mind the damp course', 'Finished paving should sit below the damp-proof course of the house and slope away from the wall.'],
    ],
  },
]

// Inner page copy for each service. `covers` matches the service list, `ready` helps the visitor prepare,
// `know` holds general facts (rules are for England; recheck before launch).
export const details = {
  building: {
    image: '1593623671658-6b842c7f9697', alt: 'Two-storey rear extension in blockwork behind scaffolding',
    covers: [
      ['Full house rebuilds', 'Taking a tired property back to its structure and putting it together again, from floors and walls to wiring, plaster and paint.'],
      ['Home renovations', 'Reworking the rooms you already have: opening up walls, moving doors and bringing older spaces up to date.'],
      ['Extensions', 'Adding space to the back, the side or above, and joining it to the house so old and new feel like one home.'],
    ],
    ready: ['Rough room sizes, or an estate agent floor plan', 'Photos of the inside and outside', 'What you want more of: light, space or storage'],
    know: [
      ['Sharing a wall with next door?', 'Work on or near a shared wall can fall under the Party Wall Act in England and Wales. You may need to give your neighbours written notice first.'],
      ['Planning is only half of it', 'Most extensions need Building Regulations approval, even when planning permission is not required.'],
      ['Decide the inside early', 'Sockets, radiators and lighting are far easier to place before the walls are plastered.'],
    ],
  },
  kitchen: {
    image: '1631048498692-af6262577031', alt: 'Kitchen with white wall units, dark base units and brass handles',
    covers: [
      ['Kitchen renovations', 'Layout, units, worktops, tiling, lighting and the finishing touches, planned around how you cook and who is usually in the room.'],
      ['Bathroom renovations', 'Baths, showers, basins, tiling and storage, with proper waterproofing behind everything you can see.'],
    ],
    ready: ['Room measurements, including windows and doors', 'A list of appliances you want to keep', 'Two or three pictures of rooms you like'],
    know: [
      ['Gas and electrics', 'Gas work must be done by a Gas Safe registered engineer. In England, new circuits and some bathroom electrics must meet Building Regulations.'],
      ['Moving the sink costs more', 'Keeping water, waste and gas where they are is usually the simplest way to protect a budget.'],
      ['Bathrooms need to breathe', 'Plan the extractor fan at the start. It protects the paint, the ceiling and the grout.'],
    ],
  },
  roof: {
    image: '1711386953560-49244b9522ff', alt: 'Slate roof slopes meeting in a valley beside stone walls',
    covers: [
      ['Roofing', 'Repairs and re-covering for tiled and slate roofs, along with the ridges, valleys and edges that keep water out.'],
      ['Loft storage', 'Boarding, hatches and ladders that make the space easy to reach, while leaving room for the insulation to work.'],
      ['Loft installation', 'Turning an unused loft into a room, with the floor, stairs, light and insulation it needs.'],
    ],
    ready: ['Photos taken from the ground, front and back', 'The height at the tallest point of the loft', 'When you first noticed any leak or stain'],
    know: [
      ['A loft room is more than boards', 'A loft conversion needs Building Regulations approval. It covers the floor strength, stairs, fire safety and insulation.'],
      ['Re-covering most of a roof', 'Replacing a large part of the roof covering can need Building Regulations approval too, even with matching tiles.'],
      ['Leave the insulation its depth', 'Squashing loft insulation under boards makes it less effective. Raised boarding avoids that.'],
    ],
  },
  garden: {
    image: '1779819710802-5906b4aaeba1', alt: 'Pale stone paving edged with lawn and planting',
    covers: [
      ['Garden improvements', 'Patios, paths, steps, raised beds and planting, laid out so the garden is easy to use and look after.'],
      ['Driveway installation', 'New driveways with a solid base, clean edges and somewhere sensible for the rain to go.'],
    ],
    ready: ['Rough length and width of the space', 'Where the sun falls in the afternoon', 'How many cars you need to park'],
    know: [
      ['Where will the rain go?', 'In England, front paving that lets water through, or drains to a border, does not normally need planning permission.'],
      ['Crossing the pavement', 'A new driveway often needs a dropped kerb, which the council must approve separately.'],
      ['Keep below the damp course', 'Finished paving should sit below the damp-proof course of the house and slope away from the wall.'],
    ],
  },
  windows: {
    image: '1607400201515-c2c41c07d307', alt: 'Gloved hand sealing the gap around a new window frame',
    covers: [
      ['Window installation', 'Windows for new openings, extensions and loft rooms, fitted, sealed and finished inside and out.'],
      ['Window replacement', 'Old frames out and new ones in, with the plaster and sills made good around them.'],
    ],
    ready: ['How many windows, and which floors they are on', 'A photo of each one from outside', 'Whether the house is listed or in a conservation area'],
    know: [
      ['Replacements have rules too', 'In England and Wales, replacement windows must meet Building Regulations. Keep the certificate, as a buyer may ask for it.'],
      ['Listed or in a conservation area?', 'Listed buildings need consent to change windows, and some conservation areas have extra controls. Check with the council first.'],
      ['Match the house', 'Sash, casement or tilt and turn: the shape of the frame changes the face of a house more than its colour does.'],
    ],
  },
  repairs: {
    image: '1645651964715-d200ce0939cc', alt: 'Drill, hammer and screws laid out on a wooden workbench',
    covers: [
      ['Property repairs', 'Leaks, gutters, damaged plaster, sticking doors, loose tiles and worn joinery, put right before they spread.'],
      ['Home maintenance', 'Regular upkeep inside and out, so small signs of wear are dealt with while they are still small.'],
    ],
    ready: ['A photo of the problem, and one from further back', 'When it started, and whether it is getting worse', 'A short list of anything else that needs doing'],
    know: [
      ['Save up the small jobs', 'Several little repairs on one list are usually simpler to plan than a separate visit for each.'],
      ['Damp is a symptom', 'Painting over a damp patch hides it for a while. Find where the water gets in first.'],
      ['Older homes and asbestos', 'Homes built before 2000 can contain asbestos. If a material looks suspect, do not drill, sand or break it.'],
    ],
  },
}

// Projects that usually call for more than one service
export const combos = [
  { title: 'The kitchen extension', text: 'More floor, more light and a door to the garden.', services: ['building', 'kitchen', 'windows', 'garden'] },
  { title: 'The loft room', text: 'A bedroom or a study in space you already own.', services: ['roof', 'building', 'windows'] },
  { title: 'The front of the house', text: 'New windows, a tidy drive and the small repairs.', services: ['windows', 'garden', 'repairs'] },
]

export const principles = [
  ['Say it plainly', 'You get the options, the likely snags and the costs in words that make sense, before you decide.'],
  ['One plan for every trade', 'Roof, kitchen, windows and garden sit on the same plan, so one job is ready for the next.'],
  ['Put it in writing', 'The work and the price are set out in a written quote, so everyone is looking at the same page.'],
  ['Finish together', 'We walk round with you at the end and deal with anything outstanding.'],
]
