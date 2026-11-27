// Image slots. Drop licensed photographs into /public/images using these exact file names (.jpg).
// Until a file exists, <Photo> renders a designed navy placeholder, never a broken image.
const IMAGE_MAP = {
  'careers': '/images/gallery/Gemini_Generated_Image_nm8gh5nm8gh5nm8g.png',
  'intro-main': '/images/gallery/drill-truck-and-crew-4477a2_786a93ebd4434e8083b457e27d79af28.jpg',
  'intro-detail': '/images/gallery/hero-drilling-rig-field-4477a2_e3d3fc2ad2854656b1a4f5dd684f0301.jpg',
  'history-main': '/images/history/contoocook-owner.png',
  'history-owner': '/images/history/contoocook-owner.png',
  'history-vice': '/images/history/contoocook-vice.png',
  'history-detail': '/images/history/Contoocook Artesian Well Company_ History - Claude2.png',
  'history-milestones': '/images/history/Contoocook Artesian Well Company_ History - Claude2.png',
  'well-pump': '/images/vecteezy_irrigation-water-flow-from-pipe-to-canal-for-agriculture-fields_17775422 (1).jpg',
  'well-drilling': '/images/jimmy-chang-NP8gd2KUnfw-unsplash.jpg',
  'emergency': '/images/water-emer.jpg',
  'water-testing': '/images/water-filteration.avif',
  'testing-filtration': '/images/water-filteration.avif',
  'hydrofracturing': '/images/hydrofracturing.jpg',
}

export const IMG = (name) => IMAGE_MAP[name] || `/images/${name}.jpg`

