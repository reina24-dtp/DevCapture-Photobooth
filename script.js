// ============================================================================
// DevCapture — vanilla JS port (design unchanged) of the original React app
// ============================================================================

// ── Design tokens — palette: #FFF9D2 / #FFEBCC / #BFDDF0 / #8CC0EB ──────────
const CREAM = '#FFF9D2';
const PEACH = '#FFEBCC';
const SKYBLUE = '#BFDDF0';
const BLUE = '#8CC0EB';
const NAVY = '#1E2D47';
const NAVYMID = '#2C4A7C';
const MUTED = '#6B8FAF';

const RED = BLUE;
const MAROON = NAVYMID;
const DGRAY = NAVY;
const GRAY = MUTED;
const BLACK = NAVY;
const WHITE = '#ffffff';
const LIGHT = CREAM;

const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
const tx = `transform 0.18s ${ease}, box-shadow 0.18s ${ease}, background 0.18s ${ease}, color 0.18s ${ease}`;

const CAMERA_LOGO_IMG = 'assets/camera-logo.png';
const BRAND_NAME_IMG = 'assets/brand-name.png';

// ── SVG Icons ────────────────────────────────────────────────────────────────
const Ic = {
  Camera: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
      <circle cx="12" cy="13" r="4"/>
    </svg>`,
  Star: (s = 20, c = RED) => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}" stroke="none">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>`,
  Heart: (s = 20, c = RED) => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}" stroke="none">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>`,
  Music: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
    </svg>`,
  Film: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="2"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/>
      <line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/>
      <line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/>
    </svg>`,
  Check: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="square">
      <path d="M5 13l4 4L19 7"/>
    </svg>`,
  ArrowRight: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="square">
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>`,
  Close: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="square">
      <path d="M18 6L6 18M6 6l12 12"/>
    </svg>`,
  Refresh: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
    </svg>`,
  User: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>`,
  Printer: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6 9 6 2 18 2 18 9"/>
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
      <rect x="6" y="14" width="12" height="8"/>
    </svg>`,
  Instagram: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>`,
  Sparkle: (s = 20, c = RED) => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}">
      <path d="M12 2L9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5z"/>
    </svg>`,
  Frame: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="square">
      <rect x="3" y="3" width="18" height="18"/><rect x="7" y="7" width="10" height="10"/>
    </svg>`,
  Menu: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="square">
      <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
    </svg>`,
  Image: (s = 20, c = 'currentColor') => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
      <circle cx="8.5" cy="8.5" r="1.5"/>
      <polyline points="21 15 16 10 5 21"/>
    </svg>`,
  GDrive: (s = 20) => `
    <svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4.07 19.5L1.5 15 8.5 3h7l-7 12.5z" fill="#0F9D58"/>
      <path d="M1.5 15l2.57 4.5h16.86L23.5 15H1.5z" fill="#4285F4"/>
      <path d="M15.5 3h-7L15.43 15.5 19 9.5z" fill="#FFBB00"/>
    </svg>`,
  CameraLogo: (size = 36) => `
    <svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="10" width="36" height="26" rx="5" fill="${BLUE}"/>
      <rect x="13" y="5" width="14" height="8" rx="3" fill="${BLUE}"/>
      <rect x="15" y="7" width="10" height="4" rx="1.5" fill="${SKYBLUE}" opacity="0.6"/>
      <circle cx="7" cy="16" r="2.5" fill="${WHITE}" opacity="0.7"/>
      <circle cx="21" cy="23" r="9" fill="${NAVY}"/>
      <circle cx="21" cy="23" r="6.5" fill="${NAVYMID}"/>
      <circle cx="21" cy="23" r="4" fill="${SKYBLUE}"/>
      <circle cx="19" cy="21" r="1.5" fill="${WHITE}" opacity="0.55"/>
    </svg>`,
};

// ── Data ─────────────────────────────────────────────────────────────────────
const SLOT_PHOTOS = [
  'assets/putih.png',
  'assets/putih.png',
  'assets/putih.png',
];

const GALLERY_IMGS = [
  { url: 'https://images.unsplash.com/photo-1746587224861-521244472226?w=400&h=300&fit=crop&auto=format', alt: 'Friends at photo booth' },
  { url: 'https://images.unsplash.com/photo-1623344106769-2c464a579b15?w=400&h=300&fit=crop&auto=format', alt: 'Group celebrating' },
  { url: 'https://images.unsplash.com/photo-1588917512841-b500348ef4da?w=400&h=300&fit=crop&auto=format', alt: 'Friends posing' },
  { url: 'https://images.unsplash.com/photo-1777670879437-1b94aeb0e1f5?w=400&h=300&fit=crop&auto=format', alt: 'Friends laughing' },
  { url: 'https://images.unsplash.com/photo-1738156684532-b79bfb589344?w=400&h=300&fit=crop&auto=format', alt: 'Fun group' },
  { url: 'https://images.unsplash.com/photo-1650377509454-1bbd8392e122?w=400&h=300&fit=crop&auto=format', alt: 'Elegant event' },
];

const GROUPS = [
  { id: 'Cortis', name: 'CORTIS', genre: 'K-Pop', count: 8, logo: 'assets/logo grup/cortis.png' },
  { id: 'nct', name: 'NCT', genre: 'K-Pop', count: 6, logo: 'assets/logo grup/NCT.png' },
  { id: 'BABYMONSTER', name: 'BABYMONSTER', genre: 'K-Pop', count: 7, logo: 'assets/logo grup/BABY MONSTER.png' },
  { id: 'aespa', name: 'aespa', genre: 'K-Pop', count: 5, logo: 'assets/logo grup/AESPA.png' },
  { id: 'enhypen', name: 'ILLIT', genre: 'K-Pop', count: 6, logo: 'assets/logo grup/ILLIT.png' },
  { id: 'LNGSHOT', name: 'LNSGSHOT', genre: 'K-Pop', count: 5, logo: 'assets/logo grup/LNGSHOT.png' },
  { id: 'h2h', name: 'Hearts2Hearts', genre: 'K-Pop', count: 5, logo: 'assets/logo grup/h2h.png' },
  { id: 'gugus', name: 'GUGUS', genre: 'Random', count: 4, logo: 'assets/logo grup/GUGUS.png' },
  { id: 'dtp-programmer', name: 'DTP Programmer', genre: 'Random', count: 4, logo: 'assets/logo grup/dtp.png' },
  { id: 'lihat-selengkapnya', name: 'Lihat Selengkapnya', genre: 'Random', count: 0, logo: 'assets/logo grup/dll.png' },
  { id: 'perunggu', name: 'Perunggu', genre: 'Penyanyi', count: 5, logo: 'assets/logo grup/perunggu.png' },
  { id: 'hindia', name: 'Hindia', genre: 'Penyanyi', count: 5, logo: 'assets/logo grup/hindia.png' },
  { id: 'realityclub', name: 'Reality Club', genre: 'Penyanyi', count: 5, logo: 'assets/logo grup/realityclub.png' },
  { id: 'oasis', name: 'Oasis', genre: 'Penyanyi', count: 5, logo: 'assets/logo grup/oasis logo.png' },
];

const FRAMES = [
  { id: 1, name: 'Gugus Claude', tag: 'Random', group: 'gugus' },
  { id: 2, name: 'Gugus Cursor', tag: 'Random', group: 'gugus' },
  { id: 3, name: 'Gugus Perplexity', tag: 'Random', group: 'gugus' },
  { id: 4, name: 'Keonho Signature', tag: 'Eksklusif CORTIS', group: 'Cortis' },
  { id: 5, name: 'Seonhyeon Signature', tag: 'Eksklusif CORTIS', group: 'Cortis' },
  { id: 6, name: 'Juhoon Signature', tag: 'Eksklusif CORTIS', group: 'Cortis' },
  { id: 7, name: 'James Signature', tag: 'Eksklusif CORTIS', group: 'Cortis' },
  { id: 8, name: 'Martin Signature', tag: 'Eksklusif CORTIS', group: 'Cortis' },
  { id: 9, name: 'Karina Signature', tag: 'Eksklusif aespa', group: 'aespa' },
  { id: 10, name: 'Yuha Signature', tag: 'Eksklusif Hearts2Hearts', group: 'h2h' },
  { id: 11, name: 'Carmen Signature', tag: 'Eksklusif Hearts2Hearts', group: 'h2h' },
  { id: 12, name: 'Wonhee', tag: 'Eksklusif ILLIT', group: 'enhypen' },
  { id: 13, name: 'Jaehyun', tag: 'Eksklusif NCT', group: 'nct' },
  { id: 14, name: 'Haechan', tag: 'Eksklusif NCT', group: 'nct' },
  { id: 15, name: 'Ahyeon', tag: 'Eksklusif BABYMONSTER', group: 'BABYMONSTER' },
  { id: 16, name: 'Gugus Gamma', tag: 'random', group: 'gugus' },
  { id: 17, name: 'Gugus Synthesia', tag: 'random', group: 'gugus' },
  { id: 18, name: 'Gugus Deepseak', tag: 'random', group: 'gugus' },
  { id: 19, name: 'Gugus Copilot', tag: 'random', group: 'gugus' },
  { id: 20, name: 'Programmer #01', tag: 'random', group: 'dtp-programmer' },
  { id: 21, name: 'Programmer #02', tag: 'random', group: 'dtp-programmer' },
  { id: 22, name: 'Programmer #03', tag: 'random', group: 'dtp-programmer' },
  { id: 23, name: 'Perunggu #01', tag: 'Penyanyi', group: 'perunggu' },
  { id: 24, name: 'Perunggu #02', tag: 'Penyanyi', group: 'perunggu' },
  { id: 26, name: 'Hindia', tag: 'Penyanyi', group: 'hindia' },
  { id: 27, name: 'Reality Club', tag: 'Penyanyi', group: 'realityclub' },
  { id: 28, name: 'Oasis #01', tag: 'Penyanyi', group: 'oasis' },
  { id: 29, name: 'Oasis #02', tag: 'Penyanyi', group: 'oasis' },
  { id: 30, name: 'Oasis #03', tag: 'Penyanyi', group: 'oasis' },
  { id: 31, name: 'Oasis #04', tag: 'Penyanyi', group: 'oasis' },
  { id: 32, name: 'skomda', tag: 'Random', group: 'lihat-selengkapnya' },
  { id: 33, name: 'Neng Melon', tag: 'Random', group: 'lihat-selengkapnya' },
  { id: 34, name: 'Kucing Teknik', tag: 'Random', group: 'lihat-selengkapnya' },
  { id: 35, name: 'Aren Gentong', tag: 'Random', group: 'lihat-selengkapnya' },
  { id: 36, name: 'Kicau', tag: 'Random', group: 'lihat-selengkapnya' },
  { id: 37, name: 'Vintage #1', tag: 'Random', group: 'lihat-selengkapnya' },
  { id: 38, name: 'Vintage #2', tag: 'Random', group: 'lihat-selengkapnya' },
  { id: 39, name: 'Merah Marun Bunga', tag: 'Random', group: 'lihat-selengkapnya' },
  { id: 40, name: 'Sekedung Sekeding', tag: 'Random', group: 'lihat-selengkapnya' },
  { id: 41, name: 'Kelinci Imup', tag: 'Random', group: 'lihat-selengkapnya' },
  { id: 42, name: 'Gelembung', tag: 'Random', group: 'lihat-selengkapnya' },
  { id: 43, name: 'Lalapan Programmer', tag: 'Random', group: 'lihat-selengkapnya' },
  { id: 44, name: 'NCT Dream', tag: 'Eksklusif nct', group: 'nct' },
  { id: 45, name: 'Karina', tag: 'Eksklusif aespa', group: 'aespa' },
  { id: 46, name: 'Ryul Supir Trek ', tag: 'Eksklusif LNSGSHOT', group: 'LNGSHOT' },
  { id: 47, name: 'Dubai Chewy Cookie', tag: 'Random', group: 'lihat-selengkapnya' },

];

const GENRE_COLORS = { 'K-Pop': BLUE, 'Random': NAVYMID, 'Penyanyi': NAVY };
const genreTextColor = (bg) => (bg === BLUE ? NAVY : WHITE);

// Idol cutout photos (transparent PNG) shown beside the live camera feed
// during capture, so the user appears to be posing next to the idol.
// Each group maps to an array of 3 poses — one per photo slot — so slot 1,
// slot 2, and slot 3 each show a different idol pose instead of repeating.
const IDOL_PHOTOS = {
  bts: [
    { url: 'assets/idols/bts-pose-1.png' },
    { url: 'assets/idols/bts-pose-2.png' },
    { url: 'assets/idols/bts-pose-3.png' },
  ],
  cortis: [
    { url: 'assets/idols/bts-pose-1.png' },
    { url: 'assets/idols/bts-pose-2.png' },
    { url: 'assets/idols/bts-pose-3.png' },
  ],
  seonghyeon: [
    { url: 'assets/idols/seonhyeon1.png' },
    { url: 'assets/idols/seonghyeon2.png' },
    { url: 'assets/idols/seonghyeon3.png' },
  ],
  martin: [
    { url: 'assets/idols/martin1.png' },
    { url: 'assets/idols/martin2.png' },
    { url: 'assets/idols/martin3.png' },
    { url: 'assets/idols/martin4.png' },
  ],
  james: [
    { url: 'assets/idols/james1.png' },
    { url: 'assets/idols/james2.png' },
    { url: 'assets/idols/james3.png' },
  ],
  juhoon: [
    { url: 'assets/idols/juhoon1.png' },
    { url: 'assets/idols/juhoon2.png' },
    { url: 'assets/idols/juhoon3.png' },
  ],
  ahyeon: [
    { url: 'assets/idols/ahyeon1.png' },
    { url: 'assets/idols/ahyeon2.png' },
    { url: 'assets/idols/ahyeon3.png' },
  ],
  carmen: [
    { url: 'assets/idols/carmen1.png' },
    { url: 'assets/idols/carmen2.png' },
    { url: 'assets/idols/carmen3.png' },
  ],
  aespa: [
    { url: 'assets/idols/aespa-karina-pose-1.png' },
    { url: 'assets/idols/aespa-karina-pose-2.png' },
    { url: 'assets/idols/aespa-karina-pose-3.png' },
  ],
  h2h: [
    { url: 'assets/idols/h2h-yuha-pose-1.png' },
    { url: 'assets/idols/h2h-yuha-pose-2.png' },
    { url: 'assets/idols/h2h-yuha-pose-3.png' },
  ],
  jaehyun: [
    { url: 'assets/idols/jaehyun1.png' },
    { url: 'assets/idols/jaehyun2.png' },
    { url: 'assets/idols/jaehyun3.png' },
  ],
  karinaputih: [
    { url: 'assets/idols/karinaputih.png' },
    { url: 'assets/idols/karinaputih2.png' },
    { url: 'assets/idols/karinaputih3.png' },
  ],
  haechan: [
    { url: 'assets/idols/haechan1.png' },
    { url: 'assets/idols/haechan2.png' },
    { url: 'assets/idols/haechan3.png' },
  ],
  wonhee: [
    { url: 'assets/idols/wonhee1.png' },
    { url: 'assets/idols/wonhee2.png' },
    { url: 'assets/idols/wonhee3.png' },
  ],
};

function svgSlots(id, photos, fill = '#E0E0E0') {
  photos = photos || SLOT_PHOTOS;
  const ys = [30, 108, 186];
  let defs = '<defs>';
  ys.forEach((y, i) => {
    defs += `<clipPath id="f${id}s${i}"><rect x="10" y="${y}" width="128" height="72" rx="0"/></clipPath>`;
  });
  defs += '</defs>';
  let body = '';
  ys.forEach((y, i) => {
    body += `<g>
      <rect x="10" y="${y}" width="128" height="72" fill="${fill}"/>
      <image x="10" y="${y}" width="128" height="72" href="${photos[i] || SLOT_PHOTOS[i]}"
        preserveAspectRatio="xMidYMid slice" clip-path="url(#f${id}s${i})"/>
    </g>`;
  });
  return defs + body;
}

function FSakura(id, photos) {
  return renderDevcaptureStripFrame('fsakura', photos, SLOT_PHOTOS);
}

function FGalaxy(id, photos) {
  const stars = [[12, 10], [30, 6], [8, 22], [40, 14], [55, 8], [130, 8], [141, 17], [121, 11], [139, 25], [100, 14], [5, 150], [142, 150], [18, 268], [110, 270]];
  const starsSvg = stars.map(([cx, cy], i) => `<circle cx="${cx}" cy="${cy}" r="${i % 3 === 0 ? 1.8 : 0.9}" fill="white" opacity="${0.4 + i * 0.03}"/>`).join('');
  return `<svg width="148" height="285" viewBox="0 0 148 285" xmlns="http://www.w3.org/2000/svg">
    <rect width="148" height="285" fill="#0D0721"/>
    <rect x="2" y="2" width="144" height="281" fill="none" stroke="#7C3AED" stroke-width="2.5"/>
    ${starsSvg}
    <path d="M65 9 C65 4 74 2 80 6 C74 5 67 11 65 17 C62 13 62 9 65 9Z" fill="#C4B5FD" opacity="0.85"/>
    ${svgSlots(id, photos, '#1A0A3A')}
    <text x="74" y="282" text-anchor="middle" font-size="6.5" fill="#A78BFA" font-family="sans-serif" font-weight="800" letter-spacing="2.5">DevCapture</text>
  </svg>`;
}

function FFilm(id, photos) {
  const sy = [14, 40, 68, 96, 124, 152, 180, 208, 236, 260];
  const left = sy.map(y => `<rect x="2" y="${y}" width="8" height="11" fill="#0A0A0A" stroke="#D97706" stroke-width="0.8"/>`).join('');
  const right = sy.map(y => `<rect x="138" y="${y}" width="8" height="11" fill="#0A0A0A" stroke="#D97706" stroke-width="0.8"/>`).join('');
  return `<svg width="148" height="285" viewBox="0 0 148 285" xmlns="http://www.w3.org/2000/svg">
    <rect width="148" height="285" fill="#111"/>
    <rect x="1.5" y="1.5" width="145" height="282" fill="none" stroke="#D97706" stroke-width="2"/>
    <rect x="0" y="0" width="12" height="285" fill="#1A1A1A"/>
    ${left}
    <rect x="136" y="0" width="12" height="285" fill="#1A1A1A"/>
    ${right}
    ${svgSlots(id, photos, '#2A2A2A')}
    <text x="74" y="282" text-anchor="middle" font-size="5" fill="#D97706" font-family="monospace" letter-spacing="2">DevCapture</text>
  </svg>`;
}

function FKStar(id, photos) {
  const sp = (cx, cy, s) =>
    `M${cx} ${cy - s} L${cx + s * .32} ${cy - s * .32} L${cx + s} ${cy} L${cx + s * .32} ${cy + s * .32} L${cx} ${cy + s} L${cx - s * .32} ${cy + s * .32} L${cx - s} ${cy} L${cx - s * .32} ${cy - s * .32}Z`;
  const top = [[14, 13, 9], [36, 8, 6], [60, 15, 5], [88, 15, 5], [112, 8, 6], [134, 13, 9]];
  const stars = top.map(([cx, cy, s], i) => `<path d="${sp(cx, cy, s)}" fill="white" opacity="${0.55 + i * .04}"/>`).join('');
  return `<svg width="148" height="285" viewBox="0 0 148 285" xmlns="http://www.w3.org/2000/svg">
    <rect width="148" height="285" fill="#FF1F5B"/>
    <rect x="2" y="2" width="144" height="281" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
    ${stars}
    <text x="74" y="22" text-anchor="middle" font-size="8.5" fill="white" font-family="sans-serif" font-weight="900" opacity="0.92">IDOL</text>
    ${svgSlots(id, photos, 'rgba(255,255,255,0.08)')}
    <text x="74" y="282" text-anchor="middle" font-size="6.5" fill="rgba(255,255,255,0.85)" font-family="sans-serif" font-weight="800" letter-spacing="2.5">DevCapture</text>
  </svg>`;
}

function FDreamy(id, photos) {
  return `<svg width="148" height="285" viewBox="0 0 148 285" xmlns="http://www.w3.org/2000/svg">
    <rect width="148" height="285" fill="#EEF2FF"/>
    <rect x="2" y="2" width="144" height="281" fill="none" stroke="#A5B4FC" stroke-width="2.5"/>
    <ellipse cx="22" cy="16" rx="13" ry="8" fill="white" opacity="0.95"/>
    <ellipse cx="32" cy="12" rx="9" ry="6" fill="white" opacity="0.9"/>
    <ellipse cx="126" cy="16" rx="13" ry="8" fill="white" opacity="0.95"/>
    <ellipse cx="116" cy="12" rx="9" ry="6" fill="white" opacity="0.9"/>
    ${svgSlots(id, photos, '#DDE5FF')}
    <text x="74" y="282" text-anchor="middle" font-size="6.5" fill="#818CF8" font-family="sans-serif" font-weight="800" letter-spacing="2.5">DevCapture</text>
  </svg>`;
}

function FLove(id, photos) {
  const hp = (cx, cy, s) =>
    `M${cx} ${cy - s * .7} C${cx + s * .35} ${cy - s * 1.1} ${cx + s} ${cy - s * .9} ${cx + s} ${cy - s * .3} C${cx + s} ${cy + s * .3} ${cx} ${cy + s} ${cx} ${cy + s} C${cx} ${cy + s} ${cx - s} ${cy + s * .3} ${cx - s} ${cy - s * .3} C${cx - s} ${cy - s * .9} ${cx - s * .35} ${cy - s * 1.1} ${cx} ${cy - s * .7}Z`;
  const hearts = [[16, 14, 6.5], [30, 8, 4.5], [74, 10, 5.5], [118, 8, 4.5], [132, 14, 6.5]];
  const heartsSvg = hearts.map(([cx, cy, s], i) => `<path d="${hp(cx, cy, s)}" fill="${i % 2 === 0 ? '#FF2D78' : '#FDA4AF'}" opacity="0.6"/>`).join('');
  return `<svg width="148" height="285" viewBox="0 0 148 285" xmlns="http://www.w3.org/2000/svg">
    <rect width="148" height="285" fill="#FFF5F7"/>
    <rect x="2" y="2" width="144" height="281" fill="none" stroke="#FDA4AF" stroke-width="2.5"/>
    ${heartsSvg}
    ${svgSlots(id, photos, '#FFE4E8')}
    <text x="74" y="282" text-anchor="middle" font-size="6.5" fill="#F43F5E" font-family="sans-serif" font-weight="800" letter-spacing="2">DevCature</text>
  </svg>`;
}

function FParty(id, photos) {
  const pieces = [
    [15, 10, '#FF2461', 22], [25, 18, '#FFD60A', -18], [38, 8, '#06D6A0', 35], [50, 20, '#3B82F6', -28], [62, 12, '#FF6B35', 48],
    [86, 12, '#7C3AED', -48], [98, 20, '#FF2461', 28], [110, 8, '#FFD60A', -35], [123, 18, '#06D6A0', 18], [133, 10, '#3B82F6', -22],
  ];
  const piecesSvg = pieces.map(([cx, cy, color, rot], i) =>
    `<rect x="${cx - 5}" y="${cy - 2.5}" width="10" height="5" fill="${color}" opacity="0.72" transform="rotate(${rot} ${cx} ${cy})"/>`
  ).join('');
  return `<svg width="148" height="285" viewBox="0 0 148 285" xmlns="http://www.w3.org/2000/svg">
    <rect width="148" height="285" fill="#FFFDE7"/>
    <rect x="2" y="2" width="144" height="281" fill="none" stroke="#FFD60A" stroke-width="2.5"/>
    ${piecesSvg}
    ${svgSlots(id, photos, '#FFF9C4')}
    <text x="74" y="282" text-anchor="middle" font-size="6.5" fill="#FF6B35" font-family="sans-serif" font-weight="800" letter-spacing="2.5">DevCapture</text>
  </svg>`;
}

function FMinimal(id, photos) {
  return `<svg width="148" height="285" viewBox="0 0 148 285" xmlns="http://www.w3.org/2000/svg">
    <rect width="148" height="285" fill="#FAFAFA"/>
    <rect x="3" y="3" width="142" height="279" fill="none" stroke="#1A1A2E" stroke-width="1.8"/>
    <path d="M9 28 L9 9 L28 9" fill="none" stroke="#1A1A2E" stroke-width="2.2" stroke-linecap="square"/>
    <path d="M139 28 L139 9 L120 9" fill="none" stroke="#1A1A2E" stroke-width="2.2" stroke-linecap="square"/>
    <path d="M9 257 L9 276 L28 276" fill="none" stroke="#1A1A2E" stroke-width="2.2" stroke-linecap="square"/>
    <path d="M139 257 L139 276 L120 276" fill="none" stroke="#1A1A2E" stroke-width="2.2" stroke-linecap="square"/>
    ${svgSlots(id, photos, '#E8E8E8')}
    <text x="74" y="282" text-anchor="middle" font-size="6.5" fill="#1A1A2E" font-family="sans-serif" font-weight="800" letter-spacing="3.5">DevCapture</text>
  </svg>`;
}

function FGugusClaude(id, photos) {
  return renderDevcaptureStripFrame('fgugusclaude', photos, SLOT_PHOTOS, 'assets/frames/gugusclaude.png');
}

function FGugusCursor(id, photos) {
  return renderDevcaptureStripFrame('fguguscursor', photos, SLOT_PHOTOS, 'assets/frames/guguscursor.png');
}

function FGugusPerplek(id, photos) {
  return renderDevcaptureStripFrame('fgugusperplek', photos, SLOT_PHOTOS, 'assets/frames/gugusperplek.png');
}

// Resolve a relative asset path to an absolute URL. Needed because the
// "unduh foto" flow loads the frame's SVG markup through a blob: URL, which
// has no directory of its own — relative paths like "assets/..." wouldn't
// resolve there even though they work fine in the normal page.
function abs(path) {
  return new URL(path, document.baseURI).href;
}

// ────────────────────────────────────────────────────────────────────────
// FRAME ART REGISTRY
// ────────────────────────────────────────────────────────────────────────
// Every frame PNG below is a DIFFERENT physical size with its own 3 (or 4)
// photo-window cut-outs baked into the art. The x/y/w/h values below were
// measured directly from each PNG's own pixel data (transparent-region
// detection), so every photo lands precisely inside its frame's window no
// matter how big or where that frame's windows are, and no matter whether
// the frame has 3 or 4 photo slots — the rest of the app reads the slot
// count straight off `slots.length`, so nothing else needs to hardcode "3".
//
// A frame can optionally set `photoOnTop: true`. That's for art whose
// "windows" are baked in as plain OPAQUE rectangles (white or black)
// instead of a real transparent cut-out — e.g. hindia.png (white squares)
// and polosantosca.png (black squares, no alpha channel at all). For
// those, the photo has to be drawn AFTER the frame image (photo on top of
// the opaque square) instead of before it, or the opaque area would just
// cover the photo up. Frames without this flag keep the original
// behavior: photo first, frame image on top.
const FRAME_ART = {
  bts: { img: 'assets/frames/bts-signature-frame.png', w: 248, h: 611, slots: [[12, 28, 215, 152], [12, 200, 215, 152], [16, 372, 215, 152]] },
  karinaputih: { img: 'assets/frames/polosanpink.png', w: 267, h: 660, slots: [[26, 24, 215, 174], [25, 206, 215, 174], [25, 389, 215, 173]] },
  h2h: { img: 'assets/frames/h2h-yuha-frame.png', w: 262, h: 793, slots: [[28, 116, 196, 196], [43, 318, 195, 195], [25, 519, 196, 196]] },
  wonhee: { img: 'assets/frames/framewonhee.png', w: 221, h: 676, slots: [[16, 78, 194, 137], [16, 240, 194, 137], [16, 401, 194, 138]] },
  nct: { img: 'assets/frames/nct dream.png', w: 304, h: 796, slots: [[58, 69, 190, 156], [58, 295, 190, 156], [58, 521, 190, 156]] },
  polosanabu: { img: 'assets/frames/polosanabu.png', w: 248, h: 632, slots: [[16, 28, 215, 152], [16, 202, 215, 152], [16, 375, 215, 153]] },
  polosanmaroon: { img: 'assets/frames/polosanmaroon.png', w: 261, h: 794, slots: [[25, 14, 211, 185], [24, 206, 212, 184], [23, 397, 213, 186]] },
  gugusclaude: { img: 'assets/frames/gugusclaude.png', w: 267, h: 794, slots: [[29, 80, 210, 170], [29, 275, 210, 170], [28, 471, 211, 170]] },
  guguscursor: { img: 'assets/frames/guguscursor.png', w: 250, h: 808, slots: [[17, 94, 211, 169], [17, 289, 210, 170], [17, 485, 210, 170]] },
  gugusperplek: { img: 'assets/frames/gugusperplek.png', w: 246, h: 790, slots: [[17, 76, 210, 169], [16, 273, 211, 170], [16, 471, 211, 170]] },
  gugusgamma: { img: 'assets/frames/gugusgamma.png', w: 245, h: 781, slots: [[17, 77, 211, 170], [17, 271, 211, 172], [21, 466, 211, 175]] },
  gugussynthesia: { img: 'assets/frames/gugussynthesia.png', w: 255, h: 794, slots: [[22, 80, 210, 170], [22, 277, 210, 170], [22, 475, 210, 170]] },
  gugusdeepseek: { img: 'assets/frames/gugusdeepseek.png', w: 248, h: 794, slots: [[18, 86, 212, 172], [18, 281, 212, 173], [18, 475, 212, 172]] },
  guguscopilot: { img: 'assets/frames/guguscopilot.png', w: 243, h: 794, slots: [[19, 80, 206, 167], [16, 284, 209, 166], [17, 485, 206, 169]] },
  programmer1: { img: 'assets/frames/programmer1.png', w: 239, h: 740, slots: [[26, 59, 176, 187], [28, 264, 177, 186], [28, 468, 177, 187]] },
  programmer2: { img: 'assets/frames/programmer2.png', w: 254, h: 772, slots: [[36, 72, 186, 186], [36, 297, 186, 184], [36, 519, 184, 184]] },
  programmer3: { img: 'assets/frames/programmer3.png', w: 249, h: 769, slots: [[15, 35, 220, 220], [15, 271, 219, 218], [18, 506, 216, 222]] },
  perunggu1: { img: 'assets/frames/perunggu1.png', w: 255, h: 787, slots: [[27, 156, 214, 141], [26, 352, 215, 142], [28, 539, 213, 142]] },
  perunggu2: { img: 'assets/frames/perunggu2.png', w: 253, h: 794, slots: [[25, 155, 215, 143], [25, 352, 215, 142], [25, 539, 215, 144]] },
  realityclub: { img: 'assets/frames/realityclub.png', w: 254, h: 766, slots: [[27, 46, 199, 198], [27, 259, 199, 199], [27, 473, 199, 198]] },
  ryultrek: { img: 'assets/frames/ryultrek.png', w: 248, h: 632, slots: [[16, 28, 215, 152], [16, 200, 215, 152], [16, 370, 215, 153]] },
  oasis1: { img: 'assets/frames/oasis1.png', w: 253, h: 773, slots: [[14, 13, 229, 192], [14, 223, 229, 192], [14, 434, 229, 190]] },
  oasis2: { img: 'assets/frames/oasis2.png', w: 253, h: 776, slots: [[35, 49, 183, 183], [37, 269, 183, 183], [35, 489, 183, 183]] },
  oasis3: { img: 'assets/frames/oasis3.png', w: 253, h: 778, slots: [[21, 48, 213, 197], [21, 259, 214, 196], [21, 464, 213, 197]] },
  oasis4: { img: 'assets/frames/oasis.png', w: 283, h: 778, slots: [[40, 13, 231, 193], [40, 223, 231, 192], [40, 432, 231, 192]] }, skomda: { img: 'assets/frames/skomda.png', w: 256, h: 791, slots: [[49, 157, 161, 103], [48, 329, 160, 103], [48, 502, 160, 102]] },
  nengmolen: { img: 'assets/frames/nengmolen.png', w: 241, h: 794, slots: [[13, 57, 214, 144], [11, 230, 214, 144], [13, 403, 214, 143]] },
  cuking1: { img: 'assets/frames/cuking1.png', w: 239, h: 762, slots: [[38, 88, 177, 175], [38, 289, 177, 178], [38, 503, 177, 178]] },
  arengentong: { img: 'assets/frames/arengentong.png', w: 256, h: 802, slots: [[9, 67, 184, 185], [54, 257, 185, 185], [15, 449, 177, 186]] },
  kicau: { img: 'assets/frames/kicau.png', w: 252, h: 791, slots: [[10, 160, 178, 129], [38, 315, 177, 125], [38, 483, 177, 126]] },
  vintage1: { img: 'assets/frames/VINTAGE1.png', w: 252, h: 794, slots: [[43, 151, 168, 174], [43, 344, 168, 174], [43, 541, 168, 182]] },
  vintage2: { img: 'assets/frames/VINTAGE2.png', w: 246, h: 794, slots: [[11, 26, 224, 153], [11, 204, 224, 158], [11, 384, 224, 158], [11, 565, 223, 158]] },
  esekedung: { img: 'assets/frames/esekedung.png', w: 253, h: 794, slots: [[22, 140, 212, 137], [23, 315, 211, 139], [23, 490, 213, 139]] },
  kelinci: { img: 'assets/frames/kelinci.png', w: 248, h: 806, slots: [[17, 117, 217, 147], [17, 297, 216, 145], [15, 474, 219, 141]] },
  lalapan: { img: 'assets/frames/lalapan.png', w: 263, h: 780, slots: [[34, 105, 207, 180], [25, 309, 213, 192], [25, 512, 212, 194]] },
  randdom: { img: 'assets/frames/randdom.png', w: 254, h: 786, slots: [[37, 64, 180, 180], [37, 310, 180, 180], [37, 556, 180, 181]] },
  merahmarunbunga: { img: 'assets/frames/random2.png', w: 253, h: 800, slots: [[35, 180, 174, 102], [35, 318, 174, 101], [35, 454, 174, 101]] },
  hindia: { img: 'assets/frames/hindia.png', w: 252, h: 795, slots: [[35, 93, 179, 179], [35, 283, 179, 179], [35, 473, 179, 179]], photoOnTop: true },
  dubaicuwi: { img: 'assets/frames/dubai cuwi.png', w: 246, h: 746, slots: [[37, 35, 173, 125], [25, 199, 195, 116], [41, 346, 173, 128], [29, 504, 195, 117]] },
  // Jaehyun's card uses the "polosantosca" (mint/teal) background you
  // uploaded. Windows measured directly from the uploaded PNG's pixel
  // data — this file has NO alpha channel, so the 3 photo windows are
  // baked in as solid BLACK rectangles rather than real transparent
  // cut-outs. photoOnTop:true makes the renderer draw the frame first and
  // the photo on top of each black rectangle, exactly like the hindia.png
  // (white-window) case above.
  polosantosca: { img: 'assets/frames/polosantosca.png', w: 822, h: 1913, slots: [[63, 84, 697, 473], [63, 630, 697, 476], [63, 1177, 697, 477]], photoOnTop: true },
};

// Legacy defaults, kept only so renderDevcaptureStripFrame's optional
// params still have something valid to fall back to.
const DEVCAPTURE_STRIP_FRAME_IMG = FRAME_ART.bts.img;
const DEVCAPTURE_STRIP_SLOTS = FRAME_ART.bts.slots.map(([x, y, w, h]) => ({ x, y, w, h }));

const CORTIS_DEMO_PHOTOS = [
  'assets/idols/bts-pose-1.png',
  'assets/idols/bts-pose-2.png',
  'assets/idols/bts-pose-3.png',
];
const SEONGHYEON_DEMO_PHOTOS = [
  'assets/idols/seonhyeon1.png',
  'assets/idols/seonghyeon2.png',
  'assets/idols/seonghyeon3.png',
];
const JUHOON_DEMO_PHOTOS = [
  'assets/idols/juhoon1.png',
  'assets/idols/juhoon2.png',
  'assets/idols/juhoon3.png',
];
const JAMES_DEMO_PHOTOS = [
  'assets/idols/james1.png',
  'assets/idols/james2.png',
  'assets/idols/james3.png',
];
const MARTIN_DEMO_PHOTOS = [
  'assets/idols/martin1.png',
  'assets/idols/martin2.png',
  'assets/idols/martin3.png',
];
const H2H_YUHA_DEMO_PHOTOS = [
  'assets/idols/h2h-yuha-pose-1.png',
  'assets/idols/h2h-yuha-pose-2.png',
  'assets/idols/h2h-yuha-pose-3.png',
];
const KARINAPUTIH_DEMO_PHOTOS = [
  'assets/idols/karinaputih.png',
  'assets/idols/karinaputih2.png',
  'assets/idols/karinaputih3.png',
];
const AESPA_DEMO_PHOTOS = [
  'assets/idols/aespa-karina-pose-1.png',
  'assets/idols/aespa-karina-pose-2.png',
  'assets/idols/aespa-karina-pose-3.png',
];
const CARMEN_DEMO_PHOTOS = [
  'assets/idols/carmen1.png',
  'assets/idols/carmen2.png',
  'assets/idols/carmen3.png',
];
const JAEHYUN_DEMO_PHOTOS = [
  'assets/idols/jaehyun1.png',
  'assets/idols/jaehyun2.png',
  'assets/idols/jaehyun3.png',
];
const HAECHAN_DEMO_PHOTOS = [
  'assets/idols/haechan1.png',
  'assets/idols/haechan2.png',
  'assets/idols/haechan3.png',
];
const AHYEON_DEMO_PHOTOS = [
  'assets/idols/ahyeon1.png',
  'assets/idols/ahyeon2.png',
  'assets/idols/ahyeon3.png',
];
const WONHEE_DEMO_PHOTOS = [
  'assets/idols/wonhee1.png',
  'assets/idols/wonhee2.png',
  'assets/idols/wonhee3.png',
];

// Shared renderer for any frame that uses a real devcapture strip PNG
// (transparent windows) instead of a hand-drawn SVG pattern. `idPrefix` just
// keeps each frame's <clipPath> ids from colliding when several are on the
// same page at once. `frameImg`/`slots`/`imgHeight`/`imgWidth` supply each
// frame's own art and window measurements. `photoOnTop` draws the frame
// image first and the photos after (for art like hindia.png / polosantosca.png
// whose windows are opaque rectangles rather than real alpha cut-outs).
//
// `demoPhotos` doesn't have to be exactly as long as `slots` — if a frame
// has more slots than the demo array has entries (e.g. a 4-slot frame with
// a 3-photo demo array), the demo photo is reused (wraps around via
// modulo) instead of breaking with a missing image.
function renderDevcaptureStripFrame(idPrefix, photos, demoPhotos, frameImg = DEVCAPTURE_STRIP_FRAME_IMG, slots = DEVCAPTURE_STRIP_SLOTS, imgHeight = 611, imgWidth = 248, photoOnTop = false) {
  let defs = '<defs>';
  slots.forEach((s, i) => {
    defs += `<clipPath id="${idPrefix}${i}"><rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}"/></clipPath>`;
  });
  defs += '</defs>';

  let body = '';
  slots.forEach((s, i) => {
    const href = (photos && photos[i]) ? photos[i] : abs(demoPhotos[i % demoPhotos.length]);
    body += `<g>
      <rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" fill="#F3EFE6"/>
      <image x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" href="${href}"
        preserveAspectRatio="xMidYMid slice" clip-path="url(#${idPrefix}${i})"/>
    </g>`;
  });

  const frameLayer = `<image x="0" y="0" width="${imgWidth}" height="${imgHeight}" href="${abs(frameImg)}"/>`;

  // Most frames have real transparent cut-outs over these rects, so
  // drawing the frame PNG on top lets the photos underneath show through
  // exactly inside the windows while the border stays intact. A handful
  // of frames (photoOnTop) instead bake their windows in as opaque
  // rectangles, so for those the frame has to go down FIRST and the
  // photos get drawn on top of the opaque square.
  return photoOnTop
    ? `<svg width="148" height="${Math.round(148 * imgHeight / imgWidth)}" viewBox="0 0 ${imgWidth} ${imgHeight}" xmlns="http://www.w3.org/2000/svg">
        ${frameLayer}
        ${defs}
        ${body}
      </svg>`
    : `<svg width="148" height="${Math.round(148 * imgHeight / imgWidth)}" viewBox="0 0 ${imgWidth} ${imgHeight}" xmlns="http://www.w3.org/2000/svg">
        ${defs}
        ${body}
        ${frameLayer}
      </svg>`;
}

// Renders a frame by looking up its art (image + real window rects) from
// FRAME_ART, so every frame draws its photos exactly inside its own
// cut-outs regardless of that frame's actual pixel size or slot count.
function renderFrame(idPrefix, artKey, photos, demoPhotos) {
  const art = FRAME_ART[artKey];
  const slots = art.slots.map(([x, y, w, h]) => ({ x, y, w, h }));
  return renderDevcaptureStripFrame(idPrefix, photos, demoPhotos, art.img, slots, art.h, art.w, !!art.photoOnTop);
}

// id → render function for every frame in FRAMES. A handful of source
// PNGs named in the original project (aespa-karina-frame.png,
// kucingteknik.png, merahmarunbunga.png, gelembung.png) were never
// actually included in assets/frames — those entries fall back to the
// closest matching art that IS present so nothing breaks, but you'll want
// to upload the real artwork for those and swap the artKey back in
// FRAME_MAP.
const FRAME_MAP = {
  1: (id, photos) => renderFrame('fgugusclaude', 'gugusclaude', photos, SLOT_PHOTOS),
  2: (id, photos) => renderFrame('fguguscursor', 'guguscursor', photos, SLOT_PHOTOS),
  3: (id, photos) => renderFrame('fgugusperplek', 'gugusperplek', photos, SLOT_PHOTOS),
  // CORTIS signature frames (multiple variants share the same renderer/art)
  4: (id, photos) => renderFrame('fcortis4', 'bts', photos, CORTIS_DEMO_PHOTOS),   // Keonho — menggunakan foto pose Cortis generik
  5: (id, photos) => renderFrame('fcortis5', 'bts', photos, SEONGHYEON_DEMO_PHOTOS),
  6: (id, photos) => renderFrame('fcortis6', 'bts', photos, JUHOON_DEMO_PHOTOS),
  7: (id, photos) => renderFrame('fcortis7', 'bts', photos, JAMES_DEMO_PHOTOS),
  8: (id, photos) => renderFrame('fcortis8', 'bts', photos, MARTIN_DEMO_PHOTOS),
  9: (id, photos) => renderFrame('fkarina9', 'karinaputih', photos, AESPA_DEMO_PHOTOS),
  10: (id, photos) => renderFrame('fh2h10', 'h2h', photos, H2H_YUHA_DEMO_PHOTOS),
  11: (id, photos) => renderFrame('fh2h11', 'h2h', photos, CARMEN_DEMO_PHOTOS),
  12: (id, photos) => renderFrame('fwonhee12', 'wonhee', photos, WONHEE_DEMO_PHOTOS),
  // Jaehyun uses the plain "polosantosca" background (assets/frames/polosantosca.png,
  // measured with photoOnTop:true — see FRAME_ART.polosantosca above). The
  // idol-pose overlay beside the live camera during capture is unaffected
  // — it's wired separately via FRAME_IDOL_KEY[13] = 'jaehyun' below.
  13: (id, photos) => renderFrame('fjaehyun13', 'polosantosca', photos, JAEHYUN_DEMO_PHOTOS),
  14: (id, photos) => renderFrame('fhaechan14', 'polosanabu', photos, HAECHAN_DEMO_PHOTOS),
  15: (id, photos) => renderFrame('fahyeon15', 'polosanmaroon', photos, AHYEON_DEMO_PHOTOS),
  16: (id, photos) => renderFrame('fgugusgamma16', 'gugusgamma', photos, SLOT_PHOTOS),
  17: (id, photos) => renderFrame('fgugussynthesia17', 'gugussynthesia', photos, SLOT_PHOTOS),
  18: (id, photos) => renderFrame('fgugusdeepseek18', 'gugusdeepseek', photos, SLOT_PHOTOS),
  19: (id, photos) => renderFrame('fguguscopilot19', 'guguscopilot', photos, SLOT_PHOTOS),
  20: (id, photos) => renderFrame('fprogrammer1_20', 'programmer1', photos, SLOT_PHOTOS),
  21: (id, photos) => renderFrame('fprogrammer2_21', 'programmer2', photos, SLOT_PHOTOS),
  22: (id, photos) => renderFrame('fprogrammer3_22', 'programmer3', photos, SLOT_PHOTOS),
  23: (id, photos) => renderFrame('fperunggu1_23', 'perunggu1', photos, SLOT_PHOTOS),
  24: (id, photos) => renderFrame('fperunggu2_24', 'perunggu2', photos, SLOT_PHOTOS),
  26: (id, photos) => renderFrame('fhindia26', 'hindia', photos, SLOT_PHOTOS),
  27: (id, photos) => renderFrame('frealityclub27', 'realityclub', photos, SLOT_PHOTOS),
  28: (id, photos) => renderFrame('foasis1_28', 'oasis1', photos, SLOT_PHOTOS),
  29: (id, photos) => renderFrame('foasis2_29', 'oasis2', photos, SLOT_PHOTOS),
  30: (id, photos) => renderFrame('foasis3_30', 'oasis3', photos, SLOT_PHOTOS),
  31: (id, photos) => renderFrame('foasis4_31', 'oasis4', photos, SLOT_PHOTOS),
  32: (id, photos) => renderFrame('fskomda32', 'skomda', photos, SLOT_PHOTOS),
  33: (id, photos) => renderFrame('fnengmolen33', 'nengmolen', photos, SLOT_PHOTOS),
  34: (id, photos) => renderFrame('fcuking34', 'cuking1', photos, SLOT_PHOTOS),            // fallback art (kucingteknik.png missing)
  35: (id, photos) => renderFrame('farengentong35', 'arengentong', photos, SLOT_PHOTOS),
  36: (id, photos) => renderFrame('fkicau36', 'kicau', photos, SLOT_PHOTOS),
  37: (id, photos) => renderFrame('fvintage1_37', 'vintage1', photos, SLOT_PHOTOS),
  38: (id, photos) => renderFrame('fvintage2_38', 'vintage2', photos, SLOT_PHOTOS),
  39: (id, photos) => renderFrame('fmerahmarun39', 'merahmarunbunga', photos, SLOT_PHOTOS),
  40: (id, photos) => renderFrame('fesekedung40', 'esekedung', photos, SLOT_PHOTOS),
  41: (id, photos) => renderFrame('fkelinci41', 'kelinci', photos, SLOT_PHOTOS),
  42: (id, photos) => renderFrame('fgelembung42', 'randdom', photos, SLOT_PHOTOS),         // fallback art (gelembung.png missing)
  43: (id, photos) => renderFrame('flalapan43', 'lalapan', photos, SLOT_PHOTOS),
  44: (id, photos) => renderFrame('fnctdream44', 'nct', photos, SLOT_PHOTOS),
  45: (id, photos) => renderFrame('fkarina45', 'karinaputih', photos, KARINAPUTIH_DEMO_PHOTOS),
  46: (id, photos) => renderFrame('fryultrek46', 'ryultrek', photos, SLOT_PHOTOS),
  47: (id, photos) => renderFrame('fdubaicuwi47', 'dubaicuwi', photos, SLOT_PHOTOS),
};

// id → art key, mirroring FRAME_MAP below. Used by the download path to
// composite the strip directly on a <canvas> (see composeFrameCanvas)
// instead of round-tripping through an SVG image, which is what caused
// broken/scrambled downloads.
const FRAME_ART_KEY = {
  1: 'gugusclaude', 2: 'guguscursor', 3: 'gugusperplek',
  4: 'bts', 5: 'bts', 6: 'bts', 7: 'bts', 8: 'bts',
  9: 'karinaputih', 10: 'h2h', 11: 'h2h', 12: 'wonhee', 13: 'polosantosca',
  14: 'polosanabu', 15: 'polosanmaroon',
  16: 'gugusgamma', 17: 'gugussynthesia', 18: 'gugusdeepseek', 19: 'guguscopilot',
  20: 'programmer1', 21: 'programmer2', 22: 'programmer3',
  23: 'perunggu1', 24: 'perunggu2',
  26: 'hindia', 27: 'realityclub',
  28: 'oasis1', 29: 'oasis2', 30: 'oasis3', 31: 'oasis4',
  32: 'skomda', 33: 'nengmolen', 34: 'cuking1', 35: 'arengentong', 36: 'kicau',
  37: 'vintage1', 38: 'vintage2', 39: 'merahmarunbunga', 40: 'esekedung',
  41: 'kelinci', 42: 'randdom', 43: 'lalapan',
  44: 'nct', 45: 'karinaputih', 46: 'ryultrek',
  47: 'dubaicuwi',
};

// Number of photo slots a given FRAMES.id actually has, read straight off
// FRAME_ART so the whole app (capture flow, UI labels, indicators) stays
// correct automatically for any frame — whether it's a 3-photo strip or a
// 4-photo one — instead of hardcoding "3" in a dozen different places.
function frameSlotCount(frameId) {
  const key = FRAME_ART_KEY[frameId];
  return key && FRAME_ART[key] ? FRAME_ART[key].slots.length : 3;
}

function loadImageEl(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Gagal memuat gambar: ${src}`));
    img.src = src;
  });
}

// Draws the finished strip straight onto a <canvas> — background, the
// clipped photos (however many slots this frame has), then the frame
// border PNG on top — using the exact same FRAME_ART slot rectangles the
// on-screen SVG preview uses. This sidesteps SVG-in-canvas rasterization
// entirely (the source of the broken/scrambled downloads), so what gets
// downloaded always matches the live preview.
// For `photoOnTop` art (opaque-window frames like hindia.png / polosantosca.png)
// the frame is drawn FIRST and the photos are drawn over it afterwards, same
// ordering as the on-screen renderDevcaptureStripFrame preview.
async function composeFrameCanvas(frameId, photos, scale = 4) {
  const art = FRAME_ART[FRAME_ART_KEY[frameId]];
  const canvas = document.createElement('canvas');
  canvas.width = art.w * scale;
  canvas.height = art.h * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  const frameImg = await loadImageEl(abs(art.img));

  if (art.photoOnTop) {
    ctx.drawImage(frameImg, 0, 0, art.w, art.h);
  }

  for (let i = 0; i < art.slots.length; i++) {
    const [x, y, w, h] = art.slots[i];
    if (!art.photoOnTop) {
      ctx.fillStyle = '#F3EFE6';
      ctx.fillRect(x, y, w, h);
    }
    const src = photos[i];
    if (!src) continue;
    const img = await loadImageEl(src);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    // Cover-fit: scale so the image fills the slot rect, centered, then crop.
    const fit = Math.max(w / img.width, h / img.height);
    const dw = img.width * fit, dh = img.height * fit;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    ctx.restore();
  }

  if (!art.photoOnTop) {
    ctx.drawImage(frameImg, 0, 0, art.w, art.h);
  }
  return canvas;
}

const state = {
  selectedGroup: null,
  filter: 'Semua',
  navScrolled: false,
  mobileNavOpen: false,
};

let revealCounter = 0;

// Wraps inner HTML in a reveal div; delay in ms
function Reveal(innerHtml, delay = 0, extraStyle = '') {
  revealCounter++;
  return `<div class="reveal" data-reveal style="transition-delay:${delay}ms;${extraStyle}">${innerHtml}</div>`;
}

function observeReveals(root) {
  const els = root.querySelectorAll('[data-reveal]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ── Navbar ───────────────────────────────────────────────────────────────────
const NAV_LINKS = ['Pilih Tema', 'Frame', 'Cara Kerja', 'Galeri'];

function navLinkHref(l) {
  return `#${l.toLowerCase().replace(' ', '-')}`;
}

function renderNavbar() {
  const scrolled = state.navScrolled;
  const open = state.mobileNavOpen;

  const desktopLinks = NAV_LINKS.map(l => `
    <a href="${navLinkHref(l)}" class="nav-link" data-nav-link
      style="padding:8px 16px;font-family:var(--font-display);font-weight:700;font-size:13px;color:${DGRAY};text-decoration:none;border-radius:6px;transition:${tx};">
      ${l}
    </a>`).join('');

  const mobileLinks = NAV_LINKS.map(l => `
    <a href="${navLinkHref(l)}" data-nav-link-mobile
      style="display:block;padding:14px 24px;font-family:var(--font-display);font-weight:700;font-size:14px;color:${BLACK};text-decoration:none;border-bottom:1px solid ${LIGHT};transition:${tx};">
      ${l}
    </a>`).join('');

  return `
  <nav style="position:fixed;top:0;left:0;right:0;z-index:100;background:${WHITE};border-bottom:2px solid ${scrolled ? BLACK : '#e4e4e7'};transition:border-color 0.3s ${ease}, box-shadow 0.3s ${ease};box-shadow:${scrolled ? `0 2px 0 ${BLACK}` : 'none'};">
    <div style="max-width:1100px;margin:0 auto;padding:0 24px;height:64px;display:flex;align-items:center;justify-content:space-between;gap:24px;">
      <a href="#" style="text-decoration:none;display:flex;align-items:center;gap:10px;">
        <img src="${CAMERA_LOGO_IMG}" alt="DevCapture icon" style="height:56px;width:auto;object-fit:contain;">
        <img src="${BRAND_NAME_IMG}" alt="devcapture" style="height:26px;width:auto;object-fit:contain;">
      </a>
      <div style="display:flex;align-items:center;gap:4px;" class="hide-on-mobile">
        ${desktopLinks}
      </div>
      <button id="mobile-nav-toggle" class="show-md-flex-hide" style="background:none;border:none;cursor:pointer;padding:4px;color:${BLACK};display:none;" data-mobile-toggle>
        ${open ? Ic.Close(24) : Ic.Menu(24)}
      </button>
    </div>
    ${open ? `
      <div style="border-top:2px solid ${BLACK};background:${WHITE};" data-mobile-menu>
        ${mobileLinks}
      </div>` : ''}
  </nav>`;
}

// ── Hero ─────────────────────────────────────────────────────────────────────
function renderHero() {
  // ── Hero strip images ─────────────────────────────────────────────────────
  // Ganti file di assets/hero/ untuk mengubah tampilan strip.
  // Masing-masing adalah 1 gambar utuh (frame + foto sudah menjadi satu).
  //   strip-kiri.png  → strip yang miring ke kiri  (z-index atas, lebih besar)
  //   strip-kanan.png → strip yang miring ke kanan (z-index bawah, sedikit ke samping)
  const HERO_STRIP_KIRI  = 'assets/hero/strip-kanan.png';
  // Ganti dengan file berbeda kalau sudah siap. Sementara fallback ke strip kiri.
  const HERO_STRIP_KANAN = 'assets/hero/strip-kiri.png';


  return `
  <section style="position:relative;min-height:100vh;display:flex;align-items:center;overflow:hidden;padding-top:64px;background:${NAVY};">
    <div style="position:absolute;inset:0;pointer-events:none;background-image:repeating-linear-gradient(-45deg, transparent, transparent 20px, rgba(255,255,255,0.03) 20px, rgba(255,255,255,0.03) 40px);"></div>
    <div style="position:absolute;bottom:0;left:0;right:0;height:3px;background:${BLUE};"></div>

    <div style="position:relative;max-width:1100px;margin:0 auto;padding:64px 24px 80px;width:100%;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:48px;align-items:center;">
        <div>
          <div style="display:inline-flex;align-items:center;gap:8px;padding:6px 16px;background:${BLUE};border-radius:999px;margin-bottom:24px;border:2px solid ${SKYBLUE};">
            ${Ic.Sparkle(14, NAVY)}
            <span style="font-family:var(--font-display);font-weight:800;font-size:12px;color:${NAVY};letter-spacing:1px;">PHOTO BOOTH SEMUA TEMA</span>
          </div>

          <h1 style="font-family:var(--font-display);font-weight:900;font-size:clamp(44px, 7vw, 72px);line-height:1.0;margin-bottom:24px;color:${CREAM};">
            Kamu &amp;
            <br/>
            <span style="display:inline-block;background:${BLUE};padding:0 10px;color:${NAVY};">Ceritamu</span>
            <br/>
            Satu Frame.
          </h1>

          <p style="font-size:16px;line-height:1.7;margin-bottom:32px;color:${SKYBLUE};max-width:420px;">
            Photo booth interaktif — pilih tema, pilih frame, dari bareng idol K-Pop favorit sampai gaya lainnya. Foto langsung dari browser, cetak instan!
              </p>

          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <a href="#pilih-idol" class="hero-btn-primary" style="display:inline-flex;align-items:center;gap:10px;padding:14px 28px;background:${BLUE};color:${NAVY};border:2.5px solid ${SKYBLUE};box-shadow:4px 4px 0 ${SKYBLUE};font-family:var(--font-display);font-weight:900;font-size:14px;text-decoration:none;transition:${tx};">
              Pilih Tema ${Ic.ArrowRight(16, NAVY)}
            </a>
            <a href="#cara-kerja" class="hero-btn-secondary" style="display:inline-flex;align-items:center;gap:10px;padding:14px 28px;background:transparent;color:${SKYBLUE};border:2.5px solid ${NAVYMID};font-family:var(--font-display);font-weight:800;font-size:14px;text-decoration:none;transition:${tx};">
              Cara Kerja
            </a>
          </div>
        </div>

        <div style="position:relative;display:flex;align-items:center;justify-content:center;height:460px;">
          <!-- Strip KANAN: ganti file assets/hero/strip-kanan.png (belakang) -->
          <div style="position:absolute;z-index:1;width:148px;box-shadow:8px 8px 0 ${NAVYMID};transform:rotate(5deg) translateX(72px);">
            <img src="${HERO_STRIP_KANAN}" alt="Photo strip kanan"
              style="width:100%;height:auto;display:block;"
              onerror="this.src='${HERO_STRIP_KIRI}';"
            >
          </div>
          <!-- Strip KIRI: ganti file assets/hero/strip-kiri.png (depan) -->
          <div style="position:absolute;z-index:2;width:160px;box-shadow:8px 8px 0 ${NAVYMID};transform:rotate(-3deg) translateX(-20px);">
            <img src="${HERO_STRIP_KIRI}" alt="Photo strip kiri"
              style="width:100%;height:auto;display:block;"
              onerror="this.style.opacity='0.15';"
            >
          </div>
          <div style="position:absolute;top:20px;left:0;z-index:10;background:${CREAM};border:2px solid ${NAVY};border-radius:12px;padding:8px 14px;box-shadow:3px 3px 0 ${NAVY};display:flex;align-items:center;gap:6px;">
            ${Ic.Printer(14, NAVY)}<span style="font-family:var(--font-display);font-weight:800;font-size:12px;color:${NAVY};">Cetak Instan</span>
          </div>
          <div style="position:absolute;bottom:60px;right:0;z-index:10;background:${BLUE};border:2px solid ${NAVY};border-radius:12px;padding:8px 14px;box-shadow:3px 3px 0 ${NAVY};display:flex;align-items:center;gap:6px;">
            ${Ic.Frame(14, NAVY)}<span style="font-family:var(--font-display);font-weight:800;font-size:12px;color:${NAVY};">35+ Frame</span>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

// ── Group Picker ─────────────────────────────────────────────────────────────
function renderGroupPicker() {
  const filter = state.filter;
  const selectedGroup = state.selectedGroup;
  const shown = filter === 'Random'
    ? GROUPS.filter(g => g.genre === 'Random')
    : filter === 'Semua'
      ? GROUPS.filter(g => g.id !== 'lihat-selengkapnya')
      : GROUPS.filter(g => g.genre === filter && g.id !== 'lihat-selengkapnya');

  const filterBtns = ['Semua', 'K-Pop', 'Random', 'Penyanyi'].map(g => {
    const active = filter === g;
    return `<button data-filter="${g}" style="padding:8px 20px;font-family:var(--font-display);font-weight:800;font-size:13px;border:2px solid ${BLACK};cursor:pointer;background:${active ? BLACK : WHITE};color:${active ? WHITE : BLACK};border-radius:999px;transition:${tx};box-shadow:${active ? 'none' : `2px 2px 0 ${BLACK}`};transform:${active ? 'translate(1.5px,1.5px)' : 'none'};">${g}</button>`;
  }).join('');

  const cards = shown.map((group, idx) => {
    const isSel = selectedGroup === group.id;
    const genreColor = GENRE_COLORS[group.genre];
    const textColor = genreTextColor(genreColor);
    const inner = `
      <button data-select-group="${group.id}" style="width:100%;background:${isSel ? genreColor : WHITE};border:2.5px solid ${BLACK};border-radius:12px;box-shadow:${isSel ? `1px 1px 0 ${BLACK}` : `4px 4px 0 ${BLACK}`};transform:${isSel ? 'translate(2px,2px)' : 'none'};cursor:pointer;overflow:hidden;transition:${tx};padding:0;" class="group-card" data-selected="${isSel}">
        <div style="width:100%;aspect-ratio:1;background:${isSel ? 'rgba(255,255,255,0.18)' : PEACH};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;position:relative;overflow:hidden;border-bottom:2px solid ${NAVY}44;transition:background 0.2s ${ease};">
  ${group.logo ? `
    <img src="${group.logo}" alt="${group.name}" style="width:70%;height:70%;object-fit:contain;">
  ` : `
    ${Ic.Image(28, isSel ? textColor : MUTED)}
    <span style="font-size:9px;color:${isSel ? textColor : MUTED};font-weight:600;opacity:0.7;">Upload logo</span>
  `}
  ${isSel ? `<div style="position:absolute;top:6px;right:6px;width:22px;height:22px;background:${WHITE};border-radius:50%;display:flex;align-items:center;justify-content:center;">${Ic.Check(13, genreColor)}</div>` : ''}
</div>
        <div style="padding:10px 10px 12px;">
          <div style="font-family:var(--font-display);font-weight:900;font-size:12px;color:${isSel ? textColor : NAVY};line-height:1.2;margin-bottom:4px;">${group.name}</div>
          <div style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:9px;font-weight:700;background:${isSel ? 'rgba(0,0,0,0.12)' : SKYBLUE};color:${isSel ? textColor : NAVY};">${group.genre}</div>
        </div>
      </button>`;
    return Reveal(inner, idx * 40);
  }).join('');

  const selectedName = GROUPS.find(g => g.id === selectedGroup)?.name || '';
  const selectedBanner = selectedGroup ? Reveal(`
    <div style="margin-top:32px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
      <div style="display:flex;align-items:center;gap:10px;padding:12px 20px;background:${RED}10;border:2px solid ${RED};border-radius:12px;">
        ${Ic.Check(16, RED)}
        <span style="font-family:var(--font-display);font-weight:800;font-size:14px;color:${RED};">${selectedName} dipilih!</span>
      </div>
      <a href="#frame" style="display:flex;align-items:center;gap:8px;padding:12px 24px;background:${RED};color:${WHITE};border:2px solid ${BLACK};border-radius:0;box-shadow:3px 3px 0 ${BLACK};font-family:var(--font-display);font-weight:900;font-size:13px;text-decoration:none;transition:${tx};" class="pilih-frame-link">
        Pilih Frame ${Ic.ArrowRight(14, 'white')}
      </a>
    </div>`) : '';

  return `
  <section id="pilih-idol" style="background:${WHITE};border-bottom:2px solid ${LIGHT};padding:80px 0;">
    <div style="max-width:1100px;margin:0 auto;padding:0 24px;">
      ${Reveal(`
        <div style="display:inline-flex;align-items:center;gap:8px;padding:6px 16px;background:${RED};border-radius:999px;margin-bottom:16px;">
          ${Ic.Music(14, 'white')}
          <span style="font-family:var(--font-display);font-weight:800;font-size:12px;color:${WHITE};letter-spacing:1px;">PILIH FRAME</span>
        </div>
        <h2 style="font-family:var(--font-display);font-weight:900;font-size:clamp(32px, 5vw, 48px);color:${BLACK};margin-bottom:8px;">Mau Foto Tema Apa?</h2>
        <p style="color:${GRAY};font-size:14px;margin-bottom:32px;max-width:400px;">Pilih tema favoritmu — mulai dari idol K-Pop, aesthetic, sampai gaya lainnya. Kami siapkan backdrop & frame spesial buat tiap tema.</p>
      `)}

      ${Reveal(`
        <div style="display:flex;gap:8px;margin-bottom:32px;flex-wrap:wrap;">${filterBtns}</div>
      `, 80)}

      <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(130px, 1fr));gap:16px;">
        ${cards}
      </div>

      ${selectedBanner}
    </div>
  </section>`;
}

// ── Frame Selection ──────────────────────────────────────────────────────────
function renderFrameSelection() {
  const selectedGroup = state.selectedGroup;
  const group = GROUPS.find(g => g.id === selectedGroup);

  if (!selectedGroup || !group) {
    return `<div id="frame"></div>`;
  }

  const specialGroupFrames = ['Cortis', 'aespa', 'h2h'];
  const visibleFrames = specialGroupFrames.includes(selectedGroup)
    ? FRAMES.filter(frame => frame.group === selectedGroup)
    : FRAMES.filter(frame => !frame.group || frame.group === selectedGroup);

  const frameCards = visibleFrames.map((frame, idx) => {
    const FrameComp = FRAME_MAP[frame.id];
    const tag = frame.tag ? `
      <div style="position:absolute;top:8px;right:8px;z-index:5;background:${RED};color:${WHITE};padding:3px 10px;border-radius:999px;font-size:10px;font-weight:800;font-family:var(--font-display);border:1.5px solid ${BLACK};">${frame.tag}</div>` : '';
    const inner = `
      <button data-open-frame="${frame.id}" class="frame-card" style="width:100%;background:${WHITE};border:2.5px solid ${BLACK};border-radius:8px;box-shadow:4px 4px 0 ${BLACK};cursor:pointer;overflow:hidden;padding:0;transition:${tx};position:relative;display:flex;flex-direction:column;">
        ${tag}
        <div class="frame-hover-overlay" style="position:absolute;inset:0;z-index:4;background:${RED}CC;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;opacity:0;transition:opacity 0.2s ${ease};">
          <div style="background:${WHITE};border-radius:50%;width:48px;height:48px;display:flex;align-items:center;justify-content:center;">${Ic.Camera(22, RED)}</div>
          <span style="color:${WHITE};font-family:var(--font-display);font-weight:900;font-size:13px;">Mulai Foto!</span>
        </div>
        <div style="padding:12px;">${FrameComp(frame.id)}</div>
        <div style="padding:0 14px 14px;text-align:left;">
          <div style="font-family:var(--font-display);font-weight:900;font-size:13px;color:${BLACK};margin-bottom:4px;">${frame.name}</div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="font-size:11px;color:${GRAY};font-weight:600;">${frameSlotCount(frame.id)} slot foto</span>
            <div style="width:4px;height:4px;border-radius:50%;background:${LIGHT};"></div>
            <span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;color:${RED};font-weight:700;">${Ic.Camera(11, RED)} Foto</span>
          </div>
        </div>
      </button>`;
    return Reveal(inner, idx * 50);
  }).join('');

  return `
  <section id="frame" style="background:${LIGHT};border-bottom:2px solid ${BLACK};padding:80px 0;">
    <div style="max-width:1100px;margin:0 auto;padding:0 24px;">
      ${Reveal(`
        <div style="display:inline-flex;align-items:center;gap:8px;padding:6px 16px;background:${MAROON};border-radius:999px;margin-bottom:16px;border:2px solid ${BLACK};">
          ${Ic.Film(14, 'white')}
          <span style="font-family:var(--font-display);font-weight:800;font-size:12px;color:${WHITE};letter-spacing:1px;">PILIH FRAME</span>
        </div>
        <h2 style="font-family:var(--font-display);font-weight:900;font-size:clamp(32px, 5vw, 48px);color:${BLACK};margin-bottom:8px;">Frame untuk ${group.name}</h2>
        <p style="color:${GRAY};font-size:14px;margin-bottom:40px;">Setiap frame punya jumlah slot fotonya sendiri (3 atau 4). Klik frame untuk langsung mulai foto!</p>
      `)}
      <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(165px, 1fr));gap:20px;">
        ${frameCards}
      </div>
    </div>
  </section>`;
}

// ── How It Works ─────────────────────────────────────────────────────────────
function renderHowItWorks() {
  const steps = [
    { icon: Ic.Music(28, NAVY), num: '01', title: 'Pilih Tema', desc: 'Pilih tema fotomu — idol K-Pop, aesthetic, atau gaya lainnya. Kami siapkan backdrop sesuai pilihanmu.', bg: BLUE, textColor: NAVY },
    { icon: Ic.Frame(28, NAVY), num: '02', title: 'Pilih Frame', desc: 'Tentukan desain frame strip favoritmu dari 50+ pilihan tersedia.', bg: PEACH, textColor: NAVY },
    { icon: Ic.Camera(28, WHITE), num: '03', title: 'Foto Bareng!', desc: 'Langsung ambil foto dari browser — tidak perlu aplikasi tambahan!', bg: NAVYMID, textColor: WHITE },
    { icon: Ic.Printer(28, CREAM), num: '04', title: 'Cetak & Simpan', desc: 'Unduh langsung ke perangkatmu dalam detik.', bg: NAVY, textColor: CREAM },
  ];

  const cards = steps.map((step, i) => {
    const borderColor = step.bg === BLACK ? '#0D1626' : BLACK;
    const inner = `
      <div style="padding:28px;background:${step.bg};border:2.5px solid ${borderColor};border-radius:12px;box-shadow:4px 4px 0 ${borderColor};color:${step.textColor};position:relative;overflow:hidden;">
        <div style="font-size:48px;font-weight:900;opacity:0.12;line-height:1;margin-bottom:16px;font-family:var(--font-display);">${step.num}</div>
        <div style="margin-bottom:14px;">${step.icon}</div>
        <h3 style="font-family:var(--font-display);font-weight:900;font-size:16px;margin-bottom:8px;">${step.title}</h3>
        <p style="font-size:13px;line-height:1.6;opacity:0.8;">${step.desc}</p>
      </div>`;
    return Reveal(inner, i * 80);
  }).join('');

  return `
  <section id="cara-kerja" style="background:${WHITE};border-bottom:2px solid ${BLACK};padding:80px 0;">
    <div style="max-width:1100px;margin:0 auto;padding:0 24px;">
      ${Reveal(`
        <div style="display:inline-flex;align-items:center;gap:8px;padding:6px 16px;background:${DGRAY};border-radius:999px;margin-bottom:16px;">
          ${Ic.Sparkle(14, 'white')}
          <span style="font-family:var(--font-display);font-weight:800;font-size:12px;color:${WHITE};letter-spacing:1px;">CARA KERJA</span>
        </div>
        <h2 style="font-family:var(--font-display);font-weight:900;font-size:clamp(32px, 5vw, 48px);color:${BLACK};margin-bottom:40px;">Semudah 4 Langkah!</h2>
      `)}
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:20px;">
        ${cards}
      </div>
    </div>
  </section>`;
}

// ── Gallery ──────────────────────────────────────────────────────────────────
function renderGallery() {
  return `
  <section id="galeri" style="background:${NAVYMID};border-bottom:3px solid ${NAVY};padding:80px 0;">
    <div style="max-width:1100px;margin:0 auto;padding:0 24px;text-align:center;">
      ${Reveal(`
        <div style="display:inline-flex;align-items:center;gap:8px;padding:6px 16px;background:${BLUE};border-radius:999px;margin-bottom:20px;">
          ${Ic.Heart(14, NAVY)}
          <span style="font-family:var(--font-display);font-weight:800;font-size:12px;color:${NAVY};letter-spacing:1px;">GALERI HASIL</span>
        </div>
        <h2 style="font-family:var(--font-display);font-weight:900;font-size:clamp(32px, 5vw, 48px);color:${CREAM};margin-bottom:12px;">Lihat Hasil Foto Kita</h2>
        <p style="font-size:14px;color:${SKYBLUE};max-width:360px;margin:0 auto 40px;">Ribuan momen seru sudah kami abadikan — dari bareng idol sampai gaya kamu sendiri. Intip hasilnya di galeri kami!</p>
        <a href="https://drive.google.com/drive/folders/1OFAVSD05aWsYSxF7GSNZcvHF9CCjAGkE" target="_blank" rel="noopener noreferrer" class="gdrive-link"
          style="display:inline-flex;align-items:center;gap:12px;padding:16px 36px;background:${CREAM};color:${NAVY};border:2.5px solid ${NAVY};border-radius:0;box-shadow:5px 5px 0 ${NAVY};font-family:var(--font-display);font-weight:900;font-size:16px;text-decoration:none;transition:${tx};">
          ${Ic.GDrive(22)} Lihat Foto di Google Drive ${Ic.ArrowRight(16, NAVY)}
        </a>
      `)}
    </div>
  </section>`;
}

// ── Footer ───────────────────────────────────────────────────────────────────
function renderFooter() {
  const services = ['Photo Booth', 'Cetak Instan', 'Custom Frame',].map(l => `
    <a href="#" class="footer-link" style="display:block;font-size:13px;padding:5px 0;color:${MUTED};text-decoration:none;transition:${tx};">${l}</a>`).join('');

  return `
  <footer style="background:${NAVY};padding:60px 0 32px;">
    <div style="max-width:1100px;margin:0 auto;padding:0 24px;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:40px;margin-bottom:48px;">
        <div>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;">
            <img src="${CAMERA_LOGO_IMG}" alt="DevCapture icon" style="height:56px;width:auto;object-fit:contain;">
            <img src="${BRAND_NAME_IMG}" alt="devcapture" style="height:26px;width:auto;object-fit:contain;filter:brightness(0) invert(1);">
          </div>
          <p style="font-size:13px;line-height:1.7;color:${MUTED};max-width:240px;">Foto bareng idolamu dengan teknologi photo booth. Unduh langsung, momen magical.</p>
        </div>
        <div>
          <div style="font-family:var(--font-display);font-weight:800;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:${BLUE};margin-bottom:16px;">Layanan</div>
          ${services}
        </div>
        <div>
          <div style="font-family:var(--font-display);font-weight:800;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:${BLUE};margin-bottom:16px;">Kontak</div>
          <p style="font-size:13px;color:${MUTED};line-height:1.8;">Sidoarjo, Indonesia<br/>+62 812-7781-6908 ( Zara - XII TJAT 1 )<br/></p>
        </div>
      </div>
      <div style="padding-top:24px;border-top:1px solid ${NAVYMID};display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <p style="font-size:12px;color:${MUTED};">2026 DEVCAPTURE. All rights reserved.</p>
        <p style="font-size:12px;color:${MUTED};opacity:0.6;">Developed by DTP PROGAMMER TJAT 2026</p>
      </div>
    </div>
  </footer>`;
}

// ── Camera Capture Modal ─────────────────────────────────────────────────────
function openCameraCapture(frame, group) {
  const FrameComp = FRAME_MAP[frame.id];

  // Slot count comes straight from this frame's own art (3 or 4 photos) —
  // never hardcoded, so a 4-window frame like Vintage #2 or Dubai Chewy
  // Cookie automatically asks for a 4th photo instead of leaving one
  // window empty.
  const artKey = FRAME_ART_KEY[frame.id];
  const numSlots = artKey ? FRAME_ART[artKey].slots.length : 3;

  // Choose idol cutout photos for the camera preview. Each signature frame
  // (id) maps to the specific person it's actually named after — this is
  // the single source of truth so a frame can never show the wrong idol.
  // `null` means "no dedicated photos uploaded for this one yet", in which
  // case we fall back to the selected group's generic pose set (or no
  // overlay at all if the group has none either).
  const FRAME_IDOL_KEY = {
    4: 'cortis',        // Keonho Signature — menggunakan foto pose Cortis generik
    5: 'seonghyeon',     // Seonhyeon Signature
    6: 'juhoon',         // Juhoon Signature
    7: 'james',          // James Signature
    8: 'martin',         // Martin Signature
    9: 'aespa',          // Karina Signature (aespa-karina-pose set)
    10: 'h2h',             // Yuha Signature (h2h-yuha-pose set)
    11: 'carmen',          // Carmen Signature
    12: 'wonhee',          // Wonhee (ILLIT)
    13: 'jaehyun',         // Jaehyun (NCT) — still shows the jaehyun idol overlay even though the border art is 'polosantosca'
    14: 'haechan',         // Haechan (NCT)
    15: 'ahyeon',          // Ahyeon (BABYMONSTER)
    44: null,              // NCT Dream — no dedicated group pose set uploaded yet
    45: 'karinaputih',     // Karina (second aespa frame, different pose set)
  };
  let idolPhotos = null;
  if (Object.prototype.hasOwnProperty.call(FRAME_IDOL_KEY, frame.id)) {
    const key = FRAME_IDOL_KEY[frame.id];
    idolPhotos = key ? (IDOL_PHOTOS[key] || null) : (IDOL_PHOTOS[group.id] || null);
  } else {
    idolPhotos = IDOL_PHOTOS[group.id] || null; // array of poses, one per slot
  }

  const cam = {
    photos: new Array(numSlots).fill(null),
    activeSlot: 0,
    countdown: null,
    error: null,
    ready: false,
    stream: null,
    timer: null,
    finished: false,
    downloading: false,
    idolImgs: new Array(numSlots).fill(null),
  };

  if (idolPhotos) {
    idolPhotos.forEach((pose, i) => {
      if (!pose) return;
      const img = new Image();
      img.onload = () => { cam.idolImgs[i] = img; renderModal(); };
      img.src = pose.url;
    });
  }

  const overlay = document.createElement('div');
  overlay.style.cssText = `position:fixed;inset:0;z-index:200;background:rgba(10,10,10,0.93);display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(4px);`;
  document.body.appendChild(overlay);

  function closeModal() {
    if (cam.stream) cam.stream.getTracks().forEach(t => t.stop());
    if (cam.timer) clearInterval(cam.timer);
    overlay.remove();
  }

  function capturePhoto() {
    // Re-query the CURRENT #cam-video/#cam-canvas right before drawing,
    // every attempt — not once up front. If an unrelated renderModal() call
    // (e.g. an idol pose image finishing its preload) rebuilt the modal's
    // DOM in between the countdown finishing and this running, an old
    // reference would point at a detached, stale <video>. Re-querying here
    // always gets whatever is actually live in the DOM right now.
    let attempts = 0;
    function tryDraw() {
      const videoEl = overlay.querySelector('#cam-video');
      const canvasEl = overlay.querySelector('#cam-canvas');
      if (!videoEl || !canvasEl) return;

      // The video may have just been (re)attached and not have a real frame
      // ready yet — wait a few more frames rather than capturing a black/
      // stale frame.
      if ((!videoEl.videoWidth || !videoEl.videoHeight) && attempts < 15) {
        attempts++;
        requestAnimationFrame(tryDraw);
        return;
      }

      const videoW = videoEl.videoWidth || 640;
      const videoH = videoEl.videoHeight || 480;
      const idolImg = cam.idolImgs[cam.activeSlot];

      canvasEl.width = videoW;
      canvasEl.height = videoH;
      const ctx = canvasEl.getContext('2d');
      if (!ctx) return;

      // Draw the mirrored camera frame filling the whole canvas.
      ctx.save();
      ctx.translate(videoW, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(videoEl, 0, 0, videoW, videoH);
      ctx.restore();

      // Fuse the idol cutout (not mirrored) on top, same as the live
      // preview: centered, scaled to fit without cropping (object-fit:
      // contain), so its transparent parts let the camera frame show
      // through underneath.
      if (idolImg) {
        const imgAspect = idolImg.naturalWidth / idolImg.naturalHeight;
        const boxAspect = videoW / videoH;
        let drawW, drawH, offsetX, offsetY;
        if (imgAspect > boxAspect) {
          drawW = videoW;
          drawH = videoW / imgAspect;
          offsetX = 0;
          offsetY = (videoH - drawH) / 2;
        } else {
          drawH = videoH;
          drawW = videoH * imgAspect;
          offsetY = 0;
          offsetX = (videoW - drawW) / 2;
        }
        ctx.drawImage(idolImg, offsetX, offsetY, drawW, drawH);
      }

      const dataUrl = canvasEl.toDataURL('image/jpeg', 0.92);

      const next = [...cam.photos];
      next[cam.activeSlot] = dataUrl;
      const nextAfter = next.findIndex((p, i) => i > cam.activeSlot && !p);
      const nextFirst = next.findIndex(p => !p);
      const nextSlot = nextAfter >= 0 ? nextAfter : (nextFirst >= 0 ? nextFirst : cam.activeSlot);
      cam.photos = next;
      if (nextSlot !== cam.activeSlot) cam.activeSlot = nextSlot;
      renderModal();
    }

    // Two initial animation frames gives a just-reattached <video> a moment
    // to paint before we even check readiness.
    requestAnimationFrame(() => requestAnimationFrame(tryDraw));
  }

  function startCountdown() {
    if (cam.countdown !== null) return;
    cam.countdown = 3;
    renderModal();
    let c = 3;
    cam.timer = setInterval(() => {
      c--;
      if (c <= 0) {
        clearInterval(cam.timer);
        cam.countdown = null;
        capturePhoto();
      } else {
        cam.countdown = c;
        renderModal();
      }
    }, 1000);
  }


  function retake(i) {
    const next = [...cam.photos];
    next[i] = null;
    cam.photos = next;
    cam.activeSlot = i;
    renderModal();
  }

  function finishSession() {
    if (cam.stream) cam.stream.getTracks().forEach(t => t.stop());
    cam.finished = true;
    renderModal();

    // Tidak ada backend/server — strip langsung diunduh ke perangkat
    // pengguna begitu sesi selesai. Ini jalan di background, tidak
    // menunda tampilan hasil/QR Drive yang sudah muncul duluan lewat
    // renderModal() di atas.
    (async () => {
      try {
        const canvas = await composeFrameCanvas(frame.id, cam.photos, 4);
        canvas.toBlob((blob) => {
          if (!blob) {
            console.error('Gagal membuat gambar strip untuk diunduh.');
            return;
          }
          const link = document.createElement('a');
          link.href = URL.createObjectURL(blob);
          link.download = `DevCapture-${group.id}-${frame.id}.png`;
          document.body.appendChild(link);
          link.click();
          link.remove();
        }, 'image/png');
      } catch (err) {
        console.error('Gagal menyiapkan strip untuk diunduh:', err);
      }
    })();
  }

  function downloadStrip() {
    if (cam.downloading) return;
    cam.downloading = true;
    renderModal();

    (async () => {
      try {
        const canvas = await composeFrameCanvas(frame.id, cam.photos, 4);
        canvas.toBlob((blob) => {
          cam.downloading = false;
          if (!blob) { renderModal(); return; }

          const link = document.createElement('a');
          link.href = URL.createObjectURL(blob);
          link.download = `DevCapture-${group.id}-${frame.id}.png`;
          document.body.appendChild(link);
          link.click();
          link.remove();

          renderModal();
        }, 'image/png');
      } catch (err) {
        cam.downloading = false;
        renderModal();
      }
    })();
  }

  function renderModal() {
    const allDone = cam.photos.every(Boolean);
    const taken = cam.photos.filter(Boolean).length;

    const slotIndicators = cam.photos.map((p, i) => `
      <button data-slot-indicator="${i}" style="flex:1;height:6px;border-radius:3px;border:none;background:${p ? RED : (cam.activeSlot === i ? MAROON : LIGHT)};cursor:${p ? 'default' : 'pointer'};transition:${tx};"></button>`).join('');

    const body = cam.error ? `
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:24px;">
        <div style="width:64px;height:64px;background:${RED}15;border-radius:50%;display:flex;align-items:center;justify-content:center;">${Ic.Camera(28, RED)}</div>
        <div style="font-weight:700;color:${BLACK};font-size:15px;">Kamera tidak tersedia</div>
        <div style="font-size:13px;color:${GRAY};max-width:280px;">${cam.error}</div>
      </div>` : `
      <div style="position:relative;width:100%;background:${BLACK};border-radius:12px;overflow:hidden;border:2px solid ${cam.activeSlot === 0 ? RED : (cam.activeSlot === 1 ? MAROON : DGRAY)};transition:border-color 0.3s ${ease};">
        <video id="cam-video" autoplay playsinline muted style="width:100%;display:block;transform:scaleX(-1);max-height:340px;object-fit:cover;"></video>
        ${(idolPhotos && idolPhotos[cam.activeSlot]) ? `<img src="${idolPhotos[cam.activeSlot].url}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none;">` : ''}
        ${!cam.ready ? `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:${BLACK};"><div style="color:${WHITE};font-size:13px;opacity:0.6;">Memuat kamera...</div></div>` : ''}
        ${cam.countdown !== null ? `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);"><div style="font-size:100px;font-weight:900;color:${WHITE};font-family:var(--font-display);line-height:1;animation:pulse 0.9s ease;">${cam.countdown}</div></div>` : ''}
        ${(!allDone && cam.countdown === null && cam.ready) ? `<div style="position:absolute;top:10px;left:0;right:0;display:flex;justify-content:center;"><div style="background:${RED};color:${WHITE};padding:4px 14px;border-radius:999px;font-size:11px;font-weight:800;font-family:var(--font-display);letter-spacing:0.5px;">Foto ${cam.activeSlot + 1} dari ${cam.photos.length}</div></div>` : ''}
      </div>
      <canvas id="cam-canvas" style="display:none;"></canvas>

      <div style="display:flex;gap:8px;width:100%;">
        ${cam.photos.map((photo, i) => `
          <div style="flex:1;aspect-ratio:4/3;border-radius:8px;border:2px solid ${(cam.activeSlot === i && !photo) ? RED : (photo ? DGRAY : LIGHT)};overflow:hidden;background:${LIGHT};position:relative;transition:border-color 0.2s ${ease};">
            ${photo ? `
              <img src="${photo}" style="width:100%;height:100%;object-fit:cover;transform:scaleX(-1);">
              <button data-retake="${i}" style="position:absolute;bottom:4px;right:4px;background:rgba(0,0,0,0.75);border:none;border-radius:4px;color:${WHITE};padding:3px 8px;font-size:10px;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:4px;">
                ${Ic.Refresh(10, 'white')} ulang
              </button>` : `
              <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;">
                <div style="width:24px;height:24px;border-radius:50%;background:${cam.activeSlot === i ? RED : GRAY};color:${WHITE};display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;transition:background 0.2s ${ease};">${i + 1}</div>
                <div style="font-size:9px;color:${GRAY};">foto ${i + 1}</div>
              </div>`}
          </div>`).join('')}
      </div>

      ${!allDone ? `
        <button id="cam-shutter" ${cam.countdown !== null || !cam.ready ? 'disabled' : ''} style="background:${cam.countdown !== null ? GRAY : RED};color:${WHITE};border:2.5px solid ${BLACK};border-radius:0;padding:14px 44px;font-family:var(--font-display);font-weight:900;font-size:15px;box-shadow:4px 4px 0 ${BLACK};cursor:${cam.countdown !== null ? 'default' : 'pointer'};display:flex;align-items:center;gap:10px;transition:${tx};width:100%;justify-content:center;">
          ${Ic.Camera(20, 'white')}
          ${cam.countdown !== null ? `Bersiap... ${cam.countdown}` : `Ambil Foto ${cam.activeSlot + 1}`}
        </button>` : `
        <div style="display:flex;gap:10px;width:100%;">
          <button id="cam-retake-all" style="flex:1;background:${WHITE};color:${BLACK};border:2.5px solid ${BLACK};border-radius:0;padding:12px;font-family:var(--font-display);font-weight:800;font-size:13px;box-shadow:3px 3px 0 ${BLACK};cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:${tx};">
            ${Ic.Refresh(15)} Ambil Ulang
          </button>
          <button id="cam-done" style="flex:2;background:${RED};color:${WHITE};border:2.5px solid ${BLACK};border-radius:0;padding:12px;font-family:var(--font-display);font-weight:900;font-size:14px;box-shadow:4px 4px 0 ${BLACK};cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:${tx};">
            ${Ic.Check(16, 'white')} Simpan & Unduh
          </button>
        </div>`}
    `;

    const resultView = `
      <div style="grid-column:1 / -1;padding:32px 24px;display:flex;flex-direction:column;align-items:center;gap:20px;">
        <div style="width:56px;height:56px;background:${RED};border-radius:50%;display:flex;align-items:center;justify-content:center;">${Ic.Check(26, 'white')}</div>
        <div style="text-align:center;">
          <div style="font-family:var(--font-display);font-weight:900;font-size:20px;color:${BLACK};margin-bottom:4px;">Hasil Foto Kamu!</div>
          <div style="font-size:13px;color:${GRAY};">Foto sudah otomatis terunduh ke perangkatmu. Scan QR untuk simpan ke Drive juga, atau ambil ulang kalau kurang pas.</div>
        </div>
        <div style="display:flex;gap:24px;align-items:flex-start;flex-wrap:wrap;justify-content:center;">
          <div style="box-shadow:6px 6px 0 ${BLACK};border:2.5px solid ${BLACK};border-radius:10px;overflow:hidden;">
            ${FrameComp(frame.id, cam.photos)}
        </div>
        <div style="display:flex;gap:10px;width:100%;max-width:360px;">
          <button id="cam-retake-all" style="flex:1;background:${WHITE};color:${BLACK};border:2.5px solid ${BLACK};border-radius:0;padding:12px;font-family:var(--font-display);font-weight:800;font-size:13px;box-shadow:3px 3px 0 ${BLACK};cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:${tx};">
            ${Ic.Refresh(15)} Ambil Ulang
          </button>
          <button id="cam-selesai" style="flex:1;background:${RED};color:${WHITE};border:2.5px solid ${BLACK};border-radius:0;padding:12px;font-family:var(--font-display);font-weight:900;font-size:13px;box-shadow:3px 3px 0 ${BLACK};cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:${tx};">
            ${Ic.Check(15, 'white')} Selesai
          </button>
        </div>
      </div>`;

    overlay.innerHTML = `
      <div style="background:${WHITE};border-radius:20px;border:2.5px solid ${BLACK};box-shadow:8px 8px 0 ${BLACK};width:100%;max-width:900px;max-height:94vh;overflow:auto;display:flex;flex-direction:column;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 24px;border-bottom:2px solid ${LIGHT};position:sticky;top:0;background:${WHITE};z-index:10;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:36px;height:36px;background:${RED};border-radius:8px;display:flex;align-items:center;justify-content:center;">${Ic.Camera(18, 'white')}</div>
            <div>
              <div style="font-family:var(--font-display);font-weight:900;font-size:16px;color:${BLACK};">${group.name} x ${frame.name}</div>
              <div style="font-size:12px;color:${GRAY};margin-top:1px;">${cam.finished ? 'Selesai!' : (allDone ? 'Semua foto siap!' : `Foto ${taken}/${cam.photos.length} — slot ${cam.activeSlot + 1} aktif`)}</div>
            </div>
          </div>
          <button id="cam-close" style="background:${LIGHT};border:2px solid ${BLACK};border-radius:10px;padding:8px;cursor:pointer;display:flex;align-items:center;transition:${tx};">${Ic.Close(18)}</button>
        </div>

        <div style="display:grid;grid-template-columns:${cam.finished ? '1fr' : 'minmax(160px, 200px) 1fr'};flex:1;">
          ${cam.finished ? resultView : `
          <div style="padding:20px;border-right:2px solid ${LIGHT};display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:1.5px;color:${DGRAY};margin-bottom:4px;">Strip Preview</div>
            <div style="transform:scale(0.85);transform-origin:top center;margin-bottom:-20px;">
              ${FrameComp(frame.id, cam.photos)}
            </div>
            <div style="display:flex;gap:6px;margin-top:8px;">${slotIndicators}</div>
          </div>
          <div style="padding:24px;display:flex;flex-direction:column;gap:16px;align-items:center;">${body}</div>
          `}
        </div>
      </div>`;

    // Re-attach video stream if it exists
    const videoEl = overlay.querySelector('#cam-video');
    if (videoEl && cam.stream) {
      videoEl.srcObject = cam.stream;
    }

    wireModalEvents();
  }

  function wireModalEvents() {
    const closeBtn = overlay.querySelector('#cam-close');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    const shutter = overlay.querySelector('#cam-shutter');
    if (shutter) shutter.addEventListener('click', startCountdown);

    const retakeAllBtn = overlay.querySelector('#cam-retake-all');
    if (retakeAllBtn) retakeAllBtn.addEventListener('click', () => {
      cam.photos = new Array(numSlots).fill(null);
      cam.activeSlot = 0;
      cam.finished = false;
      renderModal();
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false })
        .then(stream => {
          cam.stream = stream;
          renderModal();
          const videoEl = overlay.querySelector('#cam-video');
          if (videoEl) {
            videoEl.srcObject = stream;
            videoEl.onloadedmetadata = () => { cam.ready = true; renderModal(); };
          }
        })
        .catch(() => {
          cam.error = 'Tidak dapat mengakses kamera. Pastikan izin kamera diaktifkan di browser.';
          renderModal();
        });
    });

    const doneBtn = overlay.querySelector('#cam-done');
    if (doneBtn) doneBtn.addEventListener('click', finishSession);

    const selesaiBtn = overlay.querySelector('#cam-selesai');
    if (selesaiBtn) selesaiBtn.addEventListener('click', closeModal);

    const downloadBtn = overlay.querySelector('#cam-download');
    if (downloadBtn) downloadBtn.addEventListener('click', downloadStrip);

    overlay.querySelectorAll('[data-retake]').forEach(btn => {
      btn.addEventListener('click', () => retake(parseInt(btn.dataset.retake, 10)));
    });

    overlay.querySelectorAll('[data-slot-indicator]').forEach(btn => {
      const i = parseInt(btn.dataset.slotIndicator, 10);
      btn.addEventListener('click', () => {
        if (!cam.photos[i]) { cam.activeSlot = i; renderModal(); }
      });
    });

    // hover effects for shutter / close / action buttons handled via CSS-free inline JS
    if (shutter && cam.countdown === null && cam.ready) {
      shutter.addEventListener('mouseenter', () => { shutter.style.transform = 'translate(2px,2px)'; shutter.style.boxShadow = `2px 2px 0 ${BLACK}`; });
      shutter.addEventListener('mouseleave', () => { shutter.style.transform = 'none'; shutter.style.boxShadow = `4px 4px 0 ${BLACK}`; });
    }
    if (closeBtn) {
      closeBtn.addEventListener('mouseenter', () => { closeBtn.style.background = '#e4e4e7'; });
      closeBtn.addEventListener('mouseleave', () => { closeBtn.style.background = LIGHT; });
    }
    if (retakeAllBtn) {
      retakeAllBtn.addEventListener('mouseenter', () => { retakeAllBtn.style.transform = 'translate(2px,2px)'; retakeAllBtn.style.boxShadow = `1px 1px 0 ${BLACK}`; });
      retakeAllBtn.addEventListener('mouseleave', () => { retakeAllBtn.style.transform = 'none'; retakeAllBtn.style.boxShadow = `3px 3px 0 ${BLACK}`; });
    }
    if (doneBtn) {
      doneBtn.addEventListener('mouseenter', () => { doneBtn.style.transform = 'translate(2px,2px)'; doneBtn.style.boxShadow = `2px 2px 0 ${BLACK}`; });
      doneBtn.addEventListener('mouseleave', () => { doneBtn.style.transform = 'none'; doneBtn.style.boxShadow = `4px 4px 0 ${BLACK}`; });
    }
    if (selesaiBtn) {
      selesaiBtn.addEventListener('mouseenter', () => { selesaiBtn.style.transform = 'translate(1.5px,1.5px)'; selesaiBtn.style.boxShadow = `1.5px 1.5px 0 ${BLACK}`; });
      selesaiBtn.addEventListener('mouseleave', () => { selesaiBtn.style.transform = 'none'; selesaiBtn.style.boxShadow = `3px 3px 0 ${BLACK}`; });
    }
    if (downloadBtn && !cam.downloading) {
      downloadBtn.addEventListener('mouseenter', () => { downloadBtn.style.transform = 'translate(2px,2px)'; downloadBtn.style.boxShadow = `2px 2px 0 ${BLACK}`; });
      downloadBtn.addEventListener('mouseleave', () => { downloadBtn.style.transform = 'none'; downloadBtn.style.boxShadow = `4px 4px 0 ${BLACK}`; });
    }
  }

  // Initial render (before camera ready)
  renderModal();

  // Request camera
  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false })
    .then(stream => {
      cam.stream = stream;
      renderModal();
      const videoEl = overlay.querySelector('#cam-video');
      if (videoEl) {
        videoEl.srcObject = stream;
        videoEl.onloadedmetadata = () => { cam.ready = true; renderModal(); };
      }
    })
    .catch(() => {
      cam.error = 'Tidak dapat mengakses kamera. Pastikan izin kamera diaktifkan di browser.';
      renderModal();
    });
}

// ── Main App render & wiring ─────────────────────────────────────────────────
const appRoot = document.getElementById('app');

function renderApp() {
  appRoot.innerHTML = `
    <div style="font-family:var(--font-body);background:${WHITE};color:${BLACK};">
      <div id="navbar-root"></div>
      <div style="padding-top:64px;">
        <div id="hero-root"></div>
        <div id="grouppicker-root"></div>
        <div id="frameselection-root"></div>
        <div id="howitworks-root"></div>
        <div id="gallery-root"></div>
        <div id="footer-root"></div>
      </div>
    </div>
  `;
  document.getElementById('navbar-root').innerHTML = renderNavbar();
  document.getElementById('hero-root').innerHTML = renderHero();
  document.getElementById('grouppicker-root').innerHTML = renderGroupPicker();
  document.getElementById('frameselection-root').innerHTML = renderFrameSelection();
  document.getElementById('howitworks-root').innerHTML = renderHowItWorks();
  document.getElementById('gallery-root').innerHTML = renderGallery();
  document.getElementById('footer-root').innerHTML = renderFooter();

  wireEvents();
  observeReveals(appRoot);
}

// Wires only the navbar's own elements (mobile toggle, nav link hovers).
// Kept separate from wireEvents() so the scroll listener below can re-wire
// the navbar alone after re-rendering it, instead of re-running wireEvents()
// for the WHOLE page — which was stacking a duplicate set of click handlers
// on every other button (group cards, frame cards, etc.) each time the user
// scrolled past the 40px threshold, making a single click behave like two.
function wireNavbarEvents() {
  // Mobile nav toggle
  const toggle = appRoot.querySelector('[data-mobile-toggle]');
  if (toggle) {
    toggle.addEventListener('click', () => {
      state.mobileNavOpen = !state.mobileNavOpen;
      renderApp();
    });
  }

  // Mobile nav links close menu on click
  appRoot.querySelectorAll('[data-nav-link-mobile]').forEach(a => {
    a.addEventListener('click', () => {
      state.mobileNavOpen = false;
      // allow default anchor navigation, then re-render on next tick
      setTimeout(renderApp, 0);
    });
  });

  // Desktop nav link hover
  appRoot.querySelectorAll('[data-nav-link]').forEach(a => {
    a.addEventListener('mouseenter', () => { a.style.color = RED; a.style.background = `${RED}10`; });
    a.addEventListener('mouseleave', () => { a.style.color = DGRAY; a.style.background = 'transparent'; });
  });
  appRoot.querySelectorAll('[data-nav-link-mobile]').forEach(a => {
    a.addEventListener('mouseenter', () => { a.style.color = RED; });
    a.addEventListener('mouseleave', () => { a.style.color = BLACK; });
  });
}

function wireEvents() {
  wireNavbarEvents();

  // Hero buttons hover
  const heroPrimary = appRoot.querySelector('.hero-btn-primary');
  if (heroPrimary) {
    heroPrimary.addEventListener('mouseenter', () => { heroPrimary.style.transform = 'translate(2px,2px)'; heroPrimary.style.boxShadow = `2px 2px 0 ${SKYBLUE}`; });
    heroPrimary.addEventListener('mouseleave', () => { heroPrimary.style.transform = 'none'; heroPrimary.style.boxShadow = `4px 4px 0 ${SKYBLUE}`; });
  }
  const heroSecondary = appRoot.querySelector('.hero-btn-secondary');
  if (heroSecondary) {
    heroSecondary.addEventListener('mouseenter', () => { heroSecondary.style.borderColor = SKYBLUE; heroSecondary.style.color = CREAM; });
    heroSecondary.addEventListener('mouseleave', () => { heroSecondary.style.borderColor = NAVYMID; heroSecondary.style.color = SKYBLUE; });
  }

  // Group filter buttons
  appRoot.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      renderApp();
    });
  });

  // Group selection cards
  appRoot.querySelectorAll('[data-select-group]').forEach(btn => {
    const isSel = btn.dataset.selected === 'true';
    btn.addEventListener('click', () => {
      const id = btn.dataset.selectGroup;
      state.selectedGroup = (state.selectedGroup === id) ? null : id;
      renderApp();
      if (state.selectedGroup) {
        setTimeout(() => {
          document.getElementById('frame')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    });
    if (!isSel) {
      btn.addEventListener('mouseenter', () => { btn.style.transform = 'translate(-1px,-1px)'; btn.style.boxShadow = `6px 6px 0 ${BLACK}`; });
      btn.addEventListener('mouseleave', () => { btn.style.transform = 'none'; btn.style.boxShadow = `4px 4px 0 ${BLACK}`; });
    }
  });

  // "Pilih Frame" link
  const pilihFrameLink = appRoot.querySelector('.pilih-frame-link');
  if (pilihFrameLink) {
    pilihFrameLink.addEventListener('mouseenter', () => { pilihFrameLink.style.transform = 'translate(1.5px,1.5px)'; pilihFrameLink.style.boxShadow = `1px 1px 0 ${BLACK}`; });
    pilihFrameLink.addEventListener('mouseleave', () => { pilihFrameLink.style.transform = 'none'; pilihFrameLink.style.boxShadow = `3px 3px 0 ${BLACK}`; });
  }

  // Frame cards -> open camera modal
  appRoot.querySelectorAll('[data-open-frame]').forEach(btn => {
    const frameId = parseInt(btn.dataset.openFrame, 10);
    const frame = FRAMES.find(f => f.id === frameId);
    const group = GROUPS.find(g => g.id === state.selectedGroup);
    btn.addEventListener('click', () => {
      if (frame && group) openCameraCapture(frame, group);
    });
    btn.addEventListener('mouseenter', () => {
      btn.style.transform = 'translate(-2px,-2px)';
      btn.style.boxShadow = `6px 6px 0 ${BLACK}`;
      const overlay = btn.querySelector('.frame-hover-overlay');
      if (overlay) overlay.style.opacity = '1';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'none';
      btn.style.boxShadow = `4px 4px 0 ${BLACK}`;
      const overlay = btn.querySelector('.frame-hover-overlay');
      if (overlay) overlay.style.opacity = '0';
    });
  });

  // Gallery gdrive link hover
  const gdriveLink = appRoot.querySelector('.gdrive-link');
  if (gdriveLink) {
    gdriveLink.addEventListener('mouseenter', () => { gdriveLink.style.transform = 'translate(2px,2px)'; gdriveLink.style.boxShadow = `3px 3px 0 ${NAVY}`; });
    gdriveLink.addEventListener('mouseleave', () => { gdriveLink.style.transform = 'none'; gdriveLink.style.boxShadow = `5px 5px 0 ${NAVY}`; });
  }

  // Footer links hover
  appRoot.querySelectorAll('.footer-link').forEach(a => {
    a.addEventListener('mouseenter', () => { a.style.color = CREAM; });
    a.addEventListener('mouseleave', () => { a.style.color = MUTED; });
  });
}

// Navbar scroll shadow
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 40;
  if (scrolled !== state.navScrolled) {
    state.navScrolled = scrolled;
    const navRoot = document.getElementById('navbar-root');
    if (navRoot) navRoot.innerHTML = renderNavbar();
    wireNavbarEvents();
  }
});

// Responsive: show mobile toggle button only under 768px via CSS media query injected here
const respStyle = document.createElement('style');
respStyle.textContent = `
  @media (max-width: 767px) {
    [data-mobile-toggle] { display: flex !important; }
  }
`;
document.head.appendChild(respStyle);

// ── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderApp();
});