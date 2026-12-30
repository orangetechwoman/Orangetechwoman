// All site content lives here. Edit it, then run:  node _build/build.mjs
export const site = {
  home: 'https://orangetechwoman.com', // full address, needed for the picture shown when a link is shared (assets/share.png)
  lightMode: false, // light version is parked, not deleted: set to true and rebuild to bring back the sun button and the white theme
  name: 'Adedoyin Akinsanya',
  handle: 'Orange',
  brand: 'theorange techwoman',
  email: 'orangetechwoman@gmail.com',
  location: 'Lagos, Nigeria',
  cv: 'assets/cv.pdf', // drop your CV here
  behance: 'https://www.behance.net/adedoyinzainab1',
  socials: [
    ['Behance', 'https://www.behance.net/adedoyinzainab1'],
    ['X', 'https://x.com/orangetechwoman'],
    ['Instagram', 'https://www.instagram.com/orangetechwoman'],
    ['TikTok', 'https://www.tiktok.com/@orangetechwoman'],
  ],
  // Rotating headline on the Home page.
  funFacts: [ // the switching headline in the Fun facts section on Home
    // Each fact is exactly 4 lines so the headline never changes height. Wrap the squiggled word in *stars*. Keep each line under 14 characters.
    ['I have fun', '*designing*', 'retro', 'posters'],
    ['I draw', 'Nigerian', 'nostalgia in', 'bold *vector*'],
    ['Just so you', 'know, orange', 'is *not* my', 'best colour'],
    ['I also design', 'brands,', '*packaging*', 'and apps'],
    ['I turn small', 'generators &', 'drums into', '*legends*'],
    ['I gave myself', '*100 days* to', 'learn to draw', 'in vector'],
    ['One orange', 'got *sliced*', 'to make my', 'logo'],
    ['I once put', 'ofada rice on', 'collectible', '*stickers*'],
    ['There’s a bus', 'on this site', 'and it makes', '*noise*'],
    ['I turned a', 'food promo', 'into a campus', '*newspaper*'],
  ],
  // Cards shown one at a time in the Home hero (first card shows first). [image path under images/, label]. Swap in any project images.
  heroStack: [
    ['100-days-of-illustration/cover', '100 Days / Day 100'],
    ['100-days-of-illustration/07', '100 Days / Day 48'],
    ['100-days-of-illustration/02', '100 Days / Day 67'],
    ['100-days-of-illustration/03', '100 Days / Day 62'],
    ['100-days-of-illustration/04', '100 Days / Day 4'],
    ['100-days-of-illustration/05', '100 Days / Day 5'],
    ['100-days-of-illustration/06', '100 Days / Day 6'],
    ['100-days-of-illustration/08', '100 Days / Day 8'],
    ['100-days-of-illustration/09', '100 Days / Day 9'],
    ['100-days-of-illustration/10', '100 Days / Day 10'],
  ],
  // Stand-in pictures for Work-page cards whose own images/<slug>/cover.* does not exist yet. A real cover replaces its stand-in automatically.
  standIns: {
   
  },
  marquee: ['Retro posters', 'Vector illustration', 'Brand identity', 'Social campaigns', 'Packaging', 'Product design'],
  homeFeatured: ['afrika', '100-days-of-illustration', 'fresh-cookie-lab-ads'], // projects shown big on Home, in this order
  deck: [
    // [number, pill, title, line, Work-page filter the arrow opens]
    ['01', 'Posters', 'Retro/Y2K posters', 'Old-school type, loud colour, zero chill.', 'Posters'],
    ['02', 'Vector', 'Vector illustration', 'Retro, bold, drawn point by point.', 'Illustration'],
    ['03', 'Brand', 'Brand identity & systems', 'Marks, type and rules that hold up.', 'Branding'],
    ['04', 'Social', 'Social & campaign assets', 'Loud posts built to stop the scroll.', 'Social'],
    ['05', 'Packaging', 'Packaging designs', 'Boxes and labels you want to keep.', 'Packaging'],
  ],
  filters: ['All', 'Posters', 'Illustration', 'Branding', 'Packaging', 'UI & Web', 'Social'],
};

const profile = site.behance;

export const projects = [
  {
    slug: '100-days-of-illustration', tv: { dir: 'days', shows: [
      ['cover', [50, 40, 92], [50, 58, 92]],
      ['07', [50, 36, 88], [50, 60, 88]],
      ['01', [52, 36, 90], [55, 56, 90]],
      ['03', [49, 38, 88], [50, 66, 88]],
      ['12', [50, 28, 90], [50, 64, 90]],
      ['05', [50, 42, 92], [50, 58, 92]],
      ['02', [55, 30, 90], [46, 62, 90]],
      ['10', [50, 40, 92], [50, 66, 92]],
      ['04', [50, 38, 92], [50, 60, 92]],
      ['09', [50, 42, 92], [50, 58, 92]],
      ['06', [50, 36, 92], [50, 60, 92]],
      ['08', [56, 40, 88], [58, 62, 88]],
      ['11', [50, 36, 90], [50, 68, 90]],
    ] } /* Work page TV. Each show: [image in assets/<dir>/, start view, end view]; view = [centre x %, centre y %, width %] */, n: '01', name: '100 Days of Illustration', type: 'Self-initiated challenge',
    filters: ['Illustration', 'Posters'], tags: ['Illustration', 'Challenge'],
    blurb: 'One hundred days of learning vector illustration in Figma, from shaky first shapes to finished posters.',
    title: '100 DAYS OF ILLUSTRATION.', accent: '100 DAYS',
    intro: 'A daily challenge to learn vector illustration from scratch. Instead of waiting until I felt ready, I committed to 100 consecutive days of learning, experimenting and creating with vector tools.',
    meta: [['My role', 'Illustrator & graphic designer'], ['Duration', '100 days'], ['Tools', 'Figma, Adobe Illustrator'], ['Outcome', '80+ vector illustrations']],
    brief: ['Why 100 days?', 'I was already comfortable with graphic design, but illustration was a skill I had barely explored. I wanted to become more confident creating illustrations from scratch while building the discipline to practise consistently.'],
    answer: ['What I did', 'One piece a day. I started with shapes, cubes, spheres and the Pen Tool, then moved on to people, type-led posters and everyday objects, sharing the sketch beside the final piece.'],
    quote: 'It was not about being ready. It was about showing up every day.',
    decisions: [
      ['Shapes before posters', 'Cubes, spheres and Boolean operations came first. Understanding how forms are built made everything after them easier.'],
      ['Befriending the Pen Tool', 'Anchor points and curves felt unnecessarily difficult at first. Repetition made them intuitive, and then I started thinking about what I wanted to achieve with them.'],
      ['Sketch, outline, colour', 'Every piece followed the same path: a rough sketch, a clean outline, then the colour that makes it pop.'],
    ],
    galleryTitle: 'A few favourites', gallery: 12, galleryFrom: 4, shape: 'port',
    reflections: [['Commit to long-term learning', 'Showing up daily mattered more than feeling ready.'], ['Trust gradual progress', 'Small improvements stack up quietly into real skill.'], ['Embrace the beginner stage', 'The uncomfortable part is where the growth happens.']],
    url: null,
  },
  {
    slug: 'platter-bistro', billboard: 15 /* Work page billboard: number of posters in assets/billboard/ (01.webp ...) */, n: '02', name: 'Platter Bistro', type: 'Promotional posters',
    filters: ['Posters', 'Social'], tags: ['Posters', 'Social'],
    blurb: 'Ongoing designs for a bistro and grills: sales, menus and announcements, all loud and all hungry.',
    title: 'PLATTER BISTRO, SERVED HOT.', accent: 'SERVED HOT.',
    intro: 'Promotional designs for Platter Bistro: loud red, glossy food and headlines you can read from across the room.',
    meta: [['My role', 'Graphic designer'], ['Type', 'Promotional posters'], ['Tools', 'Adobe tools, Figma'], ['Deliverables', 'Posters, menus, announcements']],
    brief: ['The brief', 'Sales, weekly menus, events and holiday notices, all in a feed full of other food. Every design had to say its one thing fast and still look like Platter.'],
    answer: ['My answer', 'One loud kit: mostly red fields, big tight headlines, yellow stickers and close-up food, with small vector extras like pepper and onion rings floating around.'],
    quote: 'One message, said loudly.',
    decisions: [
      ['The yellow sticker', 'Big headlines sit in a yellow badge with a thick black outline. It carries sales, gift trays and Hot Bowl Friday, so the posters read as one family.'],
      ['Food up close', 'The food takes up the bottom half, big and cropped close, so you get hungry before you read the details.'],
      ['Platter Times Daily', 'For back to school, the promo became a campus newspaper: funny headlines, a letter to Platter and a “most wanted” pasta.'],
    ],
    galleryTitle: 'More from the menu', gallery: 14, galleryFrom: 4, shape: 'port',
    ars: { cover: '4/5' }, galAr: '4/5', order: [8, 10, 6, 9, 5, 4, 12, 3, 11, 7, 13, 1, 14, 'cover', 2, 6, 9, 10, 8, 4], pos: { 4: '50% 85%', 5: '50% 70%' }, // gallery frames are 4:5; pos = which part of a taller poster stays in view
    reflections: [['Say one thing', 'One message per poster keeps it easy to read.'], ['Crop close', 'Tight food photography feels hotter.'], ['Build a kit', 'A few repeated parts keep every design in one family.']],
    url: null,
  },
  {
    slug: 'fresh-cookie-lab-packaging', box: true /* Work page shows the kit box opening (assets/box.js) */, n: '03', name: 'Fresh Cookie Lab Packaging', type: 'Packaging',
    filters: ['Packaging', 'Branding'], tags: ['Packaging', 'Branding'],
    blurb: 'A modern feminine care brand with a clean, soft and confident identity.',
    title: 'FRESH COOKIE LAB, PACKAGED.', accent: 'PACKAGED.',
    intro: 'A modern feminine care brand that redefines intimate wellness through thoughtful design, confidence and everyday comfort.',
    meta: [['My role', 'Designer'], ['Fields', 'Branding, graphic design, packaging'], ['Worked with', 'MILLZ (project owner)'], ['Published', 'July 2026']],
    brief: ['The brief', 'Build a clean, approachable and premium identity for a feminine care brand, and carry it onto everyday product packaging.'],
    answer: ['My answer', 'Soft aesthetics and refreshing colour on packaging that feels confident rather than clinical.'],
    galleryTitle: 'The work', gallery: 6, shape: 'port',
    team: [['MILLZ', 'Project owner'], ['Adedoyin Akinsanya', 'Designer']],
    url: 'https://www.behance.net/gallery/252609241/FRESH-COOKIE-LAB-PRODUCTS-PACKAGING',
  },
  {
    slug: 'naija-nostalgia', disc: true /* Work page shows a spinning DVD */, n: '04', name: 'Naija Nostalgia', type: 'Poster series',
    filters: ['Posters', 'Illustration'], tags: ['Illustration', 'Poster series'],
    blurb: 'A tongue-in-cheek poster series about the small-generator era, when “I better pass my nebo” was a status symbol.',
    title: 'NAIJA NOSTALGIA, PLUGGED IN.', accent: 'PLUGGED IN.',
    intro: 'A poster series for everyone who grew up with the roar of the small generator. Each poster treats an old household object like a legend.',
    meta: [['My role', 'Vector illustrator'], ['Type', 'Poster series'], ['Tools', 'Adobe tools, Figma'], ['Deliverables', '4 posters, speech-bubble set, fact sheet']],
    brief: ['The brief', 'Make people say “ah, I remember that.” The small generator was the star of an era: the sound, the smoke and the neighbour who had one when you didn’t.'],
    answer: ['My answer', 'Draw it like a legend. Halftone grain, comic speech bubbles in pidgin and a tombstone-style fact sheet turn a noisy machine into museum-grade nostalgia.'],
    quote: 'Museum-grade nostalgia and a legendary street icon.',
    decisions: [
      ['Speech bubbles in pidgin', 'The posters talk like the street does. “E don on?” and “yeeEE!” do the storytelling before any caption.'],
      ['Grain you can feel', 'A halftone print texture sits on top of flat vector colour, so everything looks pulled from an old poster wall.'],
      ['The fact sheet', 'One poster reads like an obituary card: peak era, main job, cause of death, legacy. Humour with a straight face.'],
    ],
    galleryTitle: 'All posters', gallery: 4, shape: 'port',
    reflections: [['Humour travels', 'A joke people recognise is the best hook.'], ['Texture is a colour', 'Grain did as much work as the palette.'], ['Write like people talk', 'Pidgin made the posters feel local.']],
    url: null,
  },
  {
    slug: 'afrika', drum: true /* Work page shows the 3D talking drum */, n: '05', name: 'AFRIKA', type: 'Poster series',
    filters: ['Posters', 'Illustration'], tags: ['Editorial', 'Poster series'],
    blurb: 'A poster study of African culture: West African talking drums and the Eyo masquerade of Lagos Island.',
    title: 'AFRIKA', accent: '',
    intro: 'A self-initiated study of African culture in two parts: the drum that speaks, and the Eyo masquerade who walks the streets of Lagos Island dressed in white.',
    meta: [['My role', 'Designer & art director'], ['Type', 'Self-initiated poster series'], ['Tools', 'Figma'], ['Deliverables', '7 posters in two parts']],
    brief: ['The brief', 'Explore African culture through dance, music and masquerade festivals. Show that a drum is a language, not just a sound, and respect a living tradition while still making posters people stop for.'],
    answer: ['My answer', 'Let the type perform. For the drum, the headline stretches until it vibrates above a single drum lit like a stage. For Eyo, the letters stand as tall as the figure and the white cloth fills the frame.'],
    quote: 'Where rhythm becomes a language.',
    decisions: [
      ['Type that vibrates', 'On the drum posters, the headline is stretched wide with a colour-split glow, so it looks like it is humming.'],
      ['One light, one subject', 'The drum is lit warm against pure black. Nothing else competes with the skin and the rope.'],
      ['Letters as architecture', 'EYO runs vertically down the left edge, fading into the white cloth like part of the costume.'],
      ['White on white', 'The Eyo palette follows the cloth: cream, soft plum and a touch of gold from the hat.'],
    ],
    galleryTitle: 'All posters', gallery: 7, shape: 'port',
    reflections: [['Type can be the image', 'The headline carries as much weight as the photo.'], ['Respect the source', 'Short, accurate captions beat long ones.'], ['Scale tells a story', 'Tall letters made the figure feel huge.']],
    url: 'https://www.behance.net/gallery/258483805/Afrika',
  },
  {
    slug: 'koma-wa-ooo', bus: true /* Work page shows the danfo driving past */, n: '06', name: 'Koma Wa Ooo', type: 'Brand identity',
    filters: ['Posters', 'Branding'], tags: ['Food & beverage', 'Brand'],
    blurb: 'Hot ofada rice, local but modern. Price-tag posters, stamp borders and a sheet of collectible stickers.',
    title: 'KOMA WA OOO', accent: 'OOO',
    intro: 'A modern Nigerian food brand built from everyday Lagos food: buka culture, street-side cravings and soft-life moments.',
    meta: [['My role', 'Brand & visual designer'], ['Type', 'Brand identity'], ['Tools', 'Photoshop, Figma'], ['Deliverables', 'Identity system, signage, packaging, campaign visuals, mockups']],
    brief: ['The brief', 'Make everyday Lagos food feel modern without losing its soul, with bold typography, warm local colours and expressive layouts.'],
    answer: ['My answer', 'Postage-stamp borders, a bold price tag in the corner and a cheeky question for a headline. Then a sticker sheet that turns the posters into collectibles.'],
    quote: 'What is ofada without offals?',
    decisions: [
      ['Price as a headline', 'The naira price sits large in the top corner, because that is what hungry people check first.'],
      ['Stamp borders', 'Each poster is framed like a stamp, the same idea this site uses for its work.'],
      ['Collectibles', 'A sticker sheet with a cola bottle, badges and the Koma wordmark gives fans something to keep.'],
    ],
    galleryTitle: 'All posters', gallery: 4, shape: 'port',
    reflections: [['Price sells', 'Putting it up top removed a step.'], ['Make it collectible', 'Stickers turned posters into a set.'], ['Ask a question', 'A cheeky line beats a plain slogan.']],
    url: 'https://www.behance.net/gallery/249435861/Koma-Branding',
  },
  {
    slug: 'fresh-cookie-lab-ads', feed: ['fcl', 15] /* Work page: scrolling 3-column grid of assets/fcl/01-15.jpg */, n: '07', name: 'Fresh Cookie Lab', type: 'Ads & social media',
    filters: ['Posters', 'Social'], tags: ['Social', 'Posters'],
    blurb: 'Recent ad and social media designs made for Fresh Cookie Lab.',
    title: 'ADS THAT FEEL FRESH.', accent: 'FRESH.',
    intro: 'Recent ad designs and social media designs made for Fresh Cookie Lab.',
    meta: [['My role', 'Graphic designer'], ['Fields', 'Graphic design, advertising, poster design'], ['Tools', 'Photoshop, Figma'], ['Published', 'June 2026']],
    note: 'Below are recent ad designs and social media designs I worked on for Fresh Cookie Lab.',
    galleryTitle: 'The work', gallery: 14, shape: 'port', ar: '4/5',
    url: 'https://www.behance.net/gallery/251012787/Fresh-Cookie-lab-Ads-and-social-media-designs',
  },
  {
    slug: 'pako', saw: true /* Work page shows the saw trimming the PAKO board (assets/wood.js) */, n: '08', name: 'PAKO', type: 'Brand identity & app',
    filters: ['Branding', 'UI & Web'], tags: ['Branding', 'UI & Web'],
    blurb: 'A Nigerian furniture restoration brand named after the thing it fixes, not the thing it builds.',
    title: 'PAKO, FURNITURE RENEWED.', accent: 'RENEWED.',
    intro: 'A Nigerian furniture restoration and design brand built on one honest contradiction: the name means rough, raw, unfinished timber, the opposite of what the brand delivers.',
    meta: [['My role', 'Brand designer & product designer'], ['Fields', 'Branding, graphic design, UI/UX'], ['Tools', 'Photoshop, Figma, Canva'], ['Published', 'August 2026']],
    brief: ['The brief', 'Pako means rough, raw, unfinished wood, the opposite of what this brand delivers. We named it after the thing we fix, not the thing we build.'],
    answer: ['My answer', 'An identity built on renewal and transformation: a mark, a custom wordmark and an app that makes getting a restoration estimate as easy as sending a photo.'],
    quote: 'Nothing here pretends to be more polished than it is, except the furniture.',
    decisions: [
      ['Two chairs, one infinity', 'The icon shows two chairs forming an infinity symbol, standing for renewal, endless life and sustainable design.'],
      ['A wordmark that keeps going', 'The custom type carries the same rounded, continuous language as the icon, so the brand feels unified and easy to remember.'],
      ['An honest estimate, in an app', 'Getting a real estimate should not need a shop visit. The Pako app lets anyone photograph a piece, get an honest answer and track it through to delivery.'],
    ],
    galleryTitle: 'The work', gallery: 9, shape: 'port',
    team: [['Adedoyin Akinsanya', 'Brand & product designer'], ['Emmabryan', 'Brand designer'], ['Boluwatife Adekogba', 'Brand designer'], ['Oaikheana Daniel', 'Poster & social media designer']],
    url: 'https://www.behance.net/gallery/253422925/PAKO-Brand-identity-Case-study',
  },
];

for (const p of projects) { if (!p.url) p.url = profile; p.urlLabel = p.url === profile ? 'See more on Behance' : 'See the full project on Behance'; }

export const about = {
  heading: 'Hi, I’m Adedoyin.',
  sub: 'Visual designer, vector illustrator',
  bio: [
    'I’m Adedoyin, a graphic and brand designer from Nigeria, known online as Orange. I draw retro-leaning posters in vector, shape brand identities and build social and campaign assets for brands that want to be noticed.',
    'I love local stories: the small generator, the Eyo masquerade, the buka down the road. I treat them like legends, with bold type, a little grain and a joke people recognise.',
    'Lately I work across branding, packaging and product design too, often in teams, on everything from furniture restoration to cookie packaging.',
  ],
  toolbox: ['Figma', 'Photoshop', 'Illustrator', 'Affinity', 'After Effects', 'Canva', 'CorelDRAW'],
  collabs: [
    ['Platter Bistro', 'Graphic designer, promotional posters', 'platter-bistro'],
    ['Fresh Cookie Lab', 'Packaging, ads and social, with MILLZ', 'fresh-cookie-lab-packaging'],
    // No case study yet: with null the row shows without a link. Add a project slug here when it exists.
    ['Zheynar', 'Social media manager & designer, makeup and body brand in Dublin', null],
  ],
  availability: 'Available for freelance and full-time work.',
};
