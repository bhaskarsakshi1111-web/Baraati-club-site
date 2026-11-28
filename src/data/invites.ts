import type { ImageMetadata } from 'astro';
import { images, contact } from './site';

/**
 * Digital wedding invitations. Each entry becomes a page at /invite/<slug>/.
 * Every time is India Standard Time, written as 24-hour 'HH:MM'.
 * Invites are private: they are kept out of the sitemap and marked noindex.
 */
export interface InviteEvent {
  name: string;
  devanagari: string;
  date: string; // YYYY-MM-DD
  start: string; // HH:MM, IST
  end: string; // HH:MM, IST
  venue: string;
  area: string;
  mapQuery: string;
  dress: string;
  note: string;
  image: ImageMetadata;
  imageAlt: string;
  isMain?: boolean; // the countdown counts to this function
}

export interface Invite {
  slug: string;
  partnerA: string;
  partnerB: string;
  invocation: string;
  hosts: string;
  invitationLine: string;
  city: string;
  cover: ImageMetadata;
  coverAlt: string;
  /** Every section below is optional: leave one out and it disappears from the invite. */
  story?: { image: ImageMetadata; imageAlt: string; heading: string; text: string[] };
  /** A pre-wedding film or save-the-date reel. Use a YouTube video id (unlisted works). */
  film?: { youtubeId?: string; poster: ImageMetadata; posterAlt: string; heading: string; caption: string };
  /** Photos from the couple's shoot. The first one is shown largest. */
  gallery?: { image: ImageMetadata; alt: string }[];
  /** Labels stock photos as "Mood". Turn off once the couple's own photos are in. */
  moodPhotos?: boolean;
  showCountdown?: boolean;
  events: InviteEvent[];
  rsvpBy: string; // YYYY-MM-DD
  rsvpWhatsapp: string; // digits with country code, no plus
  hospitality?: { title: string; text: string }[];
  isSample?: boolean;
}

export const invites: Invite[] = [
  {
    slug: 'sample',
    isSample: true,
    moodPhotos: true,
    showCountdown: true,
    partnerA: 'Ananya',
    partnerB: 'Kabir',
    invocation: '॥ श्री गणेशाय नमः ॥',
    hosts: 'Mrs. Neeta & Mr. Rajiv Mehra and Mrs. Anjali & Mr. Sunil Kapoor',
    invitationLine: 'request the pleasure of your company as their children begin a life together.',
    city: 'Mumbai',
    cover: images.pheras,
    coverAlt: 'A couple seated under a floral mandap during their pheras',
    story: {
      image: images.bridal,
      imageAlt: 'A bride’s hennaed hands resting on a red and gold embroidered lehenga',
      heading: 'It began on a delayed local at Dadar.',
      text: [
        'Forty minutes on a stalled platform, one shared umbrella and an argument about the best vada pav in the city. Neither of us won that argument, and five years later we still have not settled it.',
        'Our families have been waiting for this week longer than we have. We would love for you to be there for all of it.',
      ],
    },
    film: {
      // A real invite sets youtubeId to the couple's film, the part after 'v=' in its YouTube link.
      poster: images.hero,
      posterAlt: 'A ballroom mandap glowing beneath a crystal chandelier',
      heading: 'Our film',
      caption: 'The couple’s pre-wedding film or save-the-date reel plays here.',
    },
    gallery: [
      { image: images.decor, alt: 'Strings of marigold and jasmine hanging in rows' },
      { image: images.haldiBowls, alt: 'Brass bowls of turmeric paste beside marigold flowers' },
      { image: images.petals, alt: 'Yellow marigolds piled with deep red rose petals' },
      { image: images.rituals, alt: 'Hands pouring rice during a wedding ritual' },
      { image: images.mehndi, alt: 'Hands decorated with fine henna among marigold garlands' },
    ],
    events: [
      {
        name: 'Haldi',
        devanagari: 'हल्दी',
        date: '2027-02-11',
        start: '10:00',
        end: '13:00',
        venue: 'The Mehra residence',
        area: 'Pali Hill, Bandra',
        mapQuery: 'Pali Hill, Bandra West, Mumbai',
        dress: 'Yellow and white, clothes you don’t mind staining',
        note: 'Brunch follows the ritual.',
        image: images.haldi,
        imageAlt: 'A bride laughing as turmeric water is poured over her',
      },
      {
        name: 'Mehndi',
        devanagari: 'मेहंदी',
        date: '2027-02-11',
        start: '16:00',
        end: '22:00',
        venue: 'The Garden Terrace',
        area: 'Juhu',
        mapQuery: 'Juhu, Mumbai',
        dress: 'Pastels and florals',
        note: 'Henna artists on hand for every guest who would like a design.',
        image: images.mehndi,
        imageAlt: 'Hands decorated with fine henna resting among marigold garlands',
      },
      {
        name: 'Sangeet',
        devanagari: 'संगीत',
        date: '2027-02-12',
        start: '19:30',
        end: '23:45',
        venue: 'The Grand Ballroom',
        area: 'Worli',
        mapQuery: 'Worli, Mumbai',
        dress: 'Indo-western, made for dancing',
        note: 'Family performances begin at 8:30 pm. Dinner follows.',
        image: images.sangeet,
        imageAlt: 'A wedding stage dressed in white flowers under evening spotlights',
      },
      {
        name: 'Baraat & Pheras',
        devanagari: 'फेरे',
        date: '2027-02-13',
        start: '17:00',
        end: '22:30',
        venue: 'The Sea Lawns',
        area: 'Worli',
        mapQuery: 'Worli Sea Face, Mumbai',
        dress: 'Traditional Indian wear',
        note: 'The baraat assembles at 5 pm. The pheras begin at the muhurat, 8:10 pm.',
        image: images.pheras,
        imageAlt: 'A couple seated under a floral mandap during their pheras',
        isMain: true,
      },
      {
        name: 'Reception',
        devanagari: 'स्वागत',
        date: '2027-02-14',
        start: '19:30',
        end: '23:00',
        venue: 'The Crystal Room',
        area: 'Lower Parel',
        mapQuery: 'Lower Parel, Mumbai',
        dress: 'Black tie or festive Indian',
        note: 'Dinner is served from 8:30 pm.',
        image: images.reception,
        imageAlt: 'A couple holding hands beneath a canopy of white flowers',
      },
    ],
    rsvpBy: '2027-01-15',
    // In the sample, replies reach The Baraati Club. A real invite uses the family's number.
    rsvpWhatsapp: contact.whatsapp,
    hospitality: [
      { title: 'Stay', text: 'Rooms are held for out-of-town guests near Worli. Tell us your dates when you reply and we will book yours.' },
      { title: 'Travel', text: 'Airport and station pickups can be arranged. Valet parking is available at every venue.' },
      { title: 'On the day', text: 'Our hospitality desk is at every function. Message us any time for directions or help.' },
      { title: 'Gifts', text: 'Your blessings are the only gift we ask for.' },
    ],
  },
];
