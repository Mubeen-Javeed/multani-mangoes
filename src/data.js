// ── IMAGES ──────────────────────────────────────────────
import mangoFresh  from "./assets/mangoes-fresh.jpg";
import storage     from "./assets/storage.jpg";
import orchard1    from "./assets/orchard1.jpg";
import orchard2    from "./assets/orchard2.jpg";
import treeFruit   from "./assets/tree-fruit.jpg";
import closeup     from "./assets/closeup.jpg";
import evening     from "./assets/evening.jpg";

// ── VIDEOS ──────────────────────────────────────────────
import videoOrchard1 from "./assets/video-orchard1.mp4";
import videoOrchard2 from "./assets/video-orchard2.mp4";
import videoHarvest  from "./assets/video-harvest.mp4";
import videoTrees    from "./assets/video-trees.mp4";

export const IMGS = { mangoFresh, storage, orchard1, orchard2, treeFruit, closeup, evening };
export const VIDS = { videoOrchard1, videoOrchard2, videoHarvest, videoTrees };

// ── PRODUCTS ─────────────────────────────────────────────
export const products = [
  {
    id: 1,
    name: "Sindhri",
    urdu: "سندھڑی",
    price: 3200,
    weight: "8 kg Box",
    emoji: "🥭",
    badge: "Best Seller",
    badgeColor: "#B45309",
    accent: "#C8960C",
    bg: "#FAF7F2",
    image: mangoFresh,
    origin: "Mirpur Khas, Sindh",
    season: "May – July",
    taste: "Sweet & Aromatic",
    desc: "سندھڑی — Multan di dil se — yeh variety badi golden aur fibreless hai.",
    descEn: "Pakistan's most celebrated variety. Sindhri is large, golden-skinned and completely fibre-free. Its exceptionally high sugar content and rich aroma make it the preferred choice for fresh eating, milkshakes, and export markets worldwide.",
    stars: 5,
  },
  {
    id: 2,
    name: "White Chaunsa",
    urdu: "سفید چونسہ",
    price: 3600,
    weight: "8 kg Box",
    emoji: "✨",
    badge: "Export Grade",
    badgeColor: "#0369A1",
    accent: "#0EA5E9",
    bg: "#F0F9FF",
    image: treeFruit,
    origin: "Multan, Punjab",
    season: "July – September",
    taste: "Mild & Creamy",
    desc: "Multan ki mitti mein paali — export ka pehla choice.",
    descEn: "The crown jewel of Multan's orchards. White Chaunsa is prized globally for its silky-smooth texture, delicate sweetness, and exceptional shelf life. Consistently the top-demanded variety in Middle Eastern and European export markets.",
    stars: 5,
  },
  {
    id: 3,
    name: "Black Chaunsa",
    urdu: "کالا چونسہ",
    price: 3400,
    weight: "8 kg Box",
    emoji: "🌑",
    badge: "Bold & Rich",
    badgeColor: "#6D28D9",
    accent: "#7C3AED",
    bg: "#FAF5FF",
    image: closeup,
    origin: "Rahim Yar Khan",
    season: "Mid-July – August",
    taste: "Intense & Juicy",
    desc: "Darker skin, bold flavor — unique in the Chaunsa family.",
    descEn: "Distinctly bold within the Chaunsa family. Black Chaunsa features a deeper skin tone and a more intense, concentrated sweetness. Higher natural sugar content gives it a richness that appeals to serious mango connoisseurs.",
    stars: 5,
  },
  {
    id: 4,
    name: "Anwar Ratol",
    urdu: "انور راٹول",
    price: null,
    weight: "8 kg Box",
    emoji: "👑",
    badge: "King of Mangoes",
    badgeColor: "#B91C1C",
    accent: "#DC2626",
    bg: "#FFF7ED",
    image: evening,
    origin: "Multan & Sheikhupura",
    season: "May–Jun & Jul–Aug",
    taste: "Legendary Sweetness",
    desc: "Aamon ka badshah — Pakistan ki Mango Diplomacy ka sitara.",
    descEn: "Widely regarded as the finest mango in the world. Compact in size but unrivalled in fragrance and flavour — one box fills an entire room with its signature aroma. Pakistan's most gifted mango, used in diplomatic offerings to heads of state.",
    stars: 5,
  },
];

// ── TESTIMONIALS ─────────────────────────────────────────
export const testimonials = [
  {
    name: "Ahmed R.",
    city: "Lahore",
    variety: "Anwar Ratol",
    stars: 5,
    text: "The Anwar Ratol was absolutely extraordinary — the fragrance alone was remarkable. Delivery was on time, packaging was intact. Will be ordering every season without question.",
  },
  {
    name: "Fatima M.",
    city: "Karachi",
    variety: "Sindhri",
    stars: 5,
    text: "Genuinely the best Sindhri I have had in years. No fibres, perfectly ripe, and the sweetness was outstanding. Packaging kept everything fresh. Highly recommended.",
  },
  {
    name: "Usman B.",
    city: "Islamabad",
    variety: "White Chaunsa",
    stars: 5,
    text: "First time ordering mangoes online and the experience exceeded expectations. The White Chaunsa was silky and perfectly sweet. Will definitely order again next season.",
  },
  {
    name: "Sana K.",
    city: "Peshawar",
    variety: "Black Chaunsa",
    stars: 5,
    text: "The Black Chaunsa had a depth of flavour unlike anything from the market. Arrived fresh, well packed, and ripened beautifully over two days. The whole family loved it.",
  },
];

// ── GALLERY ITEMS ─────────────────────────────────────────
export const galleryItems = [
  { src: mangoFresh,    type: "image", title: "Fresh Harvest",           desc: "Hand-picked at peak ripeness" },
  { src: videoOrchard1, type: "video", title: "The Orchard",             desc: "Our farm in Multan, Punjab" },
  { src: storage,       type: "image", title: "Storage Facility",        desc: "Temperature-controlled handling" },
  { src: videoHarvest,  type: "video", title: "Harvest Season",          desc: "Direct from tree to box" },
  { src: orchard1,      type: "image", title: "Multan Farmland",         desc: "Morning light over the orchards" },
  { src: videoOrchard2, type: "video", title: "Orchard Tour",            desc: "Rows of mature mango trees" },
  { src: orchard2,      type: "image", title: "Mango Trees",             desc: "Trees heavy with fruit" },
  { src: treeFruit,     type: "image", title: "On the Branch",           desc: "White Chaunsa ripening naturally" },
  { src: videoTrees,    type: "video", title: "The Groves",              desc: "A peaceful walk through the farm" },
  { src: closeup,       type: "image", title: "Close-Up",                desc: "The texture and colour of perfection" },
  { src: evening,       type: "image", title: "Evening at the Farm",     desc: "Golden hour over Multan's orchards" },
];

// ── TRUST ITEMS ──────────────────────────────────────────
export const trustItems = [
  { icon: "🌿", title: "100% Chemical-Free", sub: "No pesticides or artificial ripening" },
  { icon: "📦", title: "Export-Grade Quality", sub: "Government certified Grade A" },
  { icon: "🚚", title: "48-Hour Delivery",    sub: "Nationwide across Pakistan" },
  { icon: "🌾", title: "Direct from Farm",    sub: "No middlemen — fair pricing" },
];