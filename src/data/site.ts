import type { ImageMetadata } from 'astro';
import hero from '../assets/mood/hero.jpg';
import haldi from '../assets/mood/haldi.jpg';
import haldiBowls from '../assets/mood/haldi-bowls.jpg';
import mehndi from '../assets/mood/mehndi.jpg';
import decor from '../assets/mood/decor.jpg';
import sangeet from '../assets/mood/sangeet.jpg';
import petals from '../assets/mood/petals.jpg';
import pheras from '../assets/mood/pheras.jpg';
import rituals from '../assets/mood/rituals.jpg';
import reception from '../assets/mood/reception.jpg';
import bridal from '../assets/mood/bridal.jpg';

/**
 * Contact details. TODO(owner): replace every placeholder below before launch.
 * `whatsapp` is digits only, with country code, no plus sign.
 */
export const contact = {
  phoneDisplay: '+91 60055 39932',
  phoneHref: 'tel:+916005539932',
  whatsapp: '916005539932',
  email: 'hello@thebaraaticlub.com',
  instagram: 'https://www.instagram.com/baraati_club/',
  instagramHandle: '@baraati_club',
  area: 'Mumbai & Navi Mumbai',
};

/**
 * True while the contact details are still placeholders. The site then shows a slim
 * "preview" notice and the build prints a warning, so it cannot go live looking real.
 */
export const contactIsPlaceholder =
  /^91?0+$/.test(contact.whatsapp) || contact.instagram === 'https://www.instagram.com/';
if (contactIsPlaceholder) {
  console.warn('\n[The Baraati Club] Contact details in src/data/site.ts are placeholders. Replace them before launch.\n');
}

/**
 * Optional: the Google Apps Script Web app URL that saves enquiries to a Google Sheet and emails an alert
 * (script and setup steps: scripts/enquiries-sheet.gs). Enquiries always open WhatsApp; with a URL set,
 * every enquiry is also saved to the sheet, even if the visitor never presses send in WhatsApp.
 */
export const enquirySheetUrl =
  'https://script.google.com/macros/s/AKfycbzGrBBAB_fjwhbXYUb43EUoROFz3hR6paRfcKOjWb6V5uHN8eIy2Vn2-2o3_rVT_1kl/exec';

export const whatsappLink = (text = 'Hello The Baraati Club, I would like to plan a wedding.') =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const images = { hero, haldi, haldiBowls, mehndi, decor, sangeet, petals, pheras, rituals, reception, bridal };

export interface WeddingFunction {
  slug: string;
  name: string;
  devanagari: string;
  when: string;
  summary: string;
  intro: string;
  image: ImageMetadata;
  imageAlt: string;
  detailImage: ImageMetadata;
  detailAlt: string;
  handle: string[];
  details: string[];
  sampleDay: { time: string; item: string }[];
  /** Visible keyword line under the H1, e.g. "Haldi ceremony planning & decor in Mumbai". */
  h1Line: string;
  seoTitle: string;
  seoDescription: string;
}

export const functions: WeddingFunction[] = [
  {
    slug: 'haldi',
    name: 'Haldi',
    devanagari: 'हल्दी',
    when: 'Morning',
    summary: 'Sunshine, turmeric and laughter — a marigold morning your family will talk about for years.',
    intro:
      'The haldi is the most joyful kind of mess. We design it so the mess stays in the frame: a setting that photographs in full sun, seating that welcomes the elders, and a plan for everything that happens after the turmeric.',
    image: haldi,
    imageAlt: 'A bride laughing as turmeric water is poured over her during a haldi ceremony',
    detailImage: haldiBowls,
    detailAlt: 'Brass bowls of turmeric paste beside marigold flowers spelling haldi',
    handle: [
      'Venue or home setup, terrace and lawn layouts',
      'Marigold and genda-phool decor with protected flooring',
      'Haldi paste, ubtan and ritual items sourced and ready',
      'Dhol, music and seating for elders',
      'Changing rooms, towels and a clean-up crew on standby',
      'Breakfast or brunch service timed around the ritual',
    ],
    details: [
      'Separate wash and change area so the family moves on to the next function on time',
      'Weather and monsoon plan for every outdoor setup',
      'Stain-safe drapes and cushions that still look considered',
    ],
    sampleDay: [
      { time: '08:30', item: 'Decor and seating complete, ritual items laid out' },
      { time: '10:00', item: 'Family arrives, dhol begins' },
      { time: '10:30', item: 'Haldi ritual, guided by the family pandit' },
      { time: '12:00', item: 'Brunch service, wash and change' },
      { time: '13:30', item: 'Venue turned over for the next function' },
    ],
    h1Line: 'Haldi ceremony planning & decor in Mumbai',
    seoTitle: 'Haldi Ceremony Planning & Decor in Mumbai',
    seoDescription:
      'Haldi planning and marigold decor across Mumbai and Navi Mumbai: setup, ritual items, music, brunch and clean-up, handled end to end.',
  },
  {
    slug: 'mehndi',
    name: 'Mehndi',
    devanagari: 'मेहंदी',
    when: 'Afternoon to evening',
    summary: 'Pastel canopies, folk music and henna artists, styled like a garden afternoon.',
    intro:
      'A mehndi lasts for hours and the bride cannot move her hands for most of them. We plan the afternoon around that: enough artists for every guest who wants henna, comfortable low seating, music that carries, and food that can be eaten without smudging a design.',
    image: mehndi,
    imageAlt: 'Hands decorated with fine henna resting among marigold garlands',
    detailImage: decor,
    detailAlt: 'Strings of marigold and jasmine hanging in rows',
    handle: [
      'Mehndi artists booked to guest count, with a queue plan',
      'Low seating, bolsters and shade for long sessions',
      'Floral and textile decor in the family’s palette',
      'Live music, dhol or a DJ, and dance-floor space',
      'Finger food and drinks served to seated guests',
      'Mehndi favours and return gifts',
    ],
    details: [
      'A dedicated attendant for the bride while her henna dries',
      'Lighting that carries the evening past sunset',
      'Artist briefs agreed in advance: design style, cones, timings',
    ],
    sampleDay: [
      { time: '14:00', item: 'Artists arrive and set up stations' },
      { time: '15:00', item: 'Bride’s mehndi begins' },
      { time: '16:30', item: 'Guests’ mehndi, music and snacks' },
      { time: '19:00', item: 'Dance and dinner' },
      { time: '22:00', item: 'Close and overnight decor change' },
    ],
    h1Line: 'Mehndi ceremony planning & decor in Mumbai',
    seoTitle: 'Mehndi Ceremony Planning & Decor in Mumbai',
    seoDescription:
      'Mehndi planning across Mumbai and Navi Mumbai: artists, seating, decor, music and food, organised so the bride can simply sit back.',
  },
  {
    slug: 'sangeet',
    name: 'Sangeet',
    devanagari: 'संगीत',
    when: 'Night',
    summary: 'Choreography, stage, sound and light — a night built for every family performance.',
    intro:
      'The sangeet is the one night the family performs. We run it like a production: a stage and sound plan, a rehearsal schedule with the choreographer, a cue sheet for every act, and someone backstage making sure Masi’s song starts on time.',
    image: sangeet,
    imageAlt: 'A wedding stage dressed in white flowers under evening spotlights',
    detailImage: decor,
    detailAlt: 'Rows of marigold and jasmine garlands hanging as a backdrop',
    handle: [
      'Stage, sound, light and LED design',
      'Choreographer coordination and rehearsal schedule',
      'Running order, cue sheet and an anchor or host',
      'Performer green room and costume changes',
      'Bar, dinner and late-night food service',
      'Photo and video positions agreed with your photographer',
    ],
    details: [
      'A technical rehearsal on the day, not just a dance rehearsal',
      'Noise-curfew planning for Mumbai venues',
      'Seating that keeps the elders close to the stage',
    ],
    sampleDay: [
      { time: '16:00', item: 'Sound check and technical rehearsal' },
      { time: '19:30', item: 'Guests arrive, cocktails' },
      { time: '20:30', item: 'Performances, in cue-sheet order' },
      { time: '22:00', item: 'Dinner and open dance floor' },
      { time: '23:45', item: 'Close, ahead of venue curfew' },
    ],
    h1Line: 'Sangeet night planning in Mumbai',
    seoTitle: 'Sangeet Night Planning in Mumbai',
    seoDescription:
      'Sangeet planning in Mumbai and Navi Mumbai: stage, sound, light, choreography coordination, cue sheets and hospitality.',
  },
  {
    slug: 'wedding',
    name: 'Baraat & Pheras',
    devanagari: 'फेरे',
    when: 'The muhurat',
    summary: 'A mandap that holds the moment, with rituals timed and guests looked after.',
    intro:
      'The wedding day is a sequence that cannot slip: the baraat must arrive, the milni must happen and the pheras must begin at the muhurat. We build the day backwards from that moment and run it on a minute-by-minute sheet, so the family is present for it rather than managing it.',
    image: pheras,
    imageAlt: 'A couple seated under a floral mandap during their pheras',
    detailImage: rituals,
    detailAlt: 'Hands pouring rice during a wedding ritual',
    handle: [
      'Baraat route, ghodi or vintage car, band and dhol',
      'Milni and welcome arrangements at the venue',
      'Mandap design and ritual-item checklist with your pandit',
      'Muhurat-led run-sheet for both families',
      'Guest seating, hospitality desk and elder assistance',
      'Bridal entry, varmala and phera coordination',
    ],
    details: [
      'Police and society permissions for the baraat route where needed',
      'A ritual checklist agreed with the pandit days in advance',
      'A coordinator assigned to each side of the family',
    ],
    sampleDay: [
      { time: '17:00', item: 'Baraat assembles' },
      { time: '18:15', item: 'Baraat arrives, milni and welcome' },
      { time: '19:00', item: 'Varmala on stage' },
      { time: '20:10', item: 'Pheras begin at the muhurat' },
      { time: '22:00', item: 'Vidaai' },
    ],
    h1Line: 'Baraat, pheras & wedding day planning in Mumbai',
    seoTitle: 'Baraat & Wedding Day Planning in Mumbai',
    seoDescription:
      'Wedding day planning across Mumbai and Navi Mumbai: baraat, milni, mandap, muhurat-led run-sheet and family coordination.',
  },
  {
    slug: 'reception',
    name: 'Reception',
    devanagari: 'स्वागत',
    when: 'Evening',
    summary: 'Grand dinners, curated menus and a stage worthy of your first night as a couple.',
    intro:
      'The reception is where the guest list is longest and attention spans are shortest. We plan the flow: arrivals, the stage line, dinner and send-off, so that hundreds of guests are greeted, fed and seen out without the couple standing on stage for three hours.',
    image: reception,
    imageAlt: 'A couple holding hands beneath a canopy of white flowers',
    detailImage: hero,
    detailAlt: 'A ballroom mandap glowing under a crystal chandelier',
    handle: [
      'Ballroom, lawn or banquet design and floor plan',
      'Stage, photo line and queue management',
      'Catering coordination and service timings',
      'Guest welcome, RSVP and seating desk',
      'Entertainment, live music or DJ',
      'Return gifts and send-off',
    ],
    details: [
      'A managed stage queue so no guest waits long',
      'Separate VIP and elder seating close to the couple',
      'Valet and traffic plan for city venues',
    ],
    sampleDay: [
      { time: '18:00', item: 'Venue ready, team briefing' },
      { time: '19:30', item: 'Couple’s entry' },
      { time: '19:45', item: 'Stage greetings, managed queue' },
      { time: '20:30', item: 'Dinner service' },
      { time: '23:00', item: 'Send-off' },
    ],
    h1Line: 'Wedding reception planning & decor in Mumbai',
    seoTitle: 'Wedding Reception Planning in Mumbai',
    seoDescription:
      'Reception planning in Mumbai and Navi Mumbai: venue design, stage flow, catering coordination, guest management and send-off.',
  },
  {
    slug: 'decor',
    name: 'Decor & Design',
    devanagari: 'सजावट',
    when: 'Across every function',
    summary: 'Floral, stage, mandap, lighting and entry concepts, designed for each function.',
    intro:
      'Decor is where a wedding either feels considered or assembled. We design all your functions as one story: a palette, a set of materials and a level of detail that carries from the haldi marigolds to the reception florals. Then we manage the vendors who build it.',
    image: petals,
    imageAlt: 'Yellow marigolds piled with deep red rose petals',
    detailImage: bridal,
    detailAlt: 'A bride’s hennaed hands resting on a red and gold embroidered lehenga',
    handle: [
      'A design concept and mood board for every function',
      'Floral, fabric, lighting and stage design',
      'Mandap and entrance design',
      'Vendor briefs, quotes and site supervision',
      'Signage, stationery and small details',
      'Teardown and venue handover',
    ],
    details: [
      'Real flower and fabric samples before you sign off',
      'Decor drawings and floor plans shared in writing',
      'Supervision on site for every setup',
    ],
    sampleDay: [
      { time: 'Week 1', item: 'Design brief and palette' },
      { time: 'Week 3', item: 'Concept and mood boards' },
      { time: 'Week 5', item: 'Samples and vendor quotes' },
      { time: 'Week 8', item: 'Final drawings signed off' },
      { time: 'Event day', item: 'On-site build and supervision' },
    ],
    h1Line: 'Wedding decor & design in Mumbai and Navi Mumbai',
    seoTitle: 'Wedding Decorators in Mumbai & Navi Mumbai',
    seoDescription:
      'Wedding decor and design across Mumbai and Navi Mumbai: concept, florals, mandap, stage and lighting, with vendors managed end to end.',
  },
];

export const services = [
  { title: 'Décor & Design', text: 'Floral, stage, mandap, lighting and entry concepts designed for each function.' },
  { title: 'Venue & Vendors', text: 'Shortlisting, negotiation and coordination of venues, caterers and artists.' },
  { title: 'Guest Hospitality', text: 'RSVPs, hotel blocks, welcome hampers, transport and airport pickups.' },
  { title: 'Baraat & Entertainment', text: 'Ghodi, dhol, band, DJ, choreographers, anchors and live performers.' },
  { title: 'Photo & Film Coordination', text: 'We brief and schedule your photographers so no ritual is missed.' },
  { title: 'Invites & Trousseau', text: 'Invitation suites, gifting and trousseau packing that match your theme.' },
];

export const process = [
  { title: 'Consult', text: 'We meet your families, understand traditions, guest count, dates and budget.' },
  { title: 'Concept', text: 'Mood boards, colour stories and a ceremony-by-ceremony design for every function.' },
  { title: 'Vendors', text: 'We shortlist, negotiate and share every quote with you. You approve; we book.' },
  { title: 'Plan', text: 'Venues, contracts, timelines and a transparent budget sheet you can see anytime.' },
  { title: 'Celebrate', text: 'Our team runs the show on the day — you stay with your guests, not your phone.' },
];

export const promises = [
  { title: 'One dedicated planner', text: 'A single point of contact who knows every detail, from first call to vidaai.' },
  { title: 'Transparent budgets', text: 'Itemised costs and live budget sheets. No hidden margins, no surprises.' },
  { title: 'Curated vendor network', text: 'Decorators, caterers, artists and photographers we have vetted ourselves.' },
  { title: 'On-ground execution', text: 'A full crew on the day, running timelines so your family can simply celebrate.' },
];

export const offerings = [
  {
    title: 'Full planning',
    for: 'Haldi, Mehndi, Sangeet, Wedding and Reception — every rasm handled, from first chai to vidaai.',
    includes: ['All functions planned, designed and run', 'Venue and vendor management', 'Guest hospitality and logistics', 'Day-of team at every function'],
  },
  {
    title: 'Partial planning',
    for: 'Already started? We pick up where you are and carry it to the mandap.',
    includes: ['Review of your plans and bookings', 'Remaining vendors sourced', 'Run-sheets for every function', 'Day-of coordination'],
  },
  {
    title: 'A single function',
    for: 'One ceremony of your choice — a Haldi, a Sangeet, a Reception — done beautifully.',
    includes: ['Concept and decor for that function', 'Vendors for that function', 'Run-sheet and rehearsal', 'On-ground team on the day'],
  },
  {
    title: 'Decor & design',
    for: 'You have the planning covered; we make every function look and feel like yours.',
    includes: ['Design concept per function', 'Floral, fabric and stage design', 'Vendor briefs and supervision', 'Setup and teardown'],
  },
];

export const areas = {
  mumbai: ['South Mumbai', 'Worli & Lower Parel', 'Bandra', 'Juhu', 'Andheri', 'Goregaon', 'Powai', 'Borivali'],
  naviMumbai: ['Vashi', 'Sanpada', 'Nerul', 'Seawoods', 'CBD Belapur', 'Kharghar', 'Airoli'],
};

/**
 * City landing pages (/wedding-planner-mumbai/, /wedding-planner-navi-mumbai/).
 * Local planning detail only. No claims of past events, venues partnered or clients served.
 */
export interface CityPage {
  slug: string;
  name: string;
  devanagari: string;
  seoTitle: string;
  seoDescription: string;
  lede: string;
  intro: string[];
  image: ImageMetadata;
  imageAlt: string;
  areas: string[];
  venues: { title: string; text: string }[];
  considerations: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export const cities: CityPage[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    devanagari: 'मुंबई',
    seoTitle: 'Wedding Planner in Mumbai',
    seoDescription:
      'Wedding planner in Mumbai for haldi, mehndi, sangeet, baraat, pheras, reception and decor. Hotels, banquet halls, lawns and homes, from SoBo to Borivali.',
    lede: 'Hotel ballrooms in South Mumbai, banquet halls in the suburbs, club lawns and building terraces. One crew plans every function, from the haldi to the vidaai.',
    intro: [
      'The Baraati Club plans weddings across Mumbai, from South Mumbai hotels to banquet halls in Andheri, Goregaon and Borivali. We plan the whole wedding week or a single function: haldi, mehndi, sangeet, baraat and pheras, reception and decor.',
      'A Mumbai wedding is planned around things a template never covers: venue curfews, traffic between functions, building society rules for a terrace haldi, and a monsoon that can arrive in June. We plan for each of them in writing, before anything is booked.',
    ],
    image: hero,
    imageAlt: 'A ballroom wedding mandap glowing beneath a crystal chandelier',
    areas: areas.mumbai,
    venues: [
      { title: 'Hotel ballrooms', text: 'In South Mumbai, Worli, Juhu and Powai, with in-house catering and fixed setup windows that the decor is planned around.' },
      { title: 'Banquet halls', text: 'The suburbs’ wedding workhorses, from Andheri to Borivali. We check each hall’s timings and vendor rules before you sign.' },
      { title: 'Club lawns', text: 'Open-air sangeets and receptions, with a sound plan for the curfew and a covered plan B for the weather.' },
      { title: 'Homes and terraces', text: 'Haldi and mehndi at home or on the building terrace, with society permissions, protected floors and clean-up arranged.' },
    ],
    considerations: [
      { title: 'Curfews, planned to the minute', text: 'Outdoor loudspeakers normally have to stop at 10 pm under the noise rules, and many venues set their own cut-off. We run the sangeet and the baraat to the clock, so the music never stops mid-song.' },
      { title: 'Traffic between functions', text: 'Guests may cross the city between the mehndi and the sangeet. Function timings, transport and valet are planned around Mumbai traffic, not around the map.' },
      { title: 'A baraat on city roads', text: 'A baraat on a public road may need police permission and a planned route. We arrange both in advance wherever they apply.' },
      { title: 'A monsoon plan', text: 'Weddings between June and September get a covered or indoor plan B for every outdoor function, priced before you decide.' },
    ],
    faqs: [
      { q: 'Which parts of Mumbai do you cover?', a: 'All of Mumbai, including South Mumbai, Worli and Lower Parel, Bandra, Juhu, Andheri, Goregaon, Powai and Borivali. If your venue is somewhere else in the city, ask us.' },
      { q: 'Can you help us choose a wedding venue in Mumbai?', a: 'Yes. We shortlist venues against your guest count, dates, functions and budget, visit them with you, and share every quote before you book.' },
      { q: 'Can the haldi or mehndi be at home in a Mumbai building?', a: 'Yes. We plan home and terrace functions around your society’s rules: timings, lift use, protected floors and clean-up afterwards.' },
    ],
  },
  {
    slug: 'navi-mumbai',
    name: 'Navi Mumbai',
    devanagari: 'नवी मुंबई',
    seoTitle: 'Wedding Planner in Navi Mumbai',
    seoDescription:
      'Wedding planner in Navi Mumbai for haldi, mehndi, sangeet, baraat, pheras, reception and decor. Lawns, banquet halls and hotels from Vashi to Kharghar.',
    lede: 'Open lawns, banquet halls and hotels from Vashi to Kharghar. One crew plans every function, and gets your Mumbai guests there on time.',
    intro: [
      'We plan weddings across Navi Mumbai: Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar and Airoli. Every function, or just the one you need: haldi, mehndi, sangeet, baraat and pheras, reception and decor.',
      'Navi Mumbai’s planned nodes and open grounds give a wedding room that a crowded city venue cannot: bigger lawns, a longer baraat, an outdoor mandap. The trade-off is distance, so guest travel and timing are planned as carefully as the decor.',
    ],
    image: pheras,
    imageAlt: 'A couple seated under a floral mandap during their pheras',
    areas: areas.naviMumbai,
    venues: [
      { title: 'Lawns and open grounds', text: 'For an outdoor mandap or a sangeet under the sky, with power backup, lighting, toilets and a rain plan arranged.' },
      { title: 'Banquet halls', text: 'Across Vashi, Nerul, Belapur and Kharghar, compared on guest count, timings, packages and vendor rules before you book.' },
      { title: 'Hotels', text: 'For receptions and cocktail evenings, and for blocks of rooms when family arrives from out of town.' },
      { title: 'Homes and clubhouses', text: 'Haldi and mehndi at home, on the terrace or in your society’s clubhouse, with permissions and clean-up arranged.' },
    ],
    considerations: [
      { title: 'Guests coming from Mumbai', text: 'Many guests will drive in over the Vashi bridges or the Atal Setu. Everyone gets timings, a map pin and parking details, so they arrive before the muhurat.' },
      { title: 'Family flying in', text: 'Out-of-town guests can land at Navi Mumbai’s airport or in Mumbai. We plan pickups, hotel blocks and welcome kits around both.' },
      { title: 'Outdoor functions, done properly', text: 'Open lawns need generators, lighting, toilets and a covered plan B. We arrange all of it and check it on the day, before the first guest arrives.' },
      { title: 'The 10 pm cut-off', text: 'Outdoor music normally stops at 10 pm here too. The evening’s running order is built so the best moments land before it.' },
    ],
    faqs: [
      { q: 'Which parts of Navi Mumbai do you cover?', a: 'All of Navi Mumbai, including Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar and Airoli. If your venue is somewhere else nearby, ask us.' },
      { q: 'Most of our guests live in Mumbai. Can you plan for that?', a: 'Yes. We plan function timings, guest transport and parking so Mumbai guests arrive on time, and can arrange cars or coaches from set pickup points.' },
      { q: 'Do you plan outdoor weddings on lawns in Navi Mumbai?', a: 'Yes, with power backup, lighting, toilets and a covered rain plan, all arranged in advance and checked on the day.' },
    ],
  },
];

export const faqs = [
  {
    q: 'Which areas do you work in?',
    a: 'We plan weddings across Mumbai and Navi Mumbai: hotel ballrooms, banquet halls, lawns, clubs and family homes. We do not take destination weddings at the moment.',
  },
  {
    q: 'Can you plan just one function?',
    a: 'Yes. Many families ask us for a single function, often the sangeet or the haldi, while handling the rest themselves.',
  },
  {
    q: 'How do your fees work?',
    a: 'Our fee depends on the number of functions, the guest count and how much of the planning you want us to carry. After our first conversation you receive a written proposal with the fee and the scope, before anything is booked.',
  },
  {
    q: 'Do we see the actual vendor prices?',
    a: 'Always. Every vendor quote is shared with you. You approve each one before we contract on your behalf.',
  },
  {
    q: 'How far in advance should we contact you?',
    a: 'Ideally four to eight months before the wedding, especially during peak wedding season when good venues and vendors are booked early. If your date is closer, write to us anyway; we will tell you honestly what is possible.',
  },
  {
    q: 'Will you work with vendors we have already booked?',
    a: 'Of course. We bring them into the plan, share the run-sheets with them and coordinate them on the day.',
  },
  {
    q: 'Can you plan around our family’s customs?',
    a: 'Always. Parivaar first: we plan with both families, respecting every tradition and every elder’s wish, and agree the rituals with your pandit early on.',
  },
];

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/how-we-work/', label: 'How we work' },
  { href: '/about/', label: 'About' },
  { href: '/faq/', label: 'FAQ' },
];
