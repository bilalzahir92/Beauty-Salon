export const BUSINESS_NAME = "Anumz Beauty Salon";
export const PHONE_DISPLAY = "+92 (555) 012-3456";
export const PHONE_TEL = "tel:+925550123456";

export const ADDRESS_LINES = [
  "123 Example Street,",
  "Melbourne VIC 3000,",
  "Australia",
];

export const ADDRESS_FULL = "123 Example Street, Melbourne VIC 3000, Australia";

export const AREA_SHORT = "Melbourne, VIC";

/** Fictional demo map link (not the real salon location). */
export const MAPS_URL =
  "https://www.google.com/maps?q=123+Example+Street,+Melbourne+VIC+3000,+Australia";

/** Keyless Google Maps embed centred on the fictional demo location. */
export const MAPS_EMBED_SRC =
  "https://www.google.com/maps?q=-37.8136,144.9631&z=16&output=embed";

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

export type GalleryCategory = "All" | "Bridal" | "Hair" | "Skin" | "Nails";

export type GalleryItem = {
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "All">;
};

export const GALLERY_FILTERS: GalleryCategory[] = [
  "All",
  "Bridal",
  "Hair",
  "Skin",
  "Nails",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/g-bridal-1.jpg",
    alt: "Intricate bridal mehndi artistry for a Pakistani bride",
    category: "Bridal",
  },
  {
    src: "/images/g-hair-1.jpg",
    alt: "Stylist giving a female client a smooth blow-dry finish",
    category: "Hair",
  },
  {
    src: "/images/g-skin-1.jpg",
    alt: "Female client relaxing during a gentle skincare treatment",
    category: "Skin",
  },
  {
    src: "/images/g-nails-1.jpg",
    alt: "Fresh manicure being finished with care",
    category: "Nails",
  },
];

export type Testimonial = {
  name: string;
  quote: string;
  rating: number;
  source: string;
};

/**
 * Demo review excerpts for the website concept. Names and quotes are
 * fictional and written for demonstration purposes only — these are NOT
 * real customer reviews.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah M.",
    quote:
      "Absolutely loved the experience. The staff was welcoming and the service was excellent.",
    rating: 5,
    source: "Demo Review",
  },
  {
    name: "Emily R.",
    quote:
      "Beautiful atmosphere and such a relaxing experience. I would definitely visit again.",
    rating: 5,
    source: "Demo Review",
  },
  {
    name: "Priya S.",
    quote:
      "The stylist really listened to what I wanted and the results were better than I imagined. Highly recommend.",
    rating: 5,
    source: "Demo Review",
  },
  {
    name: "Olivia T.",
    quote:
      "From the moment I walked in I felt cared for. The bridal makeup was flawless and lasted all day.",
    rating: 5,
    source: "Demo Review",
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
