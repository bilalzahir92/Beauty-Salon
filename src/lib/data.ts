export const BUSINESS_NAME = "Anumz Beauty Salon";
export const PHONE_DISPLAY = "03312331033";
export const PHONE_TEL = "tel:03312331033";

export const ADDRESS_LINES = [
  "Block, Plot A-9, Row-D, 3 Society,",
  "Gulshan-e-Kaneez Fatima,",
  "Gulzar-e-Hijri Scheme 33,",
  "Karachi, 75300, Pakistan",
];

export const ADDRESS_FULL =
  "Block, Plot A-9, Row-D, 3 Society, Gulshan-e-Kaneez Fatima, Gulzar-e-Hijri Scheme 33, Karachi, 75300, Pakistan";

export const AREA_SHORT = "Gulshan-e-Kaneez Fatima, Karachi";

/** Exact Google Maps location link provided by the business. */
export const MAPS_URL = "https://maps.app.goo.gl/Lqm1UzRqVRPhokbY9";

/** Keyless Google Maps embed centred on the business's exact coordinates. */
export const MAPS_EMBED_SRC =
  "https://www.google.com/maps?q=24.9549813,67.1121794&z=16&output=embed";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;

export type ServiceCategory = {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  blurb: string;
  items: string[];
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "hair",
    name: "Hair",
    image: "/images/service-hair.jpg",
    imageAlt: "Stylist blow-drying and styling a client's hair in the salon",
    blurb:
      "Precision cuts, glossy blowouts and nourishing treatments, tailored to your hair and the look you love.",
    items: ["Hair Styling", "Hair Cut", "Hair Treatment", "Hair Color", "Hair Spa"],
  },
  {
    id: "makeup",
    name: "Makeup",
    image: "/images/service-makeup.jpg",
    imageAlt: "Makeup artist applying makeup with a brush for a flawless finish",
    blurb:
      "Refined artistry for brides, celebrations and every occasion worth dressing up for.",
    items: ["Bridal Makeup", "Party Makeup", "Event Makeup"],
  },
  {
    id: "skin",
    name: "Skin",
    image: "/images/service-skin.jpg",
    imageAlt: "Woman enjoying a calming facial with a clay face mask",
    blurb:
      "Calming facials and skincare rituals that leave your skin fresh, healthy and radiant.",
    items: ["Facial", "Skincare Treatments", "Beauty Care"],
  },
  {
    id: "nails",
    name: "Nails",
    image: "/images/service-nails.jpg",
    imageAlt: "Neat manicured nails being finished with care",
    blurb:
      "Immaculate manicures and pedicures with careful shaping, cuticle work and a polished finish.",
    items: ["Manicure", "Pedicure"],
  },
  {
    id: "care",
    name: "Beauty Care",
    image: "/images/service-care.jpg",
    imageAlt: "Elegant flat lay of professional beauty care products in neutral tones",
    blurb:
      "Gentle waxing, eyebrow shaping and threading, along with everyday finishing touches.",
    items: ["Waxing", "Eyebrows", "Threading", "Other Beauty Treatments"],
  },
];

export const ALL_SERVICE_NAMES = SERVICE_CATEGORIES.flatMap((c) => c.items);

export type GalleryCategory = "All" | "Hair" | "Makeup" | "Skin" | "Nails" | "Salon";

export type GalleryItem = {
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "All">;
};

export const GALLERY_FILTERS: GalleryCategory[] = [
  "All",
  "Hair",
  "Makeup",
  "Skin",
  "Nails",
  "Salon",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/g-hair-1.jpg",
    alt: "Stylist giving a client a smooth blow-dry finish",
    category: "Hair",
  },
  {
    src: "/images/g-makeup-1.jpg",
    alt: "Model with an elegant editorial makeup look",
    category: "Makeup",
  },
  {
    src: "/images/g-salon-1.jpg",
    alt: "Styling stations with mirrors inside the salon",
    category: "Salon",
  },
  {
    src: "/images/g-skin-1.jpg",
    alt: "Client relaxing during a gentle skincare treatment",
    category: "Skin",
  },
  {
    src: "/images/g-nails-1.jpg",
    alt: "Freshly painted manicure in progress",
    category: "Nails",
  },
  {
    src: "/images/g-hair-2.jpg",
    alt: "Precision hair cutting scissors at work",
    category: "Hair",
  },
  {
    src: "/images/g-salon-2.jpg",
    alt: "Calm corner of the salon interior",
    category: "Salon",
  },
  {
    src: "/images/g-makeup-2.jpg",
    alt: "Curated makeup palette and brushes on a vanity",
    category: "Makeup",
  },
  {
    src: "/images/g-skin-2.jpg",
    alt: "Warm spa setting prepared for a facial treatment",
    category: "Skin",
  },
  {
    src: "/images/g-hair-3.jpg",
    alt: "Detailed braiding and hair styling in progress",
    category: "Hair",
  },
  {
    src: "/images/g-nails-2.jpg",
    alt: "Nail polish shades arranged for a manicure session",
    category: "Nails",
  },
  {
    src: "/images/g-salon-3.jpg",
    alt: "Modern styling chair and soft lighting in the salon",
    category: "Salon",
  },
];

export type Testimonial = {
  name: string;
  quote: string;
  rating: number;
  source: string;
};

/**
 * Genuine review excerpts from Anumz Beauty Salon's Google listing.
 * Reviewer names are shown exactly as supplied; do not invent reviews.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Aqsa Yaqoob",
    quote:
      "I got a facial from Ayesha, which was up to the mark perfectly relaxing massage which made me relax from the core.",
    rating: 5,
    source: "Google Review",
  },
  {
    name: "Syeda Areeba",
    quote:
      "I had been here for my mayon makeup for the first time. And O My God!! What a magic they had done. Middhat and Nehal had done really amazing job.",
    rating: 5,
    source: "Google Review",
  },
  {
    name: "Asra Khan",
    quote:
      "I went there with my sister for hair dye and Balayage. My experience was extremely good and the staff is very friendly and cooperative too. Shoutout to Ayesha, she's very kind.",
    rating: 5,
    source: "Google Review",
  },
  {
    name: "Rahma Baig",
    quote:
      "Got my haircut done from Ayesha. She is so good, I love my haircut. She did what I wanted. Also want to appreciate Mehwish, she is so good at waxing and threading.",
    rating: 5,
    source: "Google Review",
  },
];

export type DaySchedule = {
  day: string;
  slots: string[];
  note?: string;
};

/** Schedule preserved exactly as provided by the business. */
export const WEEK_SCHEDULE: DaySchedule[] = [
  { day: "Monday", slots: ["12:00 AM – 9:00 AM", "12:00 PM – 12:00 AM"] },
  {
    day: "Tuesday",
    slots: ["12:00 AM – 9:00 AM", "12:00 PM – 12:00 AM"],
    note: "Hours might differ",
  },
  {
    day: "Wednesday",
    slots: ["12:00 AM – 9:00 AM", "12:00 PM – 12:00 AM"],
    note: "Hours might differ",
  },
  { day: "Thursday", slots: ["12:00 AM – 9:00 AM", "12:00 PM – 12:00 AM"] },
  { day: "Friday", slots: ["12:00 AM – 9:00 AM", "12:00 PM – 12:00 AM"] },
  { day: "Saturday", slots: ["12:00 AM – 9:00 AM", "12:00 PM – 12:00 AM"] },
  { day: "Sunday", slots: ["12:00 AM – 9:00 AM", "12:00 PM – 12:00 AM"] },
];

/** Preferred-time options generated from the salon's actual split schedule. */
function buildTimeSlots(fromHour: number, toHour: number): string[] {
  const slots: string[] = [];
  for (let h = fromHour; h < toHour; h++) {
    slots.push(`${((h + 11) % 12) + 1}:00 ${h < 12 ? "AM" : "PM"}`);
    slots.push(`${((h + 11) % 12) + 1}:30 ${h < 12 ? "AM" : "PM"}`);
  }
  return slots;
}

export const TIME_SLOTS = [
  ...buildTimeSlots(0, 9),
  ...buildTimeSlots(12, 24),
];
