export const CONFIG = {
  rate: 320, // £ per night — replace with your real rate
  cleaning: 90, // £ one-off cleaning fee
  minNights: 2,
  maxGuests: 8,
  currency: "£",
  // unavailable ranges, inclusive, YYYY-MM-DD
  blocked: [
    ["2026-12-24", "2026-12-27"],
    ["2027-01-08", "2027-01-10"],
  ] as [string, string][],
};

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const img = (id: string) => `${BASE}/img/${id}.jpg`;
// Static hosting (GitHub Pages) has no API, so requests are sent as an email instead.
export const STATIC_MODE = process.env.NEXT_PUBLIC_STATIC === "1";
export const CONTACT_EMAIL = "hello@example.com"; // replace with your real address

export type Photo = { id: string; alt: string };

export const photos: Photo[] = [
  ["01", "Exterior at dusk"], ["03", "Dining room"], ["04", "Living room"], ["05", "Garden dining"],
  ["06", "Cottage exterior"], ["07", "Terrace"], ["08", "Garden and stone wall"], ["09", "Stove and slate wall"],
  ["10", "Bedroom"], ["11", "Lounge"], ["12", "Deck seating"], ["13", "Cottage and terrace"],
  ["14", "Outdoor bar and terrace"], ["15", "Front door"], ["16", "Kitchen"], ["17", "Kitchen vaulted ceiling"],
  ["18", "Kitchen island"], ["19", "Coffee station"], ["20", "Kitchen sink"], ["30", "Dining table"],
  ["31", "Breakfast nook"], ["32", "Kitchen island fruit bowl"], ["24", "Utility room"], ["36", "Garden play area"],
  ["39", "Staircase"], ["23", "Bathroom with roll-top bath"], ["22", "Bathroom"], ["21", "Bath tap"],
  ["26", "Bath and shower"], ["27", "Bathroom vanity"], ["28", "Bathroom basin"], ["29", "Herringbone shower"],
  ["37", "Illuminated mirror"], ["38", "Washstand"], ["25", "Cloakroom"],
].map(([id, alt]) => ({ id, alt }));

export const altOf = Object.fromEntries(photos.map((p) => [p.id, p.alt]));

export type Space = { key: string; title: string; text: string; cover: string; ids: string[] };

export const spaces: Space[] = [
  { key: "dining", title: "Dining", cover: "03", text: "A long table beneath a statement chandelier, set for the whole group.", ids: ["03", "30", "04", "11", "09"] },
  { key: "kitchen", title: "Kitchen", cover: "17", text: "Vaulted beams, a marble island and everything you need to cook together.", ids: ["17", "18", "16", "19", "20", "31", "32", "24"] },
  { key: "terrace", title: "Terrace & hot tub", cover: "07", text: "Slate patio, outdoor dining for ten, and a hot tub among the trees.", ids: ["07", "05", "14", "13", "12", "08", "36"] },
  { key: "bathrooms", title: "Bathrooms", cover: "23", text: "Slate tiling, a roll-top bath and rainfall showers.", ids: ["23", "22", "21", "26", "27", "28", "29", "37", "38", "25"] },
];

export const amenities = [
  "Kitchen", "Wifi", "Free parking on premises", "Hot tub", "Pets allowed", "TV", "Washer", "Dryer",
  "Indoor fireplace", "Heating", "Hair dryer", "Shampoo", "Hot water", "Essentials", "Hangers", "Iron",
  "Crib", "Smoke alarm", "Carbon monoxide alarm", "Exterior security cameras",
];
