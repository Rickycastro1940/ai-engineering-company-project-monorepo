import { SHOP_SITE } from "./quoteMessage";

export type Service = {
  slug: "screen-printing" | "embroidery" | "dtf";
  nav: string;
  title: string;
  cardTitle: string;
  image: string;
  imageAlt: string;
  summary: string;
  points: string[];
  closing: string;
};

export const services: Service[] = [
  {
    slug: "screen-printing",
    nav: "Screen Printing",
    title: "Screen printing",
    cardTitle: "Screen printing",
    image: "/media/screen-printing.webp",
    imageAlt: "Screen printing press in the Miami shop",
    summary:
      "Screen printing is the shop's specialty for vibrant, durable designs on a variety of fabrics. It is ideal for custom t-shirts for events and promotions, uniforms for businesses or sports teams, and bulk orders with bold, consistent designs.",
    points: [
      "The home FAQ says screen printing typically starts at 12 items, and larger orders can be discounted.",
      "The screen-printing page says it is most cost-effective starting around 24 pieces. Smaller quantities may be a better fit for DTF.",
      "Pricing depends on the item, the number of colors, and the order size. Per-unit cost drops as quantity increases. No dollar prices are published.",
      "Pantone colors can be matched. Inks include matte, glossy, and specialty effects such as metallics and glow-in-the-dark.",
      "Samples are available before a large order. Turnaround on the home FAQ is typically 7–10 business days, with expedited service when it is needed. The service page says to mention your deadline, because timing also depends on order size, garments, artwork, and the production schedule.",
    ],
    closing:
      "The shop uses high-quality inks and techniques meant to hold up after repeated washing. Orders can be picked up in Miami, delivered across Miami-Dade, Broward, and Palm Beach, or shipped in Florida and the U.S.",
  },
  {
    slug: "embroidery",
    nav: "Embroidery",
    title: "Embroidery",
    cardTitle: "Embroidery",
    image: "/media/embroidery.webp",
    imageAlt: "Stacked embroidered polos",
    summary:
      "Embroidery is the finished look for logos that should feel stitched rather than printed. It is used for corporate apparel and uniforms, personalized hats, bags, and jackets, and other branded items.",
    points: [
      "The embroidery page describes turnaround as typically 7–10 business days.",
      "Quotes are provided before work begins. Dollar prices are not published on the site.",
    ],
    closing:
      "Precise stitching and premium thread are how the shop describes the finish it aims for on a logo.",
  },
  {
    slug: "dtf",
    nav: "Direct-to-Film Printing",
    title: "Direct-to-film printing",
    cardTitle: "Direct-to-film printing (DTF)",
    image: "/media/dtf.webp",
    imageAlt: "Full-color direct-to-film apparel print",
    summary:
      "DTF is for detailed, full-color artwork, including gradients, on cotton, polyester, blends, and performance fabrics. Artwork is printed onto film and heat-pressed so the print can stretch without cracking, fading, or peeling.",
    points: [
      "The DTF page says there is no minimum order: one-offs, small runs, and bulk orders are all in range.",
      "It is the option the screen-printing page points to when a run is too small for screen printing.",
    ],
    closing: "Names, logos, and designs that need stretch and durability are called out as a fit for DTF.",
  },
];

export const industries = [
  "Corporate and small businesses",
  "Schools and universities",
  "Non-profits and events",
  "Sports teams and clubs",
  "Personal projects",
];

export const reasons = [
  {
    title: "Quality that is meant to last",
    text: "Screen prints are described as holding up after countless washes, using high-quality inks.",
  },
  {
    title: "Help with the design",
    text: "The shop has a design team, and you can approve a sample before a large order.",
  },
  {
    title: "Eco-friendly practices",
    text: "Environmentally friendly inks and materials are used wherever possible.",
  },
  {
    title: "Fast turnaround",
    text: "Typical orders are quoted at 7–10 business days, and expedited service can be requested.",
  },
  {
    title: "Local, and able to ship",
    text: "Pickup is in Miami. Delivery covers Miami-Dade, Broward, and Palm Beach. Shipping covers Florida and the U.S.",
  },
];

export const processSteps = [
  ["Consultation", "Tell the shop what you need and when you need it."],
  ["Design", "Share artwork or ask the shop to help build it."],
  ["Approval", "Review and approve the design proof."],
  ["Production", "The order goes on press, under the needle, or through DTF."],
  ["Quality check", "The shop checks the finished pieces."],
  ["Delivery or pickup", "Pick up in Miami, take local delivery, or ship."],
];

export const faqs = [
  {
    q: "What types of items can you print on?",
    a: "T-shirts, hoodies, hats, bags, mugs, and other promotional materials.",
  },
  {
    q: "What is the minimum order quantity?",
    a: "The home FAQ says screen printing typically requires a minimum of 12 items, with discounts on larger orders. The screen-printing page says it is most cost-effective from about 24 pieces, and that DTF is the better fit for smaller quantities. The DTF page says there is no minimum.",
  },
  {
    q: "Can you match specific colors for my design?",
    a: "Yes. If you have a Pantone color, the shop can match it.",
  },
  {
    q: "How long does it take to complete an order?",
    a: "Typically 7–10 business days. Expedited service is available when you need it. Mention the deadline in your quote request.",
  },
  {
    q: "Do you offer custom designs for printing?",
    a: "Yes. The shop has a design team that can create the artwork.",
  },
  {
    q: "How do I submit my design?",
    a: "Use the quote form on this site or email customerservice@miamidadescreenprinting.com and attach the artwork from your email app. The live site's FAQ currently answers a different question in that slot, so this follows the contact path the shop actually publishes.",
  },
  {
    q: "What is the pricing for screen printing?",
    a: "It depends on the item, the number of colors, and the order size. The site does not publish dollar prices. Send the project details for a quote.",
  },
  {
    q: "Can I order a sample before placing a large order?",
    a: "Yes. Samples are offered for approval before a larger order.",
  },
  {
    q: "What types of inks do you use for screen printing?",
    a: "Matte, glossy, and specialty effects such as metallics and glow-in-the-dark.",
  },
];

export const posts = [
  ["Screen printing for Miami events: what to know before you order", `${SHOP_SITE}/screen-printing-for-miami-events/`],
  ["What to expect when you place your first screen printing order", `${SHOP_SITE}/first-screen-printing-order-what-to-expect/`],
  ["Screen printing for Miami clothing brands: what you need to know", `${SHOP_SITE}/screen-printing-for-clothing-brands-miami/`],
  ["How to choose the right t-shirt blank for screen printing", `${SHOP_SITE}/how-to-choose-t-shirt-blank-for-screen-printing/`],
  ["The complete guide to custom uniforms for Miami small businesses", `${SHOP_SITE}/the-complete-guide-to-custom-uniforms-for-miami-small-businesses/`],
  ["Custom embroidery vs iron-on patches", `${SHOP_SITE}/custom-embroidery-vs-iron-on-patches/`],
] as const;

export const cities = [
  "Bal Harbour, FL",
  "Bay Harbor Islands, FL",
  "Biscayne Park, FL",
  "Coconut Grove, FL",
  "Coral Gables, FL",
  "Cutler Bay, FL",
  "Coconut Creek, FL",
  "Coral Springs, FL",
  "Dania Beach, FL",
  "Davie, FL",
  "Deerfield Beach, FL",
  "El Portal, FL",
  "Florida City, FL",
  "Fort Lauderdale, FL",
  "Golden Beach, FL",
  "Hallandale Beach, FL",
  "Hialeah Gardens, FL",
  "Hialeah, FL",
  "Hollywood, FL",
  "Homestead, FL",
  "Indian Creek, FL",
  "Jacksonville, FL",
  "Key Biscayne, FL",
  "Lauderhill, FL",
  "Lighthouse Point, FL",
  "Little Havana, FL",
  "Margate, FL",
  "Medley, FL",
  "Miami Lakes, FL",
  "Miami Beach, FL",
  "Miami Gardens, FL",
  "Miami Shores, FL",
  "Miami Springs, FL",
  "Miramar, FL",
  "North Bay Village, FL",
  "North Lauderdale, FL",
  "North Miami Beach, FL",
  "North Miami, FL",
  "Oakland Park, FL",
  "Orlando, FL",
  "Opa-locka, FL",
  "Pembroke Pines, FL",
  "Plantation, FL",
  "Pompano Beach, FL",
  "Palm Beach County, FL",
  "Palmetto Bay, FL",
  "Pinecrest, FL",
  "Sunrise, FL",
  "Surfside, FL",
  "Sweetwater, FL",
  "South Miami, FL",
  "Sunny Isles Beach, FL",
  "Tampa, FL",
  "Tamarac, FL",
  "Virginia Gardens, FL",
  "West Miami, FL",
  "West Park, FL",
  "Weston, FL",
  "Wilton Manors, FL",
  "Westchester, FL",
];

export function cityUrl(name: string): string {
  const slug = name
    .replace(/, FL$/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${SHOP_SITE}/${slug}/`;
}

export const gallery = Array.from({ length: 15 }, (_, index) => {
  const n = String(index + 1).padStart(2, "0");
  return { src: `/media/gallery-${n}.webp`, alt: `Custom printed apparel, photo ${index + 1}` };
});
