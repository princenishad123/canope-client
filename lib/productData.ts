const CDN = "https://hellocanope.com/cdn/shop/files/";

export const galleryImages = [
  "Amazon-Main-v2_1.jpg?v=1780522806",
  "Amz-Image2-less-v2_copy.jpg?v=1783459166",
  "Amz-Image-HowWeStackUp.png?v=1783459137",
  "Update_Bottle_Label_Lighting_Match_23.png?v=1785603812",
  "Update_Bottle_Label_Lighting_Match_20.png?v=1785351787",
  "DailyHealth_2000_x_2000_px_11.png?v=1785351298",
  "AMZ-Image3.png?v=1780522784",
  "Amz-DippingBread.png?v=1783459137",
  "Juliana-testimonial_2.png?v=1776009860",
  "canope_SC-AMZ_2_1.jpg?v=1776009860",
  "hf_20260829_221407_64a0e0a1-b7ae-4af7-9666-109202d8a747.png?v=1788041809",
  "hf_20260829_221505_25f78cd0-6911-4a52-90c0-0ec1e83730ce.png?v=1788041871",
].map((file, i) => ({
  src: `${CDN}${file}&width=1200`,
  alt: `Canope olive oil, image ${i + 1}`,
}));

export interface Bundle {
  id: "one" | "two" | "three";
  title: string;
  note: string;
  price: string;
  save?: string;
  badge?: string;
}

export const bundles: Bundle[] = [
  { id: "one", title: "1 Bottle", note: "Standard price", price: "$38.99" },
  {
    id: "two",
    title: "2 Bottles",
    note: "$34.99 per bottle",
    price: "$69.99",
    save: "Save $15.99",
    badge: "Most Popular",
  },
  {
    id: "three",
    title: "3 Bottles",
    note: "$29.99 per bottle",
    price: "$89.97",
    save: "Save $39.00",
    badge: "Best Value",
  },
];

export const benefits = [
  "578+ mg/kg polyphenols. Most grocery store oils test well below 100.",
  "Feel the difference in your energy, skin & body.",
  "Supports healthy inflammatory response at the cellular level.",
  "Backed by 5,000+ studies and proof from the longest-living cultures on Earth.",
];

const VIDEOS = "https://hellocanope.com/cdn/shop/videos/c/vp/";
const POSTERS = "https://hellocanope.com/cdn/shop/files/preview_images/";

export const customerVideos: { src: string; poster?: string }[] = [
  {
    // poster nahi hai: #t=0.1 se video ka pehla frame dikhta hai
    src: `${VIDEOS}6e2fee48ac064950a58cce974bf0f2d4/6e2fee48ac064950a58cce974bf0f2d4.HD-1080p-7.2Mbps-93114771.mp4#t=0.1`,
  },
  {
    src: `${VIDEOS}4c2cb3e886a7420a8e38b08e134b49a8/4c2cb3e886a7420a8e38b08e134b49a8.HD-1080p-2.5Mbps-92800246.mp4`,
    poster: `${POSTERS}4c2cb3e886a7420a8e38b08e134b49a8.thumbnail.0000000000_600x.jpg?v=1787850243`,
  },
  {
    src: `${VIDEOS}63445a7befb84dbc9207677a1a1f5dc5/63445a7befb84dbc9207677a1a1f5dc5.HD-1080p-2.5Mbps-93114461.mp4?v=0`,
    poster: `${POSTERS}63445a7befb84dbc9207677a1a1f5dc5.thumbnail.0000000000_600x.jpg?v=1788210847`,
  },
];

// answer me apna text daalein
export const productFaqs: { question: string; answer: string }[] = [
  { question: "Description", answer: "" },
  { question: "Why You Need Canope Olive Oil?", answer: "" },
  { question: "Benefits", answer: "" },
  { question: "Science & Certifications", answer: "" },
  { question: "About Your Free Gift", answer: "" },
  { question: "Do You Offer a Guarantee?", answer: "" },
];
