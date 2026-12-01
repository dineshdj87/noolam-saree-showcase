export interface StoreProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  subtitle?: string;
}

export interface MoodArchiveItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  targetSection: string;
}

export interface LookPiece {
  id: string;
  brandTag: string;
  name: string;
  price: number;
  image: string;
  accentColor: string;
  kind: "saree" | "blouse" | "choker" | "jhumkas" | "ottiyanam" | "bangles";
}

export interface LookItem {
  id: string;
  indexLabel: string;
  title: string;
  modelImage: string;
  description: string;
  pieces: LookPiece[];
}

export interface PickSilkCard {
  id: string;
  titleTop: string;
  titleBottom: string;
  fullName: string;
  price: number;
  bgColor: string;
  textColor: string;
  image: string;
  weaveNote: string;
}

export type RackCategory =
  | "all"
  | "silk-sarees"
  | "half-sarees"
  | "full-sleeve-blouses"
  | "half-sleeve-blouses"
  | "checked-sarees"
  | "zari-brocade";

export interface RackItem {
  id: string;
  name: string;
  price: number;
  type: "saree" | "half-saree" | "blouse";
  categories: RackCategory[];
  frontImage: string;
  backImage: string;
  fabricNote: string;
  colorSwatch: string;
  secondarySwatch: string;
  pattern: "check" | "brocade" | "stripe" | "temple" | "solid";
  sizes: number[];
  availability: string;
}

export interface MuseReel {
  id: string;
  reelNo: string;
  duration: string;
  durationSec: number;
  fabric: string;
  title: string;
  location: string;
  image: string;
  story: string;
  accentGradient: string;
}

export interface BridalItem {
  id: string;
  name: string;
  note: string;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  image: string;
}

export const TICKER_ITEMS = [
  {
    label: "THE LOOMS",
    text: "Handwoven in Kanchipuram, one saree at a time",
  },
  {
    label: "TRY THE LOOK",
    text: "Eight Kanjivaram looks, styled head to toe",
  },
  {
    label: "PURE ZARI",
    text: "Silver-core zari woven into every temple border",
  },
  {
    label: "THE RACK",
    text: "Browse the full rail of silks",
  },
  {
    label: "BRIDAL",
    text: "Heirloom bridal silks for the day that matters",
  },
];

export const SIX_MOODS: MoodArchiveItem[] = [
  {
    id: "mood-wedding",
    title: "WEDDING EDIT",
    subtitle: "Muhurtham & Reception Silks",
    image: "/images/mood-wedding.png",
    description:
      "Rich korvai weaves and crimson-gold borders tailored for sacred ceremonies.",
    targetSection: "#bridal",
  },
  {
    id: "mood-kanchipuram",
    title: "KANCHIPURAM ICONS",
    subtitle: "Three-shuttle Korvai Classics",
    image: "/images/mood-kanchipuram.png",
    description:
      "Bold contrast borders with pure mulberry silk body and timeless temple motifs.",
    targetSection: "#pick-a-silk",
  },
  {
    id: "mood-banarasi",
    title: "BANARASI HEIRLOOMS",
    subtitle: "Kadwa & Katan Brocades",
    image: "/images/mood-banarasi.png",
    description:
      "Deep jewel-toned Katan silks intertwined with antique gold floral jaal.",
    targetSection: "#the-rack",
  },
  {
    id: "mood-festive",
    title: "FESTIVE RADIANCE",
    subtitle: "Sunlit Marigold & Turmeric",
    image: "/images/mood-festive.png",
    description:
      "Effortless festive drapes that catch golden hour light across every pleat.",
    targetSection: "#try-the-look",
  },
  {
    id: "mood-zari",
    title: "ZARI SIGNATURES",
    subtitle: "Tested 2G Pure Silver Zari",
    image: "/images/mood-zari.png",
    description:
      "Dense temple gold motifs hand-beaten and woven into heirloom pallus.",
    targetSection: "#the-rack",
  },
  {
    id: "mood-bridal",
    title: "BRIDAL ÉLAN",
    subtitle: "For Bride & Kin",
    image: "/images/mood-bridal.png",
    description:
      "Coordinated bridal vermilion and bridesmaid moss drapes for the mandapam.",
    targetSection: "#bridal",
  },
];

export const TRY_THE_LOOKS: LookItem[] = [
  {
    id: "look-ivory-elephant",
    indexLabel: "Ivory Elephant",
    title: "Ivory Elephant",
    modelImage: "/images/look-1.jpg",
    description: "Ivory Kanjivaram with rose-gold temple jewelry",
    pieces: [
      {
        id: "look1-saree",
        brandTag: "NOOLAM · SAREE",
        name: "Ivory Kanjivaram with Elephant Border",
        price: 32000,
        image: "/images/look-1.jpg",
        accentColor: "#EDE2D0",
        kind: "saree",
      },
      {
        id: "look1-blouse",
        brandTag: "NOOLAM · BLOUSE",
        name: "Dusty Rose Silk Blouse",
        price: 4200,
        image: "/images/rack-blouse-rose.png",
        accentColor: "#B3546A",
        kind: "blouse",
      },
      {
        id: "look1-choker",
        brandTag: "NOOLAM · CHOKER",
        name: "Pink Stone Temple Choker",
        price: 9400,
        image: "/images/look-1.jpg",
        accentColor: "#D4A349",
        kind: "choker",
      },
      {
        id: "look1-jhumkas",
        brandTag: "NOOLAM · JHUMKAS",
        name: "Jhumkas with Pearl Drops",
        price: 4600,
        image: "/images/look-1.jpg",
        accentColor: "#D6A84E",
        kind: "jhumkas",
      },
      {
        id: "look1-ottiyanam",
        brandTag: "NOOLAM · OTTIYANAM",
        name: "Elephant Motif Ottiyanam",
        price: 15000,
        image: "/images/look-1.jpg",
        accentColor: "#C8953B",
        kind: "ottiyanam",
      },
      {
        id: "look1-bangles",
        brandTag: "NOOLAM · BANGLES",
        name: "Gold and Dusty Rose Bangle Stack",
        price: 3800,
        image: "/images/look-1.jpg",
        accentColor: "#C56B7E",
        kind: "bangles",
      },
    ],
  },
  {
    id: "look-emerald-temple",
    indexLabel: "Emerald Temple",
    title: "Emerald Temple",
    modelImage: "/images/look-2.jpg",
    description: "Forest green silk paired with saffron blouse & temple gold",
    pieces: [
      {
        id: "look2-saree",
        brandTag: "NOOLAM · SAREE",
        name: "Forest Emerald Temple Kanjivaram",
        price: 34500,
        image: "/images/look-2.jpg",
        accentColor: "#1F5037",
        kind: "saree",
      },
      {
        id: "look2-blouse",
        brandTag: "NOOLAM · BLOUSE",
        name: "Saffron Raw Silk Blouse",
        price: 3600,
        image: "/images/rack-blouse-saffron.png",
        accentColor: "#CC7A11",
        kind: "blouse",
      },
      {
        id: "look2-choker",
        brandTag: "NOOLAM · CHOKER",
        name: "Kemp Lakshmi Temple Necklace",
        price: 11200,
        image: "/images/look-2.jpg",
        accentColor: "#D4A349",
        kind: "choker",
      },
      {
        id: "look2-jhumkas",
        brandTag: "NOOLAM · JHUMKAS",
        name: "Antique Gold Bell Jhumkas",
        price: 4900,
        image: "/images/look-2.jpg",
        accentColor: "#D6A84E",
        kind: "jhumkas",
      },
      {
        id: "look2-ottiyanam",
        brandTag: "NOOLAM · OTTIYANAM",
        name: "Gajalakshmi Kemp Oddiyanam",
        price: 16400,
        image: "/images/look-2.jpg",
        accentColor: "#C8953B",
        kind: "ottiyanam",
      },
      {
        id: "look2-bangles",
        brandTag: "NOOLAM · BANGLES",
        name: "Emerald & Gold Kada Set",
        price: 4400,
        image: "/images/look-2.jpg",
        accentColor: "#286545",
        kind: "bangles",
      },
    ],
  },
  {
    id: "look-terracotta-swan",
    indexLabel: "Terracotta Swan",
    title: "Terracotta Swan",
    modelImage: "/images/look-3.png",
    description: "Burnt orange Annapakshi border with peacock teal blouse",
    pieces: [
      {
        id: "look3-saree",
        brandTag: "NOOLAM · SAREE",
        name: "Terracotta Annapakshi Border Kanjivaram",
        price: 29800,
        image: "/images/look-3.png",
        accentColor: "#B64D1E",
        kind: "saree",
      },
      {
        id: "look3-blouse",
        brandTag: "NOOLAM · BLOUSE",
        name: "Peacock Teal Zari-Sleeve Blouse",
        price: 4100,
        image: "/images/rack-blouse-teal.png",
        accentColor: "#145D66",
        kind: "blouse",
      },
      {
        id: "look3-choker",
        brandTag: "NOOLAM · CHOKER",
        name: "Polki & Emerald Heritage Choker",
        price: 10800,
        image: "/images/look-3.png",
        accentColor: "#D4A349",
        kind: "choker",
      },
      {
        id: "look3-jhumkas",
        brandTag: "NOOLAM · JHUMKAS",
        name: "Peacock Stud Temple Jhumkas",
        price: 4200,
        image: "/images/look-3.png",
        accentColor: "#D6A84E",
        kind: "jhumkas",
      },
      {
        id: "look3-ottiyanam",
        brandTag: "NOOLAM · OTTIYANAM",
        name: "Filigree Mango Motif Waist Belt",
        price: 14200,
        image: "/images/look-3.png",
        accentColor: "#C8953B",
        kind: "ottiyanam",
      },
      {
        id: "look3-bangles",
        brandTag: "NOOLAM · BANGLES",
        name: "Teal Glass & Gold Bangle Stack",
        price: 3500,
        image: "/images/look-3.png",
        accentColor: "#145D66",
        kind: "bangles",
      },
    ],
  },
  {
    id: "look-jamun-mayil",
    indexLabel: "Jamun Mayil",
    title: "Jamun Mayil",
    modelImage: "/images/look-5.jpg",
    description: "Deep maroon-plum temple weave with emerald contrast",
    pieces: [
      {
        id: "look4-saree",
        brandTag: "NOOLAM · SAREE",
        name: "Jamun Maroon Mayil Kanjivaram",
        price: 35600,
        image: "/images/look-5.jpg",
        accentColor: "#5C1428",
        kind: "saree",
      },
      {
        id: "look4-blouse",
        brandTag: "NOOLAM · BLOUSE",
        name: "Forest Emerald Silk Blouse",
        price: 4500,
        image: "/images/rack-blouse-sage.png",
        accentColor: "#25573C",
        kind: "blouse",
      },
      {
        id: "look4-choker",
        brandTag: "NOOLAM · CHOKER",
        name: "Ruby Kemp Kasu Mala",
        price: 12500,
        image: "/images/look-5.jpg",
        accentColor: "#D4A349",
        kind: "choker",
      },
      {
        id: "look4-jhumkas",
        brandTag: "NOOLAM · JHUMKAS",
        name: "Two-Tiered Gold Jhumkas",
        price: 5100,
        image: "/images/look-5.jpg",
        accentColor: "#D6A84E",
        kind: "jhumkas",
      },
      {
        id: "look4-ottiyanam",
        brandTag: "NOOLAM · OTTIYANAM",
        name: "Mayil Engraved Gold Ottiyanam",
        price: 15800,
        image: "/images/look-5.jpg",
        accentColor: "#C8953B",
        kind: "ottiyanam",
      },
      {
        id: "look4-bangles",
        brandTag: "NOOLAM · BANGLES",
        name: "Plum & Gold Bangle Set",
        price: 3900,
        image: "/images/look-5.jpg",
        accentColor: "#63286F",
        kind: "bangles",
      },
    ],
  },
  {
    id: "look-maroon-korvai",
    indexLabel: "Maroon Korvai",
    title: "Maroon Korvai",
    modelImage: "/images/look-5.jpg",
    description: "Classic Kanchipuram maroon with forest green border",
    pieces: [
      {
        id: "look5-saree",
        brandTag: "NOOLAM · SAREE",
        name: "Heritage Maroon Korvai Kanjivaram",
        price: 31800,
        image: "/images/look-5.jpg",
        accentColor: "#6B1222",
        kind: "saree",
      },
      {
        id: "look5-blouse",
        brandTag: "NOOLAM · BLOUSE",
        name: "Forest Moss Embroidered Blouse",
        price: 3900,
        image: "/images/rack-blouse-sage.png",
        accentColor: "#3D5E46",
        kind: "blouse",
      },
      {
        id: "look5-choker",
        brandTag: "NOOLAM · CHOKER",
        name: "Nagas Coin Temple Choker",
        price: 11800,
        image: "/images/look-5.jpg",
        accentColor: "#D4A349",
        kind: "choker",
      },
      {
        id: "look5-jhumkas",
        brandTag: "NOOLAM · JHUMKAS",
        name: "Kemp Ruby Drops Jhumkas",
        price: 4800,
        image: "/images/look-5.jpg",
        accentColor: "#D6A84E",
        kind: "jhumkas",
      },
      {
        id: "look5-ottiyanam",
        brandTag: "NOOLAM · OTTIYANAM",
        name: "Temple Arch Gold Belt",
        price: 14900,
        image: "/images/look-5.jpg",
        accentColor: "#C8953B",
        kind: "ottiyanam",
      },
      {
        id: "look5-bangles",
        brandTag: "NOOLAM · BANGLES",
        name: "Crimson & Gold Valayal Stack",
        price: 3600,
        image: "/images/look-5.jpg",
        accentColor: "#7E1728",
        kind: "bangles",
      },
    ],
  },
  {
    id: "look-sapphire-rani",
    indexLabel: "Sapphire Rani",
    title: "Sapphire Rani",
    modelImage: "/images/look-6.jpg",
    description: "Cobalt blue body woven with contrasting rani pink zari",
    pieces: [
      {
        id: "look6-saree",
        brandTag: "NOOLAM · SAREE",
        name: "Sapphire Blue & Rani Zari Silk",
        price: 28900,
        image: "/images/look-6.jpg",
        accentColor: "#163B8A",
        kind: "saree",
      },
      {
        id: "look6-blouse",
        brandTag: "NOOLAM · BLOUSE",
        name: "Rani Pink Maggam Silk Blouse",
        price: 4300,
        image: "/images/rack-blouse-pink.png",
        accentColor: "#C21E66",
        kind: "blouse",
      },
      {
        id: "look6-choker",
        brandTag: "NOOLAM · CHOKER",
        name: "Uncut Kundan Collar Choker",
        price: 10200,
        image: "/images/look-6.jpg",
        accentColor: "#D4A349",
        kind: "choker",
      },
      {
        id: "look6-jhumkas",
        brandTag: "NOOLAM · JHUMKAS",
        name: "Meenakari Pearl Jhumkas",
        price: 4400,
        image: "/images/look-6.jpg",
        accentColor: "#D6A84E",
        kind: "jhumkas",
      },
      {
        id: "look6-ottiyanam",
        brandTag: "NOOLAM · OTTIYANAM",
        name: "Lotus Carvings Gold Ottiyanam",
        price: 13800,
        image: "/images/look-6.jpg",
        accentColor: "#C8953B",
        kind: "ottiyanam",
      },
      {
        id: "look6-bangles",
        brandTag: "NOOLAM · BANGLES",
        name: "Rani & Sapphire Silk Bangles",
        price: 3400,
        image: "/images/look-6.jpg",
        accentColor: "#C21E66",
        kind: "bangles",
      },
    ],
  },
  {
    id: "look-muhurtham-gold",
    indexLabel: "Muhurtham Gold",
    title: "Muhurtham Gold",
    modelImage: "/images/look-2.jpg",
    description: "Temple green & gold zari paired with bridal jewelry",
    pieces: [
      {
        id: "look7-saree",
        brandTag: "NOOLAM · SAREE",
        name: "Muhurtham Gold & Emerald Brocade",
        price: 38400,
        image: "/images/look-2.jpg",
        accentColor: "#C9962B",
        kind: "saree",
      },
      {
        id: "look7-blouse",
        brandTag: "NOOLAM · BLOUSE",
        name: "Saffron Bridal Zari Blouse",
        price: 4800,
        image: "/images/rack-blouse-saffron.png",
        accentColor: "#9D1C26",
        kind: "blouse",
      },
      {
        id: "look7-choker",
        brandTag: "NOOLAM · CHOKER",
        name: "Bridal Manga Mala & Choker",
        price: 14500,
        image: "/images/look-2.jpg",
        accentColor: "#D4A349",
        kind: "choker",
      },
      {
        id: "look7-jhumkas",
        brandTag: "NOOLAM · JHUMKAS",
        name: "Jhimiki with Kemp Mattal",
        price: 5600,
        image: "/images/look-2.jpg",
        accentColor: "#D6A84E",
        kind: "jhumkas",
      },
      {
        id: "look7-ottiyanam",
        brandTag: "NOOLAM · OTTIYANAM",
        name: "Bridal Lakshmi Gold Oddiyanam",
        price: 17200,
        image: "/images/look-2.jpg",
        accentColor: "#C8953B",
        kind: "ottiyanam",
      },
      {
        id: "look7-bangles",
        brandTag: "NOOLAM · BANGLES",
        name: "Bridal Gold & Sindoor Stack",
        price: 4600,
        image: "/images/look-2.jpg",
        accentColor: "#B2242E",
        kind: "bangles",
      },
    ],
  },
  {
    id: "look-ivory-rose",
    indexLabel: "Lotus Ivory",
    title: "Lotus Ivory",
    modelImage: "/images/look-3.png",
    description: "Warm terracotta & gold temple drape with pearl drops",
    pieces: [
      {
        id: "look8-saree",
        brandTag: "NOOLAM · SAREE",
        name: "Lotus Terracotta Zari Kanjivaram",
        price: 27400,
        image: "/images/look-3.png",
        accentColor: "#B64D1E",
        kind: "saree",
      },
      {
        id: "look8-blouse",
        brandTag: "NOOLAM · BLOUSE",
        name: "Cerulean Teal Silk Blouse",
        price: 3900,
        image: "/images/rack-blouse-teal.png",
        accentColor: "#145D66",
        kind: "blouse",
      },
      {
        id: "look8-choker",
        brandTag: "NOOLAM · CHOKER",
        name: "Freshwater Pearl Kemp Choker",
        price: 9800,
        image: "/images/look-3.png",
        accentColor: "#D4A349",
        kind: "choker",
      },
      {
        id: "look8-jhumkas",
        brandTag: "NOOLAM · JHUMKAS",
        name: "Temple Gold Pearl Jhumkas",
        price: 4100,
        image: "/images/look-3.png",
        accentColor: "#D6A84E",
        kind: "jhumkas",
      },
      {
        id: "look8-ottiyanam",
        brandTag: "NOOLAM · OTTIYANAM",
        name: "Sleek Floral Gold Waist Chain",
        price: 12900,
        image: "/images/look-3.png",
        accentColor: "#C8953B",
        kind: "ottiyanam",
      },
      {
        id: "look8-bangles",
        brandTag: "NOOLAM · BANGLES",
        name: "Ivory Pearl & Gold Bangles",
        price: 3500,
        image: "/images/look-3.png",
        accentColor: "#9AC6BC",
        kind: "bangles",
      },
    ],
  },
];

export const PICK_A_SILK_CARDS: PickSilkCard[] = [
  {
    id: "silk-sindoor",
    titleTop: "SINDOOR",
    titleBottom: "ZARI",
    fullName: "Sindoor Zari Kanjivaram",
    price: 28400,
    bgColor: "#E48327",
    textColor: "#FFFFFF",
    image: "/images/model-3.png",
    weaveNote: "Handwoven orange-vermilion body with pure zari checks",
  },
  {
    id: "silk-magenta",
    titleTop: "MAGENTA",
    titleBottom: "SHOT SILK",
    fullName: "Magenta Shot Silk",
    price: 29800,
    bgColor: "#6B249D",
    textColor: "#FFFFFF",
    image: "/images/model-6.png",
    weaveNote: "Dual-tone warp and weft shot silk with indigo border",
  },
  {
    id: "silk-palace",
    titleTop: "PALACE",
    titleBottom: "CHECK",
    fullName: "Palace Check Kanjivaram",
    price: 19900,
    bgColor: "#9B1228",
    textColor: "#FFFFFF",
    image: "/images/model-5.png",
    weaveNote: "Traditional koorai kattam checks in indigo and gold",
  },
  {
    id: "silk-bengal",
    titleTop: "BENGAL",
    titleBottom: "GARDEN",
    fullName: "Bengal Garden Silk",
    price: 24600,
    bgColor: "#E5A539",
    textColor: "#1E160F",
    image: "/images/model-1.png",
    weaveNote: "Ivory tussar-finish silk painted with heirloom flora",
  },
  {
    id: "silk-kanchi-rani",
    titleTop: "KANCHI",
    titleBottom: "RANI",
    fullName: "Kanchi Rani Korvai",
    price: 32400,
    bgColor: "#BA1136",
    textColor: "#FFFFFF",
    image: "/images/model-6.png",
    weaveNote: "Luminous rani pink paired with deep emerald korvai border",
  },
  {
    id: "silk-benares",
    titleTop: "BENARES",
    titleBottom: "GOLD",
    fullName: "Benares Gold Tissue",
    price: 41800,
    bgColor: "#E5B20D",
    textColor: "#1A140A",
    image: "/images/model-2.png",
    weaveNote: "Pure gold tissue weave with antique floral kadwa motifs",
  },
  {
    id: "silk-korvai",
    titleTop: "KORVAI",
    titleBottom: "CHECK",
    fullName: "Korvai Emerald Check",
    price: 18600,
    bgColor: "#1B8346",
    textColor: "#FFFFFF",
    image: "/images/model-2.png",
    weaveNote: "Breezy heirloom checks with classic temple border",
  },
];

export const RACK_FILTERS: { id: RackCategory; label: string; count: number }[] = [
  { id: "all", label: "All pieces", count: 25 },
  { id: "silk-sarees", label: "Silk Sarees", count: 9 },
  { id: "half-sarees", label: "Half Sarees", count: 4 },
  { id: "full-sleeve-blouses", label: "Full-Sleeve Blouses", count: 4 },
  { id: "half-sleeve-blouses", label: "Half-Sleeve Blouses", count: 8 },
  { id: "checked-sarees", label: "Checked Sarees", count: 5 },
  { id: "zari-brocade", label: "Zari & Brocade", count: 4 },
];

export const RACK_ITEMS: RackItem[] = [
  // 9 Silk Sarees (5 checked-sarees + 4 zari-brocade)
  {
    id: "rack-saree-1",
    name: "NOOLAM MARIGOLD PLUM CHECK",
    price: 21400,
    type: "saree",
    categories: ["all", "silk-sarees", "checked-sarees"],
    frontImage: "/images/rack-saree-1.png",
    backImage: "/images/rack-saree-1.png",
    fabricNote: "3-ply mulberry silk · Koorai check weave · 6.2m with blouse",
    colorSwatch: "#8B1C4C",
    secondarySwatch: "#DF9C2B",
    pattern: "check",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock at Mylapore Flagship & Online",
  },
  {
    id: "rack-saree-2",
    name: "NOOLAM ROYAL COBALT ZARI",
    price: 29500,
    type: "saree",
    categories: ["all", "silk-sarees", "zari-brocade"],
    frontImage: "/images/rack-saree-2.png",
    backImage: "/images/rack-saree-2.png",
    fabricNote: "Pure Kanchipuram silk · Heavy gold pallu · 6.2m with blouse",
    colorSwatch: "#10358C",
    secondarySwatch: "#D4A33A",
    pattern: "brocade",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock at Kanchipuram Loom Studio",
  },
  {
    id: "rack-saree-3",
    name: "NOOLAM IVORY LOTUS BUTTA",
    price: 26800,
    type: "saree",
    categories: ["all", "silk-sarees", "zari-brocade"],
    frontImage: "/images/rack-saree-3.png",
    backImage: "/images/rack-saree-3.png",
    fabricNote: "Handwoven cream mulberry silk · Subtle gold chakra buttas",
    colorSwatch: "#EAE0CE",
    secondarySwatch: "#C89B48",
    pattern: "temple",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock · Ready to ship in 24 hrs",
  },
  {
    id: "rack-saree-4",
    name: "NOOLAM TEAL & RUST MADRAS CHECK",
    price: 19600,
    type: "saree",
    categories: ["all", "silk-sarees", "checked-sarees"],
    frontImage: "/images/rack-saree-4.png",
    backImage: "/images/rack-saree-4.png",
    fabricNote: "Heritage Madras check · Contrast temple gold border",
    colorSwatch: "#1E5157",
    secondarySwatch: "#B2582C",
    pattern: "check",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock at Mylapore Flagship & Online",
  },
  {
    id: "rack-saree-5",
    name: "NOOLAM RANI VELDHARI SILK",
    price: 28200,
    type: "saree",
    categories: ["all", "silk-sarees", "zari-brocade"],
    frontImage: "/images/rack-saree-5.png",
    backImage: "/images/rack-saree-5.png",
    fabricNote: "Vivid magenta shot silk · Traditional rekku temple border",
    colorSwatch: "#9E1663",
    secondarySwatch: "#D79E3B",
    pattern: "temple",
    sizes: [34, 36, 38, 40, 42],
    availability: "Only 2 weaves remaining",
  },
  {
    id: "rack-saree-6",
    name: "NOOLAM TEMPLE GOLD BROCADE",
    price: 32000,
    type: "saree",
    categories: ["all", "silk-sarees", "zari-brocade"],
    frontImage: "/images/rack-saree-gold.png",
    backImage: "/images/rack-saree-gold.png",
    fabricNote: "Pure antique gold tissue brocade · Hand-beaten silver-core zari",
    colorSwatch: "#9E8428",
    secondarySwatch: "#E3C159",
    pattern: "brocade",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock at Mylapore, Bengaluru & Hyderabad",
  },
  {
    id: "rack-saree-7",
    name: "NOOLAM HALDI PLUM STRIPE CHECK",
    price: 18900,
    type: "saree",
    categories: ["all", "silk-sarees", "checked-sarees"],
    frontImage: "/images/rack-saree-7.png",
    backImage: "/images/rack-saree-7.png",
    fabricNote: "Lightweight 2-ply silk · Turmeric & plum heritage stripes",
    colorSwatch: "#D6B73E",
    secondarySwatch: "#713351",
    pattern: "stripe",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock · Ready to ship in 24 hrs",
  },
  {
    id: "rack-saree-8",
    name: "NOOLAM EMERALD FOREST CHECK",
    price: 22800,
    type: "saree",
    categories: ["all", "silk-sarees", "checked-sarees"],
    frontImage: "/images/rack-saree-8.png",
    backImage: "/images/rack-saree-8.png",
    fabricNote: "Deep emerald & maroon checks · Wide gold zari border",
    colorSwatch: "#1C5A46",
    secondarySwatch: "#79202B",
    pattern: "check",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock at Mylapore Flagship & Online",
  },
  {
    id: "rack-saree-9",
    name: "NOOLAM ROSEWOOD KATTAM SILK",
    price: 20400,
    type: "saree",
    categories: ["all", "silk-sarees", "checked-sarees"],
    frontImage: "/images/rack-saree-9.png",
    backImage: "/images/rack-saree-9.png",
    fabricNote: "Rose & ivory checked Kanjivaram · Forest green border",
    colorSwatch: "#9B1D4E",
    secondarySwatch: "#3B6B4F",
    pattern: "check",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock · Ready to ship in 24 hrs",
  },

  // 4 Half Sarees
  {
    id: "rack-half-1",
    name: "NOOLAM PAVADAI RANI & GOLD HALF SAREE",
    price: 24200,
    type: "half-saree",
    categories: ["all", "half-sarees"],
    frontImage: "/images/rack-saree-5.png",
    backImage: "/images/rack-saree-5.png",
    fabricNote: "Pure Kanjivaram Langa Voni set · Custom pleated drape",
    colorSwatch: "#B21D57",
    secondarySwatch: "#D8A64A",
    pattern: "temple",
    sizes: [34, 36, 38, 40, 42],
    availability: "Made to measure · 7 days dispatch",
  },
  {
    id: "rack-half-2",
    name: "NOOLAM EMERALD PARROT HALF SAREE",
    price: 25600,
    type: "half-saree",
    categories: ["all", "half-sarees"],
    frontImage: "/images/rack-saree-8.png",
    backImage: "/images/rack-saree-8.png",
    fabricNote: "Emerald woven skirt with saffron sheer tissue voni",
    colorSwatch: "#1C5A46",
    secondarySwatch: "#D99126",
    pattern: "brocade",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock at Mylapore Flagship",
  },
  {
    id: "rack-half-3",
    name: "NOOLAM IVORY TEMPLE HALF SAREE",
    price: 26400,
    type: "half-saree",
    categories: ["all", "half-sarees"],
    frontImage: "/images/rack-saree-3.png",
    backImage: "/images/rack-saree-3.png",
    fabricNote: "Ivory silk skirt paired with dusty rose zari voni",
    colorSwatch: "#EAE0CE",
    secondarySwatch: "#B3546A",
    pattern: "temple",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock · Ready to ship",
  },
  {
    id: "rack-half-4",
    name: "NOOLAM SAPPHIRE & GOLD HALF SAREE",
    price: 27900,
    type: "half-saree",
    categories: ["all", "half-sarees"],
    frontImage: "/images/rack-saree-2.png",
    backImage: "/images/rack-saree-2.png",
    fabricNote: "Cobalt blue brocade skirt with antique gold border",
    colorSwatch: "#10358C",
    secondarySwatch: "#D4A33A",
    pattern: "brocade",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock at Bengaluru Indiranagar",
  },

  // 4 Full-Sleeve Blouses
  {
    id: "rack-fblouse-1",
    name: "NOOLAM EMERALD FULL-SLEEVE ZARI BLOUSE",
    price: 4400,
    type: "blouse",
    categories: ["all", "full-sleeve-blouses"],
    frontImage: "/images/rack-blouse-sage.png",
    backImage: "/images/rack-blouse-sage.png",
    fabricNote: "Pure Kanchipuram raw silk · Hand-embroidered cuff zari",
    colorSwatch: "#5E7B69",
    secondarySwatch: "#D4A349",
    pattern: "solid",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock in all sizes 34–42",
  },
  {
    id: "rack-fblouse-2",
    name: "NOOLAM MAROON VELVET-CUFF BLOUSE",
    price: 4800,
    type: "blouse",
    categories: ["all", "full-sleeve-blouses"],
    frontImage: "/images/rack-blouse-pink.png",
    backImage: "/images/rack-blouse-pink.png",
    fabricNote: "Deep bridal maroon · Zardozi lotus neckline",
    colorSwatch: "#731222",
    secondarySwatch: "#D4A349",
    pattern: "solid",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock in sizes 34–40",
  },
  {
    id: "rack-fblouse-3",
    name: "NOOLAM SLATE SILVER-ZARI FULL BLOUSE",
    price: 4200,
    type: "blouse",
    categories: ["all", "full-sleeve-blouses"],
    frontImage: "/images/rack-blouse-slate.png",
    backImage: "/images/rack-blouse-slate.png",
    fabricNote: "Handloom tussar silk · Boat neck with elbow-to-wrist fit",
    colorSwatch: "#6A7185",
    secondarySwatch: "#C9C0B1",
    pattern: "solid",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock · Ready to ship",
  },
  {
    id: "rack-fblouse-4",
    name: "NOOLAM PEACOCK TEAL FULL-SLEEVE BLOUSE",
    price: 4500,
    type: "blouse",
    categories: ["all", "full-sleeve-blouses"],
    frontImage: "/images/rack-blouse-teal.png",
    backImage: "/images/rack-blouse-teal.png",
    fabricNote: "Rich peacock raw silk · Scalloped temple cuff embroidery",
    colorSwatch: "#4F838C",
    secondarySwatch: "#D4A349",
    pattern: "solid",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock in all sizes 34–42",
  },

  // 8 Half-Sleeve Blouses
  {
    id: "rack-hblouse-1",
    name: "NOOLAM SAGE LOTUS SILK BLOUSE",
    price: 3400,
    type: "blouse",
    categories: ["all", "half-sleeve-blouses"],
    frontImage: "/images/rack-blouse-sage.png",
    backImage: "/images/rack-blouse-sage.png",
    fabricNote: "Soft sage raw silk · Gold thread neckline embroidery",
    colorSwatch: "#7D8C78",
    secondarySwatch: "#D4A349",
    pattern: "solid",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock in all sizes 34–42",
  },
  {
    id: "rack-hblouse-2",
    name: "NOOLAM RANI MAGENTA SILK BLOUSE",
    price: 3500,
    type: "blouse",
    categories: ["all", "half-sleeve-blouses"],
    frontImage: "/images/rack-blouse-pink.png",
    backImage: "/images/rack-blouse-pink.png",
    fabricNote: "Bright rani raw silk · Aari lotus motif on sleeves",
    colorSwatch: "#C64579",
    secondarySwatch: "#D4A349",
    pattern: "solid",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock in all sizes 34–42",
  },
  {
    id: "rack-hblouse-3",
    name: "NOOLAM LAVENDER SLATE SILK BLOUSE",
    price: 3400,
    type: "blouse",
    categories: ["all", "half-sleeve-blouses"],
    frontImage: "/images/rack-blouse-slate.png",
    backImage: "/images/rack-blouse-slate.png",
    fabricNote: "Dusky lavender-grey raw silk · Padded comfort lining",
    colorSwatch: "#72758A",
    secondarySwatch: "#D4A349",
    pattern: "solid",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock in sizes 34–42",
  },
  {
    id: "rack-hblouse-4",
    name: "NOOLAM SAFFRON RAW SILK BLOUSE",
    price: 3600,
    type: "blouse",
    categories: ["all", "half-sleeve-blouses"],
    frontImage: "/images/rack-blouse-saffron.png",
    backImage: "/images/rack-blouse-saffron.png",
    fabricNote: "Pure saffron raw silk · Hand-worked gold leaf neckline & cuffs",
    colorSwatch: "#C5710B",
    secondarySwatch: "#E5C169",
    pattern: "solid",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock at Mylapore & Online",
  },
  {
    id: "rack-hblouse-5",
    name: "NOOLAM BLUSH ROSE SILK BLOUSE",
    price: 3500,
    type: "blouse",
    categories: ["all", "half-sleeve-blouses"],
    frontImage: "/images/rack-blouse-rose.png",
    backImage: "/images/rack-blouse-rose.png",
    fabricNote: "Pastel rose silk · Delicate scalloped gold embroidery",
    colorSwatch: "#D69AA3",
    secondarySwatch: "#D4A349",
    pattern: "solid",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock in sizes 34–42",
  },
  {
    id: "rack-hblouse-6",
    name: "NOOLAM CERULEAN TEAL SILK BLOUSE",
    price: 3600,
    type: "blouse",
    categories: ["all", "half-sleeve-blouses"],
    frontImage: "/images/rack-blouse-teal.png",
    backImage: "/images/rack-blouse-teal.png",
    fabricNote: "Coastal teal raw silk · Gold thread leaf border",
    colorSwatch: "#4E8590",
    secondarySwatch: "#D4A349",
    pattern: "solid",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock in sizes 34–42",
  },
  {
    id: "rack-hblouse-7",
    name: "NOOLAM ANTIQUE GOLD TISSUE BLOUSE",
    price: 3900,
    type: "blouse",
    categories: ["all", "half-sleeve-blouses"],
    frontImage: "/images/rack-blouse-saffron.png",
    backImage: "/images/rack-blouse-saffron.png",
    fabricNote: "Luminous gold tissue silk · Classic square temple back",
    colorSwatch: "#C99A3B",
    secondarySwatch: "#F2DF9F",
    pattern: "solid",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock · Best seller",
  },
  {
    id: "rack-hblouse-8",
    name: "NOOLAM CRIMSON TEMPLE ZARI BLOUSE",
    price: 3800,
    type: "blouse",
    categories: ["all", "half-sleeve-blouses"],
    frontImage: "/images/rack-blouse-pink.png",
    backImage: "/images/rack-blouse-pink.png",
    fabricNote: "Deep sindoor crimson raw silk · Hand-embroidered border",
    colorSwatch: "#8B1628",
    secondarySwatch: "#D4A349",
    pattern: "solid",
    sizes: [34, 36, 38, 40, 42],
    availability: "In stock in all sizes 34–42",
  },
];

export const MUSE_LEFT_PHOTOS = [
  { id: "ml-1", image: "/images/mood-wedding.png", caption: "Sandstone Courtyard" },
  { id: "ml-2", image: "/images/mood-festive.png", caption: "Golden Hour Marigold" },
  { id: "ml-3", image: "/images/mood-bridal.png", caption: "Morning Jasmine" },
  { id: "ml-4", image: "/images/mood-kanchipuram.png", caption: "Atelier Portrait" },
];

export const MUSE_RIGHT_PHOTOS = [
  { id: "mr-1", image: "/images/mood-zari.png", caption: "Temple Gold Glow" },
  { id: "mr-2", image: "/images/mood-banarasi.png", caption: "Velvet Twilight" },
  { id: "mr-3", image: "/images/bridal-main.png", caption: "The Muhurtham Room" },
  { id: "mr-4", image: "/images/mood-bridal.png", caption: "Bridal Kinship" },
];

export const MUSE_REELS: MuseReel[] = [
  {
    id: "reel-1",
    reelNo: "REEL 01",
    duration: "0:16",
    durationSec: 16,
    fabric: "TISSUE KANJIVARAM",
    title: "Ponni Kanjivaram",
    location: "Lamp room, Kanchipuram",
    image: "/images/mood-zari.png",
    story:
      "Shot by brass vilakku candlelight inside our 90-year-old Kanchipuram weaver courtyard.",
    accentGradient: "from-[#4A1219]/90 via-transparent to-black/30",
  },
  {
    id: "reel-2",
    reelNo: "REEL 02",
    duration: "0:31",
    durationSec: 31,
    fabric: "HAND-BLOCK COTTON",
    title: "Marina Morning",
    location: "Mylapore to the sea",
    image: "/images/mood-festive.png",
    story:
      "Early-morning walk past Kapaleeshwarar temple streets toward the Bay of Bengal breeze.",
    accentGradient: "from-[#1A332D]/90 via-transparent to-black/30",
  },
  {
    id: "reel-3",
    reelNo: "REEL 03",
    duration: "0:17",
    durationSec: 17,
    fabric: "BANARASI KATAN",
    title: "Kaali Banarasi",
    location: "Studio, Varanasi red",
    image: "/images/mood-banarasi.png",
    story:
      "Loom-fresh Katan brocade catching warm tungsten highlights across dense zari pallu motifs.",
    accentGradient: "from-[#32121A]/90 via-transparent to-black/30",
  },
  {
    id: "reel-4",
    reelNo: "REEL 04",
    duration: "0:15",
    durationSec: 15,
    fabric: "KANJIVARAM SILK",
    title: "Pachai Pattu",
    location: "The bride's chamber",
    image: "/images/bridal-main.png",
    story:
      "Quiet pre-ceremony moments as fresh jasmine and heirloom pearls meet sunlit silk.",
    accentGradient: "from-[#5A4712]/80 via-transparent to-black/25",
  },
  {
    id: "reel-5",
    reelNo: "REEL 05",
    duration: "0:38",
    durationSec: 38,
    fabric: "GEORGETTE SILK",
    title: "Galli Sindoor",
    location: "Old-city lanes",
    image: "/images/mood-wedding.png",
    story:
      "Fluid sindoor-red folds moving gracefully through carved sandstone doorways at dusk.",
    accentGradient: "from-[#42151C]/90 via-transparent to-black/30",
  },
];

export const BRIDAL_ITEMS: BridalItem[] = [
  {
    id: "bridal-1",
    name: "Kanchipuram Sindoor Pattu",
    note: "Pattu · Temple gold pallu",
    price: 34500,
    image: "/images/mood-zari.png",
  },
  {
    id: "bridal-2",
    name: "Madurai Crimson Korvai",
    note: "Korvai Pattu · Peacock zari pallu",
    price: 31200,
    image: "/images/mood-wedding.png",
  },
  {
    id: "bridal-3",
    name: "Arundhati Rose Brocade",
    note: "Brocade · Antique silver-gold pallu",
    price: 29800,
    originalPrice: 32400,
    discountBadge: "-8%",
    image: "/images/mood-bridal.png",
  },
  {
    id: "bridal-4",
    name: "Manjal Kalyanam Pattu",
    note: "Pattu · Red-gold pallu",
    price: 27300,
    image: "/images/bridal-main.png",
  },
  {
    id: "bridal-5",
    name: "Mayil Sage & Plum Silk",
    note: "Kanjivaram · Contrast tissue pallu",
    price: 28900,
    originalPrice: 32100,
    discountBadge: "-10%",
    image: "/images/mood-banarasi.png",
  },
  {
    id: "bridal-6",
    name: "Rani Coral Temple Silk",
    note: "Pure Zari · Handwoven border",
    price: 33400,
    image: "/images/mood-kanchipuram.png",
  },
  {
    id: "bridal-7",
    name: "Swarna Tissue Heirloom",
    note: "Tissue Silk · Pure gold weave",
    price: 38200,
    originalPrice: 43400,
    discountBadge: "-12%",
    image: "/images/mood-festive.png",
  },
];
