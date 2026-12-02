// Central, editable source of truth for Freshzone's business details.
// Fields marked VERIFIED come from the business's Instagram (@freshzone.laundry)
// or the third-party "So Delhi" laundry roundup (so.city, Jul 2025).
// Fields marked PLACEHOLDER are not yet confirmed — update before launch.

export const business = {
  name: "Freshzone",
  fullName: "Freshzone Laundry & Dry Cleaning",
  tagline: "Your Clothes Deserve a Fresher Life.",
  instagramHandle: "@freshzone.laundry",
  instagramUrl: "https://www.instagram.com/freshzone.laundry/",

  // VERIFIED — so.city roundup, July 2025
  phones: [
    { label: "Begumpur", number: "+91 99107 49910", href: "tel:+919910749910" },
    { label: "Rohini", number: "+91 88104 35090", href: "tel:+918810435090" },
  ],

  // VERIFIED — number used on Freshzone's own Instagram "Call Now" promo creative
  whatsappNumber: "918810435090",
  whatsappMessage: "Hi Freshzone! I would like to enquire about your laundry services.",

  // PLACEHOLDER — no verified public business email found; add once confirmed
  email: "",

  hours: "10:00 AM – 7:00 PM, daily (may vary by outlet)",

  locations: [
    {
      name: "Freshzone — Rohini",
      area: "Rohini, Delhi",
      // PLACEHOLDER — exact street address not publicly verified
      address: "Exact address to be confirmed with the business owner",
      phone: { label: "Rohini", number: "+91 88104 35090", href: "tel:+918810435090" },
      mapsQuery: "Freshzone Laundry Rohini Delhi",
    },
    {
      name: "Freshzone — Begumpur",
      area: "Begumpur, Delhi",
      // PLACEHOLDER — exact street address not publicly verified
      address: "Exact address to be confirmed with the business owner",
      phone: { label: "Begumpur", number: "+91 99107 49910", href: "tel:+919910749910" },
      mapsQuery: "Freshzone Laundry Begumpur Delhi",
    },
  ],
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Contact", href: "#contact" },
];

// VERIFIED — merged from Instagram bio (services list) and the so.city
// business description ("washing and cleaning services for clothes, uniforms
// and various fabric types"; "commercial laundry repair and supply of spare parts").
export const services = [
  {
    id: "wash-fold",
    name: "Laundry & Wash and Fold",
    description:
      "Everyday washing, drying and neat folding for your regular wardrobe — treated with care from start to finish.",
    image: "washFold",
  },
  {
    id: "dry-cleaning",
    name: "Dry Cleaning",
    description:
      "Gentle, solvent-based cleaning for garments that need a lighter touch than a regular wash.",
    image: "dryCleaning",
  },
  {
    id: "steam-ironing",
    name: "Steam Ironing",
    description:
      "Crisp, professional pressing that leaves every shirt, saree and trouser ready to wear.",
    image: "steamIron",
  },
  {
    id: "shoe-cleaning",
    name: "Shoe Cleaning",
    description:
      "Careful cleaning for your footwear, restoring everyday shoes and sneakers between wears.",
    image: "shoeCleaning",
  },
  {
    id: "woolens",
    name: "Woolens Care",
    description:
      "Specialised handling for sweaters, shawls and winter wear that need extra attention to fabric.",
    image: "woolens",
  },
  {
    id: "bridal-groom",
    name: "Bridal & Groom Wear",
    description:
      "Considered care for wedding outfits and heavy embroidered wear, from bridal lehengas to groom sherwanis.",
    image: "bridal",
  },
] as const;

export const commercialSolutions = {
  // VERIFIED — so.city: "they also specialise in commercial laundry repair
  // and supply of spare parts, making them a one-stop shop for all your
  // laundry needs."
  heading: "Commercial Laundry Equipment — Service & Spare Parts",
  description:
    "Beyond garment care, Freshzone also works with the machines behind the industry — offering repair services and spare parts supply for commercial laundry equipment. If you run a laundromat, hotel or dry-cleaning unit, Freshzone can support your equipment alongside your garment-care needs.",
  ctaLabel: "Enquire for Business",
};

// How It Works is a genuine 4-step sequence, so numbering it is appropriate.
export const howItWorks = [
  {
    step: "01",
    title: "Schedule Your Service",
    description:
      "Call, WhatsApp us, or walk in to one of our Delhi locations to arrange your laundry or dry-cleaning order.",
  },
  {
    step: "02",
    title: "We Handle Your Clothes",
    description:
      "Your garments are sorted and prepared by fabric type, so delicate pieces are never treated the same as everyday wear.",
  },
  {
    step: "03",
    title: "Professional Cleaning",
    description:
      "Each item goes through the cleaning, pressing or dry-cleaning process suited to it — washed, steamed or ironed with care.",
  },
  {
    step: "04",
    title: "Fresh Clothes, Ready for You",
    description:
      "Collect your order, or ask our team about collection options for your area, ready to wear.",
  },
];

export const whyChoose = [
  {
    title: "Fabric-first handling",
    description:
      "From everyday cottons to bridal embroidery and woolens, each fabric type is treated on its own terms, not with a single wash cycle for everything.",
  },
  {
    title: "Two Delhi locations",
    description: "Freshzone operates out of Rohini and Begumpur, serving both neighbourhoods directly.",
  },
  {
    title: "Beyond garment care",
    description:
      "Freshzone's experience extends to servicing commercial laundry equipment itself — a sign of real working knowledge of the machines and the fabrics.",
  },
  {
    title: "A full wardrobe service",
    description:
      "Laundry, dry cleaning, steam ironing, shoe cleaning, woolens, and bridal or groom wear — handled under one roof.",
  },
];

// PLACEHOLDER — no verified public testimonials were found for Freshzone.
// Replace these with real, permissioned customer quotes before launch.
export const testimonials = [
  {
    quote: "Add a real customer review here once the business shares one.",
    name: "Customer name",
    detail: "Placeholder — not a real review",
    isPlaceholder: true,
  },
  {
    quote: "Add a real customer review here once the business shares one.",
    name: "Customer name",
    detail: "Placeholder — not a real review",
    isPlaceholder: true,
  },
  {
    quote: "Add a real customer review here once the business shares one.",
    name: "Customer name",
    detail: "Placeholder — not a real review",
    isPlaceholder: true,
  },
];

export const trustHighlights = [
  "Laundry, dry cleaning & fabric care under one roof",
  "Serving Rohini & Begumpur, Delhi",
  "Fabric-conscious handling for everyday and special-occasion wear",
  "Commercial laundry equipment servicing experience",
];
