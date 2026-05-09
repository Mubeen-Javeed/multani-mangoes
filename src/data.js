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
    name: "Sindhri Mango",
    urdu: "سندھڑی آم",
    price: 3200,
    weight: "8 kg Box",
    emoji: "🥭",
    badge: "Season's Best",
    badgeColor: "#d97706",
    accent: "#f59e0b",
    bg: "#fffbeb",
    image: mangoFresh,
    origin: "Mirpur Khas, Sindh",
    season: "May – July",
    taste: "Sweet & Aromatic",
    desc: "Pakistan ki Malika — Sindh ki dil se aai yeh variety badi, golden aur fibreless hai. Iska meetha aur thoda tangy taste aur zyada aroma ise milkshakes, ice cream aur raw eating ke liye perfect banata hai.",
    stars: 5,
  },
  {
    id: 2,
    name: "White Chaunsa",
    urdu: "ملتانی سفید چونسہ",
    price: 3600,
    weight: "8 kg Box",
    emoji: "✨",
    badge: "Export Premium",
    badgeColor: "#0284c7",
    accent: "#0ea5e9",
    bg: "#f0f9ff",
    image: treeFruit,
    origin: "Multan, Punjab",
    season: "July – September",
    taste: "Mild & Creamy",
    desc: "Chaunsa ki naazuk cousin — White Chaunsa ka taste mild aur refined hai. Iska creamy texture aur subtle meethas ise export ka pehla choice banata hai. Multan ki mitti mein paali gayi yeh variety duniya bhar mein mashoor hai.",
    stars: 5,
  },
  {
    id: 3,
    name: "Black Chaunsa",
    urdu: "کالا چونسہ آم",
    price: 3400,
    weight: "8 kg Box",
    emoji: "🌑",
    badge: "Bold & Rich",
    badgeColor: "#7c3aed",
    accent: "#8b5cf6",
    bg: "#faf5ff",
    image: closeup,
    origin: "Rahim Yar Khan",
    season: "Mid-Jul – August",
    taste: "Intense & Juicy",
    desc: "Chaunsa family ka sab se bold member — Black Chaunsa ka darker skin aur higher fibre content ise ek alag pehchaan deta hai. Iska intense meethas aur rich pulp har mango lover ki pasand hai.",
    stars: 5,
  },
  {
    id: 4,
    name: "Anwar Ratol",
    urdu: "انور راٹول آم",
    price: null,
    weight: "8 kg Box",
    emoji: "👑",
    badge: "King of Mangoes",
    badgeColor: "#dc2626",
    accent: "#ef4444",
    bg: "#fff7ed",
    image: evening,
    origin: "Multan & Sheikhupura",
    season: "May–Jun | Jul–Aug",
    taste: "Sweet & Legendary",
    desc: "Aamon ka badshah — Anwar Ratol chhota zaroor hai magar iska duniya mein koi jawab nahi. Box khulte hi poora ghar khusboo se bhar jata hai. Pakistan ki Mango Diplomacy ka asli sitara.",
    stars: 5,
  },
];

// ── TESTIMONIALS ─────────────────────────────────────────
export const testimonials = [
  {
    name: "Ahmed Raza",
    city: "Lahore",
    variety: "Anwar Ratol",
    stars: 5,
    text: "Zindagi mein itne meethay aam pehli baar khaye! Anwar Ratol ne dil jeet liya. Delivery bhi bohot fast thi. InshAllah aglay saal bhi yahan se hi order karein ge.",
  },
  {
    name: "Fatima Malik",
    city: "Karachi",
    variety: "Sindhri",
    stars: 5,
    text: "Sindhri ka koi jawab nahi. Ghar mein sab ne tarif ki. Packaging behtareen thi aur aam bilkul fresh the. Highly recommended!",
  },
  {
    name: "Usman Butt",
    city: "Islamabad",
    variety: "White Chaunsa",
    stars: 5,
    text: "White Chaunsa outstanding quality hai. Pehli baar online aam order kiya aur yeh experience zabardast raha. Agle season mein bhi yahan se lein ge.",
  },
  {
    name: "Sana Baig",
    city: "Peshawar",
    variety: "Black Chaunsa",
    stars: 5,
    text: "Black Chaunsa ka taste bohot unique aur intense tha. Fresh delivery, perfect packing. Poora khandaan khush ho gaya!",
  },
];

// ── GALLERY ITEMS ─────────────────────────────────────────
export const galleryItems = [
  { src: mangoFresh,  type: "image", title: "Taaza Sindhri Aam",      desc: "Naye kate hue — bilkul fresh" },
  { src: videoOrchard1, type: "video", title: "Baghaat Ka Manzar",    desc: "Multan ke sarzameen par" },
  { src: storage,     type: "image", title: "Store Room",             desc: "Hamare store mein taaza aam" },
  { src: videoHarvest, type: "video", title: "Harvest Ka Waqt",       desc: "Seedha darakht se utaray hue" },
  { src: orchard1,    type: "image", title: "Multan Ka Baghaat",      desc: "Dilkash manzar — subah ki roshni mein" },
  { src: videoOrchard2, type: "video", title: "Baghaat Ki Sair",      desc: "Darakhtoon ki qatarain" },
  { src: orchard2,    type: "image", title: "Aam Ke Darakht",         desc: "Phal se laden tarakhtaar" },
  { src: treeFruit,   type: "image", title: "Darakht Par Aam",        desc: "Qudrati roshni mein" },
  { src: videoTrees,  type: "video", title: "Baghaat Ki Halchal",     desc: "Hawa mein jhoomte darakht" },
  { src: closeup,     type: "image", title: "Qareeb Se Nazar",        desc: "Phal ki khoobsoorti" },
  { src: evening,     type: "image", title: "Shaam Ka Manzar",        desc: "Baghaat mein shaam ki roshni" },
];
