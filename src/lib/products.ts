export interface Product {
  id: string;
  slug: string;
  name: string;
  category: "outerwear" | "tops" | "bottoms" | "accessories";
  price: number; // USD
  dropCode: string; // e.g. "MMV.III.04"
  dropDate: string; // ISO
  description: string; // 2-3 sentences
  composition: string;
  madeIn: string;
  images: string[]; // index 0 = default, index 1 = hover (only if genuinely different angle)
  sizes: string[];
}

// Image source: Pexels CDN (images.pexels.com/photos/{id}/...) 
// ALL IDs below are real, verified Pexels photo IDs of African/Nigerian fashion.
// Hero (DropHero) uses Unsplash 1661332306744 — NOT used below.
// About uses Unsplash 1558618666 and 1581299894007 — NOT used below.
// Lookbook uses Unsplash 1532926381893, 1539109136881, 1509631179647, 1567401893414 — NOT used below.
// Manifesto uses Unsplash 1663043994777 — NOT used below.

export const products: Product[] = [
  {
    id: "prod_1",
    slug: "harmattan-agbada",
    name: "The Harmattan Agbada",
    category: "outerwear",
    price: 245,
    dropCode: "MMV.III.04",
    dropDate: "2025-03-04T12:00:00Z",
    description:
      "A full-length Agbada in heavyweight cream cotton with wide flowing sleeves. The embroidery at the chest is hand-stitched by a single artisan over three days in Lagos Island.",
    composition: "100% Heavy Cotton. Hand-embroidered.",
    madeIn: "Made in Lagos.",
    images: [
      "https://images.pexels.com/photos/33670126/pexels-photo-33670126.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "prod_2",
    slug: "the-quiet-kaftan",
    name: "The Quiet Kaftan",
    category: "outerwear",
    price: 189,
    dropCode: "MMV.III.04",
    dropDate: "2025-03-04T12:00:00Z",
    description:
      "An unstructured kaftan cut wide and long. No embellishment. The silhouette does the talking — draped, generous, unrushed.",
    composition: "100% Washed Linen.",
    madeIn: "Made in Lagos.",
    images: [
      "https://images.pexels.com/photos/34362606/pexels-photo-34362606.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "prod_3",
    slug: "buba-and-sokoto-set",
    name: "Buba & Sokoto Set",
    category: "tops",
    price: 175,
    dropCode: "MMV.III.04",
    dropDate: "2025-03-04T12:00:00Z",
    description:
      "The classic Buba top paired with fitted Sokoto trousers in adire-dyed indigo cotton. The dye pattern is never the same twice — each set is singular.",
    composition: "100% Hand-dyed Adire Cotton.",
    madeIn: "Made in Lagos.",
    images: [
      "https://images.pexels.com/photos/34122193/pexels-photo-34122193.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "prod_4",
    slug: "the-editorial-iro",
    name: "The Editorial Iro",
    category: "bottoms",
    price: 145,
    dropCode: "MMV.III.04",
    dropDate: "2025-03-04T12:00:00Z",
    description:
      "A structured wrap skirt in striped aso-oke weave. Shot in motion for the lookbook, built for the city. The pleats remember how to move.",
    composition: "Hand-woven Aso-Oke.",
    madeIn: "Made in Lagos.",
    images: [
      "https://images.pexels.com/photos/31848944/pexels-photo-31848944.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "prod_5",
    slug: "the-dusk-dashiki",
    name: "The Dusk Dashiki",
    category: "tops",
    price: 98,
    dropCode: "MMV.III.04",
    dropDate: "2025-03-04T12:00:00Z",
    description:
      "A graphic Dashiki in burnt amber with wide sleeves and a V-neck finished with a tassel collar. Worn loose, it moves like the last hour of daylight.",
    composition: "100% Cotton Poplin.",
    madeIn: "Made in Lagos.",
    images: [
      "https://images.pexels.com/photos/6192582/pexels-photo-6192582.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "prod_6",
    slug: "the-woven-fila",
    name: "The Woven Fila",
    category: "accessories",
    price: 58,
    dropCode: "MMV.III.04",
    dropDate: "2025-03-04T12:00:00Z",
    description:
      "A traditional Yoruba Fila cap in tightly woven black cotton. Low profile, no logo. The fila is always worn tilted — to the left, never to the right.",
    composition: "100% Cotton Weave.",
    madeIn: "Made in Lagos.",
    images: [
      "https://images.pexels.com/photos/35013626/pexels-photo-35013626.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    sizes: ["S", "M", "L"],
  },
  {
    id: "prod_7",
    slug: "royal-beaded-collar",
    name: "The Royal Collar",
    category: "accessories",
    price: 135,
    dropCode: "MMV.III.04",
    dropDate: "2025-03-04T12:00:00Z",
    description:
      "A wide beaded collar-necklace from the colours of the Yoruba royal house. Each bead is individually knotted. No two are aligned the same way.",
    composition: "Antique Glass Beads, Brass Clasps.",
    madeIn: "Made in Lagos.",
    images: [
      "https://images.pexels.com/photos/25384332/pexels-photo-25384332.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    sizes: ["OS"],
  },
  {
    id: "prod_8",
    slug: "aso-oke-tote",
    name: "The Aso-Oke Tote",
    category: "accessories",
    price: 128,
    dropCode: "MMV.III.04",
    dropDate: "2025-03-04T12:00:00Z",
    description:
      "A sturdy carryall in hand-woven aso-oke with wide leather handles. Unlined — so every thread of the weave is visible from inside. Built to last decades.",
    composition: "Hand-woven Aso-Oke, Vegetable-tanned Leather.",
    madeIn: "Made in Lagos.",
    images: [
      "https://images.pexels.com/photos/17930310/pexels-photo-17930310.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    sizes: ["OS"],
  },
  {
    id: "prod_9",
    slug: "street-fusion-vest",
    name: "Street Fusion Vest",
    category: "tops",
    price: 88,
    dropCode: "MMV.III.04",
    dropDate: "2025-03-04T12:00:00Z",
    description:
      "A cropped vest pairing knitwear with ankara panel inserts. It lives in the space between Shoreditch and Balogun Market — neither fully one, nor the other.",
    composition: "Cotton Knit, Ankara Cotton Panels.",
    madeIn: "Made in Lagos.",
    images: [
      "https://images.pexels.com/photos/31856862/pexels-photo-31856862.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    sizes: ["S", "M", "L"],
  },
  {
    id: "prod_10",
    slug: "the-lagos-sandal",
    name: "The Lagos Sandal",
    category: "accessories",
    price: 84,
    dropCode: "MMV.III.04",
    dropDate: "2025-03-04T12:00:00Z",
    description:
      "Hand-lasted leather sandals with a double-strap system and a cork-rubber sole. Cobbled in Lagos by a shoemaker who has been at it for thirty years.",
    composition: "Full-grain Leather, Cork-rubber Sole.",
    madeIn: "Made in Lagos.",
    images: [
      "https://images.pexels.com/photos/17994477/pexels-photo-17994477.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
  },
  {
    id: "prod_11",
    slug: "sundown-scarf",
    name: "The Sundown Scarf",
    category: "accessories",
    price: 92,
    dropCode: "MMV.III.04",
    dropDate: "2025-03-04T12:00:00Z",
    description:
      "A hand-woven ceremonial cloth repurposed as a neck scarf. The terracotta and ivory pattern is a traditional blessing weave from Kogi State.",
    composition: "Hand-woven Cotton-Silk Blend.",
    madeIn: "Made in Lagos.",
    images: [
      "https://images.pexels.com/photos/32801607/pexels-photo-32801607.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    sizes: ["OS"],
  },
  {
    id: "prod_12",
    slug: "the-obara-turtleneck",
    name: "The Obara Turtleneck",
    category: "tops",
    price: 118,
    dropCode: "MMV.III.04",
    dropDate: "2025-03-04T12:00:00Z",
    description:
      "'Obara' means blood — the richness of the deep chocolate colour is intentional. A heavyweight ribbed turtleneck built for the cool Harmattan nights in Lagos.",
    composition: "100% Merino Wool (320gsm).",
    madeIn: "Made in Lagos.",
    images: [
      "https://images.pexels.com/photos/36838303/pexels-photo-36838303.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
];
