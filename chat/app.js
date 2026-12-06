const firebaseConfig = {
  apiKey: "AIzaSyAD6nKYuo3JSuwhOTu6a0KwuUwUTnXJN4M",
  authDomain: "zeze-e17c9.firebaseapp.com",
  databaseURL: "https://zeze-e17c9-default-rtdb.firebaseio.com",
  projectId: "zeze-e17c9",
  storageBucket: "zeze-e17c9.firebasestorage.app",
  messagingSenderId: "805887732298",
  appId: "1:805887732298:web:415f644eb3e3aa7a2c54b3",
  measurementId: "G-JW1N8HHTNB"
};

const RANKS = {
  site_owner: { label: "مالك الموقع", groupTitle: "🔱 Site Owner • مالك الموقع", emblem: "🔱", iconLeft: "🔱", level: 9, verified: true, unique: true },
  super_admin: { label: "سوبر إدارة", groupTitle: "Super Admin • سوبر إدارة", emblem: "⚡", iconLeft: "⚡", level: 8, verified: true },
  owner: { label: "أونر", groupTitle: "Owner • الأونر", emblem: "👑", iconLeft: "👑", level: 7, verified: true },
  admin: { label: "أدمن", groupTitle: "Admin • الإدارة", emblem: "🛡️", iconLeft: "🛡️", level: 6, verified: true },
  moderator: { label: "مشرف", groupTitle: "Moderator • المشرفين", emblem: "🔰", iconLeft: "🔰", level: 5, verified: true },
  host: { label: "هوست", groupTitle: "Host • الهوست", emblem: "🎙️", iconLeft: "🎙️", level: 4, verified: true },
  plus: { label: "تاج", groupTitle: "تاج 👑 • VIP", emblem: "👑", iconLeft: "👑", level: 3, verified: true },
  verified: { label: "نجمة", groupTitle: "نجمة ⭐ • الموثقين", emblem: "⭐", iconLeft: "⭐", level: 2, verified: true },
  member: { label: "عضو عادي", groupTitle: "Members • الأعضاء", emblem: "👤", iconLeft: "•", level: 1, verified: false }
};

/* إطارات فخمة واقعية (معدنية وكريستال ومجوهرات وأجنحة فيكتور — 20 إطاراً بارزاً) */
const AVATAR_FRAMES = [
  { id: "none", label: "بدون إطار", mark: "○" },
  { id: "gold-crown", label: "التاج الذهبي", mark: "♛" },
  { id: "pharaoh-gold", label: "الفرعون الذهبي", mark: "𓋹" },
  { id: "imperial-crest", label: "الأجنحة الملكية", mark: "♔" },
  { id: "obsidian-wings", label: "أجنحة السبج", mark: "⚜" },
  { id: "diamond-bezel", label: "الألماس البلاتيني", mark: "❖" },
  { id: "crimson-royale", label: "القرمزي الملكي", mark: "🔱" },
  { id: "imperial-emerald", label: "عرش الزمرد", mark: "❇" },
  { id: "celestial-nebula", label: "سديم المجرة", mark: "✺" },
  { id: "blood-diamond", label: "ألماسة الدم", mark: "♦" },
  { id: "royal-laurel", label: "إكليل الغار", mark: "✾" },
  { id: "neon-platinum", label: "بلاتين نيون", mark: "◎" },
  { id: "inferno-ring", label: "حلقة اللهب", mark: "🔥" },
  { id: "pearl-baroque", label: "لؤلؤ باروك", mark: "✿" },
  { id: "sapphire-orbit", label: "مدار الياقوت", mark: "◈" },
  { id: "emerald-cut", label: "الزمرد المصقول", mark: "✦" },
  { id: "rose-pearl", label: "الذهب الوردي", mark: "✿" },
  { id: "titanium-gold", label: "تيتانيوم وذهب", mark: "⚙" },
  { id: "platinum-halo", label: "هالة البلاتين", mark: "✧" },
  { id: "solar-filigree", label: "الغار الذهبي", mark: "✺" },
  { id: "ruby-velvet", label: "الياقوت المخملي", mark: "◆" }
];

const LEGACY_FRAME_MAP = {
  "crown-royal": "gold-crown",
  "dark-wings": "obsidian-wings",
  "golden-wings": "imperial-crest",
  "dragon-silver": "platinum-halo",
  "crimson-abyss": "crimson-royale",
  "diamond-prism": "diamond-bezel",
  "cyber-neon": "sapphire-orbit",
  "emerald-phoenix": "emerald-cut",
  "rose-sakura": "rose-pearl",
  "galaxy-orbit": "titanium-gold",
  "lightning-storm": "ruby-velvet",
  "gold-spin": "solar-filigree"
};

const OWNER_ENTRANCE_THEMES = {
  abyss: {
    crest: "☠️ 🔱",
    alert: "حضور مالك الموقع زوزو العرب",
    defaultSub: "ترتجف الغرف لهيبة الحضور.. أهلاً بصاحب الموقع"
  },
  thunder: {
    crest: "⚡ 👑",
    alert: "برق السماء — مالك زوزو العرب",
    defaultSub: "تضاء الغرف بنور الصاعقة الملكية"
  },
  dragon: {
    crest: "🐉 🔱",
    alert: "زئير التنين — مالك الموقع حضر",
    defaultSub: "انحنت التيجان احتراماً لحضور المالك"
  },
  sultan: {
    crest: "👑 ✨",
    alert: "موكب السلطان — مالك الموقع",
    defaultSub: "أرقى تحية لحضور مالك زوزو العرب"
  },
  inferno: {
    crest: "🔥 ⚔️",
    alert: "جحيم الفخامة — المالك الأعلى",
    defaultSub: "تشتعل الشاشات ترحيباً بعودة المالك"
  },
  frost: {
    crest: "❄️ 💎",
    alert: "صقيع الملوك — مالك الموقع",
    defaultSub: "هدوء وفخامة.. حضور حصري للمالك"
  },
  imperial_gold: {
    crest: "⚜️ ♛",
    alert: "الذهب الإمبراطوري — مالك الموقع",
    defaultSub: "هيبة الذهب تزين الغرفة بحضور صاحب الموقع"
  },
  diamond_crown: {
    crest: "💎 ♔",
    alert: "تاج الألماس الأزرق — مالك الموقع",
    defaultSub: "بريق ملكي خاص لصاحب زوزو العرب"
  },
  galaxy_eclipse: {
    crest: "🌌 🔱",
    alert: "كسوف المجرة — حضور المالك",
    defaultSub: "تتلألأ النجوم ترحيباً بسيد المنصة"
  },
  emerald_throne: {
    crest: "❇️ 👑",
    alert: "عرش الزمرد — مالك زوزو العرب",
    defaultSub: "وقار وفخامة استثنائية بدخول المالك"
  },
  phantom_royal: {
    crest: "🦅 ⚔️",
    alert: "الشبح الملكي — مالك الموقع",
    defaultSub: "دخل بصمت الملوك وحضوره يملأ المكان"
  },
  obsidian_rose: {
    crest: "🌹 ♛",
    alert: "السبج الملكي — مالك زوزو العرب",
    defaultSub: "أبهى إطلالة لحضور مالك الموقع"
  }
};

/* خلفيات النك الواقعية (معدنية، مخملية، كربون، رخام) */
const NICK_BG_LIST = [
  "nick-bg-obsidian-gold",
  "nick-bg-brushed-gold",
  "nick-bg-platinum-steel",
  "nick-bg-sapphire-glass",
  "nick-bg-crimson-velvet",
  "nick-bg-emerald-silk",
  "nick-bg-rose-quartz",
  "nick-bg-carbon-weave",
  "nick-bg-amber-bronze",
  "nick-bg-midnight-indigo",
  "nick-bg-graphite-silver",
  "nick-bg-teal-marble"
];

/* حركات الاسم الواقعية */
const MOVING_NICK_LIST = [
  "moving-nick-gold-foil",
  "moving-nick-chrome-sheen",
  "moving-nick-sapphire-glint",
  "moving-nick-crimson-ember",
  "moving-nick-emerald-shine",
  "moving-nick-rose-gold",
  "moving-nick-bronze-luxury",
  "moving-nick-indigo-prism"
];

/* خلفيات متحركة حريرية ومعدنية واقعية */
const NICK_GIF_LIST = [
  "nick-gif-gold-foil",
  "nick-gif-liquid-chrome",
  "nick-gif-sapphire-glint",
  "nick-gif-ruby-sheen",
  "nick-gif-emerald-glint",
  "nick-gif-obsidian-pulse",
  "nick-gif-rose-silk",
  "nick-gif-violet-satin"
];

const LEGACY_NICK_BG_MAP = {
  "nick-bg-royal-gold": "nick-bg-obsidian-gold",
  "nick-bg-gold-black": "nick-bg-obsidian-gold",
  "nick-bg-silver-frost": "nick-bg-platinum-steel",
  "nick-bg-blue-plasma": "nick-bg-sapphire-glass",
  "nick-bg-ruby-gloss": "nick-bg-crimson-velvet",
  "nick-bg-pink-gloss": "nick-bg-rose-quartz"
};

const LEGACY_MOVING_NICK_MAP = {
  "moving-nick-royal-shimmer": "moving-nick-gold-foil",
  "moving-nick-crimson-spark": "moving-nick-crimson-ember",
  "moving-nick-chrome-silver": "moving-nick-chrome-sheen",
  "moving-nick-emerald-gold": "moving-nick-emerald-shine"
};

const PRESET_AVATARS = [
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><defs><linearGradient id='g1' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23f59e0b'/><stop offset='100%' stop-color='%2378350f'/></linearGradient></defs><rect width='80' height='80' fill='url(%23g1)'/><path d='M20 52L24 28l11 9 5-13 5 13 11-9 4 24z' fill='%23fef3c7'/></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><defs><linearGradient id='g2' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%230284c7'/><stop offset='100%' stop-color='%231e1b4b'/></linearGradient></defs><rect width='80' height='80' fill='url(%23g2)'/><polygon points='40,14 58,34 40,66 22,34' fill='%23e0f2fe' opacity='0.9'/></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><defs><linearGradient id='g3' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23991b1b'/><stop offset='100%' stop-color='%2309090b'/></linearGradient></defs><rect width='80' height='80' fill='url(%23g3)'/><circle cx='40' cy='40' r='16' fill='none' stroke='%23fbbf24' stroke-width='4'/><circle cx='40' cy='40' r='6' fill='%23fbbf24'/></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><defs><linearGradient id='g4' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23059669'/><stop offset='100%' stop-color='%23022c22'/></linearGradient></defs><rect width='80' height='80' fill='url(%23g4)'/><polygon points='40,16 58,40 40,64 22,40' fill='%23a7f3d0'/></svg>"
];

/* سمايلات 3D واقعية متحركة بلمعة وتظليل مجسّم + كلمات متحركة مدمجة */
function makeAnimatedSmiley(body, animateTag = "", tint = "gold") {
  const palettes = {
    gold: { c0: "%23fffbeb", c1: "%23fde047", c2: "%23eab308", c3: "%23a16207", stroke: "%23854d0e" },
    crimson: { c0: "%23fff1f2", c1: "%23fca5a5", c2: "%23ef4444", c3: "%23991b1b", stroke: "%237f1d1d" },
    blush: { c0: "%23fff7ed", c1: "%23fed7aa", c2: "%23fbbf24", c3: "%23b45309", stroke: "%2392400e" }
  };
  const p = palettes[tint] || palettes.gold;
  const uid = `g_${Math.random().toString(36).slice(2, 7)}`;
  const gloss = `<ellipse cx='15' cy='10.5' rx='8.5' ry='4.2' fill='url(%23${uid}_shine)' opacity='0.88'/><ellipse cx='18' cy='28.5' rx='9' ry='2.2' fill='%23ffffff' opacity='0.18'/>`;
  const sphere = `<circle cx='18' cy='18' r='15.2' fill='url(%23${uid}_face)' stroke='${p.stroke}' stroke-width='1.35'/>${gloss}${body}`;
  const content = animateTag ? `<g>${animateTag}${sphere}</g>` : sphere;
  return `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'><defs><radialGradient id='${uid}_face' cx='32%' cy='26%' r='74%' fx='28%' fy='22%'><stop offset='0%' stop-color='${p.c0}'/><stop offset='28%' stop-color='${p.c1}'/><stop offset='72%' stop-color='${p.c2}'/><stop offset='100%' stop-color='${p.c3}'/></radialGradient><linearGradient id='${uid}_shine' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='%23ffffff' stop-opacity='0.9'/><stop offset='100%' stop-color='%23ffffff' stop-opacity='0'/></linearGradient></defs>${content}</svg>`;
}

const CLASSIC_SMILEYS = {
  "[s:lol]": makeAnimatedSmiley(
    "<path d='M8.5 13 Q12 9.5 15.5 13' fill='none' stroke='%23292524' stroke-width='2.1' stroke-linecap='round'/><path d='M20.5 13 Q24 9.5 27.5 13' fill='none' stroke='%23292524' stroke-width='2.1' stroke-linecap='round'/><ellipse cx='7.5' cy='18' rx='2.4' ry='1.4' fill='%23fb7185' opacity='0.55'/><ellipse cx='28.5' cy='18' rx='2.4' ry='1.4' fill='%23fb7185' opacity='0.55'/><path d='M8.8 18.5 Q18 31.5 27.2 18.5 Z' fill='%23991b1b' stroke='%23450a0a' stroke-width='1.2'/><path d='M10.5 19.2 L25.5 19.2 Q25 21.5 18 21.5 Q11 21.5 10.5 19.2 Z' fill='%23ffffff'/><path d='M12.5 25.2 Q18 28.5 23.5 25.2 Q20.5 23.2 18 24.4 Q15.5 23.2 12.5 25.2 Z' fill='%23fb7185'/>",
    "<animateTransform attributeName='transform' type='translate' values='0 0;0 -2;0 0;0 -1.2;0 0' dur='0.7s' repeatCount='indefinite'/>"
  ),
  "[s:cool]": makeAnimatedSmiley(
    "<rect x='4.5' y='10' width='12' height='7' rx='2.5' fill='%230f172a' stroke='%23475569' stroke-width='0.9'/><rect x='19.5' y='10' width='12' height='7' rx='2.5' fill='%230f172a' stroke='%23475569' stroke-width='0.9'/><line x1='16.5' y1='13' x2='19.5' y2='13' stroke='%230f172a' stroke-width='2.2'/><line x1='6.5' y1='15.5' x2='11.5' y2='11' stroke='%23ffffff' stroke-width='1.6' stroke-linecap='round' opacity='0.85'><animate attributeName='opacity' values='0.25;0.95;0.25' dur='1.4s' repeatCount='indefinite'/></line><line x1='21.5' y1='15.5' x2='26.5' y2='11' stroke='%23ffffff' stroke-width='1.6' stroke-linecap='round' opacity='0.85'><animate attributeName='opacity' values='0.25;0.95;0.25' dur='1.4s' repeatCount='indefinite'/></line><path d='M12 22.5 Q18.5 27.5 25.5 21' fill='none' stroke='%23292524' stroke-width='2.1' stroke-linecap='round'/>",
    "<animateTransform attributeName='transform' type='rotate' values='-3 18 18;3 18 18;-3 18 18' dur='1.8s' repeatCount='indefinite'/>"
  ),
  "[s:love]": makeAnimatedSmiley(
    "<path d='M12 16.5 C8.5 13 7.5 9.5 10.2 8.5 C11.7 8 12 9.8 12 9.8 C12 9.8 12.3 8 13.8 8.5 C16.5 9.5 15.5 13 12 16.5 Z' fill='%23e11d48' stroke='%23881337' stroke-width='0.7'><animateTransform attributeName='transform' type='scale' values='1;1.14;1' additive='sum' dur='0.75s' repeatCount='indefinite'/></path><path d='M24 16.5 C20.5 13 19.5 9.5 22.2 8.5 C23.7 8 24 9.8 24 9.8 C24 9.8 24.3 8 25.8 8.5 C28.5 9.5 27.5 13 24 16.5 Z' fill='%23e11d48' stroke='%23881337' stroke-width='0.7'><animateTransform attributeName='transform' type='scale' values='1;1.14;1' additive='sum' dur='0.75s' repeatCount='indefinite'/></path><ellipse cx='8' cy='19' rx='2.6' ry='1.5' fill='%23fb7185' opacity='0.55'/><ellipse cx='28' cy='19' rx='2.6' ry='1.5' fill='%23fb7185' opacity='0.55'/><path d='M11 22.2 Q18 28.5 25 22.2' fill='none' stroke='%23292524' stroke-width='2.1' stroke-linecap='round'/>",
    "<animateTransform attributeName='transform' type='translate' values='0 0;0 -1.5;0 0' dur='0.95s' repeatCount='indefinite'/>"
  ),
  "[s:wink]": makeAnimatedSmiley(
    "<ellipse cx='11.8' cy='14' rx='2.3' ry='3' fill='%231e293b'/><circle cx='11.1' cy='12.8' r='0.95' fill='%23ffffff'/><path d='M20.5 14.5 Q24 11 27.5 14.5' fill='none' stroke='%231e293b' stroke-width='2.2' stroke-linecap='round'><animate attributeName='d' values='M20.5 14.5 Q24 11 27.5 14.5;M20.5 14.8 Q24 15.2 27.5 14.8;M20.5 14.5 Q24 11 27.5 14.5' dur='1.3s' repeatCount='indefinite'/></path><ellipse cx='27.5' cy='18.5' rx='2.3' ry='1.3' fill='%23fb7185' opacity='0.5'/><path d='M11 22 Q18 28 25.5 21.5' fill='none' stroke='%231e293b' stroke-width='2.1' stroke-linecap='round'/>",
    "<animateTransform attributeName='transform' type='rotate' values='0 18 18;4 18 18;0 18 18' dur='1.5s' repeatCount='indefinite'/>"
  ),
  "[s:kiss]": makeAnimatedSmiley(
    "<ellipse cx='11.8' cy='14' rx='2.2' ry='2.8' fill='%231e293b'/><circle cx='11.2' cy='12.9' r='0.9' fill='%23ffffff'/><path d='M20.5 14 Q24 11 27.5 14' fill='none' stroke='%231e293b' stroke-width='2.1' stroke-linecap='round'/><ellipse cx='8' cy='18.5' rx='2.4' ry='1.4' fill='%23fb7185' opacity='0.55'/><path d='M15.5 21 Q20 22.8 16 24.5 Q20 26 15.5 27.2' fill='none' stroke='%231e293b' stroke-width='2' stroke-linecap='round'/><path d='M28 23.5 C25.5 21 24.5 18.5 26.5 17.8 C27.5 17.4 28 18.5 28 18.5 C28 18.5 28.5 17.4 29.5 17.8 C31.5 18.5 30.5 21 28 23.5 Z' fill='%23e11d48'><animateTransform attributeName='transform' type='translate' values='0 0;4 -4;0 0' dur='1.1s' repeatCount='indefinite'/><animate attributeName='opacity' values='1;0.35;1' dur='1.1s' repeatCount='indefinite'/></path>"
  ),
  "[s:sad]": makeAnimatedSmiley(
    "<path d='M8.5 11.5 L14.5 9.5' stroke='%2357534e' stroke-width='1.8' stroke-linecap='round'/><path d='M27.5 11.5 L21.5 9.5' stroke='%2357534e' stroke-width='1.8' stroke-linecap='round'/><ellipse cx='12' cy='15' rx='2.2' ry='2.7' fill='%231e293b'/><circle cx='11.3' cy='14' r='0.9' fill='%23ffffff'/><ellipse cx='24' cy='15' rx='2.2' ry='2.7' fill='%231e293b'/><circle cx='23.3' cy='14' r='0.9' fill='%23ffffff'/><path d='M11.5 25.5 Q18 20.5 24.5 25.5' fill='none' stroke='%231e293b' stroke-width='2.1' stroke-linecap='round'/><path d='M26.2 17.5 C24.5 20.2 24.5 22.8 26.2 22.8 C27.9 22.8 27.9 20.2 26.2 17.5 Z' fill='%2338bdf8' stroke='%230284c7' stroke-width='0.6'><animateTransform attributeName='transform' type='translate' values='0 0;0 6;0 0' dur='1.4s' repeatCount='indefinite'/><animate attributeName='opacity' values='1;0.15;1' dur='1.4s' repeatCount='indefinite'/></path>"
  ),
  "[s:angry]": makeAnimatedSmiley(
    "<path d='M8 10.5 L15.5 14.2' stroke='%23450a0a' stroke-width='2.4' stroke-linecap='round'/><path d='M28 10.5 L20.5 14.2' stroke='%23450a0a' stroke-width='2.4' stroke-linecap='round'/><ellipse cx='12' cy='16.5' rx='2.2' ry='2.6' fill='%23450a0a'/><circle cx='11.4' cy='15.5' r='0.85' fill='%23ffffff'/><ellipse cx='24' cy='16.5' rx='2.2' ry='2.6' fill='%23450a0a'/><circle cx='23.4' cy='15.5' r='0.85' fill='%23ffffff'/><path d='M11.5 25.5 Q18 20.5 24.5 25.5' fill='none' stroke='%23450a0a' stroke-width='2.3' stroke-linecap='round'/>",
    "<animateTransform attributeName='transform' type='translate' values='-0.8 0;0.8 0;-0.8 0' dur='0.28s' repeatCount='indefinite'/>",
    "crimson"
  ),
  "[s:think]": makeAnimatedSmiley(
    "<path d='M8.5 10.2 Q12 8.2 15 10.2' fill='none' stroke='%23292524' stroke-width='1.8' stroke-linecap='round'/><path d='M21 11.5 L27 11.5' fill='none' stroke='%23292524' stroke-width='1.8' stroke-linecap='round'/><ellipse cx='12' cy='14.2' rx='2.1' ry='2.6' fill='%231e293b'><animate attributeName='cx' values='12;13.2;10.8;12' dur='2.4s' repeatCount='indefinite'/></ellipse><circle cx='11.4' cy='13.2' r='0.85' fill='%23ffffff'/><ellipse cx='24' cy='14.2' rx='2.1' ry='2.6' fill='%231e293b'><animate attributeName='cx' values='24;25.2;22.8;24' dur='2.4s' repeatCount='indefinite'/></ellipse><circle cx='23.4' cy='13.2' r='0.85' fill='%23ffffff'/><path d='M13 22.5 L22.5 21.2' stroke='%231e293b' stroke-width='2.1' stroke-linecap='round'/><path d='M8 25 C8 22.5 13.5 22.5 15 24.5 L14 29.5 L8.5 29.5 Z' fill='%23b45309' stroke='%2378350f' stroke-width='0.9'/>",
    "<animateTransform attributeName='transform' type='rotate' values='-4 18 18;4 18 18;-4 18 18' dur='2.6s' repeatCount='indefinite'/>"
  ),
  "[s:shy]": makeAnimatedSmiley(
    "<ellipse cx='12' cy='14.5' rx='2.2' ry='2.8' fill='%231e293b'/><circle cx='11.3' cy='13.4' r='0.95' fill='%23ffffff'/><ellipse cx='24' cy='14.5' rx='2.2' ry='2.8' fill='%231e293b'/><circle cx='23.3' cy='13.4' r='0.95' fill='%23ffffff'/><ellipse cx='8.5' cy='19.2' rx='3.4' ry='2' fill='%23f43f5e' opacity='0.55'><animate attributeName='opacity' values='0.35;0.78;0.35' dur='1.3s' repeatCount='indefinite'/></ellipse><ellipse cx='27.5' cy='19.2' rx='3.4' ry='2' fill='%23f43f5e' opacity='0.55'><animate attributeName='opacity' values='0.35;0.78;0.35' dur='1.3s' repeatCount='indefinite'/></ellipse><path d='M13.5 22.5 Q18 26 22.5 22.5' fill='none' stroke='%231e293b' stroke-width='2' stroke-linecap='round'/>",
    "",
    "blush"
  ),
  "[s:shock]": makeAnimatedSmiley(
    "<ellipse cx='11.8' cy='13.5' rx='2.8' ry='3.5' fill='%23ffffff' stroke='%231e293b' stroke-width='1.1'/><circle cx='11.8' cy='13.5' r='1.4' fill='%230f172a'/><ellipse cx='24.2' cy='13.5' rx='2.8' ry='3.5' fill='%23ffffff' stroke='%231e293b' stroke-width='1.1'/><circle cx='24.2' cy='13.5' r='1.4' fill='%230f172a'/><ellipse cx='18' cy='24.5' rx='3.8' ry='4.6' fill='%237f1d1d' stroke='%231e293b' stroke-width='1.2'><animate attributeName='ry' values='3.5;5;3.5' dur='0.8s' repeatCount='indefinite'/></ellipse>",
    "<animateTransform attributeName='transform' type='translate' values='0 0;0 -1.5;0 0' dur='0.8s' repeatCount='indefinite'/>"
  ),
  "[s:coffee]": makeAnimatedSmiley(
    "<ellipse cx='12' cy='13.8' rx='2' ry='2.5' fill='%231e293b'/><circle cx='11.4' cy='12.9' r='0.8' fill='%23ffffff'/><ellipse cx='24' cy='13.8' rx='2' ry='2.5' fill='%231e293b'/><circle cx='23.4' cy='12.9' r='0.8' fill='%23ffffff'/><path d='M11 20.5 Q17.5 25 22.5 20.5' fill='none' stroke='%231e293b' stroke-width='2' stroke-linecap='round'/><rect x='22.5' y='21' width='10' height='9.5' rx='2.2' fill='%2378350f' stroke='%23451a03' stroke-width='1'/><path d='M32.5 23 C35 23 35 28 32.5 28' fill='none' stroke='%2378350f' stroke-width='1.6'/><path d='M25.5 19 Q27 15.5 25.5 12' fill='none' stroke='%23e2e8f0' stroke-width='1.6' stroke-linecap='round'><animate attributeName='opacity' values='0.2;0.95;0.2' dur='1.5s' repeatCount='indefinite'/></path><path d='M29 19 Q30.5 15.5 29 12' fill='none' stroke='%23e2e8f0' stroke-width='1.6' stroke-linecap='round'><animate attributeName='opacity' values='0.95;0.2;0.95' dur='1.5s' repeatCount='indefinite'/></path>"
  ),
  "[s:crown]": makeAnimatedSmiley(
    "<polygon points='8.5,11 12.5,3.5 18,9.5 23.5,3.5 27.5,11' fill='%23f59e0b' stroke='%2378350f' stroke-width='1.4' stroke-linejoin='round'/><circle cx='18' cy='9.2' r='1.3' fill='%23ef4444'/><ellipse cx='12' cy='16.5' rx='2.1' ry='2.6' fill='%231e293b'/><circle cx='11.4' cy='15.5' r='0.85' fill='%23ffffff'/><ellipse cx='24' cy='16.5' rx='2.1' ry='2.6' fill='%231e293b'/><circle cx='23.4' cy='15.5' r='0.85' fill='%23ffffff'/><path d='M12 23.2 Q18 28.2 24 23.2' fill='none' stroke='%231e293b' stroke-width='2.1' stroke-linecap='round'/>",
    "<animateTransform attributeName='transform' type='translate' values='0 0;0 -2;0 0' dur='1.2s' repeatCount='indefinite'/>"
  ),
  "[s:devil]": makeAnimatedSmiley(
    "<polygon points='8,9.5 11.5,2 14.5,10' fill='%23991b1b' stroke='%23450a0a' stroke-width='1'/><polygon points='28,9.5 24.5,2 21.5,10' fill='%23991b1b' stroke='%23450a0a' stroke-width='1'/><ellipse cx='12' cy='15.5' rx='2.2' ry='2.6' fill='%23450a0a'/><circle cx='11.4' cy='14.6' r='0.85' fill='%23fecaca'/><ellipse cx='24' cy='15.5' rx='2.2' ry='2.6' fill='%23450a0a'/><circle cx='23.4' cy='14.6' r='0.85' fill='%23fecaca'/><path d='M11 23 Q18 28.5 25 23' fill='none' stroke='%23450a0a' stroke-width='2.1' stroke-linecap='round'/>",
    "<animateTransform attributeName='transform' type='rotate' values='-3.5 18 18;3.5 18 18;-3.5 18 18' dur='1s' repeatCount='indefinite'/>",
    "crimson"
  ),
  "[s:mafia]": makeAnimatedSmiley(
    "<ellipse cx='18' cy='8.2' rx='14.5' ry='3' fill='%230f172a' stroke='%23334155' stroke-width='0.9'/><rect x='10.5' y='2' width='15' height='6.5' rx='1.5' fill='%231e293b'/><ellipse cx='12' cy='15.5' rx='2.1' ry='2.5' fill='%230f172a'/><circle cx='11.4' cy='14.6' r='0.8' fill='%23ffffff'/><ellipse cx='24' cy='15.5' rx='2.1' ry='2.5' fill='%230f172a'/><circle cx='23.4' cy='14.6' r='0.8' fill='%23ffffff'/><line x1='14.5' y1='23.5' x2='27.5' y2='21' stroke='%2378350f' stroke-width='2.6' stroke-linecap='round'/><circle cx='28.2' cy='20.8' r='1.8' fill='%23ef4444'><animate attributeName='opacity' values='0.35;1;0.35' dur='0.9s' repeatCount='indefinite'/></circle>",
    "<animateTransform attributeName='transform' type='rotate' values='0 18 18;-3.5 18 18;0 18 18' dur='1.8s' repeatCount='indefinite'/>"
  ),
  "[s:music]": makeAnimatedSmiley(
    "<ellipse cx='12' cy='14.5' rx='2.1' ry='2.7' fill='%231e293b'/><circle cx='11.4' cy='13.4' r='0.9' fill='%23ffffff'/><ellipse cx='24' cy='14.5' rx='2.1' ry='2.7' fill='%231e293b'/><circle cx='23.4' cy='13.4' r='0.9' fill='%23ffffff'/><path d='M12 22.5 Q18 27.5 24 22.5' fill='none' stroke='%231e293b' stroke-width='2.1' stroke-linecap='round'/><text x='25.5' y='12' font-size='11.5' font-weight='bold' fill='%230284c7'>♪<animateTransform attributeName='transform' type='translate' values='0 0;2 -4;0 0' dur='1s' repeatCount='indefinite'/></text>",
    "<animateTransform attributeName='transform' type='translate' values='0 0;0 -2;0 0' dur='0.8s' repeatCount='indefinite'/>"
  ),
  "[s:sleep]": makeAnimatedSmiley(
    "<path d='M9.5 15.2 Q12.5 17 15.5 15.2' fill='none' stroke='%231e293b' stroke-width='2' stroke-linecap='round'/><path d='M20.5 15.2 Q23.5 17 26.5 15.2' fill='none' stroke='%231e293b' stroke-width='2' stroke-linecap='round'/><ellipse cx='18' cy='23' rx='2.5' ry='2.8' fill='%2378350f'><animate attributeName='ry' values='2;3.3;2' dur='1.7s' repeatCount='indefinite'/></ellipse><text x='25' y='11.5' font-size='9.5' font-weight='bold' fill='%230284c7'>Z<animateTransform attributeName='transform' type='translate' values='0 0;2.5 -4;0 0' dur='1.7s' repeatCount='indefinite'/></text>"
  )
};

/* كلمات متحركة مدمجة مع قائمة السمايلات */
const ANIMATED_WORDS = {
  "[w:salam]": { text: "السلام عليكم", style: "gold" },
  "[w:walaikum]": { text: "وعليكم السلام", style: "emerald" },
  "[w:sabah]": { text: "صباح الخير ☀️", style: "sapphire" },
  "[w:masaa]": { text: "مساء النور 🌙", style: "royal" },
  "[w:loveyou]": { text: "Love You ♥", style: "rose" },
  "[w:welcome]": { text: "Welcome ✦", style: "gold" },
  "[w:ahlan]": { text: "أهلاً وسهلاً", style: "emerald" },
  "[w:mashaallah]": { text: "ما شاء الله ✨", style: "royal" },
  "[w:yesed]": { text: "يسعد مساكم", style: "sapphire" },
  "[w:mnawren]": { text: "منورين المكان", style: "crimson" },
  "[w:fdetak]": { text: "فديتك ♥", style: "rose" },
  "[w:kafu]": { text: "كفو والله 👑", style: "gold" }
};

const EMOJI_CATEGORIES = {
  smileys: {
    tokens: Object.keys(CLASSIC_SMILEYS),
    wordTokens: ["[w:salam]", "[w:walaikum]", "[w:sabah]", "[w:loveyou]"],
    emojis: ["😂", "😍", "😘", "😎", "😭", "😡", "😜", "😇", "🤔", "😴", "🤗", "🥳", "🥺", "🥰", "🤩", "😈"]
  },
  words: {
    tokens: [],
    wordTokens: Object.keys(ANIMATED_WORDS),
    emojis: []
  },
  love: {
    tokens: ["[s:love]", "[s:kiss]", "[s:shy]"],
    wordTokens: ["[w:loveyou]", "[w:fdetak]"],
    emojis: ["❤️", "💖", "💘", "💝", "💕", "💓", "❤️‍🔥", "🌹", "🌷", "💐", "💍", "💋", "🫶", "🦋"]
  },
  fun: {
    tokens: ["[s:lol]", "[s:crown]", "[s:music]"],
    wordTokens: ["[w:welcome]", "[w:kafu]"],
    emojis: ["🎉", "🎊", "🔥", "⚡", "✨", "💎", "👑", "🏆", "🎯", "🎵", "🎶", "👏", "🙌", "💯", "🤝"]
  },
  flags: {
    tokens: [],
    wordTokens: [],
    emojis: ["🇸🇦", "🇮🇶", "🇦🇪", "🇰🇼", "🇶🇦", "🇪🇬", "🇯🇴", "🇸🇾", "🇱🇧", "🇵🇸", "🇲🇦", "🇩🇿", "🇹🇳", "🇾🇪", "🇴🇲", "🇧🇭"]
  }
};

const PALETTE_COLORS = [
  "#0f172a", "#4f46e5", "#ef4444", "#ea580c", "#ca8a04", "#65a30d",
  "#475569", "#059669", "#991b1b", "#0891b2", "#0284c7", "#7c3aed",
  "#dc2626", "#2563eb", "#047857", "#1e3a8a", "#0d9488", "#9333ea",
  "#38bdf8", "#f43f5e", "#f59e0b", "#10b981", "#ec4899", "#334155"
];

const PERMISSION_LABELS = {
  announce: "إرسال إعلان للشات",
  editRanks: "تعديل وسحب رتب الأعضاء",
  mute: "كتم وفك كتم الأعضاء",
  kick: "طرد الأعضاء",
  ban: "حجب صارم (IP + جهاز + اسم)",
  rooms: "إدارة وإنشاء وقفل الغرف",
  grantNickPerks: "منح وسحب اللينك (الاستوديو)",
  changePasswords: "تغيير كلمات سر الأعضاء"
};

const DEFAULT_ROOMS = [
  { id: "general", name: "العام", topic: "أهلاً بكم في شات زوزو العرب — الغرفة العامة", online: 1, unread: 0, locked: false }
];

const DEFAULT_ADDONS = [
  { id: "fontChanger", name: "font changer", desc: "أداة تغيير الخط وألوان الرسائل", icon: "🎨", enabled: true },
  { id: "giftNotify", name: "gift notify", desc: "إشعارات الهدايا والألماس الفورية", icon: "🎁", enabled: true },
  { id: "nameColor", name: "name-color", desc: "تلوين الأسماء وخلفيات النك الفاخرة", icon: "👑", enabled: true },
  { id: "sakratLogin", name: "sakratlogin", desc: "بوابة الدخول السريع والأنيق", icon: "🔑", enabled: true },
  { id: "sakratRoom", name: "sakratroom", desc: "زخرفة بطاقات الغرف والمعلومات", icon: "🏠", enabled: true },
  { id: "styleDirection", name: "style direction", desc: "توجيه الواجهة العربية RTL", icon: "🧭", enabled: true },
  { id: "voiceRooms", name: "voice rooms", desc: "مشغل الراديو والموسيقى في الغرف", icon: "🎙️", enabled: true }
];

const DEFAULT_STORE_PRICES = {
  verify: 80,
  room: 60,
  glow: 35,
  link: 45,
  framesPack: 55,
  starRank: 120,
  crownRank: 220
};

const DURATION_OPTIONS_TIMED = [
  { id: "1m", ms: 60 * 1000, label: "1 دقيقة" },
  { id: "3m", ms: 3 * 60 * 1000, label: "3 دقائق" },
  { id: "5m", ms: 5 * 60 * 1000, label: "5 دقائق" },
  { id: "10m", ms: 10 * 60 * 1000, label: "10 دقائق" },
  { id: "1h", ms: 60 * 60 * 1000, label: "1 ساعة" },
  { id: "2h", ms: 2 * 60 * 60 * 1000, label: "2 ساعتان" },
  { id: "3h", ms: 3 * 60 * 60 * 1000, label: "3 ساعات" },
  { id: "5h", ms: 5 * 60 * 60 * 1000, label: "5 ساعات" },
  { id: "24h", ms: 24 * 60 * 60 * 1000, label: "يوم كامل (24 ساعة)" },
  { id: "perm", ms: 0, label: "دائم" }
];

const DURATION_OPTIONS_MUTE = [
  { id: "5m", ms: 5 * 60 * 1000, label: "5 دقائق" },
  { id: "perm", ms: 0, label: "دائم" }
];

const ADMIN_SECTION_TITLES = {
  dashboard: "لوحة التحكم",
  "sys-general": "إعدادات النظام / العامة",
  "sys-registration": "إعدادات النظام / التسجيل",
  "sys-display": "إعدادات النظام / العرض",
  "sys-security": "إعدادات النظام / الأمان",
  "sys-ai": "إعدادات النظام / المساعد التلقائي",
  "sys-chat": "إعدادات النظام / الدردشة",
  "sys-database": "إعدادات النظام / قاعدة البيانات",
  "sys-delay": "إعدادات النظام / التأخير",
  "sys-cache": "إعدادات النظام / التخزين المؤقت",
  members: "إدارة الأعضاء والرتب",
  perms: "الأذونات والصلاحيات",
  store: "أسعار المتجر والألماس",
  modules: "إدارة الوحدات",
  actions: "إدارة الإجراء (الكتم والطرد)",
  ipban: "إدارة حظر IP والأسماء",
  rooms: "إدارة الغرف",
  contacts: "إدارة الإتصالات والإعلانات",
  addons: "إدارة الأضافات",
  "profile-style": "نمط الملف الشخصي",
  logs: "سجلات النظام",
  tools: "ادوات النظام",
  filters: "إدارة التصفيات",
  music: "مشغلات الموسيقى",
  dj: "نظام Dj",
  pages: "الصفحات",
  phantom: "الزوار الوهميين"
};

/* =====================================================================
   تخزين صارم متعدد الطبقات لبصمة الجهاز + IP + الحظر
   ===================================================================== */
function readCookie(name) {
  try {
    const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : "";
  } catch {
    return "";
  }
}

function writeCookie(name, value) {
  try {
    document.cookie = `${name}=${encodeURIComponent(value)}; max-age=315360000; path=/; SameSite=Lax`;
  } catch { /* ignore */ }
}

function removeCookie(name) {
  try {
    document.cookie = `${name}=; max-age=0; path=/; SameSite=Lax`;
  } catch { /* ignore */ }
}

function idbPut(key, val) {
  try {
    const req = indexedDB.open("nabd_vault", 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
    };
    req.onsuccess = () => {
      const tx = req.result.transaction("kv", "readwrite");
      tx.objectStore("kv").put(val, key);
    };
  } catch { /* ignore */ }
}

function idbGet(key) {
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open("nabd_vault", 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
      };
      req.onsuccess = () => {
        const tx = req.result.transaction("kv", "readonly");
        const getReq = tx.objectStore("kv").get(key);
        getReq.onsuccess = () => resolve(getReq.result || "");
        getReq.onerror = () => resolve("");
      };
      req.onerror = () => resolve("");
    } catch {
      resolve("");
    }
  });
}

function getPersistentValue(key, generator) {
  let val = "";
  try { val = localStorage.getItem(key) || ""; } catch { /* ignore */ }
  if (!val) val = readCookie(key);
  if (!val) val = generator();
  try { localStorage.setItem(key, val); } catch { /* ignore */ }
  writeCookie(key, val);
  idbPut(key, val);
  return val;
}

function getSessionUid() {
  try {
    let id = sessionStorage.getItem("nabd_session_uid");
    if (!id) {
      id = `u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
      sessionStorage.setItem("nabd_session_uid", id);
    }
    return id;
  } catch {
    return `u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }
}

const DEVICE_FP = getPersistentValue(
  "nabd_device_fp",
  () => `fp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`
);

const DEVICE_IP = getPersistentValue(
  "nabd_device_ip",
  () => `46.185.${20 + Math.floor(Math.random() * 200)}.${10 + Math.floor(Math.random() * 230)}`
);

const SESSION_STORAGE_KEY = "zozo_session_v2";
const LOGIN_GUARD_KEY = "zozo_login_guard_v1";
const ACCOUNTS_CACHE_KEY = "zozo_accounts_cache_v1";
const SESSION_TIMEOUT_MS = 10 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 10;
const LOGIN_LOCKOUT_MS = 2 * 60 * 1000;

const DEFAULT_SITE_OWNER = {
  accountId: "acc_site_owner",
  name: "عاشقتك",
  email: "",
  pass: "ooooommmmm",
  rank: "site_owner",
  gender: "أنثى",
  bio: "صاحب ومالك شات زوزو العرب الرسمي"
};

function readAccountsCache() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch { /* ignore */ }
  return [{ ...DEFAULT_SITE_OWNER }];
}

function saveAccountsCache(list) {
  try {
    localStorage.setItem(ACCOUNTS_CACHE_KEY, JSON.stringify(list));
  } catch { /* ignore */ }
}

function getOrCreateSessionUid() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.uid && Date.now() - (parsed.lastActiveAt || 0) < SESSION_TIMEOUT_MS) {
        sessionStorage.setItem("nabd_session_uid", parsed.uid);
        return parsed.uid;
      }
    }
  } catch { /* ignore */ }
  return getSessionUid();
}

const SESSION_UID = getOrCreateSessionUid();

function saveLocalBanLock(entry) {
  const json = JSON.stringify(entry);
  try { localStorage.setItem("nabd_strict_ban", json); } catch { /* ignore */ }
  writeCookie("nabd_strict_ban", json);
  idbPut("nabd_strict_ban", json);
}

function readLocalBanLock() {
  let raw = "";
  try { raw = localStorage.getItem("nabd_strict_ban") || ""; } catch { /* ignore */ }
  if (!raw) raw = readCookie("nabd_strict_ban");
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

function clearLocalBanLock() {
  try { localStorage.removeItem("nabd_strict_ban"); } catch { /* ignore */ }
  removeCookie("nabd_strict_ban");
  idbPut("nabd_strict_ban", "");
}

const state = {
  isLoggedIn: false,
  activeRoomId: "general",
  activeDmUid: null,
  actionTargetUid: null,
  allowGuests: true,
  slowMode: false,
  blockLinks: false,
  allowPublicMedia: true,
  maintenanceMode: false,
  maintenanceMessage: "نقوم حالياً بتحديث وتحسين خوادم شات زوزو العرب، سنعود للعمل بعد قليل.",
  lastSentAt: 0,
  searchTerm: "",
  replyTo: null,
  isAtBottom: true,
  emojiCategory: "smileys",
  colorEditMode: "text",
  inboxTab: "incoming",
  radioPlaying: false,
  badWords: ["كلمة_ممنوعة"],
  adminLogs: ["تم تشغيل شات زوزو العرب وتفعيل نظام الحماية والرتب"],
  ownerEntranceConfig: {
    theme: "abyss",
    enabled: true,
    message: "ترتجف الغرف لهيبة الحضور.. أهلاً بمالك زوزو العرب"
  },
  notifications: [],
  unreadNotifications: 0,
  dmRequestsCount: 0,
  rolePermissions: {
    site_owner: {
      label: "مالك الموقع (أعلى رتبة محصّنة)",
      immutable: true,
      locked: true,
      perms: { announce: true, editRanks: true, mute: true, kick: true, ban: true, rooms: true, grantNickPerks: true, changePasswords: true }
    },
    super_admin: {
      label: "سوبر إدارة (يمكن قفل مميزاته من المالك)",
      immutable: false,
      locked: false,
      perms: { announce: true, editRanks: true, mute: true, kick: true, ban: true, rooms: true, grantNickPerks: true, changePasswords: true }
    },
    owner: {
      label: "أونر (Owner)",
      immutable: false,
      locked: false,
      perms: { announce: true, editRanks: true, mute: true, kick: true, ban: true, rooms: true, grantNickPerks: true, changePasswords: false }
    },
    admin: {
      label: "أدمن (كتم / طرد / حجب / سحب هوست ولينك)",
      immutable: false,
      locked: false,
      perms: { announce: false, editRanks: true, mute: true, kick: true, ban: true, rooms: false, grantNickPerks: true, changePasswords: false }
    },
    moderator: {
      label: "مشرف (Moderator)",
      immutable: false,
      locked: false,
      perms: { announce: false, editRanks: false, mute: true, kick: true, ban: false, rooms: false, grantNickPerks: true, changePasswords: false }
    }
  },
  nickDraft: { nickBg: "", movingNick: "", nickGif: "", avatarAnim: "none" },
  registeredAccounts: readAccountsCache(),
  accountsLoadedFromFirebase: false,
  pendingBanAction: null,
  pendingPassAccountId: null,
  pendingStealthLogin: null,
  pendingDiamondsTarget: null,
  activeMentionTarget: null,
  lastDiamondsSyncTs: 0,
  activeAdminSec: "dashboard",
  activeRegSubTab: "general",
  storePrices: { ...DEFAULT_STORE_PRICES },
  siteSettings: {
    siteName: "شات زوزو العرب",
    slogan: "أرقى تجمع للدردشة العربية الفورية",
    allowRegistration: true,
    minPassLen: 4,
    maxGuestsPerIpDay: 5,
    floodMs: 1600,
    maxLoginAttempts: 10,
    allowYoutube: true,
    allowDmVoice: true,
    sessionTimeoutMin: 10,
    announceDurationMs: 8000,
    defaultProfileMode: "enhanced",
    enableProfileVisitors: true,
    enableAvatarGlow: true,
    enableRadio: true,
    radioStation: "chill",
    enableDjSystem: true,
    phantomCount: 0,
    rulesPage: "1. الاحترام المتبادل بين جميع الأعضاء والزوار.\n2. يمنع نشر الروابط أو الإعلانات المزعجة.\n3. الالتزام بتعليمات مالك الموقع والإدارة.",
    aboutPage: "شات زوزو العرب — منصة دردشة عربية متطورة بتقنية البث المباشر الفوري."
  },
  displaySettings: {
    logStyle: "bicolor",
    rankBorders: true,
    geoFlag: true,
    joinAlerts: true
  },
  modules: {
    profileLikes: true,
    chatRooms: true,
    geoLocation: true,
    cookies: true
  },
  addons: {
    fontChanger: true,
    giftNotify: true,
    nameColor: true,
    sakratLogin: true,
    sakratRoom: true,
    styleDirection: true,
    voiceRooms: true
  },
  aiBotSettings: {
    welcomeBot: true,
    autoMod: true
  },
  chatPrefs: (() => {
    try {
      const saved = JSON.parse(localStorage.getItem("zozo_chat_prefs_v1") || "{}");
      return {
        sounds: saved.sounds !== false,
        showJoinAlerts: saved.showJoinAlerts !== false,
        allowDmRequests: saved.allowDmRequests !== false
      };
    } catch {
      return { sounds: true, showJoinAlerts: true, allowDmRequests: true };
    }
  })(),
  profileLikes: {},
  profileVisitors: {},
  supportContacts: [],
  currentUser: {
    uid: SESSION_UID,
    accountId: "",
    deviceFp: DEVICE_FP,
    ip: DEVICE_IP,
    name: "مستخدم",
    age: "",
    bio: "",
    avatarUrl: "",
    color: "#0284c7",
    msgColor: "#0f172a",
    msgBgColor: "",
    msgWeight: "normal",
    msgBold: false,
    msgItalic: false,
    ringColor: "#0ea5e9",
    nickBg: "",
    movingNick: "",
    nickGif: "",
    rank: "member",
    isRegistered: false,
    nickPerksGranted: false,
    framesUnlocked: false,
    blueVerified: false,
    avatarAnim: "none",
    font: "'Cairo', sans-serif",
    publicMsgCount: 0,
    xp: 0,
    level: 1,
    diamonds: 0,
    presenceStatus: "online",
    stealth: false,
    dmLocked: false,
    profileStyle: "enhanced",
    isDj: false,
    friends: [],
    blockedUids: [],
    muted: false,
    mutedUntil: 0,
    muteLabel: "",
    busy: false
  },
  rooms: DEFAULT_ROOMS.map((r) => ({ ...r })),
  remoteOnlineUsers: [],
  members: [],
  dmThreads: {},
  dmUnreadTotal: 0,
  seenDmIds: new Set(),
  seenPromoIds: new Set(),
  seenGlobalNotifyIds: new Set(),
  bannedIps: [],
  bannedNames: [],
  bannedDevices: [],
  kickedRecords: [],
  messagesByRoom: {
    general: []
  }
};

const rtdb = {
  ready: false,
  connected: false,
  db: null,
  api: null,
  roomSubs: new Set(),
  initialRoomLoaded: new Set(),
  seenRoomMsgIds: new Set(),
  initialDmLoaded: false,
  initialPromosLoaded: false,
  initialNotifyLoaded: false,
  dmTypingMap: {},
  dmTypingTimer: null,
  lastEntranceTs: 0,
  lastAnnounceTs: 0,
  entranceTimer: null,
  announceTimer: null
};

const dmVoiceState = {
  recording: false,
  recorder: null,
  chunks: [],
  startedAt: 0
};

let radioAudioCtx = null;
let radioInterval = null;

const el = {
  landingScreen: document.getElementById("landingScreen"),
  landingOnlineCount: document.getElementById("landingOnlineCount"),
  appShell: document.getElementById("appShell"),
  connectionStatusText: document.getElementById("connectionStatusText"),
  globalUsersCount: document.getElementById("globalUsersCount"),
  openLoginModalBtn: document.getElementById("openLoginModalBtn"),
  openGuestModalBtn: document.getElementById("openGuestModalBtn"),
  openRegisterModalBtn: document.getElementById("openRegisterModalBtn"),
  loginForm: document.getElementById("loginForm"),
  loginIdentityInput: document.getElementById("loginIdentityInput"),
  loginPasswordInput: document.getElementById("loginPasswordInput"),
  loginSubmitBtn: document.getElementById("loginSubmitBtn"),
  loginError: document.getElementById("loginError"),
  forgotPassBtn: document.getElementById("forgotPassBtn"),
  guestForm: document.getElementById("guestForm"),
  guestNameInput: document.getElementById("guestNameInput"),
  guestAgeSelect: document.getElementById("guestAgeSelect"),
  guestGenderSelect: document.getElementById("guestGenderSelect"),
  guestError: document.getElementById("guestError"),
  stealthEntranceModal: document.getElementById("stealthEntranceModal"),
  stealthEntranceUserName: document.getElementById("stealthEntranceUserName"),
  enterNormalModeBtn: document.getElementById("enterNormalModeBtn"),
  enterStealthModeBtn: document.getElementById("enterStealthModeBtn"),
  registerForm: document.getElementById("registerForm"),
  regNameInput: document.getElementById("regNameInput"),
  regEmailInput: document.getElementById("regEmailInput"),
  regPasswordInput: document.getElementById("regPasswordInput"),
  regGenderSelect: document.getElementById("regGenderSelect"),
  registerError: document.getElementById("registerError"),

  banLockOverlay: document.getElementById("banLockOverlay"),
  banLockTitle: document.getElementById("banLockTitle"),
  banLockReason: document.getElementById("banLockReason"),
  banLockTarget: document.getElementById("banLockTarget"),
  maintenanceOverlay: document.getElementById("maintenanceOverlay"),
  maintenanceNoticeText: document.getElementById("maintenanceNoticeText"),
  maintenanceLogoutBtn: document.getElementById("maintenanceLogoutBtn"),

  sidebar: document.getElementById("sidebar"),
  sidebarBackdrop: document.getElementById("sidebarBackdrop"),
  closeSidebarBtn: document.getElementById("closeSidebarBtn"),
  drawerSearchFocusBtn: document.getElementById("drawerSearchFocusBtn"),
  roomsList: document.getElementById("roomsList"),
  membersGroupedContainer: document.getElementById("membersGroupedContainer"),
  memberSearchInput: document.getElementById("memberSearchInput"),
  activeRoomTitle: document.getElementById("activeRoomTitle"),
  activeRoomTopic: document.getElementById("activeRoomTopic"),
  roomOnlineCount: document.getElementById("roomOnlineCount"),
  roomLockBadge: document.getElementById("roomLockBadge"),
  messagesViewport: document.getElementById("messagesViewport"),
  messagesContainer: document.getElementById("messagesContainer"),
  scrollBottomBtn: document.getElementById("scrollBottomBtn"),

  liveAnnouncementOverlay: document.getElementById("liveAnnouncementOverlay"),
  liveAnnounceSender: document.getElementById("liveAnnounceSender"),
  closeLiveAnnounceBtn: document.getElementById("closeLiveAnnounceBtn"),
  liveAnnounceText: document.getElementById("liveAnnounceText"),
  liveAnnounceBar: document.getElementById("liveAnnounceBar"),

  siteOwnerEntranceOverlay: document.getElementById("siteOwnerEntranceOverlay"),
  ownerEntranceCard: document.getElementById("ownerEntranceCard"),
  ownerEntranceCrest: document.getElementById("ownerEntranceCrest"),
  ownerEntranceAlert: document.getElementById("ownerEntranceAlert"),
  ownerEntranceName: document.getElementById("ownerEntranceName"),
  ownerEntranceSub: document.getElementById("ownerEntranceSub"),

  floodWarningBanner: document.getElementById("floodWarningBanner"),
  typingIndicator: document.getElementById("typingIndicator"),
  typingText: document.getElementById("typingText"),
  replyPreview: document.getElementById("replyPreview"),
  replySender: document.getElementById("replySender"),
  replySnippet: document.getElementById("replySnippet"),
  cancelReplyBtn: document.getElementById("cancelReplyBtn"),

  headerAvatarBtn: document.getElementById("headerAvatarBtn"),
  headerUserAvatar: document.getElementById("headerUserAvatar"),
  headerAvatarMenu: document.getElementById("headerAvatarMenu"),
  avatarMenuName: document.getElementById("avatarMenuName"),
  avatarMenuRank: document.getElementById("avatarMenuRank"),
  menuViewProfileBtn: document.getElementById("menuViewProfileBtn"),
  menuOpenMainMenuBtn: document.getElementById("menuOpenMainMenuBtn"),
  menuEditProfileBtn: document.getElementById("menuEditProfileBtn"),
  menuNickStudioBtn: document.getElementById("menuNickStudioBtn"),
  menuOwnerEntranceBtn: document.getElementById("menuOwnerEntranceBtn"),
  menuOpenAdminBtn: document.getElementById("menuOpenAdminBtn"),
  menuLogoutBtn: document.getElementById("menuLogoutBtn"),
  headerNotifyBtn: document.getElementById("headerNotifyBtn"),
  headerNotifyBadge: document.getElementById("headerNotifyBadge"),
  headerRequestsBtn: document.getElementById("headerRequestsBtn"),
  headerReqBadge: document.getElementById("headerReqBadge"),
  headerDmBtn: document.getElementById("headerDmBtn"),
  headerDmBadge: document.getElementById("headerDmBadge"),
  headerRichBtn: document.getElementById("headerRichBtn"),
  headerVipBtn: document.getElementById("headerVipBtn"),

  composerPlusBtn: document.getElementById("composerPlusBtn"),
  composerMediaPopover: document.getElementById("composerMediaPopover"),
  sendPhotoBtn: document.getElementById("sendPhotoBtn"),
  sendVideoBtn: document.getElementById("sendVideoBtn"),
  openYoutubeShareBtn: document.getElementById("openYoutubeShareBtn"),
  openPlusColorFormatBtn: document.getElementById("openPlusColorFormatBtn"),
  chatImageInput: document.getElementById("chatImageInput"),
  chatVideoInput: document.getElementById("chatVideoInput"),

  bottomMembersBtn: document.getElementById("bottomMembersBtn"),
  bottomRoomsBtn: document.getElementById("bottomRoomsBtn"),
  bottomFormatBtn: document.getElementById("bottomFormatBtn"),
  radioToggleBtn: document.getElementById("radioToggleBtn"),
  radioPlayIcon: document.getElementById("radioPlayIcon"),

  colorModeTabText: document.getElementById("colorModeTabText"),
  colorModeTabBg: document.getElementById("colorModeTabBg"),
  colorLivePreview: document.getElementById("colorLivePreview"),
  colorPreviewText: document.getElementById("colorPreviewText"),
  colorPaletteGrid: document.getElementById("colorPaletteGrid"),
  quickFontSelect: document.getElementById("quickFontSelect"),
  quickResetColorBtn: document.getElementById("quickResetColorBtn"),
  quickBoldBtn: document.getElementById("quickBoldBtn"),
  quickMediumBtn: document.getElementById("quickMediumBtn"),
  quickThinBtn: document.getElementById("quickThinBtn"),
  quickItalicBtn: document.getElementById("quickItalicBtn"),

  inboxMoreBtn: document.getElementById("inboxMoreBtn"),
  inboxTabIncoming: document.getElementById("inboxTabIncoming"),
  inboxTabRequests: document.getElementById("inboxTabRequests"),
  inboxReqCount: document.getElementById("inboxReqCount"),
  clearAllDmRequestsBtn: document.getElementById("clearAllDmRequestsBtn"),
  dmInboxList: document.getElementById("dmInboxList"),

  notificationsList: document.getElementById("notificationsList"),
  promoRankBadgeBig: document.getElementById("promoRankBadgeBig"),
  promoTitleText: document.getElementById("promoTitleText"),
  promoDescText: document.getElementById("promoDescText"),
  promoOpenFramesBtn: document.getElementById("promoOpenFramesBtn"),
  vipMembersList: document.getElementById("vipMembersList"),

  messageForm: document.getElementById("messageForm"),
  sendBtn: document.getElementById("sendBtn"),
  messageInput: document.getElementById("messageInput"),
  emojiBtn: document.getElementById("emojiBtn"),
  emojiPicker: document.getElementById("emojiPicker"),
  emojiCategoryTabs: document.getElementById("emojiCategoryTabs"),
  closeEmojiPickerBtn: document.getElementById("closeEmojiPickerBtn"),
  emojiGrid: document.getElementById("emojiGrid"),

  toggleSearchBtn: document.getElementById("toggleSearchBtn"),
  messageSearchBar: document.getElementById("messageSearchBar"),
  messageSearchInput: document.getElementById("messageSearchInput"),
  closeSearchBtn: document.getElementById("closeSearchBtn"),
  openSettingsBtn: document.getElementById("openSettingsBtn"),
  openNickStudioFooterBtn: document.getElementById("openNickStudioFooterBtn"),
  logoutBtn: document.getElementById("logoutBtn"),
  openAdminPanelBtn: document.getElementById("openAdminPanelBtn"),
  createRoomBtn: document.getElementById("createRoomBtn"),

  actionTargetAvatar: document.getElementById("actionTargetAvatar"),
  actionTargetNameWrap: document.getElementById("actionTargetNameWrap"),
  actionTargetRankBadge: document.getElementById("actionTargetRankBadge"),
  actionTargetStatusTag: document.getElementById("actionTargetStatusTag"),
  actionTargetBio: document.getElementById("actionTargetBio"),
  superAdminProtectedNotice: document.getElementById("superAdminProtectedNotice"),
  memberActionButtonsGrid: document.getElementById("memberActionButtonsGrid"),

  chatAvatarCardModal: document.getElementById("chatAvatarCardModal"),
  chatAvatarHeroBg: document.getElementById("chatAvatarHeroBg"),
  chatCardAvatar: document.getElementById("chatCardAvatar"),
  chatCardNameWrap: document.getElementById("chatCardNameWrap"),
  chatCardSubtitle: document.getElementById("chatCardSubtitle"),
  chatCardFlag: document.getElementById("chatCardFlag"),
  chatCardActions: document.getElementById("chatCardActions"),

  nickPreviewAvatar: document.getElementById("nickPreviewAvatar"),
  nickLivePreview: document.getElementById("nickLivePreview"),
  nickPerksLockBanner: document.getElementById("nickPerksLockBanner"),
  nickCustomNameInput: document.getElementById("nickCustomNameInput"),
  nickFrameGrid: document.getElementById("nickFrameGrid"),
  nickBgGrid: document.getElementById("nickBgGrid"),
  movingNickGrid: document.getElementById("movingNickGrid"),
  nickGifGrid: document.getElementById("nickGifGrid"),
  saveNickCustomBtn: document.getElementById("saveNickCustomBtn"),
  deleteNickCustomBtn: document.getElementById("deleteNickCustomBtn"),

  dmInboxLockBtn: document.getElementById("dmInboxLockBtn"),
  dmLockToggleHeaderBtn: document.getElementById("dmLockToggleHeaderBtn"),
  dmLockedNoticeBanner: document.getElementById("dmLockedNoticeBanner"),
  dmLockBannerTitle: document.getElementById("dmLockBannerTitle"),
  dmLockBannerSub: document.getElementById("dmLockBannerSub"),
  dmBannerUnlockBtn: document.getElementById("dmBannerUnlockBtn"),
  dmTypingIndicator: document.getElementById("dmTypingIndicator"),
  dmTypingText: document.getElementById("dmTypingText"),
  dmEmojiPicker: document.getElementById("dmEmojiPicker"),
  closeDmEmojiBtn: document.getElementById("closeDmEmojiBtn"),
  dmEmojiGrid: document.getElementById("dmEmojiGrid"),
  dmPeerAvatar: document.getElementById("dmPeerAvatar"),
  dmPeerName: document.getElementById("dmPeerName"),
  dmMessagesViewport: document.getElementById("dmMessagesViewport"),
  dmMessageForm: document.getElementById("dmMessageForm"),
  dmPhotoBtn: document.getElementById("dmPhotoBtn"),
  dmVideoBtn: document.getElementById("dmVideoBtn"),
  dmEmojiBtn: document.getElementById("dmEmojiBtn"),
  dmVoiceBtn: document.getElementById("dmVoiceBtn"),
  dmImageInput: document.getElementById("dmImageInput"),
  dmVideoInput: document.getElementById("dmVideoInput"),
  dmMessageInput: document.getElementById("dmMessageInput"),

  settingsForm: document.getElementById("settingsForm"),
  settingsAvatarPreview: document.getElementById("settingsAvatarPreview"),
  uploadAvatarBtn: document.getElementById("uploadAvatarBtn"),
  removeAvatarBtn: document.getElementById("removeAvatarBtn"),
  avatarFileInput: document.getElementById("avatarFileInput"),
  presetAvatarsRow: document.getElementById("presetAvatarsRow"),
  settingsNickPerksRow: document.getElementById("settingsNickPerksRow"),
  openNickStudioFromSettingsBtn: document.getElementById("openNickStudioFromSettingsBtn"),
  displayNameInput: document.getElementById("displayNameInput"),
  bioInput: document.getElementById("bioInput"),
  nameColorInput: document.getElementById("nameColorInput"),
  ringColorInput: document.getElementById("ringColorInput"),
  avatarAnimSelect: document.getElementById("avatarAnimSelect"),
  selfPasswordBox: document.getElementById("selfPasswordBox"),
  selfCurrentPassInput: document.getElementById("selfCurrentPassInput"),
  selfNewPassInput: document.getElementById("selfNewPassInput"),
  changeSelfPassBtn: document.getElementById("changeSelfPassBtn"),
  ownerEntranceSettingsBox: document.getElementById("ownerEntranceSettingsBox"),
  ownerEntranceThemeSelect: document.getElementById("ownerEntranceThemeSelect"),
  ownerEntranceEnabledToggle: document.getElementById("ownerEntranceEnabledToggle"),
  ownerEntranceMessageInput: document.getElementById("ownerEntranceMessageInput"),
  ownerEntranceInlinePreview: document.getElementById("ownerEntranceInlinePreview"),
  ownerPreviewCrest: document.getElementById("ownerPreviewCrest"),
  ownerPreviewAlert: document.getElementById("ownerPreviewAlert"),
  ownerPreviewName: document.getElementById("ownerPreviewName"),
  ownerPreviewSub: document.getElementById("ownerPreviewSub"),
  previewOwnerEntranceBtn: document.getElementById("previewOwnerEntranceBtn"),

  adminStatsGrid: document.getElementById("adminStatsGrid"),
  maintenanceModeToggle: document.getElementById("maintenanceModeToggle"),
  maintenanceModeSelect: document.getElementById("maintenanceModeSelect"),
  maintenanceMessageInput: document.getElementById("maintenanceMessageInput"),
  saveMaintenanceBtn: document.getElementById("saveMaintenanceBtn"),
  adminMembersList: document.getElementById("adminMembersList"),
  adminMemberSearchInput: document.getElementById("adminMemberSearchInput"),
  adminPermissionsList: document.getElementById("adminPermissionsList"),
  adminRoomsList: document.getElementById("adminRoomsList"),
  bannedIpsList: document.getElementById("bannedIpsList"),
  bannedNamesList: document.getElementById("bannedNamesList"),
  manualIpBanForm: document.getElementById("manualIpBanForm"),
  manualIpInput: document.getElementById("manualIpInput"),
  manualNameBanForm: document.getElementById("manualNameBanForm"),
  manualNameBanInput: document.getElementById("manualNameBanInput"),
  allowGuestsToggle: document.getElementById("allowGuestsToggle"),
  allowGuestsSelect: document.getElementById("allowGuestsSelect"),
  slowModeToggle: document.getElementById("slowModeToggle"),
  blockLinksToggle: document.getElementById("blockLinksToggle"),
  allowPublicMediaToggle: document.getElementById("allowPublicMediaToggle"),
  clearCurrentRoomBtn: document.getElementById("clearCurrentRoomBtn"),
  kickAllGuestsBtn: document.getElementById("kickAllGuestsBtn"),
  globalBroadcastForm: document.getElementById("globalBroadcastForm"),
  globalBroadcastInput: document.getElementById("globalBroadcastInput"),
  badWordForm: document.getElementById("badWordForm"),
  badWordInput: document.getElementById("badWordInput"),
  badWordsChips: document.getElementById("badWordsChips"),
  adminLogsList: document.getElementById("adminLogsList"),

  adminDrawerToggleBtn: document.getElementById("adminDrawerToggleBtn"),
  adminQuickSettingsBtn: document.getElementById("adminQuickSettingsBtn"),
  adminTopAvatar: document.getElementById("adminTopAvatar"),
  adminDrawerBackdrop: document.getElementById("adminDrawerBackdrop"),
  adminSideDrawer: document.getElementById("adminSideDrawer"),
  adminSystemAccordionBtn: document.getElementById("adminSystemAccordionBtn"),
  adminSystemSubmenu: document.getElementById("adminSystemSubmenu"),
  adminNavPhantomBtn: document.getElementById("adminNavPhantomBtn"),
  adminMobileMenuOpenBtn: document.getElementById("adminMobileMenuOpenBtn"),
  adminSectionHeading: document.getElementById("adminSectionHeading"),
  adminDashboardRecentLogs: document.getElementById("adminDashboardRecentLogs"),
  adminSiteNameInput: document.getElementById("adminSiteNameInput"),
  adminSiteSloganInput: document.getElementById("adminSiteSloganInput"),
  allowRegistrationSelect: document.getElementById("allowRegistrationSelect"),
  minPassLenSelect: document.getElementById("minPassLenSelect"),
  saveRegGeneralBtn: document.getElementById("saveRegGeneralBtn"),
  maxGuestIpPerDaySelect: document.getElementById("maxGuestIpPerDaySelect"),
  saveRegGuestBtn: document.getElementById("saveRegGuestBtn"),
  displayLogStyleSelect: document.getElementById("displayLogStyleSelect"),
  displayRankBordersSelect: document.getElementById("displayRankBordersSelect"),
  displayGeoFlagSelect: document.getElementById("displayGeoFlagSelect"),
  displayJoinAlertsSelect: document.getElementById("displayJoinAlertsSelect"),
  saveDisplaySettingsBtn: document.getElementById("saveDisplaySettingsBtn"),
  securityFloodSecSelect: document.getElementById("securityFloodSecSelect"),
  securityMaxLoginSelect: document.getElementById("securityMaxLoginSelect"),
  saveSecuritySettingsBtn: document.getElementById("saveSecuritySettingsBtn"),
  aiWelcomeBotToggle: document.getElementById("aiWelcomeBotToggle"),
  aiAutoModToggle: document.getElementById("aiAutoModToggle"),
  saveAiBotBtn: document.getElementById("saveAiBotBtn"),
  allowYoutubeShareToggle: document.getElementById("allowYoutubeShareToggle"),
  allowDmVoiceToggle: document.getElementById("allowDmVoiceToggle"),
  saveChatSettingsAdminBtn: document.getElementById("saveChatSettingsAdminBtn"),
  exportDatabaseJsonBtn: document.getElementById("exportDatabaseJsonBtn"),
  syncDbNowBtn: document.getElementById("syncDbNowBtn"),
  delaySessionMinSelect: document.getElementById("delaySessionMinSelect"),
  delayAnnounceSecSelect: document.getElementById("delayAnnounceSecSelect"),
  saveDelaySettingsBtn: document.getElementById("saveDelaySettingsBtn"),
  cacheInfoSummary: document.getElementById("cacheInfoSummary"),
  clearTempCacheBtn: document.getElementById("clearTempCacheBtn"),
  priceVerifyInput: document.getElementById("priceVerifyInput"),
  priceRoomInput: document.getElementById("priceRoomInput"),
  priceGlowInput: document.getElementById("priceGlowInput"),
  priceLinkInput: document.getElementById("priceLinkInput"),
  priceStarRankInput: document.getElementById("priceStarRankInput"),
  priceCrownRankInput: document.getElementById("priceCrownRankInput"),
  saveStorePricesBtn: document.getElementById("saveStorePricesBtn"),
  modProfileLikesSelect: document.getElementById("modProfileLikesSelect"),
  modChatRoomsSelect: document.getElementById("modChatRoomsSelect"),
  modGeoLocationSelect: document.getElementById("modGeoLocationSelect"),
  modCookiesSelect: document.getElementById("modCookiesSelect"),
  saveModulesBtn: document.getElementById("saveModulesBtn"),
  adminActiveKicksList: document.getElementById("adminActiveKicksList"),
  adminActiveMutesList: document.getElementById("adminActiveMutesList"),
  adminQuickCreateRoomForm: document.getElementById("adminQuickCreateRoomForm"),
  adminQuickRoomName: document.getElementById("adminQuickRoomName"),
  adminQuickRoomTopic: document.getElementById("adminQuickRoomTopic"),
  adminContactsList: document.getElementById("adminContactsList"),
  resetDefaultAddonsBtn: document.getElementById("resetDefaultAddonsBtn"),
  adminAddonsList: document.getElementById("adminAddonsList"),
  defaultProfileModeSelect: document.getElementById("defaultProfileModeSelect"),
  enableProfileVisitorsToggle: document.getElementById("enableProfileVisitorsToggle"),
  enableAvatarGlowToggle: document.getElementById("enableAvatarGlowToggle"),
  saveProfileStyleAdminBtn: document.getElementById("saveProfileStyleAdminBtn"),
  clearAdminLogsBtn: document.getElementById("clearAdminLogsBtn"),
  clearAllRoomsMsgsBtn: document.getElementById("clearAllRoomsMsgsBtn"),
  resetAllFloodLocksBtn: document.getElementById("resetAllFloodLocksBtn"),
  enableRadioPlayerToggle: document.getElementById("enableRadioPlayerToggle"),
  radioStationSelect: document.getElementById("radioStationSelect"),
  saveMusicSettingsBtn: document.getElementById("saveMusicSettingsBtn"),
  enableDjSystemToggle: document.getElementById("enableDjSystemToggle"),
  adminDjMembersList: document.getElementById("adminDjMembersList"),
  pageRulesInput: document.getElementById("pageRulesInput"),
  pageAboutInput: document.getElementById("pageAboutInput"),
  savePagesBtn: document.getElementById("savePagesBtn"),
  phantomCountInput: document.getElementById("phantomCountInput"),
  savePhantomCountBtn: document.getElementById("savePhantomCountBtn"),

  mainMenuModal: document.getElementById("mainMenuModal"),
  menuHeroName: document.getElementById("menuHeroName"),
  menuHeroPresence: document.getElementById("menuHeroPresence"),
  menuHeroAvatar: document.getElementById("menuHeroAvatar"),
  menuHeroDiamonds: document.getElementById("menuHeroDiamonds"),
  menuHeroLevelNum: document.getElementById("menuHeroLevelNum"),
  menuHeroVisitorsNum: document.getElementById("menuHeroVisitorsNum"),
  menuHeroLikesNum: document.getElementById("menuHeroLikesNum"),
  menuStatusPills: document.getElementById("menuStatusPills"),
  menuHeroLevelText: document.getElementById("menuHeroLevelText"),
  menuHeroXpFill: document.getElementById("menuHeroXpFill"),
  menuServiceSearchInput: document.getElementById("menuServiceSearchInput"),
  mmServicesStudioHeading: document.getElementById("mmServicesStudioHeading"),
  mmServicesStudioSection: document.getElementById("mmServicesStudioSection"),
  mmProfileViewBtn: document.getElementById("mmProfileViewBtn"),
  mmNickStudioBtn: document.getElementById("mmNickStudioBtn"),
  mmServicesOverviewBtn: document.getElementById("mmServicesOverviewBtn"),
  mmTextFormatBtn: document.getElementById("mmTextFormatBtn"),
  mmPhantomBtn: document.getElementById("mmPhantomBtn"),
  mmShopBtn: document.getElementById("mmShopBtn"),
  mmDmLockBtn: document.getElementById("mmDmLockBtn"),
  mmDmLockText: document.getElementById("mmDmLockText"),
  mmDmLockBadge: document.getElementById("mmDmLockBadge"),
  mmFriendsBtn: document.getElementById("mmFriendsBtn"),
  mmVisitorsBtn: document.getElementById("mmVisitorsBtn"),
  mmVisitorsCountBadge: document.getElementById("mmVisitorsCountBadge"),
  mmAccountBtn: document.getElementById("mmAccountBtn"),
  mmProfileStyleBtn: document.getElementById("mmProfileStyleBtn"),
  mmProfileStyleTag: document.getElementById("mmProfileStyleTag"),
  mmChangeAvatarBtn: document.getElementById("mmChangeAvatarBtn"),
  mmBlockListsBtn: document.getElementById("mmBlockListsBtn"),
  mmSitePagesBtn: document.getElementById("mmSitePagesBtn"),
  mmChatSettingsBtn: document.getElementById("mmChatSettingsBtn"),
  mmLevelInfoBtn: document.getElementById("mmLevelInfoBtn"),
  mmWalletBtn: document.getElementById("mmWalletBtn"),
  mmRoomOptionsBtn: document.getElementById("mmRoomOptionsBtn"),
  mmControlPanelBtn: document.getElementById("mmControlPanelBtn"),
  mmLeaveRoomBtn: document.getElementById("mmLeaveRoomBtn"),
  mmLogoutBtn: document.getElementById("mmLogoutBtn"),

  featureSheetModal: document.getElementById("featureSheetModal"),
  featureSheetIcon: document.getElementById("featureSheetIcon"),
  featureSheetTitle: document.getElementById("featureSheetTitle"),
  featureSheetBody: document.getElementById("featureSheetBody"),

  banReasonModal: document.getElementById("banReasonModal"),
  banReasonModalTitle: document.getElementById("banReasonModalTitle"),
  modDurationFieldWrap: document.getElementById("modDurationFieldWrap"),
  modDurationSelect: document.getElementById("modDurationSelect"),
  banReasonForm: document.getElementById("banReasonForm"),
  banReasonTargetLabel: document.getElementById("banReasonTargetLabel"),
  banReasonQuickChips: document.getElementById("banReasonQuickChips"),
  banReasonInput: document.getElementById("banReasonInput"),
  banReasonSubmitBtn: document.getElementById("banReasonSubmitBtn"),

  adminDiamondsModal: document.getElementById("adminDiamondsModal"),
  adminDiamondsForm: document.getElementById("adminDiamondsForm"),
  adminDiamondsTargetLabel: document.getElementById("adminDiamondsTargetLabel"),
  adminDiamondsPresets: document.getElementById("adminDiamondsPresets"),
  adminDiamondsAmountInput: document.getElementById("adminDiamondsAmountInput"),
  adminResetDiamondsBtn: document.getElementById("adminResetDiamondsBtn"),

  adminChangePassModal: document.getElementById("adminChangePassModal"),
  adminChangePassForm: document.getElementById("adminChangePassForm"),
  adminChangePassTargetLabel: document.getElementById("adminChangePassTargetLabel"),
  adminNewPassInput: document.getElementById("adminNewPassInput"),

  youtubeForm: document.getElementById("youtubeForm"),
  youtubeUrlInput: document.getElementById("youtubeUrlInput"),
  lightboxImage: document.getElementById("lightboxImage"),
  profileModalAvatar: document.getElementById("profileModalAvatar"),
  profileModalNameWrap: document.getElementById("profileModalNameWrap"),
  profileModalRank: document.getElementById("profileModalRank"),
  profileModalStatus: document.getElementById("profileModalStatus"),
  profileModalBio: document.getElementById("profileModalBio"),
  profileModalStats: document.getElementById("profileModalStats"),
  profileModalActions: document.getElementById("profileModalActions"),
  longPressMsgPreview: document.getElementById("longPressMsgPreview"),
  longPressActionsList: document.getElementById("longPressActionsList"),
  createRoomForm: document.getElementById("createRoomForm"),
  newRoomNameInput: document.getElementById("newRoomNameInput"),
  newRoomTopicInput: document.getElementById("newRoomTopicInput"),
  leaderboardList: document.getElementById("leaderboardList"),

  currentUserAvatar: document.getElementById("currentUserAvatar"),
  currentUserName: document.getElementById("currentUserName"),
  currentUserBlueTick: document.getElementById("currentUserBlueTick"),
  currentUserRank: document.getElementById("currentUserRank"),
  currentLevelText: document.getElementById("currentLevelText"),
  xpBarFill: document.getElementById("xpBarFill"),
  toastContainer: document.getElementById("toastContainer")
};

/* =====================================================================
   أدوات مساعدة وقواعد الصلاحيات والرتب
   ===================================================================== */
function stripUndefined(obj) {
  if (Array.isArray(obj)) return obj.map(stripUndefined);
  if (obj && typeof obj === "object") {
    const clean = {};
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined) clean[k] = stripUndefined(v);
    }
    return clean;
  }
  return obj;
}

function safeFbKey(raw) {
  return String(raw || "").trim().toLowerCase().replace(/[.#$\[\]/]/g, "_");
}

function dmThreadKey(uidA, uidB) {
  return [uidA, uidB].sort().join("__");
}

function isMe(uid) {
  return uid === state.currentUser.uid;
}

function isSiteOwner(userObj = state.currentUser) {
  return userObj?.rank === "site_owner";
}

function isTopAdmin(userObj = state.currentUser) {
  return ["site_owner", "super_admin", "owner"].includes(userObj?.rank);
}

function rankLevel(rank) {
  return RANKS[rank]?.level || 1;
}

function isProtectedFromBan(target, actor = state.currentUser) {
  if (!target) return false;
  if (target.rank === "site_owner") return true;
  if ((target.rank === "super_admin" || target.rank === "owner") && actor?.rank !== "site_owner") {
    return true;
  }
  return false;
}

function canActOnTarget(actor, target) {
  if (!actor || !target) return false;
  if (target.uid && actor.uid && target.uid === actor.uid) return false;
  if (target.rank === "site_owner") return false;
  if (actor.rank === "site_owner") return true;
  return rankLevel(actor.rank) > rankLevel(target.rank);
}

function canBanTarget(actor, target) {
  if (!actor || !target) return false;
  if (target.uid && actor.uid && target.uid === actor.uid) return false;
  if (target.rank === "site_owner") return false;
  if (actor.rank === "site_owner") return true;
  if (target.rank === "super_admin" || target.rank === "owner") return false;
  return hasPerm("ban") && rankLevel(actor.rank) > rankLevel(target.rank);
}

function maxAssignableLevel(actorRank) {
  const lvl = rankLevel(actorRank);
  return Math.max(1, lvl - 1);
}

function isProtectedRank(target) {
  return target?.rank === "site_owner" || target?.rank === "super_admin" || target?.rank === "owner";
}

function canAccessAdminPanel(userObj = state.currentUser) {
  return userObj?.rank === "site_owner" || userObj?.rank === "super_admin";
}

function canGrantDiamonds(userObj = state.currentUser) {
  return ["site_owner", "super_admin", "owner", "admin"].includes(userObj?.rank);
}

function canUseNickStudio(userObj = state.currentUser) {
  return Boolean(userObj?.nickPerksGranted) || rankLevel(userObj?.rank) >= 2;
}

function canUseFramePerks(userObj = state.currentUser) {
  return canUseNickStudio(userObj) || Boolean(userObj?.framesUnlocked);
}

function canUseNickPerks(userObj = state.currentUser) {
  return canUseNickStudio(userObj);
}

function hasPerm(permKey) {
  const rank = state.currentUser.rank;
  if (rank === "site_owner") return true;
  const rp = state.rolePermissions[rank];
  return Boolean(rp?.perms?.[permKey]);
}

function canModerate() {
  return ["site_owner", "super_admin", "owner", "admin", "moderator"].includes(state.currentUser.rank);
}

function normalizeFrameId(frameId) {
  const raw = frameId || "none";
  if (AVATAR_FRAMES.some((f) => f.id === raw)) return raw;
  return LEGACY_FRAME_MAP[raw] || "none";
}

function normalizeNickBg(cls) {
  if (!cls) return "";
  if (NICK_BG_LIST.includes(cls) || NICK_GIF_LIST.includes(cls)) return cls;
  return LEGACY_NICK_BG_MAP[cls] || "nick-bg-obsidian-gold";
}

function normalizeMovingNick(cls) {
  if (!cls) return "";
  if (MOVING_NICK_LIST.includes(cls)) return cls;
  return LEGACY_MOVING_NICK_MAP[cls] || "moving-nick-gold-foil";
}

function updateAdminVisibility() {
  const showAdminPanel = canAccessAdminPanel(state.currentUser);
  const showOwnerOnly = isSiteOwner(state.currentUser);
  const showOwnerOrSuper = canAccessAdminPanel(state.currentUser);
  const showStudio = canUseNickStudio(state.currentUser);
  const showStudioOrFrames = showStudio || canUseFramePerks(state.currentUser);
  const showRoomsManage = hasPerm("rooms");
  const showSelfPass = Boolean(state.currentUser.isRegistered && state.currentUser.accountId);

  el.openAdminPanelBtn?.classList.toggle("hidden", !showAdminPanel);
  el.menuOpenAdminBtn?.classList.toggle("hidden", !showAdminPanel);
  el.mmControlPanelBtn?.classList.toggle("hidden", !showAdminPanel);
  el.mmPhantomBtn?.classList.toggle("hidden", !showOwnerOrSuper);
  el.adminNavPhantomBtn?.classList.toggle("hidden", !showOwnerOrSuper);
  el.menuOwnerEntranceBtn?.classList.toggle("hidden", !showOwnerOnly);
  el.ownerEntranceSettingsBox?.classList.toggle("hidden", !showOwnerOnly);

  el.openNickStudioFooterBtn?.classList.toggle("hidden", !showStudioOrFrames);
  el.menuNickStudioBtn?.classList.toggle("hidden", !showStudioOrFrames);
  el.mmServicesStudioHeading?.classList.toggle("hidden", !showStudioOrFrames);
  el.mmServicesStudioSection?.classList.toggle("hidden", !showStudioOrFrames);
  el.settingsNickPerksRow?.classList.toggle("hidden", !showStudioOrFrames);
  el.selfPasswordBox?.classList.toggle("hidden", !showSelfPass);
  el.createRoomBtn?.classList.toggle("hidden", !showRoomsManage);
}

function applyRuntimeAddonModuleUI() {
  if (el.bottomFormatBtn) {
    el.bottomFormatBtn.classList.toggle("hidden", state.addons.fontChanger === false);
  }
  if (el.radioToggleBtn) {
    const showRadio = state.siteSettings.enableRadio !== false && state.addons.voiceRooms !== false;
    el.radioToggleBtn.classList.toggle("hidden", !showRadio);
  }
  if (el.bottomRoomsBtn) {
    el.bottomRoomsBtn.classList.toggle("hidden", state.modules.chatRooms === false);
  }
  if (el.dmVoiceBtn) {
    el.dmVoiceBtn.classList.toggle("hidden", state.siteSettings.allowDmVoice === false);
  }
  if (el.openYoutubeShareBtn) {
    el.openYoutubeShareBtn.classList.toggle("hidden", state.siteSettings.allowYoutube === false);
  }
  const titleText = state.siteSettings.siteName || "شات زوزو العرب";
  const brandTitle = document.querySelector(".landing-brand-title");
  if (brandTitle) brandTitle.textContent = titleText;
  const landingSub = document.querySelector(".landing-subtext");
  if (landingSub && state.siteSettings.slogan) landingSub.textContent = state.siteSettings.slogan;
}

function applyMaintenanceGate() {
  if (!el.maintenanceOverlay) return;
  if (state.maintenanceMode && state.isLoggedIn && !isProtectedRank(state.currentUser)) {
    if (el.maintenanceNoticeText) {
      el.maintenanceNoticeText.textContent = state.maintenanceMessage || "الموقع حالياً في وضع الصيانة والتطوير، سنعود قريباً.";
    }
    el.maintenanceOverlay.classList.remove("hidden");
    el.appShell.classList.add("hidden");
    el.landingScreen.classList.add("hidden");
    removePresenceFromFirebase();
    return true;
  }
  el.maintenanceOverlay.classList.add("hidden");
  if (state.isLoggedIn && !checkIfCurrentUserBanned()) {
    el.appShell.classList.remove("hidden");
  }
  return false;
}

function updateConnectionLabels() {
  const visibleRemote = state.remoteOnlineUsers.filter((u) => !u.stealth);
  const meVisible = state.isLoggedIn && !state.currentUser.stealth && !visibleRemote.some((u) => u.uid === state.currentUser.uid);
  const realBase = Math.max(
    visibleRemote.length + (meVisible ? 1 : 0),
    state.isLoggedIn ? Math.max(1, visibleRemote.length) : visibleRemote.length || 1
  );
  const phantomAdd = Math.max(0, Number(state.siteSettings.phantomCount) || 0);
  const realCount = realBase + phantomAdd;
  if (el.landingOnlineCount) el.landingOnlineCount.textContent = String(realCount);
  if (el.globalUsersCount) el.globalUsersCount.textContent = String(realCount);
  if (el.connectionStatusText) {
    el.connectionStatusText.classList.toggle("offline", !rtdb.connected);
    const label = rtdb.connected ? "متصل أونلاين" : "جاري الاتصال";
    el.connectionStatusText.textContent = `${label} • ${realCount} متصل`;
  }
  const activeRoom = state.rooms.find((r) => r.id === state.activeRoomId);
  if (activeRoom && el.roomOnlineCount) {
    const roomVisible = visibleRemote.filter((u) => u.activeRoomId === activeRoom.id).length;
    const roomUsersCount = Math.max(
      roomVisible + (state.isLoggedIn && !state.currentUser.stealth ? 1 : 0),
      activeRoom.online || 1
    );
    el.roomOnlineCount.textContent = String(roomUsersCount);
  }
}

function rebuildMembersList() {
  state.members = state.remoteOnlineUsers.filter((u) => u && u.uid && u.uid !== state.currentUser.uid && !u.stealth);
}

async function resolveRealIp() {
  try {
    const res = await fetch("https://api.ipify.org?format=json");
    const data = await res.json();
    if (data && data.ip) {
      state.currentUser.ip = data.ip;
      try { localStorage.setItem("nabd_device_ip", data.ip); } catch { /* ignore */ }
      writeCookie("nabd_device_ip", data.ip);
      idbPut("nabd_device_ip", data.ip);
      checkIfCurrentUserBanned();
      if (state.isLoggedIn) syncPresenceToFirebase();
    }
  } catch { /* keep persistent fallback IP */ }
}

/* =====================================================================
   Firebase Realtime Database
   ===================================================================== */
async function initFirebaseRealtime() {
  try {
    const [{ initializeApp }, dbMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js")
    ]);
    const app = initializeApp(firebaseConfig);
    const db = dbMod.getDatabase(app);
    rtdb.db = db;
    rtdb.api = dbMod;
    rtdb.ready = true;

    const connRef = dbMod.ref(db, ".info/connected");
    dbMod.onValue(connRef, (snap) => {
      rtdb.connected = Boolean(snap.val());
      if (rtdb.connected && state.isLoggedIn && !checkIfCurrentUserBanned() && !applyMaintenanceGate()) {
        syncPresenceToFirebase();
      }
      updateConnectionLabels();
    });

    listenOnlineUsers();
    listenRooms();
    listenBans();
    listenSystem();
    listenDms();
    listenDmTyping();
    listenAccounts();
    listenEntrances();
    listenAnnouncements();
    listenGlobalNotifications();
    listenSupportContacts();
    listenProfileSocials();
  } catch (err) {
    console.warn("Firebase connection error:", err);
    rtdb.connected = false;
    updateConnectionLabels();
  }
}

function syncPresenceToFirebase() {
  if (!rtdb.ready || !state.isLoggedIn) return;
  if (checkIfCurrentUserBanned()) return;
  if (state.maintenanceMode && !isProtectedRank(state.currentUser)) return;
  const { ref, set, onDisconnect } = rtdb.api;
  const u = state.currentUser;
  const userRef = ref(rtdb.db, `onlineUsers/${u.uid}`);
  onDisconnect(userRef).remove().catch(() => {});
  const payload = stripUndefined({
    uid: u.uid,
    accountId: u.accountId || "",
    deviceFp: u.deviceFp,
    ip: u.ip,
    name: u.name,
    age: u.age || "",
    bio: u.bio || "",
    avatarUrl: (u.avatarUrl || "").length < 180000 ? u.avatarUrl : "",
    color: u.color,
    msgColor: u.msgColor,
    msgBgColor: u.msgBgColor || "",
    msgWeight: u.msgWeight || (u.msgBold ? "bold" : "normal"),
    msgBold: Boolean(u.msgBold || u.msgWeight === "bold"),
    msgItalic: Boolean(u.msgItalic),
    ringColor: u.ringColor,
    nickBg: u.nickBg || "",
    movingNick: u.movingNick || "",
    nickGif: u.nickGif || "",
    rank: u.rank,
    isRegistered: Boolean(u.isRegistered),
    nickPerksGranted: Boolean(u.nickPerksGranted),
    framesUnlocked: Boolean(u.framesUnlocked),
    blueVerified: Boolean(u.blueVerified),
    avatarAnim: u.avatarAnim || "none",
    font: u.font || "'Cairo', sans-serif",
    publicMsgCount: u.publicMsgCount || 0,
    xp: u.xp || 0,
    level: u.level || 1,
    diamonds: Number(u.diamonds ?? 0),
    diamondsUpdatedAt: state.lastDiamondsSyncTs || 0,
    presenceStatus: u.presenceStatus || "online",
    stealth: Boolean(u.stealth),
    dmLocked: Boolean(u.dmLocked),
    profileStyle: u.profileStyle || "enhanced",
    isDj: Boolean(u.isDj),
    muted: Boolean(u.muted),
    mutedUntil: Number(u.mutedUntil || 0),
    muteLabel: u.muteLabel || "",
    busy: u.presenceStatus === "busy" || Boolean(u.busy),
    activeRoomId: state.activeRoomId,
    kicked: false,
    lastSeen: Date.now()
  });
  set(userRef, payload).catch(() => {});
}

function removePresenceFromFirebase() {
  if (!rtdb.ready) return;
  const { ref, remove } = rtdb.api;
  remove(ref(rtdb.db, `onlineUsers/${state.currentUser.uid}`)).catch(() => {});
}

function updateRemoteMemberInFirebase(uid, patch) {
  if (!rtdb.ready) return;
  const { ref, update } = rtdb.api;
  update(ref(rtdb.db, `onlineUsers/${uid}`), stripUndefined(patch)).catch(() => {});
}

function updateAccountInFirebase(accountId, patch) {
  if (!accountId) return;
  const idx = state.registeredAccounts.findIndex((a) => a.accountId === accountId);
  if (idx !== -1) {
    state.registeredAccounts[idx] = { ...state.registeredAccounts[idx], ...patch };
    saveAccountsCache(state.registeredAccounts);
  }
  if (rtdb.ready) {
    const { ref, update } = rtdb.api;
    update(ref(rtdb.db, `accounts/${accountId}`), stripUndefined(patch)).catch(() => {});
  }
}

function listenOnlineUsers() {
  if (!rtdb.ready) return;
  const { ref, onValue } = rtdb.api;
  onValue(ref(rtdb.db, "onlineUsers"), (snap) => {
    const val = snap.val() || {};
    const list = Object.values(val).filter((u) => u && u.uid && !u.kicked);

    const myRemote = val[state.currentUser.uid];
    if (myRemote && state.isLoggedIn) {
      if (myRemote.kicked && !isSiteOwner(state.currentUser)) {
        const expAt = Number(myRemote.kickExpiresAt) || (Date.now() + 60000);
        if (expAt > Date.now()) {
          saveLocalKickLock({
            id: safeFbKey(state.currentUser.deviceFp || state.currentUser.uid),
            uid: state.currentUser.uid,
            accountId: state.currentUser.accountId || "",
            deviceFp: state.currentUser.deviceFp,
            ip: state.currentUser.ip,
            name: state.currentUser.name,
            reason: myRemote.kickReason || "مخالفة قوانين الدردشة",
            durationLabel: myRemote.kickDurationLabel || "مؤقت",
            kickedBy: myRemote.kickedBy || "الإدارة",
            expiresAt: expAt
          });
          removePresenceFromFirebase();
          logoutToLanding(true);
          checkIfCurrentUserBanned();
          showToast(`🥾 تم طردك لمدة (${myRemote.kickDurationLabel || "مؤقتة"})`);
          return;
        }
      }

      let changed = false;
      if (typeof myRemote.diamonds === "number" && (myRemote.diamondsUpdatedAt || 0) > state.lastDiamondsSyncTs) {
        state.lastDiamondsSyncTs = myRemote.diamondsUpdatedAt || Date.now();
        if (myRemote.diamonds !== state.currentUser.diamonds) {
          state.currentUser.diamonds = Math.max(0, Number(myRemote.diamonds) || 0);
          changed = true;
          if (!document.getElementById("mainMenuModal")?.classList.contains("hidden")) renderMainMenu();
        }
      }

      if (!isSiteOwner(state.currentUser)) {
        if (myRemote.rank && myRemote.rank !== "site_owner" && myRemote.rank !== state.currentUser.rank) {
          state.currentUser.rank = myRemote.rank;
          changed = true;
        }
        if (typeof myRemote.blueVerified === "boolean" && myRemote.blueVerified !== state.currentUser.blueVerified) {
          state.currentUser.blueVerified = myRemote.blueVerified;
          changed = true;
        }
        if (typeof myRemote.nickPerksGranted === "boolean" && myRemote.nickPerksGranted !== state.currentUser.nickPerksGranted) {
          state.currentUser.nickPerksGranted = myRemote.nickPerksGranted;
          changed = true;
        }
        if (typeof myRemote.muted === "boolean") {
          const nextMutedUntil = Number(myRemote.mutedUntil || 0);
          if (myRemote.muted && nextMutedUntil > 0 && Date.now() >= nextMutedUntil) {
            state.currentUser.muted = false;
            state.currentUser.mutedUntil = 0;
            state.currentUser.muteLabel = "";
            updateRemoteMemberInFirebase(state.currentUser.uid, { muted: false, mutedUntil: 0, muteLabel: "" });
            changed = true;
          } else if (myRemote.muted !== state.currentUser.muted || nextMutedUntil !== state.currentUser.mutedUntil) {
            const wasMuted = state.currentUser.muted;
            state.currentUser.muted = myRemote.muted;
            state.currentUser.mutedUntil = nextMutedUntil;
            state.currentUser.muteLabel = myRemote.muteLabel || "";
            if (myRemote.muted !== wasMuted) {
              showToast(myRemote.muted ? `🔇 تم كتمك (${myRemote.muteLabel || "مؤقتاً"})` : "🔊 تم فك الكتم عنك");
            }
            changed = true;
          }
        }
      }

      if (changed) {
        syncUserCard();
        saveSessionState();
      }
    }

    state.remoteOnlineUsers = list;
    for (const room of state.rooms) {
      room.online = Math.max(list.filter((u) => !u.stealth && u.activeRoomId === room.id).length, room.id === "general" ? 1 : 0);
    }

    rebuildMembersList();
    updateConnectionLabels();
    renderRooms();
    renderMembers();
    if (!document.getElementById("adminModal").classList.contains("hidden")) renderAdminModal();
    if (!document.getElementById("vipMembersModal").classList.contains("hidden")) renderVipMembersModal();
  });
}

function listenRooms() {
  if (!rtdb.ready) return;
  const { ref, onValue, set } = rtdb.api;
  onValue(ref(rtdb.db, "rooms"), (snap) => {
    const val = snap.val();
    if (!val || Object.keys(val).length === 0) {
      const seed = {};
      DEFAULT_ROOMS.forEach((r) => {
        seed[r.id] = { id: r.id, name: r.name, topic: r.topic, locked: false, createdAt: Date.now() };
      });
      set(ref(rtdb.db, "rooms"), seed).catch(() => {});
      return;
    }

    const remoteRooms = Object.values(val)
      .filter((r) => r && r.id)
      .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))
      .map((r) => {
        const prev = state.rooms.find((x) => x.id === r.id);
        return {
          id: r.id,
          name: r.name,
          topic: r.topic || "",
          locked: Boolean(r.locked),
          online: state.remoteOnlineUsers.filter((u) => u.activeRoomId === r.id).length,
          unread: prev ? prev.unread : 0
        };
      });

    state.rooms = remoteRooms;
    if (!state.rooms.some((r) => r.id === state.activeRoomId) && state.rooms.length) {
      switchRoom(state.rooms[0]);
    } else {
      const curr = state.rooms.find((r) => r.id === state.activeRoomId);
      if (curr) {
        el.activeRoomTitle.textContent = curr.name;
        el.activeRoomTopic.textContent = curr.topic;
        el.roomLockBadge.classList.toggle("hidden", !curr.locked);
      }
    }

    state.rooms.forEach((r) => subscribeRoomMessages(r.id));
    renderRooms();
    updateConnectionLabels();
    if (!document.getElementById("adminModal").classList.contains("hidden")) renderAdminModal();
  });
}

function subscribeRoomMessages(roomId) {
  if (!rtdb.ready || rtdb.roomSubs.has(roomId)) return;
  rtdb.roomSubs.add(roomId);
  const { ref, query, limitToLast, onValue } = rtdb.api;
  const msgQuery = query(ref(rtdb.db, `messages/${roomId}`), limitToLast(90));
  onValue(msgQuery, (snap) => {
    const val = snap.val() || {};
    const list = Object.entries(val)
      .map(([id, m]) => ({ ...m, id }))
      .filter((m) => m.kind !== "poll" && m.kind !== "gift" && m.kind !== "broadcast")
      .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

    const prevLen = (state.messagesByRoom[roomId] || []).length;
    state.messagesByRoom[roomId] = list;

    const alreadyLoaded = rtdb.initialRoomLoaded.has(roomId);
    for (const m of list) {
      if (!m?.id) continue;
      const isNew = !rtdb.seenRoomMsgIds.has(m.id);
      rtdb.seenRoomMsgIds.add(m.id);
      if (alreadyLoaded && isNew && state.isLoggedIn && !isMe(m.uid) && Date.now() - (m.createdAt || 0) < 35000) {
        const myName = (state.currentUser.name || "").trim();
        const isMentionForMe =
          (m.mentionTarget?.uid && m.mentionTarget.uid === state.currentUser.uid)
          || (m.mentionTarget?.name && m.mentionTarget.name === myName)
          || (m.replyTo?.name && m.replyTo.name === myName);
        if (isMentionForMe && m.kind === "text") {
          playMentionChime();
          showToast(`🔔 ${m.name} وجّه لك كلاماً الآن!`);
        }
      }
    }

    if (alreadyLoaded && roomId !== state.activeRoomId && list.length > prevLen) {
      const rm = state.rooms.find((r) => r.id === roomId);
      if (rm) {
        rm.unread = (rm.unread || 0) + 1;
        renderRooms();
      }
    }
    rtdb.initialRoomLoaded.add(roomId);

    if (roomId === state.activeRoomId) renderMessages();
  });
}

function pushRoomMessage(roomId, msgObj) {
  const msg = { ...msgObj, createdAt: Date.now() };
  const list = state.messagesByRoom[roomId] || (state.messagesByRoom[roomId] = []);

  if (rtdb.ready) {
    const { ref, push, set } = rtdb.api;
    const newRef = push(ref(rtdb.db, `messages/${roomId}`));
    msg.id = newRef.key || msg.id || `m_${Date.now()}`;
    list.push(msg);
    set(newRef, stripUndefined(msg)).catch(() => {
      showToast("⚠️ تعذر مزامنة الرسالة مع الخادم");
    });
  } else {
    msg.id = msg.id || `m_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
    list.push(msg);
  }
}

/* =====================================================================
   إعلان إداري متطور يظهر ويختفي تلقائياً + إشعارات الترقية + إشعار دخول مالك الموقع
   ===================================================================== */
function showLiveAnnouncement(payload) {
  if (!payload || !payload.text || !el.liveAnnouncementOverlay) return;
  clearTimeout(rtdb.announceTimer);
  const durMs = Math.max(3000, Number(state.siteSettings.announceDurationMs) || 8000);

  el.liveAnnounceSender.textContent = payload.senderName || "الإدارة";
  el.liveAnnounceText.textContent = payload.text;

  if (el.liveAnnounceBar) {
    el.liveAnnounceBar.style.animation = "none";
    void el.liveAnnounceBar.offsetWidth;
    el.liveAnnounceBar.style.animation = `announceCountdown ${durMs / 1000}s linear forwards`;
  }

  el.liveAnnouncementOverlay.classList.remove("hidden", "fading");
  rtdb.announceTimer = setTimeout(() => {
    el.liveAnnouncementOverlay.classList.add("fading");
    setTimeout(() => {
      el.liveAnnouncementOverlay.classList.add("hidden");
      el.liveAnnouncementOverlay.classList.remove("fading");
    }, 450);
  }, durMs);
}

function broadcastAdvancedAnnouncement(text) {
  const clean = String(text || "").trim();
  if (!clean) return;
  const payload = {
    text: clean,
    senderName: `${state.currentUser.name} (${RANKS[state.currentUser.rank]?.label || "إدارة"})`,
    roomId: state.activeRoomId,
    ts: Date.now()
  };
  rtdb.lastAnnounceTs = payload.ts;
  showLiveAnnouncement(payload);

  if (rtdb.ready) {
    const { ref, set } = rtdb.api;
    set(ref(rtdb.db, `announcements/${state.activeRoomId}`), stripUndefined(payload)).catch(() => {});
  }
}

function listenAnnouncements() {
  if (!rtdb.ready) return;
  const { ref, onValue } = rtdb.api;
  onValue(ref(rtdb.db, "announcements"), (snap) => {
    const val = snap.val() || {};
    const evt = val[state.activeRoomId];
    if (!evt || !evt.ts) return;
    if (Date.now() - evt.ts < 14000 && evt.ts > rtdb.lastAnnounceTs) {
      rtdb.lastAnnounceTs = evt.ts;
      if (state.isLoggedIn) showLiveAnnouncement(evt);
    }
  });
}

function pushLocalNotification(entry) {
  state.notifications.unshift({
    id: entry.id || `nt_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    type: entry.type || "info",
    title: entry.title || "إشعار زوزو العرب",
    body: entry.body || "",
    time: entry.time || formatNow(),
    createdAt: entry.createdAt || Date.now()
  });
  state.notifications = state.notifications.slice(0, 40);
  state.unreadNotifications += 1;
  updateNotifyBadges();
}

function updateNotifyBadges() {
  if (el.headerNotifyBadge) {
    el.headerNotifyBadge.classList.toggle("hidden", state.unreadNotifications <= 0);
    el.headerNotifyBadge.textContent = String(state.unreadNotifications);
  }
  if (el.headerReqBadge) {
    el.headerReqBadge.classList.toggle("hidden", state.dmRequestsCount <= 0);
    el.headerReqBadge.textContent = String(state.dmRequestsCount);
  }
  if (el.inboxReqCount) {
    el.inboxReqCount.classList.toggle("hidden", state.dmRequestsCount <= 0);
    el.inboxReqCount.textContent = String(state.dmRequestsCount);
  }
}

function showPromotionModal(promo) {
  if (!promo) return;
  const rInfo = RANKS[promo.newRank] || RANKS.verified;
  if (el.promoRankBadgeBig) el.promoRankBadgeBig.textContent = rInfo.emblem || "👑";
  if (el.promoTitleText) el.promoTitleText.textContent = `مبارك! تمت ترقيتك إلى رتبة (${rInfo.label})`;
  if (el.promoDescText) {
    el.promoDescText.textContent = `قام ${promo.byName || "الإدارة"} بترقيتك الآن في شات زوزو العرب! ${
      canUseFramePerks({ rank: promo.newRank })
        ? "تم فتح الإطارات الملكية الفاخرة لاسمك وصورتك ✨"
        : ""
    }`;
  }
  openModal("promotionAlertModal");
}

function sendPromotionAlert(target, newRank, note = "") {
  if (!target || !target.uid) return;
  const rInfo = RANKS[newRank] || RANKS.verified;
  const promoObj = {
    uid: target.uid,
    newRank,
    rankLabel: rInfo.label,
    byName: state.currentUser.name,
    note: note || `تمت ترقيتك إلى رتبة ${rInfo.label} (${rInfo.emblem}) وفتح المميزات الخاصة بك!`,
    time: formatNow(),
    createdAt: Date.now()
  };

  if (isMe(target.uid)) {
    state.seenPromoIds.add(String(promoObj.createdAt));
    pushLocalNotification({
      type: "promo",
      title: `🎉 تمت ترقيتك إلى ${rInfo.label}`,
      body: promoObj.note,
      time: promoObj.time
    });
    const sysList = state.dmThreads.__system__ || (state.dmThreads.__system__ = []);
    sysList.push({
      uid: "__system__",
      senderName: "النظام الآلي",
      kind: "text",
      text: `🎉 تمت ترقيتك إلى رتبة ${rInfo.label} (${rInfo.emblem})! يمكنك الآن اختيار إطار فخم لصورتك.`,
      time: promoObj.time,
      createdAt: promoObj.createdAt
    });
    showPromotionModal(promoObj);
    return;
  }

  if (rtdb.ready) {
    const { ref, push, set } = rtdb.api;
    const promoRef = push(ref(rtdb.db, `promotions/${target.uid}`));
    set(promoRef, stripUndefined({ ...promoObj, id: promoRef.key })).catch(() => {});

    const sysKey = dmThreadKey("__system__", target.uid);
    const sysMsgRef = push(ref(rtdb.db, `dms/${sysKey}`));
    set(sysMsgRef, stripUndefined({
      id: sysMsgRef.key,
      uid: "__system__",
      senderName: "النظام الآلي",
      kind: "text",
      text: `🎉 تمت ترقيتك إلى رتبة ${rInfo.label} (${rInfo.emblem}) بواسطة ${state.currentUser.name}!`,
      time: promoObj.time,
      createdAt: promoObj.createdAt
    })).catch(() => {});
  }
}

function listenUserPromotions() {
  if (!rtdb.ready || !state.isLoggedIn) return;
  const { ref, onValue } = rtdb.api;
  onValue(ref(rtdb.db, `promotions/${state.currentUser.uid}`), (snap) => {
    const val = snap.val() || {};
    const list = Object.entries(val)
      .map(([id, p]) => ({ ...p, id }))
      .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

    for (const p of list) {
      if (!state.seenPromoIds.has(p.id)) {
        state.seenPromoIds.add(p.id);
        if (rtdb.initialPromosLoaded && Date.now() - (p.createdAt || 0) < 60000) {
          pushLocalNotification({
            id: p.id,
            type: "promo",
            title: `🎉 تمت ترقيتك إلى ${p.rankLabel || "رتبة أعلى"}`,
            body: p.note || "مبارك الترقية في زوزو العرب!",
            time: p.time || formatNow(),
            createdAt: p.createdAt
          });
          showPromotionModal(p);
        }
      }
    }
    rtdb.initialPromosLoaded = true;
  });
}

function playOwnerChime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const notes = [293.66, 440, 587.33];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + i * 0.11 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.11 + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.11);
      osc.stop(ctx.currentTime + i * 0.11 + 0.4);
    });
  } catch { /* ignore */ }
}

function playMentionChime() {
  if (state.chatPrefs?.sounds === false) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const notes = [587.33, 880];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + i * 0.09 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.09 + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.09);
      osc.stop(ctx.currentTime + i * 0.09 + 0.26);
    });
  } catch { /* ignore */ }
}

function showSiteOwnerEntranceBanner(payload) {
  if (!payload || !el.siteOwnerEntranceOverlay) return;
  const themeKey = payload.theme && OWNER_ENTRANCE_THEMES[payload.theme] ? payload.theme : "abyss";
  const themeCfg = OWNER_ENTRANCE_THEMES[themeKey];

  clearTimeout(rtdb.entranceTimer);
  if (el.ownerEntranceCard) {
    el.ownerEntranceCard.className = `owner-entrance-card compact theme-${themeKey}`;
  }
  if (el.ownerEntranceCrest) el.ownerEntranceCrest.textContent = themeCfg.crest;
  if (el.ownerEntranceAlert) el.ownerEntranceAlert.textContent = themeCfg.alert;
  if (el.ownerEntranceSub) el.ownerEntranceSub.textContent = payload.customMessage || themeCfg.defaultSub;

  el.ownerEntranceName.textContent = "";
  el.ownerEntranceName.appendChild(createStyledNameElement(payload, "span"));

  el.siteOwnerEntranceOverlay.classList.remove("hidden", "fading");
  playOwnerChime();

  rtdb.entranceTimer = setTimeout(() => {
    el.siteOwnerEntranceOverlay.classList.add("fading");
    setTimeout(() => {
      el.siteOwnerEntranceOverlay.classList.add("hidden");
      el.siteOwnerEntranceOverlay.classList.remove("fading");
    }, 550);
  }, 4600);
}

function renderOwnerEntrancePreview() {
  if (!el.ownerEntranceInlinePreview) return;
  const u = state.currentUser;
  const rawTheme = el.ownerEntranceThemeSelect?.value || state.ownerEntranceConfig.theme || "abyss";
  const themeKey = OWNER_ENTRANCE_THEMES[rawTheme] ? rawTheme : "abyss";
  const themeCfg = OWNER_ENTRANCE_THEMES[themeKey];
  const customMsg = (el.ownerEntranceMessageInput?.value ?? state.ownerEntranceConfig.message ?? "").trim();

  el.ownerEntranceInlinePreview.className = `owner-entrance-card compact theme-${themeKey}`;
  if (el.ownerPreviewCrest) el.ownerPreviewCrest.textContent = themeCfg.crest;
  if (el.ownerPreviewAlert) el.ownerPreviewAlert.textContent = themeCfg.alert;
  if (el.ownerPreviewSub) el.ownerPreviewSub.textContent = customMsg || themeCfg.defaultSub;
  if (el.ownerPreviewName) {
    el.ownerPreviewName.textContent = "";
    el.ownerPreviewName.appendChild(createStyledNameElement(u, "span"));
  }
}

function triggerSiteOwnerEntrance(roomId) {
  if (state.currentUser.rank !== "site_owner") return;
  if (state.currentUser.stealth) return;
  if (state.ownerEntranceConfig.enabled === false) return;

  const u = state.currentUser;
  const cfg = state.ownerEntranceConfig;
  const payload = {
    uid: u.uid,
    name: u.name,
    color: u.color,
    nickBg: u.nickBg || "nick-bg-obsidian-gold",
    movingNick: u.movingNick || "moving-nick-crimson-ember",
    nickGif: u.nickGif || "",
    theme: cfg.theme || "abyss",
    customMessage: cfg.message || OWNER_ENTRANCE_THEMES[cfg.theme || "abyss"].defaultSub,
    ts: Date.now()
  };

  rtdb.lastEntranceTs = payload.ts;
  showSiteOwnerEntranceBanner(payload);

  if (rtdb.ready) {
    const { ref, set } = rtdb.api;
    set(ref(rtdb.db, `entrances/${roomId}`), stripUndefined(payload)).catch(() => {});
  }
}

function listenEntrances() {
  if (!rtdb.ready) return;
  const { ref, onValue } = rtdb.api;
  onValue(ref(rtdb.db, "entrances"), (snap) => {
    const val = snap.val() || {};
    const evt = val[state.activeRoomId];
    if (!evt || !evt.ts) return;
    if (Date.now() - evt.ts < 14000 && evt.ts > rtdb.lastEntranceTs) {
      rtdb.lastEntranceTs = evt.ts;
      if (state.isLoggedIn) showSiteOwnerEntranceBanner(evt);
    }
  });
}

function listenGlobalNotifications() {
  if (!rtdb.ready) return;
  const { ref, query, limitToLast, onValue } = rtdb.api;
  onValue(query(ref(rtdb.db, "globalNotifications"), limitToLast(25)), (snap) => {
    const val = snap.val() || {};
    const list = Object.entries(val)
      .map(([id, n]) => ({ ...n, id }))
      .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

    for (const n of list) {
      if (!state.seenGlobalNotifyIds.has(n.id)) {
        state.seenGlobalNotifyIds.add(n.id);
        if (rtdb.initialNotifyLoaded && state.isLoggedIn && Date.now() - (n.createdAt || 0) < 45000) {
          pushLocalNotification(n);
          showToast(n.title);
        }
      }
    }
    rtdb.initialNotifyLoaded = true;
  });
}

function setDmTypingStatus(isTyping, targetUid = state.activeDmUid) {
  if (!state.isLoggedIn || !targetUid || targetUid === "__system__") return;
  const key = dmThreadKey(state.currentUser.uid, targetUid);
  if (!rtdb.dmTypingMap[key]) rtdb.dmTypingMap[key] = {};
  if (isTyping) {
    rtdb.dmTypingMap[key][state.currentUser.uid] = { name: state.currentUser.name, ts: Date.now() };
  } else {
    delete rtdb.dmTypingMap[key][state.currentUser.uid];
  }
  if (rtdb.ready) {
    const { ref, set, remove } = rtdb.api;
    const typingRef = ref(rtdb.db, `dmTyping/${key}/${state.currentUser.uid}`);
    if (isTyping) {
      set(typingRef, { name: state.currentUser.name, ts: Date.now() }).catch(() => {});
    } else {
      remove(typingRef).catch(() => {});
    }
  }
}

function renderDmTypingIndicator() {
  if (!el.dmTypingIndicator) return;
  const modalOpen = !document.getElementById("dmWindowModal")?.classList.contains("hidden");
  if (!modalOpen || !state.activeDmUid || state.activeDmUid === "__system__") {
    el.dmTypingIndicator.classList.add("hidden");
    return;
  }
  const key = dmThreadKey(state.currentUser.uid, state.activeDmUid);
  const entry = rtdb.dmTypingMap[key]?.[state.activeDmUid];
  const isFresh = entry && entry.ts && Date.now() - Number(entry.ts) < 3600;
  if (isFresh) {
    const peer = state.members.find((m) => m.uid === state.activeDmUid);
    const peerName = peer?.name || entry.name || "المستخدم";
    if (el.dmTypingText) el.dmTypingText.textContent = `✍️ ${peerName} يكتب الآن...`;
    el.dmTypingIndicator.classList.remove("hidden");
  } else {
    el.dmTypingIndicator.classList.add("hidden");
  }
}

function listenDmTyping() {
  if (!rtdb.ready) return;
  const { ref, onValue } = rtdb.api;
  onValue(ref(rtdb.db, "dmTyping"), (snap) => {
    rtdb.dmTypingMap = snap.val() || {};
    renderDmTypingIndicator();
  });
  if (!rtdb.dmTypingPollStarted) {
    rtdb.dmTypingPollStarted = true;
    setInterval(renderDmTypingIndicator, 900);
  }
}

function listenDms() {
  if (!rtdb.ready) return;
  const { ref, onValue } = rtdb.api;
  onValue(ref(rtdb.db, "dms"), (snap) => {
    const val = snap.val() || {};
    let newIncoming = null;

    for (const [threadKey, msgsObj] of Object.entries(val)) {
      const parts = threadKey.split("__");
      if (!parts.includes(state.currentUser.uid)) continue;
      const peerUid = parts[0] === state.currentUser.uid ? parts[1] : parts[0];
      const msgs = Object.entries(msgsObj || {})
        .map(([id, m]) => ({ ...m, id }))
        .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));

      state.dmThreads[peerUid] = msgs;

      for (const m of msgs) {
        if (!state.seenDmIds.has(m.id)) {
          state.seenDmIds.add(m.id);
          if (rtdb.initialDmLoaded && !isMe(m.uid)) {
            const modalOpen = !document.getElementById("dmWindowModal").classList.contains("hidden");
            if (!modalOpen || state.activeDmUid !== peerUid) {
              state.dmUnreadTotal += 1;
              if (peerUid !== "__system__" && msgs.length === 1) state.dmRequestsCount += 1;
              newIncoming = { name: m.senderName || "عضو", peerUid };
            }
          }
        }
      }
    }

    rtdb.initialDmLoaded = true;
    updateDmBadge();
    updateNotifyBadges();
    renderMembers();
    if (!document.getElementById("dmInboxModal").classList.contains("hidden")) renderDmInboxModal();
    if (!document.getElementById("dmWindowModal").classList.contains("hidden") && state.activeDmUid) {
      renderDmMessages();
    }
    if (newIncoming) {
      showToast(`✉️ رسالة خاصة جديدة من ${newIncoming.name}`);
    }
  });
}

function listenBans() {
  if (!rtdb.ready) return;
  const { ref, onValue } = rtdb.api;
  onValue(ref(rtdb.db, "bans"), (snap) => {
    const val = snap.val() || {};
    const now = Date.now();
    const activeOnly = (obj) =>
      Object.entries(obj || {})
        .map(([id, item]) => ({ ...item, id }))
        .filter((item) => item && (!item.expiresAt || Number(item.expiresAt) > now));

    state.bannedIps = activeOnly(val.ips);
    state.bannedNames = activeOnly(val.names);
    state.bannedDevices = activeOnly(val.devices);
    state.kickedRecords = Object.entries(val.kicks || {})
      .map(([id, item]) => ({ ...item, id }))
      .filter((item) => item && Number(item.expiresAt || 0) > now);

    const stillBannedRemote =
      state.bannedDevices.some((b) => b.deviceFp === state.currentUser.deviceFp) ||
      state.bannedIps.some((b) => b.ip === state.currentUser.ip) ||
      state.bannedNames.some((b) => (b.name || "").toLowerCase() === state.currentUser.name.trim().toLowerCase());

    if (!stillBannedRemote && readLocalBanLock()) {
      clearLocalBanLock();
    }

    const stillKickedRemote = state.kickedRecords.some(
      (k) =>
        k.deviceFp === state.currentUser.deviceFp ||
        (k.ip && k.ip === state.currentUser.ip) ||
        (k.accountId && state.currentUser.accountId && k.accountId === state.currentUser.accountId) ||
        (k.name && k.name.toLowerCase() === state.currentUser.name.trim().toLowerCase())
    );
    if (!stillKickedRemote && readLocalKickLock()) {
      clearLocalKickLock();
    }

    checkIfCurrentUserBanned();
    if (!document.getElementById("adminModal").classList.contains("hidden")) renderAdminModal();
  });
}

function listenSupportContacts() {
  if (!rtdb.ready) return;
  const { ref, query, limitToLast, onValue } = rtdb.api;
  onValue(query(ref(rtdb.db, "supportContacts"), limitToLast(30)), (snap) => {
    const val = snap.val() || {};
    state.supportContacts = Object.entries(val)
      .map(([id, item]) => ({ ...item, id }))
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    if (!document.getElementById("adminModal").classList.contains("hidden")) renderAdminModal();
  });
}

function listenProfileSocials() {
  if (!rtdb.ready) return;
  const { ref, onValue } = rtdb.api;
  onValue(ref(rtdb.db, "profileLikes"), (snap) => {
    state.profileLikes = snap.val() || {};
  });
  onValue(ref(rtdb.db, "profileVisitors"), (snap) => {
    state.profileVisitors = snap.val() || {};
    if (!document.getElementById("mainMenuModal")?.classList.contains("hidden")) {
      renderMainMenu();
    }
  });
}

function listenSystem() {
  if (!rtdb.ready) return;
  const { ref, onValue } = rtdb.api;
  onValue(ref(rtdb.db, "system"), (snap) => {
    const val = snap.val();
    if (!val) return;
    if (typeof val.allowGuests === "boolean") {
      state.allowGuests = val.allowGuests;
      if (el.allowGuestsToggle) el.allowGuestsToggle.checked = val.allowGuests;
      if (el.allowGuestsSelect) el.allowGuestsSelect.value = val.allowGuests ? "yes" : "no";
    }
    if (typeof val.slowMode === "boolean") {
      state.slowMode = val.slowMode;
      if (el.slowModeToggle) el.slowModeToggle.checked = val.slowMode;
    }
    if (typeof val.blockLinks === "boolean") {
      state.blockLinks = val.blockLinks;
      if (el.blockLinksToggle) el.blockLinksToggle.checked = val.blockLinks;
    }
    if (typeof val.allowPublicMedia === "boolean") {
      state.allowPublicMedia = val.allowPublicMedia;
      if (el.allowPublicMediaToggle) el.allowPublicMediaToggle.checked = val.allowPublicMedia;
    }
    if (val.maintenance) {
      state.maintenanceMode = Boolean(val.maintenance.enabled);
      if (typeof val.maintenance.message === "string" && val.maintenance.message) {
        state.maintenanceMessage = val.maintenance.message;
      }
      if (el.maintenanceModeToggle) el.maintenanceModeToggle.checked = state.maintenanceMode;
      if (el.maintenanceModeSelect) el.maintenanceModeSelect.value = state.maintenanceMode ? "on" : "off";
      if (el.maintenanceMessageInput) el.maintenanceMessageInput.value = state.maintenanceMessage;
      applyMaintenanceGate();
    }
    if (Array.isArray(val.badWords)) {
      state.badWords = val.badWords;
    }
    if (val.ownerEntranceConfig) {
      state.ownerEntranceConfig = { ...state.ownerEntranceConfig, ...val.ownerEntranceConfig };
    }
    if (val.siteSettings) {
      state.siteSettings = { ...state.siteSettings, ...val.siteSettings };
    }
    if (val.storePrices) {
      state.storePrices = { ...DEFAULT_STORE_PRICES, ...val.storePrices };
    }
    if (val.displaySettings) {
      state.displaySettings = { ...state.displaySettings, ...val.displaySettings };
    }
    if (val.modules) {
      state.modules = { ...state.modules, ...val.modules };
    }
    if (val.addons) {
      state.addons = { ...state.addons, ...val.addons };
    }
    if (val.aiBotSettings) {
      state.aiBotSettings = { ...state.aiBotSettings, ...val.aiBotSettings };
    }
    if (val.rolePermissions) {
      for (const [k, cfg] of Object.entries(val.rolePermissions)) {
        if (k !== "site_owner" && state.rolePermissions[k]) {
          state.rolePermissions[k].locked = Boolean(cfg.locked);
          if (cfg.perms) state.rolePermissions[k].perms = { ...state.rolePermissions[k].perms, ...cfg.perms };
        }
      }
    }
    applyRuntimeAddonModuleUI();
    updateConnectionLabels();
    if (!document.getElementById("adminModal").classList.contains("hidden")) renderAdminModal();
  });
}

function syncSystemToFirebase() {
  if (!rtdb.ready) return;
  const { ref, set } = rtdb.api;
  set(ref(rtdb.db, "system"), stripUndefined({
    allowGuests: state.allowGuests,
    slowMode: state.slowMode,
    blockLinks: state.blockLinks,
    allowPublicMedia: state.allowPublicMedia,
    maintenance: {
      enabled: state.maintenanceMode,
      message: state.maintenanceMessage
    },
    badWords: state.badWords,
    ownerEntranceConfig: state.ownerEntranceConfig,
    siteSettings: state.siteSettings,
    storePrices: state.storePrices,
    displaySettings: state.displaySettings,
    modules: state.modules,
    addons: state.addons,
    aiBotSettings: state.aiBotSettings,
    rolePermissions: {
      super_admin: state.rolePermissions.super_admin,
      owner: state.rolePermissions.owner,
      admin: state.rolePermissions.admin,
      moderator: state.rolePermissions.moderator
    }
  })).catch(() => {});
}

function listenAccounts() {
  if (!rtdb.ready) return;
  const { ref, onValue, set } = rtdb.api;
  onValue(ref(rtdb.db, "accounts"), (snap) => {
    const val = snap.val() || {};
    if (!val.acc_site_owner) {
      const cachedOwner = readAccountsCache().find((a) => a.accountId === "acc_site_owner") || DEFAULT_SITE_OWNER;
      set(ref(rtdb.db, "accounts/acc_site_owner"), stripUndefined(cachedOwner)).catch(() => {});
      val.acc_site_owner = cachedOwner;
    }

    const list = [];
    for (const [fbKey, acc] of Object.entries(val)) {
      if (!acc || !acc.name) continue;
      list.push({ ...acc, accountId: acc.accountId || fbKey });
    }
    state.registeredAccounts = list;
    state.accountsLoadedFromFirebase = true;
    saveAccountsCache(list);

    if (state.isLoggedIn && state.currentUser.isRegistered && state.currentUser.accountId) {
      const myAcc = list.find((a) => a.accountId === state.currentUser.accountId);
      if (myAcc) {
        let accChanged = false;
        if (myAcc.rank && myAcc.rank !== state.currentUser.rank) {
          state.currentUser.rank = myAcc.rank;
          state.currentUser.blueVerified = Boolean(RANKS[myAcc.rank]?.verified);
          accChanged = true;
        }
        if (Boolean(myAcc.framesUnlocked) !== Boolean(state.currentUser.framesUnlocked)) {
          state.currentUser.framesUnlocked = Boolean(myAcc.framesUnlocked);
          accChanged = true;
        }
        if (typeof myAcc.diamonds === "number" && (myAcc.diamondsUpdatedAt || 0) > state.lastDiamondsSyncTs) {
          state.lastDiamondsSyncTs = myAcc.diamondsUpdatedAt || Date.now();
          state.currentUser.diamonds = Math.max(0, Number(myAcc.diamonds) || 0);
          accChanged = true;
        }
        if (accChanged) {
          updateAdminVisibility();
          syncUserCard();
          syncPresenceToFirebase();
          saveSessionState();
          if (!document.getElementById("mainMenuModal")?.classList.contains("hidden")) renderMainMenu();
        }
      }
    }
    if (!document.getElementById("adminModal").classList.contains("hidden")) renderAdminModal();
  });
}

function compressImageDataUrl(file, maxDim = 720, quality = 0.78) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => resolve(typeof reader.result === "string" ? reader.result : "");
      img.src = typeof reader.result === "string" ? reader.result : "";
    };
    reader.readAsDataURL(file);
  });
}

/* =====================================================================
   الحظر الصارم + الجلسة (10 دقائق غياب) + حماية الفلود
   ===================================================================== */
function saveLocalKickLock(entry) {
  const json = JSON.stringify(entry);
  try { localStorage.setItem("zozo_kick_lock_v1", json); } catch { /* ignore */ }
  writeCookie("zozo_kick_lock_v1", json);
  idbPut("zozo_kick_lock_v1", json);
}

function readLocalKickLock() {
  let raw = "";
  try { raw = localStorage.getItem("zozo_kick_lock_v1") || ""; } catch { /* ignore */ }
  if (!raw) raw = readCookie("zozo_kick_lock_v1");
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && parsed.expiresAt && Date.now() >= Number(parsed.expiresAt)) {
      clearLocalKickLock();
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function clearLocalKickLock() {
  try { localStorage.removeItem("zozo_kick_lock_v1"); } catch { /* ignore */ }
  removeCookie("zozo_kick_lock_v1");
  idbPut("zozo_kick_lock_v1", "");
}

function formatRemainingMs(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

let kickCountdownInterval = null;

function saveSessionState() {
  if (!state.isLoggedIn) return;
  try {
    const u = state.currentUser;
    const snapshot = {
      isLoggedIn: true,
      uid: u.uid,
      activeRoomId: state.activeRoomId,
      lastActiveAt: Date.now(),
      profile: {
        uid: u.uid,
        accountId: u.accountId || "",
        name: u.name,
        age: u.age || "",
        bio: u.bio || "",
        avatarUrl: (u.avatarUrl || "").length < 180000 ? u.avatarUrl : "",
        color: u.color,
        msgColor: u.msgColor,
        msgBgColor: u.msgBgColor || "",
        msgWeight: u.msgWeight || (u.msgBold ? "bold" : "normal"),
        msgBold: Boolean(u.msgBold || u.msgWeight === "bold"),
        msgItalic: Boolean(u.msgItalic),
        ringColor: u.ringColor,
        nickBg: u.nickBg || "",
        movingNick: u.movingNick || "",
        nickGif: u.nickGif || "",
        rank: u.rank,
        isRegistered: Boolean(u.isRegistered),
        nickPerksGranted: Boolean(u.nickPerksGranted),
        framesUnlocked: Boolean(u.framesUnlocked),
        blueVerified: Boolean(u.blueVerified),
        avatarAnim: u.avatarAnim || "none",
        font: u.font || "'Cairo', sans-serif",
        publicMsgCount: u.publicMsgCount || 0,
        xp: u.xp || 0,
        level: u.level || 1,
        diamonds: Number(u.diamonds ?? 0),
        presenceStatus: u.presenceStatus || "online",
        stealth: Boolean(u.stealth),
        dmLocked: Boolean(u.dmLocked),
        profileStyle: u.profileStyle || "enhanced",
        isDj: Boolean(u.isDj),
        friends: Array.isArray(u.friends) ? u.friends : [],
        blockedUids: Array.isArray(u.blockedUids) ? u.blockedUids : [],
        muted: Boolean(u.muted),
        mutedUntil: Number(u.mutedUntil || 0),
        muteLabel: u.muteLabel || "",
        busy: Boolean(u.busy)
      }
    };
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(snapshot));
  } catch { /* ignore */ }
}

function clearSessionState() {
  try { localStorage.removeItem(SESSION_STORAGE_KEY); } catch { /* ignore */ }
}

function checkSessionTimeoutOnReturn() {
  if (!state.isLoggedIn) return false;
  const timeoutMs = Math.max(1, Number(state.siteSettings.sessionTimeoutMin) || 10) * 60 * 1000;
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (parsed && Date.now() - (parsed.lastActiveAt || 0) >= timeoutMs) {
      logoutToLanding(true);
      showToast(`⏱️ انتهت الجلسة لمرور ${Math.round(timeoutMs / 60000)} دقائق على خروجك، يرجى تسجيل الدخول مجدداً`);
      return true;
    }
  } catch { /* ignore */ }
  saveSessionState();
  return false;
}

function restoreSessionIfValid() {
  const timeoutMs = Math.max(1, Number(state.siteSettings.sessionTimeoutMin) || 10) * 60 * 1000;
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.isLoggedIn || !parsed.profile) return false;
    if (Date.now() - (parsed.lastActiveAt || 0) >= timeoutMs) {
      clearSessionState();
      return false;
    }
    if (parsed.activeRoomId) state.activeRoomId = parsed.activeRoomId;
    enterChatAsUser(parsed.profile, { silentJoin: true });
    return true;
  } catch {
    return false;
  }
}

function checkIfCurrentUserBanned() {
  if (isSiteOwner(state.currentUser)) {
    clearInterval(kickCountdownInterval);
    kickCountdownInterval = null;
    el.banLockOverlay.classList.add("hidden");
    return false;
  }

  const now = Date.now();
  let localLock = readLocalBanLock();
  if (localLock && localLock.expiresAt && now >= Number(localLock.expiresAt)) {
    clearLocalBanLock();
    localLock = null;
  }

  const deviceMatch = state.bannedDevices.find((b) => b.deviceFp === state.currentUser.deviceFp && (!b.expiresAt || b.expiresAt > now));
  const ipMatch = state.bannedIps.find((b) => b.ip === state.currentUser.ip && (!b.expiresAt || b.expiresAt > now));
  const nameMatch = state.bannedNames.find(
    (b) => (b.name || "").toLowerCase() === state.currentUser.name.trim().toLowerCase() && (!b.expiresAt || b.expiresAt > now)
  );

  const activeBan = deviceMatch || ipMatch || nameMatch || localLock;
  if (activeBan) {
    if ((state.currentUser.rank === "super_admin" || state.currentUser.rank === "owner") && activeBan.bannedByRank !== "site_owner") {
      el.banLockOverlay.classList.add("hidden");
      return false;
    }
    const reasonText = activeBan.reason || "مخالفة قوانين الدردشة";
    const durText = activeBan.durationLabel || "دائم";
    saveLocalBanLock({
      target: activeBan.ip || activeBan.name || activeBan.deviceFp || state.currentUser.ip,
      reason: reasonText,
      durationLabel: durText,
      expiresAt: Number(activeBan.expiresAt || 0),
      bannedBy: activeBan.bannedBy || "الإدارة",
      bannedByRank: activeBan.bannedByRank || ""
    });
    clearSessionState();
    el.banLockTitle.textContent = activeBan.expiresAt ? `⛔ تم حجـبك مؤقتاً (${durText})` : "تم حجب وصولك نهائياً من الموقع";
    el.banLockReason.textContent = `السبب: ${reasonText} (بواسطة: ${activeBan.bannedBy || "الإدارة"})`;
    el.banLockTarget.textContent = activeBan.ip || activeBan.name || activeBan.target || state.currentUser.ip;
    el.banLockOverlay.classList.remove("hidden");
    el.landingScreen.classList.add("hidden");
    el.appShell.classList.add("hidden");
    state.isLoggedIn = false;
    removePresenceFromFirebase();
    return true;
  }

  const localKick = readLocalKickLock();
  const remoteKick = state.kickedRecords.find(
    (k) =>
      Number(k.expiresAt || 0) > now &&
      (k.deviceFp === state.currentUser.deviceFp ||
        (k.ip && k.ip === state.currentUser.ip) ||
        (k.accountId && state.currentUser.accountId && k.accountId === state.currentUser.accountId) ||
        (k.name && k.name.toLowerCase() === state.currentUser.name.trim().toLowerCase()))
  );
  const activeKick = remoteKick || localKick;
  if (activeKick && Number(activeKick.expiresAt || 0) > now) {
    saveLocalKickLock(activeKick);
    clearSessionState();
    const updateKickOverlay = () => {
      const rem = Number(activeKick.expiresAt) - Date.now();
      if (rem <= 0) {
        clearInterval(kickCountdownInterval);
        kickCountdownInterval = null;
        clearLocalKickLock();
        el.banLockOverlay.classList.add("hidden");
        if (!state.isLoggedIn) el.landingScreen.classList.remove("hidden");
        showToast("✅ انتهت مدة الطرد، يمكنك الدخول الآن");
        return;
      }
      el.banLockTitle.textContent = `🥾 تم طردك مؤقتاً (${activeKick.durationLabel || "مؤقت"})`;
      el.banLockReason.textContent = `السبب: ${activeKick.reason || "مخالفة قوانين الدردشة"} • بواسطة: ${activeKick.kickedBy || "الإدارة"}`;
      el.banLockTarget.textContent = `الوقت المتبقي للعودة: ${formatRemainingMs(rem)}`;
    };
    updateKickOverlay();
    clearInterval(kickCountdownInterval);
    kickCountdownInterval = setInterval(updateKickOverlay, 1000);
    el.banLockOverlay.classList.remove("hidden");
    el.landingScreen.classList.add("hidden");
    el.appShell.classList.add("hidden");
    state.isLoggedIn = false;
    removePresenceFromFirebase();
    return true;
  }

  clearInterval(kickCountdownInterval);
  kickCountdownInterval = null;
  el.banLockOverlay.classList.add("hidden");
  if (!state.isLoggedIn && el.maintenanceOverlay?.classList.contains("hidden")) {
    el.landingScreen.classList.remove("hidden");
  }
  return false;
}

function renderTextWithSmileys(container, text, msg = null) {
  container.textContent = "";
  let str = String(text || "");
  const mentionTargetName = msg?.mentionTarget?.name;

  const appendPlainWithMentions = (segment) => {
    if (!segment) return;
    if (mentionTargetName) {
      const idx = segment.indexOf(mentionTargetName);
      if (idx !== -1) {
        const before = segment.slice(0, idx);
        const after = segment.slice(idx + mentionTargetName.length);
        if (before) container.appendChild(document.createTextNode(before));
        const chip = document.createElement("span");
        chip.className = "chat-inline-mention";
        chip.textContent = `↩ ${mentionTargetName}`;
        container.appendChild(chip);
        if (after) appendPlainWithMentions(after);
        return;
      }
    }
    container.appendChild(document.createTextNode(segment));
  };

  const regex = /(\[s:[a-z]+\]|\[w:[a-z_]+\])/g;
  const parts = str.split(regex);
  for (const part of parts) {
    if (CLASSIC_SMILEYS[part]) {
      const img = document.createElement("img");
      img.className = "chat-smiley-img";
      img.src = CLASSIC_SMILEYS[part];
      img.alt = part;
      container.appendChild(img);
    } else if (ANIMATED_WORDS[part]) {
      const wCfg = ANIMATED_WORDS[part];
      const badge = document.createElement("span");
      badge.className = `chat-word-sticker word-style-${wCfg.style}`;
      badge.textContent = wCfg.text;
      container.appendChild(badge);
    } else if (part) {
      appendPlainWithMentions(part);
    }
  }
}

function populateGuestAgeSelect() {
  if (!el.guestAgeSelect) return;
  el.guestAgeSelect.innerHTML = `<option value="">اختر العمر...</option>`;
  for (let age = 18; age <= 65; age++) {
    const o = document.createElement("option");
    o.value = String(age);
    o.textContent = `${age} سنة`;
    el.guestAgeSelect.appendChild(o);
  }
}

function enterChatAsUser(profileUpdates, opts = {}) {
  Object.assign(state.currentUser, profileUpdates);
  state.isLoggedIn = true;
  if (checkIfCurrentUserBanned()) return;
  if (applyMaintenanceGate()) return;

  saveSessionState();
  el.landingScreen.classList.add("hidden");
  el.appShell.classList.remove("hidden");
  syncUserCard();
  syncComposerFormatUI();
  updateAdminVisibility();
  updateDmLockUI();
  rebuildMembersList();
  renderRooms();
  renderMembers();
  renderMessages();
  updateDmBadge();
  updateNotifyBadges();
  syncPresenceToFirebase();
  listenUserPromotions();
  updateConnectionLabels();

  if (!opts.silentJoin && !state.currentUser.stealth) {
    if (state.displaySettings.joinAlerts !== false && state.aiBotSettings.welcomeBot !== false) {
      pushRoomMessage(state.activeRoomId, {
        kind: "join",
        uid: state.currentUser.uid,
        name: state.currentUser.name,
        rank: state.currentUser.rank,
        blueVerified: Boolean(state.currentUser.blueVerified || RANKS[state.currentUser.rank]?.verified),
        avatarUrl: state.currentUser.avatarUrl,
        color: state.currentUser.color,
        ringColor: state.currentUser.ringColor,
        nickBg: state.currentUser.nickBg,
        movingNick: state.currentUser.movingNick,
        nickGif: state.currentUser.nickGif,
        avatarAnim: state.currentUser.avatarAnim,
        text: `انضم إلى غرفة ${state.rooms.find((r) => r.id === state.activeRoomId)?.name || "زوزو العرب"}`
      });
    }

    if (state.currentUser.rank === "site_owner") {
      triggerSiteOwnerEntrance(state.activeRoomId);
    }
  } else if (state.currentUser.stealth) {
    showToast("👻 دخلت الغرفة بوضع متخفي بنجاح");
  }
}

function logoutToLanding(clearSession = true) {
  state.isLoggedIn = false;
  if (clearSession) clearSessionState();
  removePresenceFromFirebase();
  Object.assign(state.currentUser, {
    accountId: "",
    name: "مستخدم",
    age: "",
    bio: "",
    avatarUrl: "",
    nickBg: "",
    movingNick: "",
    nickGif: "",
    rank: "member",
    isRegistered: false,
    nickPerksGranted: false,
    framesUnlocked: false,
    blueVerified: false,
    avatarAnim: "none",
    isDj: false,
    publicMsgCount: 0,
    xp: 0,
    level: 1,
    diamonds: 0,
    presenceStatus: "online",
    stealth: false,
    dmLocked: false,
    muted: false,
    mutedUntil: 0,
    muteLabel: ""
  });
  el.headerAvatarMenu.classList.add("hidden");
  el.maintenanceOverlay?.classList.add("hidden");
  el.appShell.classList.add("hidden");
  closeModal("adminModal");
  closeModal("mainMenuModal");
  closeModal("featureSheetModal");
  closeModal("settingsModal");
  closeModal("nickCustomModal");
  closeModal("stealthEntranceModal");
  if (!checkIfCurrentUserBanned()) {
    el.landingScreen.classList.remove("hidden");
  }
  toggleSidebar(false);
  updateConnectionLabels();
}

function addAdminLog(text) {
  state.adminLogs.unshift(`${formatNow()} — ${text}`);
  state.adminLogs = state.adminLogs.slice(0, 30);
}

function createStyledNameElement(userObj, tag = "span") {
  const bgClass = normalizeNickBg(userObj.nickGif || userObj.nickBg || "");
  const movingClassRaw = normalizeMovingNick(userObj.movingNick || "");
  const movingClass = movingClassRaw ? `moving-nick ${movingClassRaw}` : "";
  if (bgClass) {
    const pill = document.createElement(tag);
    pill.className = `sender-name nick-pill-wrap ${bgClass}`;
    const inner = document.createElement("span");
    inner.className = movingClass;
    inner.textContent = userObj.name;
    pill.appendChild(inner);
    return pill;
  }
  const elName = document.createElement(tag);
  elName.className = `sender-name ${movingClass}`.trim();
  elName.textContent = userObj.name;
  if (!movingClass) elName.style.color = userObj.color || "#0284c7";
  return elName;
}

function fillAvatarElement(avEl, userObj) {
  avEl.textContent = "";
  if (userObj.avatarUrl) {
    const img = document.createElement("img");
    img.className = "avatar-img";
    img.src = userObj.avatarUrl;
    img.alt = userObj.name;
    avEl.appendChild(img);
  } else {
    avEl.textContent = (userObj.name || "ز").replace(/[^\p{L}\p{N}]/gu, "").charAt(0) || (userObj.name || "ز").trim().charAt(0);
    avEl.style.background = userObj.rank === "site_owner"
      ? "linear-gradient(135deg, #7f1d1d, #09090b, #d97706)"
      : `linear-gradient(135deg, ${userObj.color || "#0ea5e9"}, #312e81)`;
  }
  const frameId = normalizeFrameId(userObj.avatarAnim);
  if (frameId === "none") {
    avEl.style.borderColor = userObj.rank === "site_owner" ? "#fbbf24" : (userObj.ringColor || "#0ea5e9");
    avEl.style.boxShadow = `0 0 8px ${userObj.rank === "site_owner" ? "#ef4444" : (userObj.ringColor || "#0ea5e9")}55`;
  } else {
    avEl.style.borderColor = "";
    avEl.style.boxShadow = "";
  }
}

function getAvatarAnimClass(userObj) {
  const anim = normalizeFrameId(userObj?.avatarAnim);
  if (anim !== "none" && canUseFramePerks(userObj)) {
    return `frame-${anim}`;
  }
  if (userObj?.rank === "site_owner") return "anim-owner-abyss";
  return "";
}

function createStyledAvatar(userObj) {
  const av = document.createElement("span");
  av.className = `avatar ${getAvatarAnimClass(userObj)}`.trim();
  fillAvatarElement(av, userObj);
  const dot = document.createElement("i");
  dot.className = `avatar-status-dot ${userObj.busy ? "busy" : ""}`;
  av.appendChild(dot);
  return av;
}

function renderRooms() {
  el.roomsList.textContent = "";
  for (const room of state.rooms) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `room-item ${room.id === state.activeRoomId ? "active" : ""}`;
    const textWrap = document.createElement("div");
    textWrap.className = "room-item-text";
    const name = document.createElement("span");
    name.className = "room-name";
    name.textContent = room.locked ? `🔒 ${room.name}` : room.name;
    const desc = document.createElement("span");
    desc.className = "room-desc";
    desc.textContent = room.topic;
    textWrap.append(name, desc);
    const badge = document.createElement("span");
    badge.className = "room-count";
    badge.textContent = room.unread > 0 ? `+${room.unread}` : String(room.online || 0);
    btn.append(textWrap, badge);
    btn.addEventListener("click", () => switchRoom(room));
    li.appendChild(btn);
    el.roomsList.appendChild(li);
  }
}

function switchRoom(room) {
  state.activeRoomId = room.id;
  room.unread = 0;
  el.activeRoomTitle.textContent = room.name;
  el.activeRoomTopic.textContent = room.topic;
  el.roomLockBadge.classList.toggle("hidden", !room.locked);
  clearReply();
  subscribeRoomMessages(room.id);
  syncPresenceToFirebase();
  saveSessionState();
  updateConnectionLabels();
  renderRooms();
  renderMessages();
  toggleSidebar(false);
  if (state.isLoggedIn && state.currentUser.rank === "site_owner" && !state.currentUser.stealth) {
    triggerSiteOwnerEntrance(room.id);
  }
}

function renderMembers() {
  const term = el.memberSearchInput.value.trim().toLowerCase();
  const seen = new Set();
  const all = [state.currentUser, ...state.members].filter((m) => {
    if (!m || !m.uid || m.stealth || seen.has(m.uid)) return false;
    seen.add(m.uid);
    const bioTxt = (m.bio || "").toLowerCase();
    const rankTxt = (m.rank === "member" ? "عضو" : (RANKS[m.rank]?.label || "")).toLowerCase();
    return (
      m.name.toLowerCase().includes(term) ||
      bioTxt.includes(term) ||
      rankTxt.includes(term)
    );
  });

  el.membersGroupedContainer.textContent = "";

  const rankOrder = ["site_owner", "super_admin", "owner", "admin", "moderator", "host", "plus", "verified", "member"];
  for (const rKey of rankOrder) {
    const groupMembers = all.filter((m) => m.rank === rKey);
    if (!groupMembers.length) continue;

    const rInfo = RANKS[rKey];
    const header = document.createElement("div");
    header.className = `rank-section-header rank-header-${rKey}`;
    const iconRight = document.createElement("span");
    iconRight.textContent = rInfo.iconLeft;
    const title = document.createElement("span");
    title.textContent = `${rInfo.groupTitle} ⬅ (${groupMembers.length})`;
    const iconLeft = document.createElement("span");
    iconLeft.textContent = rInfo.iconLeft;
    header.append(iconRight, title, iconLeft);
    el.membersGroupedContainer.appendChild(header);

    for (const m of groupMembers) {
      const card = document.createElement("div");
      const highlightCls = rKey === "site_owner"
        ? "card-highlight-site-owner"
        : (rKey === "super_admin" || rKey === "owner" ? "card-highlight-super" : "");
      card.className = `member-card-pro ${highlightCls}`;
      const right = document.createElement("div");
      right.className = "member-card-right";
      right.appendChild(createStyledAvatar(m));
      const textCol = document.createElement("div");
      textCol.className = "member-card-text";
      const nameRow = document.createElement("div");
      nameRow.className = "member-name-row";
      nameRow.appendChild(createStyledNameElement(m, "span"));
      if (m.blueVerified || rInfo.verified) {
        const tick = document.createElement("span");
        tick.className = "blue-verified-badge";
        nameRow.appendChild(tick);
      }
      const bioLine = document.createElement("div");
      bioLine.className = "member-bio-line";
      const customBio = (m.bio || "").trim();
      const fallbackRole = rKey === "member" ? "عضو" : rInfo.label;
      bioLine.textContent = m.muted
        ? `🔇 مكتوم (${m.muteLabel || "مؤقتاً"})`
        : `🟢 ${customBio || fallbackRole}`;
      textCol.append(nameRow, bioLine);
      right.appendChild(textCol);

      const leftEmblem = document.createElement("span");
      leftEmblem.className = "member-rank-emblem";
      leftEmblem.textContent = rInfo.emblem;
      card.append(right, leftEmblem);

      card.addEventListener("click", () => {
        openMemberActionPopup(isMe(m.uid) ? state.currentUser : m);
      });
      el.membersGroupedContainer.appendChild(card);
    }
  }
}

/* =====================================================================
   ملف الشخصي + بطاقة إجراءات العضو + زوار ملفي
   ===================================================================== */
function getProfileVisitorKey(userObj) {
  return safeFbKey(userObj?.accountId || userObj?.uid);
}

function getMyProfileVisitors(u = state.currentUser) {
  const keys = Array.from(new Set([getProfileVisitorKey(u), safeFbKey(u?.uid)].filter(Boolean)));
  const merged = new Map();
  for (const k of keys) {
    const bucket = state.profileVisitors[k] || {};
    for (const v of Object.values(bucket)) {
      if (!v || !v.name) continue;
      const dedupeKey = v.accountId || v.uid || v.name;
      const prev = merged.get(dedupeKey);
      if (!prev || (v.ts || 0) > (prev.ts || 0)) merged.set(dedupeKey, v);
    }
  }
  return Array.from(merged.values()).sort((a, b) => (b.ts || 0) - (a.ts || 0));
}

function logProfileVisit(target) {
  if (!target || !target.uid || isMe(target.uid)) return;
  if (state.currentUser.stealth) return;
  if (state.siteSettings.enableProfileVisitors === false) return;
  const key = getProfileVisitorKey(target);
  const viewerKey = safeFbKey(state.currentUser.accountId || state.currentUser.uid);
  const entry = {
    uid: state.currentUser.uid,
    accountId: state.currentUser.accountId || "",
    name: state.currentUser.name,
    rank: state.currentUser.rank,
    avatarUrl: state.currentUser.avatarUrl || "",
    color: state.currentUser.color || "#0284c7",
    time: formatNow(),
    ts: Date.now()
  };
  const bucket = state.profileVisitors[key] || (state.profileVisitors[key] = {});
  bucket[viewerKey] = entry;
  if (rtdb.ready) {
    const { ref, set } = rtdb.api;
    set(ref(rtdb.db, `profileVisitors/${key}/${viewerKey}`), stripUndefined(entry)).catch(() => {});
  }
}

function openUserProfileModal(member) {
  const target = isMe(member.uid) ? state.currentUser : member;
  state.profileTargetUid = target.uid;
  logProfileVisit(target);

  el.profileModalAvatar.className = `avatar avatar-xl ${getAvatarAnimClass(target)}`.trim();
  fillAvatarElement(el.profileModalAvatar, target);

  el.profileModalNameWrap.textContent = "";
  el.profileModalNameWrap.appendChild(createStyledNameElement(target, "strong"));
  if (target.blueVerified || RANKS[target.rank]?.verified) {
    const tick = document.createElement("span");
    tick.className = "blue-verified-badge";
    el.profileModalNameWrap.appendChild(tick);
  }

  const presenceLabels = {
    online: "متصل أونلاين 🟢",
    away: "بعيد 🌙",
    busy: "مشغول ⛔"
  };

  const roleLabel = target.rank === "member" ? "عضو" : (RANKS[target.rank]?.label || "عضو");
  el.profileModalRank.className = `rank-badge rank-${target.rank || "member"}`;
  el.profileModalRank.textContent = roleLabel;
  el.profileModalStatus.textContent = target.muted
    ? `🔇 مكتوم (${target.muteLabel || "مؤقت"})`
    : roleLabel;
  el.profileModalBio.textContent = (target.bio || "").trim() || "لا توجد سيرة ذاتية بعد.";

  const targetLikeKey = safeFbKey(target.uid);
  const likeObj = state.profileLikes[targetLikeKey] || {};
  const likesCount = Object.keys(likeObj).length;
  const iLiked = Boolean(likeObj[safeFbKey(state.currentUser.uid)]);
  const pubCount = Number(target.publicMsgCount || 0);

  el.profileModalStats.textContent = "";
  const stats = [
    { label: "الرتبة", value: roleLabel },
    { label: "المستوى", value: `المستوى ${target.level || 1} • ${pubCount % 10}/10 بالعام` },
    { label: "الحالة", value: presenceLabels[target.presenceStatus || (target.busy ? "busy" : "online")] || "متصل 🟢" },
    { label: "الإعجابات ❤️", value: `${likesCount} إعجاب` }
  ];
  for (const st of stats) {
    const box = document.createElement("div");
    box.className = "profile-stat-box";
    const sm = document.createElement("small");
    sm.textContent = st.label;
    const str = document.createElement("strong");
    str.textContent = st.value;
    box.append(sm, str);
    el.profileModalStats.appendChild(box);
  }

  el.profileModalActions.textContent = "";
  if (isMe(target.uid)) {
    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "action-popup-btn primary";
    editBtn.textContent = "✏️ تعديل الملف الشخصي والصورة";
    editBtn.addEventListener("click", () => {
      closeModal("userProfileModal");
      openSettingsStudio();
    });
    el.profileModalActions.appendChild(editBtn);

    if (canUseNickStudio(target)) {
      const nickBtn = document.createElement("button");
      nickBtn.type = "button";
      nickBtn.className = "action-popup-btn grant";
      nickBtn.textContent = "✨ تخصيص النك والإطار";
      nickBtn.addEventListener("click", () => {
        closeModal("userProfileModal");
        openNickStudio();
      });
      el.profileModalActions.appendChild(nickBtn);
    }
  } else {
    const dmBtn = document.createElement("button");
    dmBtn.type = "button";
    dmBtn.className = "action-popup-btn primary";
    dmBtn.textContent = "💬 مراسلة في الخاص";
    dmBtn.addEventListener("click", () => {
      closeModal("userProfileModal");
      openDmWithMember(target);
    });
    el.profileModalActions.appendChild(dmBtn);

    if (state.modules.profileLikes !== false) {
      const likeBtn = document.createElement("button");
      likeBtn.type = "button";
      likeBtn.className = `action-popup-btn ${iLiked ? "danger" : "grant"}`;
      likeBtn.textContent = iLiked ? `💔 إلغاء الإعجاب (${likesCount})` : `❤️ إعجاب بالملف (${likesCount})`;
      likeBtn.addEventListener("click", () => {
        const meKey = safeFbKey(state.currentUser.uid);
        const curBucket = state.profileLikes[targetLikeKey] || (state.profileLikes[targetLikeKey] = {});
        if (curBucket[meKey]) {
          delete curBucket[meKey];
          if (rtdb.ready) {
            const { ref, remove } = rtdb.api;
            remove(ref(rtdb.db, `profileLikes/${targetLikeKey}/${meKey}`)).catch(() => {});
          }
          showToast("تم إلغاء الإعجاب");
        } else {
          curBucket[meKey] = { name: state.currentUser.name, ts: Date.now() };
          if (rtdb.ready) {
            const { ref, set } = rtdb.api;
            set(ref(rtdb.db, `profileLikes/${targetLikeKey}/${meKey}`), { name: state.currentUser.name, ts: Date.now() }).catch(() => {});
          }
          showToast(`❤️ تم الإعجاب بملف ${target.name}`);
        }
        openUserProfileModal(target);
      });
      el.profileModalActions.appendChild(likeBtn);
    }

    const isFriend = (state.currentUser.friends || []).some((f) => f.uid === target.uid);
    const friendBtn = document.createElement("button");
    friendBtn.type = "button";
    friendBtn.className = "action-popup-btn profile";
    friendBtn.textContent = isFriend ? "✓ في الأصدقاء (إزالة)" : "👥 إضافة صديق";
    friendBtn.addEventListener("click", () => {
      if (isFriend) {
        state.currentUser.friends = (state.currentUser.friends || []).filter((f) => f.uid !== target.uid);
        showToast(`تمت إزالة ${target.name} من قائمة الأصدقاء`);
      } else {
        state.currentUser.friends = [...(state.currentUser.friends || []), { uid: target.uid, name: target.name, rank: target.rank }];
        showToast(`👥 تمت إضافة ${target.name} لقائمة أصدقائك`);
      }
      saveSessionState();
      openUserProfileModal(target);
    });
    el.profileModalActions.appendChild(friendBtn);

    const isBlocked = (state.currentUser.blockedUids || []).includes(target.uid);
    const ignoreBtn = document.createElement("button");
    ignoreBtn.type = "button";
    ignoreBtn.className = "action-popup-btn";
    ignoreBtn.textContent = isBlocked ? "🔓 إلغاء التجاهل" : "🚫 تجاهل المستخدم";
    ignoreBtn.addEventListener("click", () => {
      if (isBlocked) {
        state.currentUser.blockedUids = state.currentUser.blockedUids.filter((x) => x !== target.uid);
        showToast(`تم فك التجاهل عن ${target.name}`);
      } else {
        state.currentUser.blockedUids = [...(state.currentUser.blockedUids || []), target.uid];
        showToast(`🚫 تم تجاهل رسائل ${target.name}`);
      }
      saveSessionState();
      renderMessages();
      openUserProfileModal(target);
    });
    el.profileModalActions.appendChild(ignoreBtn);

    if (canActOnTarget(state.currentUser, target) && (hasPerm("mute") || hasPerm("kick") || hasPerm("ban") || hasPerm("grantNickPerks") || hasPerm("editRanks"))) {
      const manageBtn = document.createElement("button");
      manageBtn.type = "button";
      manageBtn.className = "action-popup-btn grant";
      manageBtn.textContent = "🛡️ إجراءات الإدارة والرتب";
      manageBtn.addEventListener("click", () => {
        closeModal("userProfileModal");
        openMemberActionPopup(target);
      });
      el.profileModalActions.appendChild(manageBtn);
    }
  }

  openModal("userProfileModal");
}

function applyRankChangeToTarget(target, nextRank, notifyPromo = true) {
  const oldLevel = rankLevel(target.rank);
  const newLevel = rankLevel(nextRank);
  target.rank = nextRank;
  target.blueVerified = Boolean(RANKS[nextRank]?.verified);

  const patch = { rank: nextRank, blueVerified: target.blueVerified };
  if (isMe(target.uid)) {
    syncPresenceToFirebase();
    saveSessionState();
  } else {
    updateRemoteMemberInFirebase(target.uid, patch);
  }

  const accId = target.accountId || state.registeredAccounts.find((a) => a.name === target.name)?.accountId;
  if (accId) updateAccountInFirebase(accId, patch);

  if (notifyPromo && newLevel > oldLevel) {
    sendPromotionAlert(target, nextRank);
  }
}

function openChatAvatarCard(member) {
  if (!el.chatAvatarCardModal) {
    openMemberActionPopup(member);
    return;
  }
  const target = isMe(member.uid)
    ? state.currentUser
    : (state.members.find((m) => m.uid === member.uid) || member);
  const selfMode = isMe(target.uid);
  const rKey = RANKS[target.rank] ? target.rank : "member";
  const rInfo = RANKS[rKey];

  if (el.chatAvatarHeroBg) {
    if (target.avatarUrl) {
      el.chatAvatarHeroBg.style.backgroundImage = `url("${target.avatarUrl}")`;
      el.chatAvatarHeroBg.style.background = "";
      el.chatAvatarHeroBg.style.backgroundImage = `url("${target.avatarUrl}")`;
    } else {
      el.chatAvatarHeroBg.style.backgroundImage = "none";
      el.chatAvatarHeroBg.style.background = `linear-gradient(135deg, ${target.color || "#0f172a"}, #1e293b)`;
    }
  }

  if (el.chatCardAvatar) {
    el.chatCardAvatar.className = `avatar avatar-xl ${getAvatarAnimClass(target)}`.trim();
    fillAvatarElement(el.chatCardAvatar, target);
  }

  if (el.chatCardNameWrap) {
    el.chatCardNameWrap.textContent = "";
    el.chatCardNameWrap.appendChild(createStyledNameElement(target, "strong"));
    if (target.blueVerified || rInfo.verified) {
      const tick = document.createElement("span");
      tick.className = "blue-verified-badge";
      el.chatCardNameWrap.appendChild(tick);
    }
  }

  if (el.chatCardSubtitle) {
    const customBio = (target.bio || "").trim();
    el.chatCardSubtitle.textContent = customBio || (rKey === "member" ? "عضو" : rInfo.label);
  }

  if (el.chatCardFlag) {
    const showFlag = state.modules.geoLocation !== false && state.displaySettings.geoFlag !== false;
    el.chatCardFlag.classList.toggle("hidden", !showFlag);
    el.chatCardFlag.textContent = target.countryFlag || "🇮🇶";
  }

  if (el.chatCardActions) {
    el.chatCardActions.textContent = "";
    const addRowBtn = (label, icoChar, icoClass, onClick, extraCls = "") => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `chat-avatar-action-btn ${extraCls}`.trim();
      const lbl = document.createElement("span");
      lbl.className = "caa-label";
      lbl.textContent = label;
      const ico = document.createElement("span");
      ico.className = `caa-ico ${icoClass}`;
      ico.textContent = icoChar;
      btn.append(lbl, ico);
      btn.addEventListener("click", onClick);
      el.chatCardActions.appendChild(btn);
    };

    if (selfMode) {
      addRowBtn("عرض الملف الشخصي", "👤", "caa-profile", () => {
        closeModal("chatAvatarCardModal");
        openUserProfileModal(state.currentUser);
      });
      addRowBtn("تعديل الملف الشخصي", "⚙️", "caa-dm", () => {
        closeModal("chatAvatarCardModal");
        openSettingsStudio();
      });
      if (isTopAdmin(state.currentUser) || canModerate() || rankLevel(state.currentUser.rank) >= RANKS.host.level) {
        addRowBtn("الأوامر والصلاحيات", "🛡️", "caa-cmd", () => {
          closeModal("chatAvatarCardModal");
          openMemberActionPopup(state.currentUser);
        }, "staff-cmd");
      }
    } else {
      addRowBtn("عرض الملف الشخصي", "👤", "caa-profile", () => {
        closeModal("chatAvatarCardModal");
        openUserProfileModal(target);
      });
      addRowBtn("خاص", "💬", "caa-dm", () => {
        closeModal("chatAvatarCardModal");
        openDmWithMember(target);
      });

      const hasStaffCommands =
        isTopAdmin(state.currentUser) ||
        canModerate() ||
        rankLevel(state.currentUser.rank) >= RANKS.host.level;
      if (hasStaffCommands) {
        addRowBtn("الأوامر (كتم • طرد • حجب • رتب)", "🛡️", "caa-cmd", () => {
          closeModal("chatAvatarCardModal");
          openMemberActionPopup(target);
        }, "staff-cmd");
      }
    }
  }

  openModal("chatAvatarCardModal");
}

function openMemberActionPopup(member) {
  const selfMode = isMe(member.uid);
  const target = selfMode ? state.currentUser : member;
  state.actionTargetUid = target.uid;
  el.actionTargetAvatar.className = `avatar avatar-lg ${getAvatarAnimClass(target)}`.trim();
  fillAvatarElement(el.actionTargetAvatar, target);

  el.actionTargetNameWrap.textContent = "";
  el.actionTargetNameWrap.appendChild(createStyledNameElement(target, "strong"));
  if (target.blueVerified || RANKS[target.rank]?.verified) {
    const t = document.createElement("span");
    t.className = "blue-verified-badge";
    el.actionTargetNameWrap.appendChild(t);
  }

  const targetRoleLabel = target.rank === "member" ? "عضو" : (RANKS[target.rank]?.label || "عضو");
  el.actionTargetRankBadge.className = `rank-badge rank-${target.rank || "member"}`;
  el.actionTargetRankBadge.textContent = targetRoleLabel;
  el.actionTargetStatusTag.textContent = target.muted
    ? `🔇 مكتوم (${target.muteLabel || "مؤقت"})`
    : (target.nickPerksGranted && target.rank === "member" ? "عضو • لديه اللينك ✨" : targetRoleLabel);
  el.actionTargetBio.textContent = (target.bio || "").trim() || "لا توجد سيرة ذاتية";

  el.memberActionButtonsGrid.textContent = "";

  if (selfMode) {
    el.superAdminProtectedNotice.classList.add("hidden");

    const profileBtn = document.createElement("button");
    profileBtn.type = "button";
    profileBtn.className = "action-popup-btn profile";
    profileBtn.textContent = "🪪 ملفي الشخصي";
    profileBtn.addEventListener("click", () => {
      closeModal("memberActionModal");
      openUserProfileModal(state.currentUser);
    });
    el.memberActionButtonsGrid.appendChild(profileBtn);

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "action-popup-btn primary";
    editBtn.textContent = "✏️ تعديل الملف والسيرة الذاتية";
    editBtn.addEventListener("click", () => {
      closeModal("memberActionModal");
      openSettingsStudio();
    });
    el.memberActionButtonsGrid.appendChild(editBtn);

    if (canUseNickStudio(state.currentUser)) {
      const nickBtn = document.createElement("button");
      nickBtn.type = "button";
      nickBtn.className = "action-popup-btn grant";
      nickBtn.textContent = "✨ استوديو النك والإطار";
      nickBtn.addEventListener("click", () => {
        closeModal("memberActionModal");
        openNickStudio();
      });
      el.memberActionButtonsGrid.appendChild(nickBtn);
    }

    if (canGrantDiamonds(state.currentUser)) {
      const myDiamondsBtn = document.createElement("button");
      myDiamondsBtn.type = "button";
      myDiamondsBtn.className = "action-popup-btn grant";
      myDiamondsBtn.textContent = `💎 ألماسي (${Number(state.currentUser.diamonds || 0)})`;
      myDiamondsBtn.addEventListener("click", () => {
        closeModal("memberActionModal");
        openAdminDiamondsModal(state.currentUser);
      });
      el.memberActionButtonsGrid.appendChild(myDiamondsBtn);
    }

    if (canAccessAdminPanel()) {
      const admBtn = document.createElement("button");
      admBtn.type = "button";
      admBtn.className = "action-popup-btn grant";
      admBtn.textContent = "🛡️ صفحة إدارة الموقع والصيانة";
      admBtn.addEventListener("click", () => {
        closeModal("memberActionModal");
        renderAdminModal();
        openModal("adminModal");
      });
      el.memberActionButtonsGrid.appendChild(admBtn);
    }

    openModal("memberActionModal");
    return;
  }

  const canAct = canActOnTarget(state.currentUser, target);
  const canBan = canBanTarget(state.currentUser, target);
  const showProtectedBanner = !canAct && isProtectedRank(target);
  el.superAdminProtectedNotice.classList.toggle("hidden", !showProtectedBanner);
  if (showProtectedBanner) {
    el.superAdminProtectedNotice.innerHTML = target.rank === "site_owner"
      ? "🔱 رتبة <strong>مالك الموقع</strong> أعلى رتبة محصّنة — لا يمكن المساس بها أبداً."
      : `🛡️ رتبة <strong>${RANKS[target.rank]?.label || "إدارية"}</strong> محصّنة ولا تملك صلاحية التعديل عليها.`;
  }

  const profileBtn = document.createElement("button");
  profileBtn.type = "button";
  profileBtn.className = "action-popup-btn profile";
  profileBtn.textContent = "👤 ملفه الشخصي";
  profileBtn.addEventListener("click", () => {
    closeModal("memberActionModal");
    openUserProfileModal(target);
  });
  el.memberActionButtonsGrid.appendChild(profileBtn);

  const dmBtn = document.createElement("button");
  dmBtn.type = "button";
  dmBtn.className = "action-popup-btn primary";
  dmBtn.textContent = "💬 إرسال خاص";
  dmBtn.addEventListener("click", () => {
    closeModal("memberActionModal");
    openDmWithMember(target);
  });
  el.memberActionButtonsGrid.appendChild(dmBtn);

  if (hasPerm("editRanks") && canAct) {
    const starBtn = document.createElement("button");
    starBtn.type = "button";
    starBtn.className = "action-popup-btn grant";
    starBtn.textContent = target.rank === "verified" ? "⭐ نجمة (مفعّل)" : "⭐ ترقية إلى نجمة";
    starBtn.addEventListener("click", () => {
      if (target.rank === "verified") {
        showToast("ℹ️ المستخدم بالفعل برتبة نجمة ⭐");
        return;
      }
      if (rankLevel(target.rank) > RANKS.verified.level) {
        showToast(`ℹ️ المستخدم بالفعل برتبة نجمة أو تاج (${RANKS[target.rank]?.label})`);
        return;
      }
      applyRankChangeToTarget(target, "verified", true);
      addAdminLog(`ترقية ${target.name} إلى نجمة`);
      showToast(`🎉 تمت ترقية ${target.name} إلى رتبة نجمة ⭐`);
      renderMembers();
      openMemberActionPopup(target);
    });
    el.memberActionButtonsGrid.appendChild(starBtn);

    const crownBtn = document.createElement("button");
    crownBtn.type = "button";
    crownBtn.className = "action-popup-btn grant";
    crownBtn.textContent = target.rank === "plus" ? "👑 تاج (مفعّل)" : "👑 ترقية إلى تاج";
    crownBtn.addEventListener("click", () => {
      if (target.rank === "plus") {
        showToast("ℹ️ المستخدم بالفعل برتبة تاج 👑");
        return;
      }
      if (rankLevel(target.rank) > RANKS.plus.level) {
        showToast(`ℹ️ المستخدم بالفعل برتبة أعلى (${RANKS[target.rank]?.label})`);
        return;
      }
      applyRankChangeToTarget(target, "plus", true);
      addAdminLog(`ترقية ${target.name} إلى تاج`);
      showToast(`🎉 تمت ترقية ${target.name} إلى رتبة تاج 👑`);
      renderMembers();
      openMemberActionPopup(target);
    });
    el.memberActionButtonsGrid.appendChild(crownBtn);

    if (rankLevel(target.rank) > 1) {
      const stripRankBtn = document.createElement("button");
      stripRankBtn.type = "button";
      stripRankBtn.className = "action-popup-btn danger";
      stripRankBtn.textContent = `⬇️ سحب رتبة (${RANKS[target.rank]?.label})`;
      stripRankBtn.addEventListener("click", () => {
        const oldLabel = RANKS[target.rank]?.label || "الرتبة";
        applyRankChangeToTarget(target, "member", false);
        addAdminLog(`سحب رتبة (${oldLabel}) من ${target.name}`);
        showToast(`⬇️ تم سحب رتبة ${oldLabel} من ${target.name}`);
        renderMembers();
        openMemberActionPopup(target);
      });
      el.memberActionButtonsGrid.appendChild(stripRankBtn);
    }

    const maxLvl = maxAssignableLevel(state.currentUser.rank);
    const assignSel = document.createElement("select");
    assignSel.className = "admin-rank-select";
    assignSel.style.gridColumn = "1 / -1";
    const defOpt = document.createElement("option");
    defOpt.value = "";
    defOpt.textContent = "🛡️ تعيين رتبة حسب التسلسل الإداري...";
    assignSel.appendChild(defOpt);
    for (const [rKey, rInfo] of Object.entries(RANKS)) {
      if (rKey === "site_owner" || rInfo.level > maxLvl || rKey === target.rank) continue;
      const opt = document.createElement("option");
      opt.value = rKey;
      opt.textContent = `${rInfo.emblem} ${rInfo.label}`;
      assignSel.appendChild(opt);
    }
    assignSel.addEventListener("change", () => {
      const chosen = assignSel.value;
      if (!chosen) return;
      applyRankChangeToTarget(target, chosen, true);
      addAdminLog(`تعديل رتبة ${target.name} إلى ${RANKS[chosen]?.label}`);
      showToast(`✅ تم تغيير رتبة ${target.name} إلى ${RANKS[chosen]?.label}`);
      renderMembers();
      openMemberActionPopup(target);
    });
    el.memberActionButtonsGrid.appendChild(assignSel);
  }

  if ((isTopAdmin(state.currentUser) || hasPerm("grantNickPerks")) && canAct) {
    const grantBtn = document.createElement("button");
    grantBtn.type = "button";
    grantBtn.className = "action-popup-btn grant";
    grantBtn.textContent = target.nickPerksGranted ? "🔗 سحب اللينك (إخفاء الاستوديو)" : "🔗 إعطاء اللينك (فتح الاستوديو)";
    grantBtn.addEventListener("click", () => {
      target.nickPerksGranted = !target.nickPerksGranted;
      updateRemoteMemberInFirebase(target.uid, { nickPerksGranted: target.nickPerksGranted });
      const accId = target.accountId || state.registeredAccounts.find((a) => a.name === target.name)?.accountId;
      if (accId) updateAccountInFirebase(accId, { nickPerksGranted: target.nickPerksGranted });
      addAdminLog(`${target.nickPerksGranted ? "إعطاء اللينك (الاستوديو)" : "سحب اللينك"} لـ ${target.name}`);
      showToast(`${target.nickPerksGranted ? "✅ تم إعطاء اللينك وفتح الاستوديو" : "🔒 تم سحب اللينك"} لـ ${target.name}`);
      renderMembers();
      openMemberActionPopup(target);
    });
    el.memberActionButtonsGrid.appendChild(grantBtn);
  }

  if (canGrantDiamonds(state.currentUser)) {
    const canResetD = canAccessAdminPanel(state.currentUser);
    const diamondsBtn = document.createElement("button");
    diamondsBtn.type = "button";
    diamondsBtn.className = "action-popup-btn grant";
    diamondsBtn.textContent = `${canResetD ? "💎 منح / تصفير الألماس" : "💎 منح ألماس"} (${Number(target.diamonds || 0)})`;
    diamondsBtn.addEventListener("click", () => {
      closeModal("memberActionModal");
      openAdminDiamondsModal(target);
    });
    el.memberActionButtonsGrid.appendChild(diamondsBtn);
  }

  if (hasPerm("mute") && canAct) {
    const muteBtn = document.createElement("button");
    muteBtn.type = "button";
    muteBtn.className = "action-popup-btn";
    muteBtn.textContent = target.muted ? "🔊 فك الكتم" : "🔇 كتم بمدة";
    muteBtn.addEventListener("click", () => {
      if (target.muted) {
        unmuteMember(target);
        openMemberActionPopup(target);
      } else {
        closeModal("memberActionModal");
        openBanReasonPrompt({ mode: "mute", member: target });
      }
    });
    el.memberActionButtonsGrid.appendChild(muteBtn);
  }

  if (hasPerm("kick") && canAct) {
    const kickBtn = document.createElement("button");
    kickBtn.type = "button";
    kickBtn.className = "action-popup-btn danger";
    kickBtn.textContent = "🥾 طرد بمدة محددة";
    kickBtn.addEventListener("click", () => {
      closeModal("memberActionModal");
      openBanReasonPrompt({ mode: "kick", member: target });
    });
    el.memberActionButtonsGrid.appendChild(kickBtn);
  }

  if (canBan) {
    const banNameBtn = document.createElement("button");
    banNameBtn.type = "button";
    banNameBtn.className = "action-popup-btn danger";
    banNameBtn.textContent = "⛔ حجب الاسم";
    banNameBtn.addEventListener("click", () => {
      closeModal("memberActionModal");
      openBanReasonPrompt({ mode: "member", member: target, opts: { banName: true, banIp: false, banDevice: true } });
    });
    el.memberActionButtonsGrid.appendChild(banNameBtn);

    const banIpBtn = document.createElement("button");
    banIpBtn.type = "button";
    banIpBtn.className = "action-popup-btn danger";
    banIpBtn.textContent = "🚫 حجب صارم (IP + جهاز)";
    banIpBtn.addEventListener("click", () => {
      closeModal("memberActionModal");
      openBanReasonPrompt({ mode: "member", member: target, opts: { banName: true, banIp: true, banDevice: true } });
    });
    el.memberActionButtonsGrid.appendChild(banIpBtn);
  }

  openModal("memberActionModal");
}

/* =====================================================================
   صندوق الرسائل الخاصة (الوارد / طلبات فقط — بدون مجموعات) + الخاص الفعلي
   ===================================================================== */
function updateDmLockUI() {
  const myLocked = Boolean(state.currentUser.dmLocked);
  if (el.mmDmLockBadge) {
    el.mmDmLockBadge.textContent = myLocked ? "مقفول 🔒" : "مفتوح 🔓";
    el.mmDmLockBadge.classList.toggle("locked", myLocked);
  }
  if (el.mmDmLockText) {
    el.mmDmLockText.textContent = myLocked ? "فتح الخاص (الخاص مقفول)" : "قفل الخاص";
  }
  if (el.dmInboxLockBtn) {
    el.dmInboxLockBtn.textContent = myLocked ? "🔒 الخاص مقفول — اضغط لفتحه" : "🔓 الخاص مفتوح — اضغط لقفله";
    el.dmInboxLockBtn.classList.toggle("locked", myLocked);
  }
  if (el.dmLockToggleHeaderBtn) {
    el.dmLockToggleHeaderBtn.textContent = myLocked ? "🔒 الخاص مقفول" : "🔓 خاص مفتوح";
    el.dmLockToggleHeaderBtn.classList.toggle("locked", myLocked);
  }

  const dmOpen = el.dmMessagesViewport && !document.getElementById("dmWindowModal")?.classList.contains("hidden");
  if (dmOpen && state.activeDmUid && state.activeDmUid !== "__system__") {
    const peer = state.members.find((m) => m.uid === state.activeDmUid);
    const peerLocked = Boolean(peer?.dmLocked);
    const blocked = myLocked || peerLocked;
    if (el.dmLockedNoticeBanner) {
      el.dmLockedNoticeBanner.classList.toggle("hidden", !blocked);
      if (el.dmLockBannerTitle) {
        el.dmLockBannerTitle.textContent = myLocked
          ? "الخاص مقفول من جهتك حالياً"
          : (peerLocked ? `قام ${peer?.name || "العضو"} بقفل الخاص` : "");
      }
      if (el.dmLockBannerSub) {
        el.dmLockBannerSub.textContent = myLocked
          ? "اضغط زر الفتح لإتاحة إرسال واستقبال الرسائل الخاصة الآن."
          : (peerLocked ? "هذا العضو أغلق استقبال الرسائل الخاصة مؤقتاً من إعداداته." : "");
      }
      el.dmBannerUnlockBtn?.classList.toggle("hidden", !myLocked);
    }
    const disableDmInputs = blocked;
    if (el.dmMessageInput) el.dmMessageInput.disabled = disableDmInputs;
    if (el.dmPhotoBtn) el.dmPhotoBtn.disabled = disableDmInputs;
    if (el.dmVideoBtn) el.dmVideoBtn.disabled = disableDmInputs;
    if (el.dmEmojiBtn) el.dmEmojiBtn.disabled = disableDmInputs;
    if (el.dmVoiceBtn) el.dmVoiceBtn.disabled = disableDmInputs;
    const submitBtn = el.dmMessageForm?.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = disableDmInputs;
  } else if (el.dmLockedNoticeBanner) {
    el.dmLockedNoticeBanner.classList.add("hidden");
  }
}

function toggleDmLock() {
  state.currentUser.dmLocked = !state.currentUser.dmLocked;
  if (state.currentUser.isRegistered && state.currentUser.accountId) {
    updateAccountInFirebase(state.currentUser.accountId, { dmLocked: state.currentUser.dmLocked });
  }
  saveSessionState();
  syncPresenceToFirebase();
  updateDmLockUI();
  showToast(
    state.currentUser.dmLocked
      ? "🔒 تم قفل الخاص — لن يستطيع الأعضاء مراسلتك الآن"
      : "🔓 تم فتح الخاص — يمكنك الآن إرسال واستقبال الرسائل"
  );
}

function renderDmEmojiGrid() {
  if (!el.dmEmojiGrid) return;
  el.dmEmojiGrid.textContent = "";
  for (const token of Object.keys(CLASSIC_SMILEYS)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "emoji-item";
    const img = document.createElement("img");
    img.className = "chat-smiley-img";
    img.src = CLASSIC_SMILEYS[token];
    img.alt = token;
    btn.appendChild(img);
    btn.addEventListener("click", () => {
      if (el.dmMessageInput) {
        el.dmMessageInput.value = `${el.dmMessageInput.value} ${token} `.trimStart();
        el.dmMessageInput.focus();
      }
    });
    el.dmEmojiGrid.appendChild(btn);
  }
  for (const wToken of Object.keys(ANIMATED_WORDS).slice(0, 6)) {
    const wCfg = ANIMATED_WORDS[wToken];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "word-picker-btn";
    const span = document.createElement("span");
    span.className = `chat-word-sticker word-style-${wCfg.style}`;
    span.textContent = wCfg.text;
    btn.appendChild(span);
    btn.addEventListener("click", () => {
      if (el.dmMessageInput) {
        el.dmMessageInput.value = `${el.dmMessageInput.value} ${wToken} `.trimStart();
        el.dmMessageInput.focus();
      }
    });
    el.dmEmojiGrid.appendChild(btn);
  }
  const emojis = ["❤️", "😘", "😂", "😍", "🔥", "✨", "💎", "👑", "🌹", "🥳", "🤗", "💯"];
  for (const em of emojis) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "emoji-item";
    btn.textContent = em;
    btn.addEventListener("click", () => {
      if (el.dmMessageInput) {
        el.dmMessageInput.value += em;
        el.dmMessageInput.focus();
      }
    });
    el.dmEmojiGrid.appendChild(btn);
  }
}

function sendDmMedia(kind, mediaUrl) {
  if (!state.activeDmUid || state.activeDmUid === "__system__") return;
  const peer = state.members.find((m) => m.uid === state.activeDmUid);
  if (state.currentUser.dmLocked) {
    showToast("🔒 الخاص لديك مقفول حالياً — افتحه أولاً للإرسال");
    return;
  }
  if (peer?.dmLocked) {
    showToast(`🔒 قام ${peer.name} بقفل الخاص حالياً`);
    return;
  }
  sendDmPayload({
    uid: state.currentUser.uid,
    senderName: state.currentUser.name,
    kind,
    mediaUrl,
    text: kind === "image" ? "🖼️ صورة" : "🎬 مقطع فيديو",
    time: formatNow(),
    createdAt: Date.now()
  });
}

function renderDmInboxModal() {
  if (!el.dmInboxList) return;
  el.dmInboxList.textContent = "";
  updateDmLockUI();

  const threadKeys = Object.keys(state.dmThreads);
  const rows = [];
  if (state.inboxTab === "incoming") {
    const sysMsgs = state.dmThreads.__system__ || [];
    const lastSys = sysMsgs[sysMsgs.length - 1];
    rows.push({
      uid: "__system__",
      name: "النظام الآلي",
      status: "تأكيد الترقية والنظام",
      snippet: lastSys ? lastSys.text : "مرحبًا بك في شات زوزو العرب! تصلك هنا تنبيهات الترقية.",
      count: sysMsgs.length,
      isSystem: true
    });
  }

  for (const peerUid of threadKeys) {
    if (peerUid === "__system__") continue;
    const msgs = state.dmThreads[peerUid] || [];
    if (!msgs.length) continue;
    if (state.inboxTab === "requests" && msgs.length > 1) continue;
    const peer = state.members.find((m) => m.uid === peerUid) || {
      uid: peerUid,
      name: msgs.find((x) => x.uid === peerUid)?.senderName || "عضو",
      rank: "member",
      color: "#0284c7"
    };
    const last = msgs[msgs.length - 1];
    let snippetTxt = last.text || "";
    if (last.kind === "voice") snippetTxt = "🎙️ بصمة صوتية";
    else if (last.kind === "image") snippetTxt = "🖼️ صورة";
    else if (last.kind === "video") snippetTxt = "🎬 مقطع فيديو";
    rows.push({
      uid: peerUid,
      peer,
      name: peer.name,
      status: state.members.some((m) => m.uid === peerUid) ? (peer.dmLocked ? "🔒 خاصه مقفول" : "متصل الآن") : "غير متصل",
      snippet: snippetTxt,
      count: msgs.length,
      isSystem: false
    });
  }

  if (rows.length <= 1 && state.inboxTab === "incoming") {
    for (const m of state.members) {
      if (m.stealth || rows.some((r) => r.uid === m.uid)) continue;
      rows.push({
        uid: m.uid,
        peer: m,
        name: m.name,
        status: m.dmLocked ? "🔒 خاصه مقفول" : "متصل الآن",
        snippet: m.dmLocked ? "قام العضو بقفل الخاص" : "اضغط لبدء محادثة خاصة بالصور والفيديو والبصمة",
        count: 0,
        isSystem: false
      });
    }
  }

  if (!rows.length) {
    const p = document.createElement("p");
    p.className = "panel-hint";
    p.style.textAlign = "center";
    p.style.padding = "20px";
    p.textContent = state.inboxTab === "requests" ? "لا توجد طلبات مراسلة جديدة حالياً." : "صندوق الوارد فارغ.";
    el.dmInboxList.appendChild(p);
    return;
  }

  for (const r of rows) {
    const row = document.createElement("div");
    row.className = "inbox-row-item";
    const right = document.createElement("div");
    right.className = "inbox-row-right";

    let av;
    if (r.isSystem) {
      av = document.createElement("span");
      av.className = "avatar";
      av.style.background = "linear-gradient(135deg, #16a34a, #047857)";
      av.textContent = "🛡️";
    } else {
      av = createStyledAvatar(r.peer);
    }

    const meta = document.createElement("div");
    meta.className = "inbox-row-meta";
    const st = document.createElement("span");
    st.className = "inbox-row-status";
    st.textContent = r.status;
    const nm = document.createElement("strong");
    nm.className = "inbox-row-name";
    nm.textContent = r.name;
    const sn = document.createElement("span");
    sn.className = "inbox-row-snippet";
    sn.textContent = r.snippet;
    meta.append(st, nm, sn);
    right.append(av, meta);

    const left = document.createElement("div");
    left.className = "inbox-row-left";
    if (r.count > 0) {
      const badge = document.createElement("span");
      badge.className = "inbox-unread-pill";
      badge.textContent = String(r.count);
      left.appendChild(badge);
    }

    row.append(right, left);
    row.addEventListener("click", () => {
      closeModal("dmInboxModal");
      if (r.isSystem) {
        openDmWithMember({ uid: "__system__", name: "النظام الآلي", rank: "verified", color: "#16a34a", systemThread: true });
      } else {
        openDmWithMember(r.peer);
      }
    });
    el.dmInboxList.appendChild(row);
  }
}

function openDmWithMember(member) {
  const peer = member.systemThread
    ? member
    : (state.members.find((m) => m.uid === member.uid) || member);
  state.activeDmUid = peer.uid;
  state.dmUnreadTotal = 0;
  updateDmBadge();
  el.dmPeerAvatar.className = `avatar clickable-avatar ${getAvatarAnimClass(peer)}`.trim();
  if (peer.systemThread) {
    el.dmPeerAvatar.textContent = "🛡️";
    el.dmPeerAvatar.style.background = "#16a34a";
    el.dmPeerAvatar.onclick = null;
  } else {
    fillAvatarElement(el.dmPeerAvatar, peer);
    el.dmPeerAvatar.onclick = () => openMemberActionPopup(peer);
  }
  el.dmPeerName.textContent = `💬 خاص: ${peer.name}`;
  el.dmMessageForm.classList.toggle("hidden", Boolean(peer.systemThread));
  el.dmEmojiPicker?.classList.add("hidden");
  renderDmEmojiGrid();
  renderDmMessages();
  openModal("dmWindowModal");
  updateDmLockUI();
  renderDmTypingIndicator();
  toggleSidebar(false);
}

function renderDmMessages() {
  const list = state.dmThreads[state.activeDmUid] || [];
  el.dmMessagesViewport.textContent = "";
  if (!list.length) {
    const empty = document.createElement("p");
    empty.className = "panel-hint";
    empty.style.textAlign = "center";
    empty.textContent = "ابدأ المحادثة الخاصة الآن — يمكنك إرسال نص، سمايلات 😊، صور 📷، فيديو 🎬، أو بصمة صوتية 🎙️";
    el.dmMessagesViewport.appendChild(empty);
    return;
  }
  for (const m of list) {
    const div = document.createElement("div");
    div.className = `dm-msg ${isMe(m.uid) ? "own" : "other"}`;

    if (m.kind === "image" && m.mediaUrl) {
      const img = document.createElement("img");
      img.className = "dm-media-img";
      img.src = m.mediaUrl;
      img.alt = "صورة خاصة";
      img.addEventListener("click", () => {
        if (el.lightboxImage) {
          el.lightboxImage.src = m.mediaUrl;
          openModal("mediaLightbox");
        }
      });
      div.appendChild(img);
    } else if (m.kind === "video" && m.mediaUrl) {
      const vid = document.createElement("video");
      vid.className = "dm-media-video";
      vid.src = m.mediaUrl;
      vid.controls = true;
      vid.playsInline = true;
      div.appendChild(vid);
    } else if (m.kind === "voice") {
      if (m.audioUrl) {
        const audio = document.createElement("audio");
        audio.className = "dm-audio-player";
        audio.controls = true;
        audio.src = m.audioUrl;
        div.appendChild(audio);
      } else {
        div.appendChild(buildVoiceElement(m));
      }
    } else {
      const body = document.createElement("span");
      renderTextWithSmileys(body, m.text);
      div.appendChild(body);
    }

    const t = document.createElement("time");
    t.textContent = m.time;
    div.appendChild(t);
    el.dmMessagesViewport.appendChild(div);
  }
  el.dmMessagesViewport.scrollTop = el.dmMessagesViewport.scrollHeight;
}

function updateDmBadge() {
  if (el.headerDmBadge) {
    el.headerDmBadge.classList.toggle("hidden", state.dmUnreadTotal <= 0);
    el.headerDmBadge.textContent = String(state.dmUnreadTotal);
  }
}

/* =====================================================================
   نافذة الإشعارات + كبار الشخصيات + الضغط المطول + سجل الرسائل النظيف
   ===================================================================== */
function renderNotificationsModal() {
  el.notificationsList.textContent = "";
  if (!state.notifications.length) {
    const li = document.createElement("li");
    li.className = "notify-card-item";
    const strong = document.createElement("strong");
    strong.textContent = "🔔 زوزو العرب";
    const p = document.createElement("p");
    p.textContent = "لا توجد إشعارات جديدة حالياً. ستظهر هنا إشعارات الترقية وتنبيهات حسابك.";
    li.append(strong, p);
    el.notificationsList.appendChild(li);
    return;
  }
  for (const n of state.notifications) {
    const li = document.createElement("li");
    li.className = `notify-card-item ${n.type === "promo" ? "promo" : ""}`;
    const strong = document.createElement("strong");
    strong.textContent = n.title;
    const p = document.createElement("p");
    p.textContent = n.body;
    const sm = document.createElement("small");
    sm.textContent = n.time || "";
    li.append(strong, p, sm);
    el.notificationsList.appendChild(li);
  }
}

function renderVipMembersModal() {
  el.vipMembersList.textContent = "";
  const seen = new Set();
  const vips = [state.currentUser, ...state.members]
    .filter((m) => {
      if (!m || !m.uid || m.stealth || seen.has(m.uid)) return false;
      seen.add(m.uid);
      return (RANKS[m.rank]?.level || 1) >= 2;
    })
    .sort((a, b) => (RANKS[b.rank]?.level || 1) - (RANKS[a.rank]?.level || 1));

  if (!vips.length) {
    const li = document.createElement("li");
    li.className = "board-item";
    li.textContent = "لا يوجد أعضاء برتب نجمة/تاج وما فوق متصلين حالياً.";
    el.vipMembersList.appendChild(li);
    return;
  }

  for (const m of vips) {
    const li = document.createElement("li");
    li.className = "board-item";
    li.style.cursor = "pointer";
    const right = document.createElement("div");
    right.className = "member-name-row";
    right.appendChild(createStyledAvatar(m));
    right.appendChild(createStyledNameElement(m, "span"));
    const badge = document.createElement("span");
    badge.className = `rank-badge rank-${m.rank}`;
    badge.textContent = `${RANKS[m.rank]?.emblem || ""} ${RANKS[m.rank]?.label || ""}`;
    li.append(right, badge);
    li.addEventListener("click", () => {
      closeModal("vipMembersModal");
      openMemberActionPopup(m);
    });
    el.vipMembersList.appendChild(li);
  }
}

function resolvePeerFromMessage(msg) {
  return state.members.find((m) => m.uid === msg.uid) || {
    uid: msg.uid,
    deviceFp: msg.deviceFp || "",
    ip: msg.ip || "غير متوفر",
    name: msg.name,
    bio: "",
    avatarUrl: msg.avatarUrl || "",
    color: msg.color,
    ringColor: msg.ringColor,
    nickBg: msg.nickBg,
    movingNick: msg.movingNick,
    nickGif: msg.nickGif,
    rank: msg.rank || "member",
    blueVerified: msg.blueVerified,
    avatarAnim: msg.avatarAnim,
    muted: false
  };
}

function openMessageLongPressMenu(msg, isOwn) {
  const rawList = state.messagesByRoom[state.activeRoomId] || [];
  const previewText = msg.text || (msg.kind === "image" ? "🖼️ صورة" : msg.kind === "video" ? "🎬 مقطع فيديو" : "رسالة");
  el.longPressMsgPreview.textContent = `${msg.name}: ${previewText}`;
  el.longPressActionsList.textContent = "";

  const replyBtn = document.createElement("button");
  replyBtn.type = "button";
  replyBtn.className = "longpress-btn";
  replyBtn.textContent = "↩️ رد على الرسالة";
  replyBtn.addEventListener("click", () => {
    closeModal("messageLongPressModal");
    setReply(msg);
  });
  el.longPressActionsList.appendChild(replyBtn);

  if (msg.text) {
    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "longpress-btn";
    copyBtn.textContent = "📋 نسخ النص";
    copyBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(msg.text).catch(() => {});
      closeModal("messageLongPressModal");
      showToast("📋 تم نسخ نص الرسالة");
    });
    el.longPressActionsList.appendChild(copyBtn);
  }

  if (isOwn || isTopAdmin()) {
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "longpress-btn danger";
    delBtn.textContent = "🗑️ حذف الرسالة";
    delBtn.addEventListener("click", () => {
      state.messagesByRoom[state.activeRoomId] = rawList.filter((x) => x.id !== msg.id);
      if (rtdb.ready && msg.id) {
        const { ref, remove } = rtdb.api;
        remove(ref(rtdb.db, `messages/${state.activeRoomId}/${msg.id}`)).catch(() => {});
      }
      closeModal("messageLongPressModal");
      renderMessages();
      showToast("🗑️ تم حذف الرسالة");
    });
    el.longPressActionsList.appendChild(delBtn);
  }

  openModal("messageLongPressModal");
}

function attachMessageLongPress(bubble, msg, isOwn) {
  let pressTimer = null;
  let startX = 0;
  let startY = 0;

  const cancel = () => {
    if (pressTimer) {
      clearTimeout(pressTimer);
      pressTimer = null;
    }
  };

  bubble.addEventListener("touchstart", (e) => {
    if (e.target.closest("video, .sender-name, .nick-pill-wrap, .chat-media-img, a")) return;
    const t = e.touches[0];
    if (!t) return;
    startX = t.clientX;
    startY = t.clientY;
    cancel();
    pressTimer = setTimeout(() => {
      pressTimer = null;
      openMessageLongPressMenu(msg, isOwn);
    }, 420);
  }, { passive: true });

  bubble.addEventListener("touchmove", (e) => {
    const t = e.touches[0];
    if (!t || !pressTimer) return;
    if (Math.abs(t.clientX - startX) > 10 || Math.abs(t.clientY - startY) > 10) {
      cancel();
    }
  }, { passive: true });

  bubble.addEventListener("touchend", cancel);
  bubble.addEventListener("touchcancel", cancel);

  bubble.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || e.target.closest("video, .sender-name, .nick-pill-wrap, .chat-media-img, a")) return;
    cancel();
    pressTimer = setTimeout(() => {
      pressTimer = null;
      openMessageLongPressMenu(msg, isOwn);
    }, 450);
  });
  bubble.addEventListener("mouseup", cancel);
  bubble.addEventListener("mouseleave", cancel);

  bubble.addEventListener("contextmenu", (e) => {
    if (e.target.closest("video")) return;
    e.preventDefault();
    cancel();
    openMessageLongPressMenu(msg, isOwn);
  });
}

function renderMessages() {
  const rawList = state.messagesByRoom[state.activeRoomId] || [];
  const blockedSet = new Set(state.currentUser.blockedUids || []);
  const showJoin = state.chatPrefs.showJoinAlerts !== false && state.displaySettings.joinAlerts !== false;
  const filtered = rawList.filter((m) => {
    if (m.uid && blockedSet.has(m.uid) && m.uid !== state.currentUser.uid) return false;
    if (m.kind === "join" && !showJoin) return false;
    if (state.searchTerm && !(m.text || "").toLowerCase().includes(state.searchTerm.toLowerCase())) return false;
    return true;
  });

  el.messagesContainer.textContent = "";

  if (!filtered.length) {
    const emptyRow = document.createElement("div");
    emptyRow.className = "message-row system";
    const card = document.createElement("div");
    card.className = "gift-card";
    card.textContent = rtdb.connected
      ? "🟢 أهلاً بكم في زوزو العرب — اكتب أول رسالة لتظهر للجميع!"
      : "💬 اكتب رسالتك هنا لبدء المحادثة في زوزو العرب";
    emptyRow.appendChild(card);
    el.messagesContainer.appendChild(emptyRow);
  }

  const uniformLog = state.displaySettings.logStyle === "uniform";

  for (const msg of filtered) {
    if (msg.kind === "broadcast") continue;

    if (msg.kind === "system_action") {
      const row = document.createElement("div");
      row.className = "message-row system-mod-row";
      const card = document.createElement("div");
      card.className = "system-mod-card";

      const head = document.createElement("div");
      head.className = "system-mod-head";
      const sysTitle = document.createElement("span");
      sysTitle.textContent = "🛡️ النظام الرسمي — زوزو العرب";
      const badge = document.createElement("span");
      badge.className = `system-mod-badge ${msg.relief ? "relief" : ""}`;
      badge.textContent = msg.actionLabel || "إجراء إداري";
      head.append(sysTitle, badge);

      const body = document.createElement("div");
      body.className = "system-mod-body";
      body.textContent = msg.text || "";

      const meta = document.createElement("div");
      meta.className = "system-mod-meta";
      if (msg.durationLabel) {
        const dEl = document.createElement("span");
        dEl.textContent = `⏱️ المدة: ${msg.durationLabel}`;
        meta.appendChild(dEl);
      }
      if (msg.reason) {
        const rEl = document.createElement("span");
        rEl.textContent = `📋 السبب: ${msg.reason}`;
        meta.appendChild(rEl);
      }
      if (msg.time) {
        const tEl = document.createElement("span");
        tEl.textContent = `🕒 ${msg.time}`;
        meta.appendChild(tEl);
      }

      card.append(head, body, meta);
      row.appendChild(card);
      el.messagesContainer.appendChild(row);
      continue;
    }

    if (msg.kind === "join") {
      const isOwnJoin = isMe(msg.uid);
      const jRankKey = RANKS[msg.rank] ? msg.rank : "member";
      const jRankInfo = RANKS[jRankKey];
      const row = document.createElement("div");
      row.className = "message-row join-row";

      const av = createStyledAvatar(msg);
      av.classList.add("clickable-avatar");
      av.title = "عرض الخيارات";
      av.addEventListener("click", (e) => {
        e.stopPropagation();
        openChatAvatarCard(isOwnJoin ? state.currentUser : resolvePeerFromMessage(msg));
      });

      const col = document.createElement("div");
      col.className = "join-card-col";

      const nameLine = document.createElement("div");
      nameLine.className = "join-name-line";
      if (jRankInfo.level >= 2 && state.displaySettings.rankBorders !== false) {
        const rankIco = document.createElement("span");
        rankIco.className = "msg-rank-icon";
        rankIco.title = jRankInfo.label;
        rankIco.textContent = jRankInfo.emblem;
        nameLine.appendChild(rankIco);
      }
      const nm = createStyledNameElement(msg, "span");
      nm.style.cursor = "pointer";
      nm.title = "اضغط للرد بنفس السطر";
      nm.addEventListener("click", (e) => {
        e.stopPropagation();
        insertInlineMentionReply(msg);
      });
      nameLine.appendChild(nm);
      if (msg.blueVerified || jRankInfo.verified) {
        const tick = document.createElement("span");
        tick.className = "blue-verified-badge";
        nameLine.appendChild(tick);
      }
      const colonEl = document.createElement("span");
      colonEl.className = "message-colon";
      colonEl.textContent = ":";
      nameLine.appendChild(colonEl);

      const pillTop = document.createElement("div");
      pillTop.className = "join-lilac-pill";
      const bracket1 = document.createElement("span");
      bracket1.className = "join-bracket-red";
      bracket1.textContent = "[ رتبة ]";
      const msgTxt = document.createElement("span");
      msgTxt.className = "join-msg-violet";
      msgTxt.textContent = "هذا المستخدم انضم للغرفة";
      const chk = document.createElement("span");
      chk.className = "join-check-green";
      chk.textContent = "✓";
      pillTop.append(bracket1, msgTxt, chk);

      const pillSub = document.createElement("div");
      pillSub.className = "join-lilac-pill join-lilac-sub";
      const bracket2 = document.createElement("span");
      bracket2.className = "join-bracket-red";
      const displayRankName = jRankKey === "member" ? "عضو" : jRankInfo.label;
      bracket2.textContent = `[ ${jRankInfo.emblem} ${displayRankName} ]`;
      pillSub.appendChild(bracket2);

      col.append(nameLine, pillTop, pillSub);
      row.append(av, col);
      el.messagesContainer.appendChild(row);
      continue;
    }

    const isOwn = isMe(msg.uid);
    const row = document.createElement("article");
    const myName = (state.currentUser.name || "").trim();
    const isMentionToMe = !isOwn && (
      (msg.mentionTarget?.uid && msg.mentionTarget.uid === state.currentUser.uid) ||
      (msg.mentionTarget?.name && msg.mentionTarget.name === myName) ||
      (msg.replyTo?.name && msg.replyTo.name === myName)
    );
    row.className = `message-row ${isMentionToMe ? "mention-to-me" : ""}`.trim();
    if (uniformLog) row.style.background = "transparent";

    const avatarEl = createStyledAvatar(msg);
    avatarEl.classList.add("clickable-avatar");
    avatarEl.title = isOwn ? "ملفي الشخصي" : "عرض الملف الشخصي وخاص";
    avatarEl.addEventListener("click", (e) => {
      e.stopPropagation();
      openChatAvatarCard(isOwn ? state.currentUser : resolvePeerFromMessage(msg));
    });
    row.appendChild(avatarEl);

    const rInfo = RANKS[msg.rank] || RANKS.member;
    if (rInfo.level >= 2 && state.displaySettings.rankBorders !== false) {
      const rankIco = document.createElement("span");
      rankIco.className = "msg-rank-icon";
      rankIco.title = rInfo.label;
      rankIco.textContent = rInfo.emblem;
      row.appendChild(rankIco);
    }

    const bubble = document.createElement("div");
    bubble.className = `message-bubble ${msg.msgBgColor ? "has-custom-bg" : ""}`.trim();
    if (msg.font && state.addons.fontChanger !== false) bubble.style.fontFamily = msg.font;
    if (msg.msgBgColor) {
      bubble.style.background = msg.msgBgColor;
    }

    if (msg.replyTo) {
      const q = document.createElement("div");
      q.className = "message-quote";
      q.textContent = `${msg.replyTo.name}: ${msg.replyTo.text}`;
      bubble.appendChild(q);
    }

    const line = document.createElement("div");
    line.className = "message-inline-line";

    const nameEl = createStyledNameElement(msg, "span");
    nameEl.style.cursor = "pointer";
    nameEl.title = "اضغط للرد على الاسم بنفس السطر";
    nameEl.addEventListener("click", (e) => {
      e.stopPropagation();
      insertInlineMentionReply(msg);
    });
    line.appendChild(nameEl);

    if (msg.isDj && state.siteSettings.enableDjSystem !== false) {
      const djPill = document.createElement("span");
      djPill.className = "dj-inline-pill";
      djPill.textContent = "🎵 DJ";
      line.appendChild(djPill);
    }

    const colon = document.createElement("span");
    colon.className = "message-colon";
    colon.textContent = ":";
    line.appendChild(colon);

    if (msg.kind === "image") {
      bubble.appendChild(line);
      const wrap = document.createElement("div");
      wrap.className = "chat-media-wrap";
      const img = document.createElement("img");
      img.className = "chat-media-img";
      img.src = msg.mediaUrl;
      img.alt = "صورة مرسلة";
      img.addEventListener("click", () => {
        el.lightboxImage.src = msg.mediaUrl;
        openModal("mediaLightbox");
      });
      wrap.appendChild(img);
      bubble.appendChild(wrap);
    } else if (msg.kind === "video") {
      bubble.appendChild(line);
      const wrap = document.createElement("div");
      wrap.className = "chat-media-wrap";
      const vid = document.createElement("video");
      vid.className = "chat-media-video";
      vid.src = msg.mediaUrl;
      vid.controls = true;
      vid.playsInline = true;
      wrap.appendChild(vid);
      bubble.appendChild(wrap);
    } else if (msg.kind === "youtube") {
      bubble.appendChild(line);
      const a = document.createElement("a");
      a.className = "chat-youtube-link";
      a.href = msg.youtubeUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = `▶ مشاهدة فيديو يوتيوب`;
      bubble.appendChild(a);
    } else {
      const p = document.createElement("p");
      p.className = "message-text";
      renderTextWithSmileys(p, msg.text, msg);
      if (msg.msgBgColor && (!msg.msgColor || msg.msgColor === "#0f172a")) {
        p.style.color = "#ffffff";
      } else if (msg.msgColor) {
        p.style.color = msg.msgColor;
      }
      if (msg.msgWeight === "bold" || msg.msgBold) p.style.fontWeight = "900";
      else if (msg.msgWeight === "medium") p.style.fontWeight = "600";
      else if (msg.msgWeight === "thin") p.style.fontWeight = "300";
      if (msg.msgItalic) p.style.fontStyle = "italic";
      line.appendChild(p);
      bubble.appendChild(line);
    }

    attachMessageLongPress(bubble, msg, isOwn);
    row.appendChild(bubble);
    el.messagesContainer.appendChild(row);
  }

  if (state.isAtBottom) {
    el.messagesViewport.scrollTop = el.messagesViewport.scrollHeight;
  }
}

/* =====================================================================
   استوديو تخصيص النك والإطارات الفاخرة الواقعية (نجمة/تاج وما فوق)
   ===================================================================== */
function openNickStudio() {
  const u = state.currentUser;
  if (!canUseNickStudio(u) && !canUseFramePerks(u)) {
    showToast("🔒 الاستوديو مخفي — يتطلب منح اللينك أو باقة الإطارات من المتجر");
    return;
  }
  state.nickDraft = {
    nickBg: normalizeNickBg(u.nickBg || ""),
    movingNick: normalizeMovingNick(u.movingNick || ""),
    nickGif: normalizeNickBg(u.nickGif || ""),
    avatarAnim: normalizeFrameId(u.avatarAnim || "none")
  };
  el.nickCustomNameInput.value = u.name;
  const unlockedNick = canUseNickPerks(u);
  const unlockedFrames = canUseFramePerks(u);

  el.nickPerksLockBanner.classList.toggle("hidden", unlockedNick && unlockedFrames);
  el.saveNickCustomBtn.disabled = !unlockedNick && !unlockedFrames;

  renderNickCustomizationGrids(unlockedNick, unlockedFrames);
  renderNickLivePreview();
  openModal("nickCustomModal");
}

function renderNickLivePreview() {
  const previewObj = {
    ...state.currentUser,
    name: el.nickCustomNameInput.value.trim() || state.currentUser.name,
    nickBg: state.nickDraft.nickBg,
    movingNick: state.nickDraft.movingNick,
    nickGif: state.nickDraft.nickGif,
    avatarAnim: state.nickDraft.avatarAnim
  };
  if (el.nickPreviewAvatar) {
    el.nickPreviewAvatar.className = `avatar avatar-md ${getAvatarAnimClass(previewObj)}`.trim();
    fillAvatarElement(el.nickPreviewAvatar, previewObj);
  }
  el.nickLivePreview.textContent = "";
  el.nickLivePreview.appendChild(createStyledNameElement(previewObj, "span"));
}

function renderNickCustomizationGrids(unlockedNick, unlockedFrames) {
  if (el.nickFrameGrid) {
    el.nickFrameGrid.textContent = "";
    for (const f of AVATAR_FRAMES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `frame-swatch-btn ${state.nickDraft.avatarAnim === f.id ? "selected" : ""}`;
      btn.disabled = !unlockedFrames && f.id !== "none";

      const av = document.createElement("span");
      av.className = `avatar avatar-md ${f.id !== "none" ? `frame-${f.id}` : ""}`.trim();
      if (state.currentUser.avatarUrl) {
        const img = document.createElement("img");
        img.className = "avatar-img";
        img.src = state.currentUser.avatarUrl;
        img.alt = f.label;
        av.appendChild(img);
      } else {
        av.style.background = "linear-gradient(135deg, #1e293b, #0f172a)";
        av.textContent = (state.currentUser.name || "ز").replace(/[^\p{L}\p{N}]/gu, "").charAt(0) || "ز";
      }

      const lbl = document.createElement("small");
      lbl.textContent = f.label;
      btn.append(av, lbl);

      btn.addEventListener("click", () => {
        if (!unlockedFrames && f.id !== "none") {
          showToast("🔒 الإطارات الفاخرة الواقعية متاحة من رتبة نجمة ⭐ / تاج 👑 وما فوق فقط");
          return;
        }
        state.nickDraft.avatarAnim = f.id;
        renderNickCustomizationGrids(unlockedNick, unlockedFrames);
        renderNickLivePreview();
      });
      el.nickFrameGrid.appendChild(btn);
    }
  }

  el.nickBgGrid.textContent = "";
  for (const cls of NICK_BG_LIST) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `nick-swatch-tile ${cls} ${state.nickDraft.nickBg === cls ? "selected" : ""}`;
    btn.textContent = "نك";
    btn.disabled = !unlockedNick;
    btn.addEventListener("click", () => {
      state.nickDraft.nickBg = state.nickDraft.nickBg === cls ? "" : cls;
      if (state.nickDraft.nickBg) state.nickDraft.nickGif = "";
      renderNickCustomizationGrids(unlockedNick, unlockedFrames);
      renderNickLivePreview();
    });
    el.nickBgGrid.appendChild(btn);
  }

  el.movingNickGrid.textContent = "";
  for (const cls of MOVING_NICK_LIST) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `nick-swatch-tile ${state.nickDraft.movingNick === cls ? "selected" : ""}`;
    btn.style.background = "#0b1120";
    const span = document.createElement("span");
    span.className = `moving-nick ${cls}`;
    span.textContent = "زوزو";
    btn.appendChild(span);
    btn.disabled = !unlockedNick;
    btn.addEventListener("click", () => {
      state.nickDraft.movingNick = state.nickDraft.movingNick === cls ? "" : cls;
      renderNickCustomizationGrids(unlockedNick, unlockedFrames);
      renderNickLivePreview();
    });
    el.movingNickGrid.appendChild(btn);
  }

  el.nickGifGrid.textContent = "";
  for (const cls of NICK_GIF_LIST) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `nick-swatch-tile ${cls} ${state.nickDraft.nickGif === cls ? "selected" : ""}`;
    btn.textContent = "بريق";
    btn.disabled = !unlockedNick;
    btn.addEventListener("click", () => {
      state.nickDraft.nickGif = state.nickDraft.nickGif === cls ? "" : cls;
      if (state.nickDraft.nickGif) state.nickDraft.nickBg = "";
      renderNickCustomizationGrids(unlockedNick, unlockedFrames);
      renderNickLivePreview();
    });
    el.nickGifGrid.appendChild(btn);
  }
}

/* =====================================================================
   لوحة الألوان والخلفية (#textColorModal)
   ===================================================================== */
function getEffectiveMsgWeight(u = state.currentUser) {
  if (u?.msgWeight === "bold" || u?.msgWeight === "medium" || u?.msgWeight === "thin") return u.msgWeight;
  return u?.msgBold ? "bold" : "normal";
}

function weightToCssValue(w) {
  if (w === "bold") return "900";
  if (w === "medium") return "600";
  if (w === "thin") return "300";
  return "400";
}

function renderColorPaletteModal() {
  if (!el.colorPaletteGrid) return;
  const u = state.currentUser;
  const activeColor = state.colorEditMode === "bg" ? (u.msgBgColor || "") : (u.msgColor || "#0f172a");

  el.colorModeTabText?.classList.toggle("active", state.colorEditMode === "text");
  el.colorModeTabBg?.classList.toggle("active", state.colorEditMode === "bg");
  el.colorPaletteGrid.textContent = "";

  for (const hex of PALETTE_COLORS) {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "palette-tile";
    tile.style.background = hex;
    tile.title = hex;
    if (activeColor.toLowerCase() === hex.toLowerCase()) {
      tile.textContent = "✓";
    }
    tile.addEventListener("click", () => {
      if (state.colorEditMode === "bg") {
        u.msgBgColor = u.msgBgColor?.toLowerCase() === hex.toLowerCase() ? "" : hex;
      } else {
        u.msgColor = hex;
      }
      saveSessionState();
      renderColorPaletteModal();
      syncComposerFormatUI();
      syncPresenceToFirebase();
    });
    el.colorPaletteGrid.appendChild(tile);
  }
  syncComposerFormatUI();
}

function syncComposerFormatUI() {
  const u = state.currentUser;
  const effWeight = getEffectiveMsgWeight(u);
  const cssWeight = weightToCssValue(effWeight);
  if (el.quickFontSelect) el.quickFontSelect.value = u.font || "'Cairo', sans-serif";
  el.quickBoldBtn?.classList.toggle("active", effWeight === "bold");
  el.quickMediumBtn?.classList.toggle("active", effWeight === "medium");
  el.quickThinBtn?.classList.toggle("active", effWeight === "thin");
  el.quickItalicBtn?.classList.toggle("active", Boolean(u.msgItalic));

  el.messageInput.style.fontFamily = u.font;
  el.messageInput.style.fontWeight = cssWeight;
  el.messageInput.style.fontStyle = u.msgItalic ? "italic" : "normal";
  el.messageInput.style.color = (u.msgColor && u.msgColor.toLowerCase() !== "#ffffff") ? u.msgColor : "#0f172a";

  if (el.colorLivePreview && el.colorPreviewText) {
    el.colorLivePreview.style.background = u.msgBgColor || "#f8fafc";
    el.colorPreviewText.style.color = (u.msgBgColor && (!u.msgColor || u.msgColor === "#0f172a"))
      ? "#ffffff"
      : (u.msgColor || "#0f172a");
    el.colorPreviewText.style.fontFamily = u.font || "'Cairo', sans-serif";
    el.colorPreviewText.style.fontWeight = cssWeight;
    el.colorPreviewText.style.fontStyle = u.msgItalic ? "italic" : "normal";
  }
}

/* =====================================================================
   مركز إدارة وصيانة الموقع (تفتح كصفحة كاملة للمالك / سوبر إدارة / أونر)
   ===================================================================== */
/* =====================================================================
   مركز إدارة وصيانة الموقع الاحترافي (مطابق للتصميم الواقعي بالكامل)
   ===================================================================== */
function toggleAdminDrawer(forceState) {
  if (!el.adminSideDrawer) return;
  const isOpen = typeof forceState === "boolean"
    ? forceState
    : !el.adminSideDrawer.classList.contains("open");
  el.adminSideDrawer.classList.toggle("open", isOpen);
  el.adminDrawerBackdrop?.classList.toggle("visible", isOpen);
}

function switchAdminSection(secKey) {
  const key = ADMIN_SECTION_TITLES[secKey] ? secKey : "dashboard";
  state.activeAdminSec = key;

  document.querySelectorAll(".admin-sec-panel").forEach((sec) => {
    sec.classList.toggle("hidden", sec.id !== `adminSec-${key}`);
  });
  document.querySelectorAll("[data-adminsec]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.adminsec === key);
  });
  if (key.startsWith("sys-") && el.adminSystemSubmenu) {
    el.adminSystemSubmenu.classList.remove("hidden");
    el.adminSystemAccordionBtn?.setAttribute("aria-expanded", "true");
  }
  if (el.adminSectionHeading) {
    el.adminSectionHeading.textContent = ADMIN_SECTION_TITLES[key] || "لوحة التحكم";
  }
  if (window.innerWidth < 860) toggleAdminDrawer(false);
}

function switchRegSubTab(subKey) {
  state.activeRegSubTab = subKey;
  document.querySelectorAll("[data-regtab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.regtab === subKey);
  });
  document.getElementById("regSubGeneral")?.classList.toggle("hidden", subKey !== "general");
  document.getElementById("regSubGuest")?.classList.toggle("hidden", subKey !== "guest");
  document.getElementById("regSubCommands")?.classList.toggle("hidden", subKey !== "commands");
  document.getElementById("regSubBridge")?.classList.toggle("hidden", subKey !== "bridge");
}

function renderAdminAddonsList() {
  if (!el.adminAddonsList) return;
  el.adminAddonsList.textContent = "";
  for (const addon of DEFAULT_ADDONS) {
    const enabled = state.addons[addon.id] !== false;
    const row = document.createElement("div");
    row.className = "addon-item-card";

    const actions = document.createElement("div");
    actions.className = "addon-actions-left";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = `addon-sq-btn ${enabled ? "del" : "enable"}`;
    toggleBtn.title = enabled ? "إيقاف الإضافة" : "تفعيل الإضافة";
    toggleBtn.textContent = enabled ? "⏻" : "✓";
    toggleBtn.addEventListener("click", () => {
      state.addons[addon.id] = !enabled;
      syncSystemToFirebase();
      applyRuntimeAddonModuleUI();
      addAdminLog(`${state.addons[addon.id] ? "تفعيل" : "إيقاف"} إضافة (${addon.name})`);
      renderAdminAddonsList();
      showToast(`${state.addons[addon.id] ? "✅ تم تفعيل" : "⛔ تم إيقاف"} ${addon.name}`);
    });

    const gearBtn = document.createElement("button");
    gearBtn.type = "button";
    gearBtn.className = "addon-sq-btn gear";
    gearBtn.title = "إعدادات الإضافة";
    gearBtn.textContent = "⚙";
    gearBtn.addEventListener("click", () => {
      if (addon.id === "voiceRooms") switchAdminSection("music");
      else if (addon.id === "sakratLogin") switchAdminSection("sys-registration");
      else if (addon.id === "sakratRoom") switchAdminSection("rooms");
      else switchAdminSection("sys-chat");
    });

    actions.append(toggleBtn, gearBtn);

    const info = document.createElement("div");
    info.className = "addon-info-right";
    const textWrap = document.createElement("div");
    textWrap.className = "addon-title-wrap";
    const nm = document.createElement("strong");
    nm.textContent = addon.name;
    const ds = document.createElement("small");
    ds.textContent = `${addon.desc} • ${enabled ? "مفعّلة" : "متوقفة"}`;
    textWrap.append(nm, ds);

    const thumb = document.createElement("span");
    thumb.className = "addon-thumb-box";
    thumb.textContent = addon.icon;

    info.append(textWrap, thumb);
    row.append(actions, info);
    el.adminAddonsList.appendChild(row);
  }
}

function renderAdminActiveKicks() {
  if (!el.adminActiveKicksList) return;
  el.adminActiveKicksList.textContent = "";
  const now = Date.now();
  const activeKicks = state.kickedRecords.filter((k) => Number(k.expiresAt || 0) > now);
  if (!activeKicks.length) {
    const li = document.createElement("li");
    li.className = "board-item";
    li.textContent = "✅ لا يوجد أي عضو مطرود حالياً.";
    el.adminActiveKicksList.appendChild(li);
    return;
  }
  for (const k of activeKicks) {
    const li = document.createElement("li");
    li.className = "board-item";
    const infoWrap = document.createElement("div");
    const txt = document.createElement("div");
    txt.innerHTML = `🥾 <strong>${k.name || "مستخدم"}</strong> (${k.durationLabel || "مؤقت"}) • المتبقي: <strong>${formatRemainingMs(Number(k.expiresAt) - now)}</strong>`;
    const meta = document.createElement("span");
    meta.className = "ban-reason-pill";
    meta.textContent = `السبب: ${k.reason || "مخالفة القوانين"} • بواسطة: ${k.kickedBy || "الإدارة"}`;
    infoWrap.append(txt, meta);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-action-btn gold";
    btn.textContent = "فك الطرد";
    btn.disabled = !hasPerm("kick");
    btn.addEventListener("click", () => unkickRecord(k));
    li.append(infoWrap, btn);
    el.adminActiveKicksList.appendChild(li);
  }
}

function renderAdminActiveMutes() {
  if (!el.adminActiveMutesList) return;
  el.adminActiveMutesList.textContent = "";
  const now = Date.now();
  const mutedList = state.members.filter((m) => m.muted && (!m.mutedUntil || m.mutedUntil > now));
  if (!mutedList.length) {
    const li = document.createElement("li");
    li.className = "board-item";
    li.textContent = "✅ لا يوجد أي عضو مكتوم حالياً.";
    el.adminActiveMutesList.appendChild(li);
    return;
  }
  for (const m of mutedList) {
    const li = document.createElement("li");
    li.className = "board-item";
    const info = document.createElement("span");
    const remTxt = m.mutedUntil > now ? ` • المتبقي ${formatRemainingMs(m.mutedUntil - now)}` : "";
    info.textContent = `🔇 ${m.name} (${RANKS[m.rank]?.label || "عضو"}) — ${m.muteLabel || "دائم"}${remTxt}`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mini-action-btn";
    btn.textContent = "فك الكتم";
    btn.disabled = !canActOnTarget(state.currentUser, m) || !hasPerm("mute");
    btn.addEventListener("click", () => unmuteMember(m));
    li.append(info, btn);
    el.adminActiveMutesList.appendChild(li);
  }
}

function renderAdminContacts() {
  if (!el.adminContactsList) return;
  el.adminContactsList.textContent = "";
  if (!state.supportContacts.length) {
    const li = document.createElement("li");
    li.className = "board-item";
    li.textContent = "لا توجد رسائل تواصل أو بلاغات واردة من الأعضاء حالياً.";
    el.adminContactsList.appendChild(li);
    return;
  }
  for (const c of state.supportContacts) {
    const li = document.createElement("li");
    li.className = "board-item";
    li.style.flexDirection = "column";
    li.style.alignItems = "stretch";
    li.style.gap = "6px";

    const head = document.createElement("div");
    head.style.display = "flex";
    head.style.justifyContent = "space-between";
    head.style.alignItems = "center";
    const sender = document.createElement("strong");
    sender.textContent = `✉️ ${c.name || "مستخدم"} (${c.time || ""})`;
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "mini-action-btn danger";
    delBtn.textContent = "حذف";
    delBtn.addEventListener("click", () => {
      state.supportContacts = state.supportContacts.filter((x) => x.id !== c.id);
      if (rtdb.ready && c.id) {
        const { ref, remove } = rtdb.api;
        remove(ref(rtdb.db, `supportContacts/${c.id}`)).catch(() => {});
      }
      renderAdminContacts();
    });
    head.append(sender, delBtn);

    const body = document.createElement("div");
    body.style.fontSize = "0.84rem";
    body.textContent = c.message || "";
    li.append(head, body);
    el.adminContactsList.appendChild(li);
  }
}

function renderAdminDjMembers(allTargets) {
  if (!el.adminDjMembersList) return;
  el.adminDjMembersList.textContent = "";
  for (const m of allTargets) {
    const li = document.createElement("li");
    li.className = "board-item";
    const nm = document.createElement("span");
    nm.textContent = `${m.isDj ? "🎵 " : ""}${m.name} (${RANKS[m.rank]?.label || "عضو"})`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `mini-action-btn ${m.isDj ? "danger" : "gold"}`;
    btn.textContent = m.isDj ? "إزالة شارة DJ" : "منح شارة DJ 🎵";
    btn.addEventListener("click", () => {
      m.isDj = !m.isDj;
      if (isMe(m.uid)) {
        syncPresenceToFirebase();
        saveSessionState();
      } else {
        updateRemoteMemberInFirebase(m.uid, { isDj: m.isDj });
      }
      addAdminLog(`${m.isDj ? "منح" : "إزالة"} شارة DJ لـ ${m.name}`);
      renderAdminDjMembers(allTargets);
      showToast(`${m.isDj ? "🎵 تم منح" : "تمت إزالة"} شارة DJ لـ ${m.name}`);
    });
    li.append(nm, btn);
    el.adminDjMembersList.appendChild(li);
  }
}

function renderAdminModal() {
  if (el.adminTopAvatar) {
    el.adminTopAvatar.className = `avatar avatar-sm ${getAvatarAnimClass(state.currentUser)}`.trim();
    fillAvatarElement(el.adminTopAvatar, state.currentUser);
  }

  /* مزامنة كافة حقول الإعدادات */
  if (el.maintenanceModeToggle) el.maintenanceModeToggle.checked = state.maintenanceMode;
  if (el.maintenanceModeSelect) el.maintenanceModeSelect.value = state.maintenanceMode ? "on" : "off";
  if (el.maintenanceMessageInput) el.maintenanceMessageInput.value = state.maintenanceMessage;
  if (el.adminSiteNameInput) el.adminSiteNameInput.value = state.siteSettings.siteName || "شات زوزو العرب";
  if (el.adminSiteSloganInput) el.adminSiteSloganInput.value = state.siteSettings.slogan || "";

  if (el.allowRegistrationSelect) el.allowRegistrationSelect.value = state.siteSettings.allowRegistration === false ? "no" : "yes";
  if (el.minPassLenSelect) el.minPassLenSelect.value = String(state.siteSettings.minPassLen || 4);
  if (el.allowGuestsToggle) el.allowGuestsToggle.checked = state.allowGuests;
  if (el.allowGuestsSelect) el.allowGuestsSelect.value = state.allowGuests ? "yes" : "no";
  if (el.maxGuestIpPerDaySelect) el.maxGuestIpPerDaySelect.value = String(state.siteSettings.maxGuestsPerIpDay || 5);

  if (el.displayLogStyleSelect) el.displayLogStyleSelect.value = state.displaySettings.logStyle || "bicolor";
  if (el.displayRankBordersSelect) el.displayRankBordersSelect.value = state.displaySettings.rankBorders === false ? "no" : "yes";
  if (el.displayGeoFlagSelect) el.displayGeoFlagSelect.value = state.displaySettings.geoFlag === false ? "no" : "yes";
  if (el.displayJoinAlertsSelect) el.displayJoinAlertsSelect.value = state.displaySettings.joinAlerts === false ? "no" : "yes";

  if (el.slowModeToggle) el.slowModeToggle.checked = state.slowMode;
  if (el.blockLinksToggle) el.blockLinksToggle.checked = state.blockLinks;
  if (el.securityFloodSecSelect) el.securityFloodSecSelect.value = String(state.siteSettings.floodMs || 1600);
  if (el.securityMaxLoginSelect) el.securityMaxLoginSelect.value = String(state.siteSettings.maxLoginAttempts || 10);

  if (el.aiWelcomeBotToggle) el.aiWelcomeBotToggle.checked = state.aiBotSettings.welcomeBot !== false;
  if (el.aiAutoModToggle) el.aiAutoModToggle.checked = state.aiBotSettings.autoMod !== false;

  if (el.allowPublicMediaToggle) el.allowPublicMediaToggle.checked = state.allowPublicMedia;
  if (el.allowYoutubeShareToggle) el.allowYoutubeShareToggle.checked = state.siteSettings.allowYoutube !== false;
  if (el.allowDmVoiceToggle) el.allowDmVoiceToggle.checked = state.siteSettings.allowDmVoice !== false;

  if (el.delaySessionMinSelect) el.delaySessionMinSelect.value = String(state.siteSettings.sessionTimeoutMin || 10);
  if (el.delayAnnounceSecSelect) el.delayAnnounceSecSelect.value = String(state.siteSettings.announceDurationMs || 8000);

  if (el.modProfileLikesSelect) el.modProfileLikesSelect.value = state.modules.profileLikes === false ? "off" : "on";
  if (el.modChatRoomsSelect) el.modChatRoomsSelect.value = state.modules.chatRooms === false ? "off" : "on";
  if (el.modGeoLocationSelect) el.modGeoLocationSelect.value = state.modules.geoLocation === false ? "off" : "on";
  if (el.modCookiesSelect) el.modCookiesSelect.value = state.modules.cookies === false ? "off" : "on";

  const canEditStore = isSiteOwner(state.currentUser) || state.currentUser.rank === "super_admin";
  if (el.priceVerifyInput) { el.priceVerifyInput.value = String(state.storePrices.verify ?? 80); el.priceVerifyInput.disabled = !canEditStore; }
  if (el.priceRoomInput) { el.priceRoomInput.value = String(state.storePrices.room ?? 60); el.priceRoomInput.disabled = !canEditStore; }
  if (el.priceGlowInput) { el.priceGlowInput.value = String(state.storePrices.glow ?? 35); el.priceGlowInput.disabled = !canEditStore; }
  if (el.priceLinkInput) { el.priceLinkInput.value = String(state.storePrices.link ?? 45); el.priceLinkInput.disabled = !canEditStore; }
  if (el.priceStarRankInput) { el.priceStarRankInput.value = String(state.storePrices.starRank ?? 120); el.priceStarRankInput.disabled = !canEditStore; }
  if (el.priceCrownRankInput) { el.priceCrownRankInput.value = String(state.storePrices.crownRank ?? 220); el.priceCrownRankInput.disabled = !canEditStore; }
  if (el.saveStorePricesBtn) el.saveStorePricesBtn.disabled = !canEditStore;

  if (el.defaultProfileModeSelect) el.defaultProfileModeSelect.value = state.siteSettings.defaultProfileMode || "enhanced";
  if (el.enableProfileVisitorsToggle) el.enableProfileVisitorsToggle.checked = state.siteSettings.enableProfileVisitors !== false;
  if (el.enableAvatarGlowToggle) el.enableAvatarGlowToggle.checked = state.siteSettings.enableAvatarGlow !== false;

  if (el.enableRadioPlayerToggle) el.enableRadioPlayerToggle.checked = state.siteSettings.enableRadio !== false;
  if (el.radioStationSelect) el.radioStationSelect.value = state.siteSettings.radioStation || "chill";
  if (el.enableDjSystemToggle) el.enableDjSystemToggle.checked = state.siteSettings.enableDjSystem !== false;

  if (el.pageRulesInput) el.pageRulesInput.value = state.siteSettings.rulesPage || "";
  if (el.pageAboutInput) el.pageAboutInput.value = state.siteSettings.aboutPage || "";
  if (el.phantomCountInput) el.phantomCountInput.value = String(state.siteSettings.phantomCount || 0);

  if (el.cacheInfoSummary) {
    const totalMsgs = Object.values(state.messagesByRoom).reduce((acc, arr) => acc + (arr?.length || 0), 0);
    el.cacheInfoSummary.textContent = `📦 الرسائل المخزنة بالذاكرة: ${totalMsgs} رسالة • الحسابات المخزنة مؤقتاً: ${state.registeredAccounts.length} حساب.`;
  }

  if (el.adminStatsGrid) {
    el.adminStatsGrid.textContent = "";
    const totalOnline = Math.max(state.remoteOnlineUsers.length, state.isLoggedIn ? 1 : 0);
    const totalBans = state.bannedIps.length + state.bannedNames.length + state.bannedDevices.length;
    const cards = [
      { label: "المتصلون الآن", val: String(totalOnline) },
      { label: "عدد الغرف", val: String(state.rooms.length) },
      { label: "قائمة الحجب", val: String(totalBans) },
      { label: "حالة الصيانة", val: state.maintenanceMode ? "🔧 مفعّلة" : "🟢 مفتوح" }
    ];
    for (const c of cards) {
      const chip = document.createElement("div");
      chip.className = "admin-stat-chip";
      const sm = document.createElement("small");
      sm.textContent = c.label;
      const st = document.createElement("strong");
      st.textContent = c.val;
      chip.append(sm, st);
      el.adminStatsGrid.appendChild(chip);
    }
  }

  if (el.adminDashboardRecentLogs) {
    el.adminDashboardRecentLogs.textContent = "";
    for (const log of state.adminLogs.slice(0, 5)) {
      const li = document.createElement("li");
      li.className = "board-item";
      li.style.fontSize = "0.78rem";
      li.textContent = log;
      el.adminDashboardRecentLogs.appendChild(li);
    }
  }

  const memberTerm = (el.adminMemberSearchInput?.value || "").trim().toLowerCase();
  el.adminMembersList.textContent = "";
  const seen = new Set();
  const allTargets = [state.currentUser, ...state.members].filter((m) => {
    if (!m || !m.uid || seen.has(m.uid)) return false;
    seen.add(m.uid);
    return !memberTerm || (m.name || "").toLowerCase().includes(memberTerm);
  });

  const canChangeAnyPass = isSiteOwner(state.currentUser) || (state.currentUser.rank === "super_admin" && hasPerm("changePasswords"));
  const maxLvl = maxAssignableLevel(state.currentUser.rank);

  for (const m of allTargets) {
    const canAct = canActOnTarget(state.currentUser, m);
    const canBan = canBanTarget(state.currentUser, m);
    const matchedAcc = state.registeredAccounts.find((a) => (m.accountId && a.accountId === m.accountId) || a.name === m.name);
    const accId = m.accountId || matchedAcc?.accountId || "";

    const card = document.createElement("li");
    card.className = "admin-member-card";
    const top = document.createElement("div");
    top.className = "admin-member-top";
    const left = document.createElement("div");
    left.className = "member-name-row";
    left.appendChild(createStyledNameElement(m, "strong"));
    if (m.blueVerified) {
      const tick = document.createElement("span");
      tick.className = "blue-verified-badge";
      left.appendChild(tick);
    }
    const onlinePill = document.createElement("span");
    onlinePill.className = "admin-acc-badge";
    onlinePill.textContent = "متصل";
    left.appendChild(onlinePill);

    const metaTag = document.createElement("span");
    metaTag.style.fontSize = "0.72rem";
    metaTag.style.color = m.rank === "site_owner" ? "#b45309" : "#64748b";
    metaTag.textContent = m.rank === "site_owner"
      ? "🔱 مالك الموقع (رتبة واحدة محصّنة)"
      : `IP: ${m.ip || "—"}`;
    top.append(left, metaTag);

    const controls = document.createElement("div");
    controls.className = "admin-member-controls";

    const rankSel = document.createElement("select");
    rankSel.className = "admin-rank-select";
    rankSel.disabled = !canAct || !hasPerm("editRanks");
    for (const [k, v] of Object.entries(RANKS)) {
      if (k === "site_owner" && m.rank !== "site_owner") continue;
      if (canAct && v.level > maxLvl && k !== m.rank) continue;
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = `الرتبة: ${v.emblem} ${v.label}`;
      opt.selected = m.rank === k;
      rankSel.appendChild(opt);
    }
    rankSel.addEventListener("change", () => {
      if (!canAct || rankSel.value === "site_owner" || rankSel.value === m.rank) return;
      applyRankChangeToTarget(m, rankSel.value, true);
      addAdminLog(`تعديل رتبة ${m.name} إلى ${RANKS[m.rank].label}`);
      syncUserCard();
      renderMembers();
      renderMessages();
      renderAdminModal();
      showToast(`🎉 تم تعديل رتبة ${m.name} إلى ${RANKS[m.rank].label}`);
    });
    controls.appendChild(rankSel);

    if (canAct && hasPerm("editRanks") && rankLevel(m.rank) > 1) {
      const stripBtn = document.createElement("button");
      stripBtn.type = "button";
      stripBtn.className = "mini-action-btn danger";
      stripBtn.textContent = "سحب الرتبة";
      stripBtn.addEventListener("click", () => {
        const prevLbl = RANKS[m.rank]?.label || "الرتبة";
        applyRankChangeToTarget(m, "member", false);
        addAdminLog(`سحب رتبة (${prevLbl}) من ${m.name}`);
        renderMembers();
        renderMessages();
        renderAdminModal();
        showToast(`⬇️ تم سحب رتبة ${prevLbl} من ${m.name}`);
      });
      controls.appendChild(stripBtn);
    }

    if ((isTopAdmin(state.currentUser) || hasPerm("grantNickPerks")) && canAct) {
      const grantBtn = document.createElement("button");
      grantBtn.type = "button";
      grantBtn.className = "mini-action-btn gold";
      grantBtn.textContent = m.nickPerksGranted ? "سحب اللينك ✓" : "+ إعطاء اللينك";
      grantBtn.addEventListener("click", () => {
        m.nickPerksGranted = !m.nickPerksGranted;
        updateRemoteMemberInFirebase(m.uid, { nickPerksGranted: m.nickPerksGranted });
        if (accId) updateAccountInFirebase(accId, { nickPerksGranted: m.nickPerksGranted });
        addAdminLog(`${m.nickPerksGranted ? "إعطاء اللينك" : "سحب اللينك"} لـ ${m.name}`);
        renderMembers();
        renderAdminModal();
      });
      controls.appendChild(grantBtn);
    }

    if (canChangeAnyPass && accId && m.rank !== "site_owner" && (isSiteOwner(state.currentUser) || m.rank !== "super_admin")) {
      const passBtn = document.createElement("button");
      passBtn.type = "button";
      passBtn.className = "mini-action-btn gold";
      passBtn.textContent = "🔑 كلمة السر";
      passBtn.addEventListener("click", () => openAdminChangePassModal(accId, m.name));
      controls.appendChild(passBtn);
    }

    if (canGrantDiamonds(state.currentUser)) {
      const diamondsBtn = document.createElement("button");
      diamondsBtn.type = "button";
      diamondsBtn.className = "mini-action-btn gold";
      diamondsBtn.textContent = `💎 ألماس (${Number(m.diamonds || 0)})`;
      diamondsBtn.addEventListener("click", () => openAdminDiamondsModal(m));
      controls.appendChild(diamondsBtn);
    }

    const muteBtn = document.createElement("button");
    muteBtn.type = "button";
    muteBtn.className = "mini-action-btn";
    muteBtn.textContent = m.muted ? "فك كتم" : "كتم بمدة";
    muteBtn.disabled = !canAct || !hasPerm("mute");
    muteBtn.addEventListener("click", () => {
      if (m.muted) {
        unmuteMember(m);
      } else {
        openBanReasonPrompt({ mode: "mute", member: m });
      }
    });
    controls.appendChild(muteBtn);

    if (!isMe(m.uid)) {
      const kickBtn = document.createElement("button");
      kickBtn.type = "button";
      kickBtn.className = "mini-action-btn danger";
      kickBtn.textContent = "طرد بمدة";
      kickBtn.disabled = !canAct || !hasPerm("kick");
      kickBtn.addEventListener("click", () => openBanReasonPrompt({ mode: "kick", member: m }));
      controls.appendChild(kickBtn);
    }

    const banNameBtn = document.createElement("button");
    banNameBtn.type = "button";
    banNameBtn.className = "mini-action-btn danger";
    banNameBtn.textContent = "حجب الاسم";
    banNameBtn.disabled = !canBan;
    banNameBtn.addEventListener("click", () => openBanReasonPrompt({ mode: "member", member: m, opts: { banName: true, banIp: false, banDevice: true } }));
    controls.appendChild(banNameBtn);

    const banIpBtn = document.createElement("button");
    banIpBtn.type = "button";
    banIpBtn.className = "mini-action-btn danger";
    banIpBtn.textContent = "حجب صارم";
    banIpBtn.disabled = !canBan;
    banIpBtn.addEventListener("click", () => openBanReasonPrompt({ mode: "member", member: m, opts: { banName: true, banIp: true, banDevice: true } }));
    controls.appendChild(banIpBtn);

    card.append(top, controls);
    el.adminMembersList.appendChild(card);
  }

  /* حسابات مسجلة غير متصلة حالياً */
  const offlineAccounts = state.registeredAccounts.filter(
    (acc) => acc.rank !== "site_owner"
      && !allTargets.some((m) => (m.accountId && m.accountId === acc.accountId) || m.name === acc.name)
      && (!memberTerm || (acc.name || "").toLowerCase().includes(memberTerm))
  );
  if (offlineAccounts.length) {
    const sep = document.createElement("li");
    sep.className = "admin-section-divider";
    sep.textContent = `الحسابات المسجلة (غير متصلين حالياً: ${offlineAccounts.length})`;
    el.adminMembersList.appendChild(sep);

    for (const acc of offlineAccounts) {
      const canAct = canActOnTarget(state.currentUser, acc);
      const card = document.createElement("li");
      card.className = "admin-member-card";
      const top = document.createElement("div");
      top.className = "admin-member-top";
      const left = document.createElement("div");
      left.className = "member-name-row";
      const nm = document.createElement("strong");
      nm.textContent = acc.name;
      const offPill = document.createElement("span");
      offPill.className = "admin-acc-badge offline";
      offPill.textContent = "غير متصل";
      left.append(nm, offPill);
      const meta = document.createElement("span");
      meta.style.fontSize = "0.72rem";
      meta.style.color = "#64748b";
      meta.textContent = `${RANKS[acc.rank]?.emblem || ""} ${RANKS[acc.rank]?.label || "عضو"}`;
      top.append(left, meta);

      const controls = document.createElement("div");
      controls.className = "admin-member-controls";

      const rankSel = document.createElement("select");
      rankSel.className = "admin-rank-select";
      rankSel.disabled = !canAct || !hasPerm("editRanks");
      for (const [k, v] of Object.entries(RANKS)) {
        if (k === "site_owner") continue;
        if (canAct && v.level > maxLvl && k !== acc.rank) continue;
        const opt = document.createElement("option");
        opt.value = k;
        opt.textContent = `الرتبة: ${v.emblem} ${v.label}`;
        opt.selected = acc.rank === k;
        rankSel.appendChild(opt);
      }
      rankSel.addEventListener("change", () => {
        if (!canAct || rankSel.value === "site_owner") return;
        const nextR = rankSel.value;
        updateAccountInFirebase(acc.accountId, { rank: nextR, blueVerified: Boolean(RANKS[nextR]?.verified) });
        addAdminLog(`تعديل رتبة الحساب (${acc.name}) إلى ${RANKS[nextR]?.label}`);
        renderAdminModal();
        showToast(`✅ تم تحديث رتبة حساب ${acc.name}`);
      });
      controls.appendChild(rankSel);

      if (canAct && hasPerm("editRanks") && rankLevel(acc.rank) > 1) {
        const stripBtn = document.createElement("button");
        stripBtn.type = "button";
        stripBtn.className = "mini-action-btn danger";
        stripBtn.textContent = "سحب الرتبة";
        stripBtn.addEventListener("click", () => {
          updateAccountInFirebase(acc.accountId, { rank: "member", blueVerified: false });
          addAdminLog(`سحب رتبة الحساب (${acc.name})`);
          renderAdminModal();
          showToast(`⬇️ تم سحب الرتبة من حساب ${acc.name}`);
        });
        controls.appendChild(stripBtn);
      }

      if (isSiteOwner(state.currentUser) || state.currentUser.rank === "super_admin") {
        const dBtn = document.createElement("button");
        dBtn.type = "button";
        dBtn.className = "mini-action-btn gold";
        dBtn.textContent = `💎 ألماس (${Number(acc.diamonds || 0)})`;
        dBtn.addEventListener("click", () => openAdminDiamondsModal(acc));
        controls.appendChild(dBtn);
      }

      if (canChangeAnyPass && (isSiteOwner(state.currentUser) || acc.rank !== "super_admin")) {
        const passBtn = document.createElement("button");
        passBtn.type = "button";
        passBtn.className = "mini-action-btn gold";
        passBtn.textContent = "🔑 تغيير كلمة السر";
        passBtn.addEventListener("click", () => openAdminChangePassModal(acc.accountId, acc.name));
        controls.appendChild(passBtn);
      }

      card.append(top, controls);
      el.adminMembersList.appendChild(card);
    }
  }

  el.adminPermissionsList.textContent = "";
  for (const [rKey, roleCfg] of Object.entries(state.rolePermissions)) {
    const canManageRole = rKey === "super_admin"
      ? isSiteOwner(state.currentUser)
      : (isSiteOwner(state.currentUser) || state.currentUser.rank === "super_admin");
    const card = document.createElement("div");
    card.className = `perm-card ${roleCfg.immutable ? "immutable" : ""}`;

    const head = document.createElement("div");
    head.className = "perm-card-head";
    const title = document.createElement("strong");
    title.textContent = roleCfg.label;

    const lockBtn = document.createElement("button");
    lockBtn.type = "button";
    lockBtn.className = `mini-action-btn ${roleCfg.immutable ? "gold" : (roleCfg.locked ? "danger" : "")}`;
    if (roleCfg.immutable) {
      lockBtn.textContent = "🛡️ مميزات ثابتة لا تتغير";
      lockBtn.disabled = true;
    } else {
      lockBtn.textContent = roleCfg.locked ? "🔒 الصلاحيات مقفلة (فتح)" : "🔓 قفل الصلاحيات";
      lockBtn.disabled = !canManageRole;
      lockBtn.addEventListener("click", () => {
        if (!canManageRole) return;
        roleCfg.locked = !roleCfg.locked;
        syncSystemToFirebase();
        addAdminLog(`${roleCfg.locked ? "قفل" : "فتح"} صلاحيات رتبة ${roleCfg.label}`);
        renderAdminModal();
        showToast(`${roleCfg.locked ? "🔒 تم قفل" : "🔓 تم فتح"} صلاحيات ${roleCfg.label}`);
      });
    }
    head.append(title, lockBtn);

    const grid = document.createElement("div");
    grid.className = "perm-checks-grid";
    for (const [pKey, pLabel] of Object.entries(PERMISSION_LABELS)) {
      const lbl = document.createElement("label");
      lbl.className = "perm-check-label";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = Boolean(roleCfg.perms[pKey]);
      cb.disabled = roleCfg.immutable || roleCfg.locked || !canManageRole;
      cb.addEventListener("change", () => {
        if (!canManageRole) return;
        roleCfg.perms[pKey] = cb.checked;
        syncSystemToFirebase();
        addAdminLog(`${cb.checked ? "منح" : "سحب"} صلاحية (${pLabel}) لرتبة ${roleCfg.label}`);
        renderAdminModal();
      });
      const txt = document.createElement("span");
      txt.textContent = pLabel;
      lbl.append(cb, txt);
      grid.appendChild(lbl);
    }

    card.append(head, grid);
    el.adminPermissionsList.appendChild(card);
  }

  el.adminRoomsList.textContent = "";
  for (const room of state.rooms) {
    const li = document.createElement("li");
    li.className = "board-item admin-room-card";

    const topRow = document.createElement("div");
    topRow.style.display = "flex";
    topRow.style.alignItems = "center";
    topRow.style.justifyContent = "space-between";
    topRow.style.gap = "8px";
    topRow.style.flexWrap = "wrap";

    const left = document.createElement("strong");
    left.textContent = room.locked ? `🔒 ${room.name}` : room.name;
    const right = document.createElement("div");
    right.className = "admin-member-controls";

    const lockBtn = document.createElement("button");
    lockBtn.type = "button";
    lockBtn.className = "mini-action-btn";
    lockBtn.textContent = room.locked ? "فتح الغرفة" : "قفل الغرفة";
    lockBtn.disabled = !hasPerm("rooms");
    lockBtn.addEventListener("click", () => {
      room.locked = !room.locked;
      if (rtdb.ready) {
        const { ref, update } = rtdb.api;
        update(ref(rtdb.db, `rooms/${room.id}`), { locked: room.locked }).catch(() => {});
      }
      addAdminLog(`${room.locked ? "قفل" : "فتح"} ${room.name}`);
      if (state.activeRoomId === room.id) el.roomLockBadge.classList.toggle("hidden", !room.locked);
      renderRooms();
      renderAdminModal();
    });

    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "mini-action-btn danger";
    clearBtn.textContent = "تنظيف";
    clearBtn.disabled = !hasPerm("rooms");
    clearBtn.addEventListener("click", () => {
      state.messagesByRoom[room.id] = [];
      if (rtdb.ready) {
        const { ref, remove } = rtdb.api;
        remove(ref(rtdb.db, `messages/${room.id}`)).catch(() => {});
      }
      addAdminLog(`تنظيف رسائل ${room.name}`);
      if (state.activeRoomId === room.id) renderMessages();
      renderAdminModal();
      showToast(`تم تنظيف ${room.name}`);
    });

    right.append(lockBtn, clearBtn);
    if (room.id !== "general") {
      const delRoomBtn = document.createElement("button");
      delRoomBtn.type = "button";
      delRoomBtn.className = "mini-action-btn danger";
      delRoomBtn.textContent = "حذف";
      delRoomBtn.disabled = !hasPerm("rooms");
      delRoomBtn.addEventListener("click", () => {
        state.rooms = state.rooms.filter((r) => r.id !== room.id);
        if (rtdb.ready) {
          const { ref, remove } = rtdb.api;
          remove(ref(rtdb.db, `rooms/${room.id}`)).catch(() => {});
          remove(ref(rtdb.db, `messages/${room.id}`)).catch(() => {});
        }
        addAdminLog(`حذف غرفة ${room.name}`);
        if (state.activeRoomId === room.id && state.rooms[0]) switchRoom(state.rooms[0]);
        renderRooms();
        renderAdminModal();
      });
      right.appendChild(delRoomBtn);
    }
    topRow.append(left, right);

    const editRow = document.createElement("div");
    editRow.className = "admin-room-edit-row";
    const nameIn = document.createElement("input");
    nameIn.type = "text";
    nameIn.maxLength = 28;
    nameIn.value = room.name;
    nameIn.placeholder = "اسم الغرفة";
    nameIn.disabled = !hasPerm("rooms");
    const topicIn = document.createElement("input");
    topicIn.type = "text";
    topicIn.maxLength = 80;
    topicIn.value = room.topic || "";
    topicIn.placeholder = "وصف الغرفة";
    topicIn.disabled = !hasPerm("rooms");
    const saveRoomBtn = document.createElement("button");
    saveRoomBtn.type = "button";
    saveRoomBtn.className = "mini-action-btn gold";
    saveRoomBtn.textContent = "💾 حفظ التعديل";
    saveRoomBtn.disabled = !hasPerm("rooms");
    saveRoomBtn.addEventListener("click", () => {
      const nextName = nameIn.value.trim();
      const nextTopic = topicIn.value.trim();
      if (!nextName) {
        showToast("⚠️ يرجى كتابة اسم صالح للغرفة");
        return;
      }
      const oldName = room.name;
      room.name = nextName;
      room.topic = nextTopic;
      if (rtdb.ready) {
        const { ref, update } = rtdb.api;
        update(ref(rtdb.db, `rooms/${room.id}`), { name: nextName, topic: nextTopic }).catch(() => {});
      }
      if (state.activeRoomId === room.id) {
        el.activeRoomTitle.textContent = nextName;
        el.activeRoomTopic.textContent = nextTopic;
      }
      addAdminLog(`تغيير اسم الغرفة (${oldName}) إلى (${nextName})`);
      renderRooms();
      renderAdminModal();
      showToast(`✅ تم تحديث اسم الغرفة إلى: ${nextName}`);
    });
    editRow.append(nameIn, topicIn, saveRoomBtn);

    li.append(topRow, editRow);
    el.adminRoomsList.appendChild(li);
  }

  el.bannedIpsList.textContent = "";
  if (!state.bannedIps.length && !state.bannedDevices.length) {
    const li = document.createElement("li");
    li.className = "board-item";
    li.textContent = "لا توجد عناوين IP أو أجهزة محجوبة حالياً.";
    el.bannedIpsList.appendChild(li);
  } else {
    for (const item of state.bannedIps) {
      const li = document.createElement("li");
      li.className = "board-item";
      const infoWrap = document.createElement("div");
      const txt = document.createElement("div");
      txt.textContent = `IP: ${item.ip} (${item.label || "مستخدم"})`;
      const reasonEl = document.createElement("span");
      reasonEl.className = "ban-reason-pill";
      reasonEl.textContent = `السبب: ${item.reason || "مخالفة القوانين"} • بواسطة: ${item.bannedBy || "الإدارة"}`;
      infoWrap.append(txt, reasonEl);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-pill-btn";
      btn.textContent = "فك حجب IP";
      btn.addEventListener("click", () => {
        state.bannedIps = state.bannedIps.filter((x) => x.ip !== item.ip);
        if (rtdb.ready) {
          const { ref, remove } = rtdb.api;
          remove(ref(rtdb.db, `bans/ips/${safeFbKey(item.ip)}`)).catch(() => {});
        }
        addAdminLog(`فك حجب IP ${item.ip}`);
        checkIfCurrentUserBanned();
        renderAdminModal();
      });
      li.append(infoWrap, btn);
      el.bannedIpsList.appendChild(li);
    }
    for (const dev of state.bannedDevices) {
      const li = document.createElement("li");
      li.className = "board-item";
      const infoWrap = document.createElement("div");
      const txt = document.createElement("div");
      txt.textContent = `جهاز: ${dev.label || dev.deviceFp}`;
      const reasonEl = document.createElement("span");
      reasonEl.className = "ban-reason-pill";
      reasonEl.textContent = `السبب: ${dev.reason || "مخالفة القوانين"} • بواسطة: ${dev.bannedBy || "الإدارة"}`;
      infoWrap.append(txt, reasonEl);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-pill-btn";
      btn.textContent = "فك حجب الجهاز";
      btn.addEventListener("click", () => {
        state.bannedDevices = state.bannedDevices.filter((x) => x.deviceFp !== dev.deviceFp);
        if (rtdb.ready) {
          const { ref, remove } = rtdb.api;
          remove(ref(rtdb.db, `bans/devices/${safeFbKey(dev.deviceFp)}`)).catch(() => {});
        }
        addAdminLog(`فك حجب جهاز ${dev.label || dev.deviceFp}`);
        checkIfCurrentUserBanned();
        renderAdminModal();
      });
      li.append(infoWrap, btn);
      el.bannedIpsList.appendChild(li);
    }
  }

  el.bannedNamesList.textContent = "";
  if (!state.bannedNames.length) {
    const li = document.createElement("li");
    li.className = "board-item";
    li.textContent = "لا توجد أسماء محجوبة حالياً.";
    el.bannedNamesList.appendChild(li);
  } else {
    for (const item of state.bannedNames) {
      const li = document.createElement("li");
      li.className = "board-item";
      const infoWrap = document.createElement("div");
      const txt = document.createElement("div");
      txt.textContent = item.name;
      const reasonEl = document.createElement("span");
      reasonEl.className = "ban-reason-pill";
      reasonEl.textContent = `السبب: ${item.reason || "مخالفة القوانين"} • بواسطة: ${item.bannedBy || "الإدارة"}`;
      infoWrap.append(txt, reasonEl);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-pill-btn";
      btn.textContent = "فك حجب الاسم";
      btn.addEventListener("click", () => {
        state.bannedNames = state.bannedNames.filter((x) => x.name !== item.name);
        if (rtdb.ready) {
          const { ref, remove } = rtdb.api;
          remove(ref(rtdb.db, `bans/names/${safeFbKey(item.name)}`)).catch(() => {});
        }
        addAdminLog(`فك حجب الاسم ${item.name}`);
        checkIfCurrentUserBanned();
        renderAdminModal();
      });
      li.append(infoWrap, btn);
      el.bannedNamesList.appendChild(li);
    }
  }

  el.badWordsChips.textContent = "";
  for (const w of state.badWords) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "decor-chip";
    btn.textContent = `${w} ✕`;
    btn.addEventListener("click", () => {
      state.badWords = state.badWords.filter((x) => x !== w);
      syncSystemToFirebase();
      renderAdminModal();
    });
    el.badWordsChips.appendChild(btn);
  }

  el.adminLogsList.textContent = "";
  for (const log of state.adminLogs) {
    const li = document.createElement("li");
    li.className = "board-item";
    li.style.fontSize = "0.78rem";
    li.textContent = log;
    el.adminLogsList.appendChild(li);
  }

  renderAdminActiveKicks();
  renderAdminActiveMutes();
  renderAdminContacts();
  renderAdminAddonsList();
  renderAdminDjMembers(allTargets);
  switchAdminSection(state.activeAdminSec || "dashboard");
}

/* =====================================================================
   القائمة الرئيسية والنوافذ الواقعية (بدون ثيمات وبدون وضع ليلي)
   ===================================================================== */
function renderMainMenu() {
  const u = state.currentUser;
  if (el.menuHeroName) {
    el.menuHeroName.textContent = "";
    el.menuHeroName.appendChild(createStyledNameElement(u, "span"));
    if (u.blueVerified || RANKS[u.rank]?.verified) {
      const tick = document.createElement("span");
      tick.className = "blue-verified-badge";
      el.menuHeroName.appendChild(tick);
    }
  }
  const statusLabels = { online: "متصل الآن 🟢", away: "بعيد 🌙", busy: "مشغول ⛔" };
  const activePresence = statusLabels[u.presenceStatus] ? u.presenceStatus : "online";
  const rankTitle = u.rank === "member" ? "عضو" : (RANKS[u.rank]?.label || "عضو");
  if (el.menuHeroPresence) el.menuHeroPresence.textContent = `${rankTitle} • ${statusLabels[activePresence]}`;
  if (el.menuHeroAvatar) {
    el.menuHeroAvatar.className = `avatar avatar-lg menu-hero-ring ${getAvatarAnimClass(u)}`.trim();
    fillAvatarElement(el.menuHeroAvatar, u);
  }
  if (el.menuHeroDiamonds) el.menuHeroDiamonds.textContent = String(Number(u.diamonds || 0));
  if (el.menuHeroLevelNum) el.menuHeroLevelNum.textContent = String(u.level || 1);
  const visitorsCount = getMyProfileVisitors(u).length;
  if (el.menuHeroVisitorsNum) el.menuHeroVisitorsNum.textContent = String(visitorsCount);
  const myLikesCount = Object.keys(state.profileLikes[safeFbKey(u.uid)] || {}).length;
  if (el.menuHeroLikesNum) el.menuHeroLikesNum.textContent = String(myLikesCount);

  const pubCount = Number(u.publicMsgCount || 0);
  const prog = pubCount % 10;
  if (el.menuHeroLevelText) el.menuHeroLevelText.textContent = `المستوى ${u.level || 1} • ${prog}/10 بالعام`;
  if (el.menuHeroXpFill) el.menuHeroXpFill.style.width = `${prog * 10}%`;
  if (el.mmProfileStyleTag) el.mmProfileStyleTag.textContent = u.profileStyle === "standard" ? "عادي" : "مطوّر";

  if (el.mmVisitorsCountBadge) {
    el.mmVisitorsCountBadge.classList.toggle("hidden", visitorsCount === 0);
    el.mmVisitorsCountBadge.textContent = String(visitorsCount);
  }

  document.querySelectorAll("#menuStatusPills .mstatus-pill").forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.ustatus === activePresence);
  });
  updateDmLockUI();
  updateAdminVisibility();
  filterMainMenuServices(el.menuServiceSearchInput?.value || "");
}

function filterMainMenuServices(rawQuery = "") {
  const q = rawQuery.trim().toLowerCase();
  const tiles = document.querySelectorAll("#mainMenuModal .menu-service-tile");
  tiles.forEach((tile) => {
    if (!q) {
      tile.style.display = "";
      return;
    }
    const haystack = `${tile.textContent || ""} ${tile.dataset.serviceKw || ""}`.toLowerCase();
    tile.style.display = haystack.includes(q) ? "" : "none";
  });
  ["basics", "store", "studio", "system"].forEach((grp) => {
    const grid = document.querySelector(`#mainMenuModal .menu-tiles-grid[data-menu-group="${grp}"]`);
    const heading = document.querySelector(`#mainMenuModal .menu-section-heading[data-menu-group="${grp}"]`);
    if (!grid || !heading) return;
    if (grp === "studio" && !canUseNickStudio(state.currentUser)) {
      grid.classList.add("hidden");
      heading.classList.add("hidden");
      return;
    }
    const anyVisible = Array.from(grid.querySelectorAll(".menu-service-tile")).some(
      (t) => !t.classList.contains("hidden") && t.style.display !== "none"
    );
    grid.classList.toggle("hidden", !anyVisible);
    heading.classList.toggle("hidden", !anyVisible);
  });
}

function openMainMenu() {
  if (el.menuServiceSearchInput) el.menuServiceSearchInput.value = "";
  renderMainMenu();
  openModal("mainMenuModal");
}

function openFeatureSheet(sheetType) {
  if (!el.featureSheetModal || !el.featureSheetBody) return;
  const u = state.currentUser;
  el.featureSheetBody.textContent = "";

  const setHead = (ico, title) => {
    if (el.featureSheetIcon) el.featureSheetIcon.textContent = ico;
    if (el.featureSheetTitle) el.featureSheetTitle.textContent = title;
  };

  if (sheetType === "shop") {
    setHead("💎", "متجر المميزات الملكي بالألماس");
    const prices = state.storePrices || DEFAULT_STORE_PRICES;
    const items = [
      { id: "verify", icon: "☑️", title: "شارة التوثيق الزرقاء ✓", desc: "تظهر بجانب اسمك في الغرف وقائمة الأعضاء", cost: Number(prices.verify ?? 80), owned: Boolean(u.blueVerified) },
      { id: "room", icon: "🏠", title: "امتلاك وإنشاء غرفة خاصة", desc: "افتح غرفة دردشة باسمك وإدارتك الكاملة", cost: Number(prices.room ?? 60), owned: false },
      { id: "framesPack", icon: "🪄", title: "باقة الإطارات الملكية (20 إطار بارز)", desc: "فتح جميع الإطارات البارزة ثلاثية الأبعاد حول صورتك", cost: Number(prices.framesPack ?? 55), owned: Boolean(u.framesUnlocked || canUseFramePerks(u)) },
      { id: "link", icon: "🌟", title: "فتح استوديو النك والزخارف", desc: "تحكم كامل في ألوان الاسم والخلفيات والاسم المتحرك", cost: Number(prices.link ?? 45), owned: canUseNickStudio(u) },
      { id: "starRank", icon: "⭐", title: "ترقية فورية إلى رتبة نجمة", desc: "رتبة مميزة مع توثيق أزرق دائم واستوديو النك", cost: Number(prices.starRank ?? 120), owned: rankLevel(u.rank) >= RANKS.verified.level },
      { id: "crownRank", icon: "👑", title: "ترقية فورية إلى رتبة تاج", desc: "هيبة رتبة التاج + التوثيق + كامل الاستوديو والإطارات", cost: Number(prices.crownRank ?? 220), owned: rankLevel(u.rank) >= RANKS.plus.level },
      { id: "glow", icon: "✨", title: "إطار ماسي وهالة مضيئة", desc: "تفعيل إطار الألماس المضيء مباشرة على صورتك", cost: Number(prices.glow ?? 35), owned: u.avatarAnim === "diamond-bezel" }
    ];

    const hero = document.createElement("div");
    hero.className = "store-hero-wallet";
    hero.innerHTML = `
      <div>
        <small>رصيد محفظتك الحالي</small>
        <strong>${Number(u.diamonds || 0)} 💎 ألماسة</strong>
      </div>
      <span class="store-hero-badge">الشراء بالألماس فقط</span>`;
    el.featureSheetBody.appendChild(hero);

    const grid = document.createElement("div");
    grid.className = "store-pro-grid";
    for (const item of items) {
      const card = document.createElement("div");
      card.className = "store-pro-card";

      const main = document.createElement("div");
      main.className = "store-pro-main";
      const ico = document.createElement("div");
      ico.className = "store-pro-icon";
      ico.textContent = item.icon;
      const txt = document.createElement("div");
      txt.className = "store-pro-text";
      txt.innerHTML = `<strong>${item.title}</strong><small>${item.desc}</small>`;
      main.append(ico, txt);

      const act = document.createElement("div");
      act.className = "store-pro-actions";
      const pricePill = document.createElement("span");
      pricePill.className = "store-price-pill";
      pricePill.textContent = `${item.cost} 💎`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "store-buy-btn";
      btn.textContent = item.owned ? "مملوك ✓" : "شراء";
      btn.disabled = item.owned;
      btn.addEventListener("click", () => {
        if ((u.diamonds || 0) < item.cost) {
          showToast(`💎 رصيد الألماس لا يكفي (تحتاج ${item.cost} 💎 — تُمنح من المالك أو سوبر الإدارة)`);
          return;
        }
        u.diamonds -= item.cost;
        if (item.id === "verify") u.blueVerified = true;
        if (item.id === "glow") {
          u.avatarAnim = "diamond-bezel";
          u.framesUnlocked = true;
        }
        if (item.id === "framesPack") {
          u.framesUnlocked = true;
          if (!u.avatarAnim || u.avatarAnim === "none") u.avatarAnim = "pharaoh-gold";
        }
        if (item.id === "link") u.nickPerksGranted = true;
        if (item.id === "starRank") {
          u.rank = "verified";
          u.blueVerified = true;
          u.nickPerksGranted = true;
          u.framesUnlocked = true;
        }
        if (item.id === "crownRank") {
          u.rank = "plus";
          u.blueVerified = true;
          u.nickPerksGranted = true;
          u.framesUnlocked = true;
        }
        if (u.isRegistered && u.accountId) {
          updateAccountInFirebase(u.accountId, {
            diamonds: u.diamonds,
            diamondsUpdatedAt: Date.now(),
            blueVerified: u.blueVerified,
            avatarAnim: u.avatarAnim,
            nickPerksGranted: u.nickPerksGranted,
            framesUnlocked: Boolean(u.framesUnlocked),
            rank: u.rank
          });
        }
        saveSessionState();
        updateAdminVisibility();
        syncUserCard();
        syncPresenceToFirebase();
        renderMembers();
        renderMainMenu();
        if (item.id === "room") {
          openModal("createRoomModal");
          showToast(`🏠 تم خصم ${item.cost} 💎 — أنشئ غرفتك الآن!`);
          return;
        }
        openFeatureSheet("shop");
        showToast(`🎉 تم الشراء بنجاح! المتبقي ${u.diamonds} 💎`);
      });
      act.append(pricePill, btn);
      card.append(main, act);
      grid.appendChild(card);
    }
    el.featureSheetBody.appendChild(grid);
  } else if (sheetType === "friends") {
    setHead("👥", "قائمة الأصدقاء");
    const list = u.friends || [];
    if (!list.length) {
      el.featureSheetBody.innerHTML = `<p class="admin-muted-note">لا يوجد أصدقاء مضافون بعد. افتح الملف الشخصي لأي عضو واضغط "إضافة صديق".</p>`;
    } else {
      for (const f of list) {
        const row = document.createElement("div");
        row.className = "sheet-item-card";
        const nm = document.createElement("strong");
        nm.textContent = `👤 ${f.name}`;
        const btns = document.createElement("div");
        btns.style.display = "flex";
        btns.style.gap = "6px";
        const dmBtn = document.createElement("button");
        dmBtn.type = "button";
        dmBtn.className = "mini-action-btn";
        dmBtn.textContent = "مراسلة";
        dmBtn.addEventListener("click", () => {
          openDmWithMember(f);
        });
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "mini-action-btn danger";
        delBtn.textContent = "حذف";
        delBtn.addEventListener("click", () => {
          u.friends = u.friends.filter((x) => x.uid !== f.uid);
          saveSessionState();
          openFeatureSheet("friends");
        });
        btns.append(dmBtn, delBtn);
        row.append(nm, btns);
        el.featureSheetBody.appendChild(row);
      }
    }
  } else if (sheetType === "visitors") {
    setHead("👁️", "زوار ملفي الشخصي");
    const visitors = getMyProfileVisitors(u);
    if (!visitors.length) {
      el.featureSheetBody.innerHTML = `<p class="admin-muted-note">لم يزر ملفك الشخصي أحد حتى الآن. عند زيارة أي عضو لملفك سيظهر اسمه هنا فوراً.</p>`;
    } else {
      const banner = document.createElement("div");
      banner.className = "sheet-stat-banner";
      banner.textContent = `👁️ إجمالي من زار ملفك الشخصي: ${visitors.length}`;
      el.featureSheetBody.appendChild(banner);
      for (const v of visitors) {
        const row = document.createElement("div");
        row.className = "sheet-item-card";
        row.style.cursor = "pointer";
        const left = document.createElement("div");
        const rLbl = RANKS[v.rank]?.label || "عضو";
        left.innerHTML = `<strong>👀 ${v.name}</strong><small>${rLbl} • زار ملفك: ${v.time || "الآن"}</small>`;
        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className = "mini-action-btn";
        viewBtn.textContent = "الملف";
        const openVisProfile = () => {
          const matched = state.members.find((m) => m.uid === v.uid || m.name === v.name)
            || { uid: v.uid, name: v.name, rank: v.rank || "member", avatarUrl: v.avatarUrl || "" };
          openUserProfileModal(matched);
        };
        row.addEventListener("click", openVisProfile);
        viewBtn.addEventListener("click", (e) => { e.stopPropagation(); openVisProfile(); });
        row.append(left, viewBtn);
        el.featureSheetBody.appendChild(row);
      }
    }
  } else if (sheetType === "wallet") {
    setHead("💼", "المحفظة وإهداء الألماس");
    const banner = document.createElement("div");
    banner.className = "sheet-stat-banner";
    banner.textContent = `💎 رصيد الألماس الحالي: ${Number(u.diamonds || 0)} ألماسة`;
    el.featureSheetBody.appendChild(banner);

    const others = state.members.filter((m) => !isMe(m.uid) && !m.stealth);
    if (others.length) {
      const form = document.createElement("form");
      form.className = "admin-white-card";
      const sel = document.createElement("select");
      sel.className = "admin-light-select";
      for (const m of others) {
        const opt = document.createElement("option");
        opt.value = m.uid;
        opt.textContent = m.name;
        sel.appendChild(opt);
      }
      const amt = document.createElement("input");
      amt.type = "number";
      amt.min = "5";
      amt.max = String(Math.max(5, Number(u.diamonds || 0)));
      amt.value = "10";
      amt.className = "admin-light-input";
      const submitBtn = document.createElement("button");
      submitBtn.type = "submit";
      submitBtn.className = "admin-blue-btn";
      submitBtn.textContent = "🎁 إهداء ألماس للعضو";
      form.append(sel, amt, submitBtn);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const giftVal = Math.max(1, Number(amt.value) || 0);
        if (giftVal > (u.diamonds || 0)) {
          showToast("⚠️ رصيد الألماس لا يكفي — تُمنح الألماس من المالك أو سوبر الإدارة");
          return;
        }
        const receiver = others.find((x) => x.uid === sel.value);
        if (!receiver) return;
        u.diamonds -= giftVal;
        receiver.diamonds = Number(receiver.diamonds || 0) + giftVal;
        const tsNow = Date.now();
        if (u.isRegistered && u.accountId) {
          updateAccountInFirebase(u.accountId, { diamonds: u.diamonds, diamondsUpdatedAt: tsNow });
        }
        updateRemoteMemberInFirebase(receiver.uid, { diamonds: receiver.diamonds, diamondsUpdatedAt: tsNow });
        const recAccId = receiver.accountId || state.registeredAccounts.find((a) => a.name === receiver.name)?.accountId;
        if (recAccId) {
          updateAccountInFirebase(recAccId, { diamonds: receiver.diamonds, diamondsUpdatedAt: tsNow });
        }
        saveSessionState();
        syncPresenceToFirebase();
        renderMainMenu();
        if (state.addons.giftNotify !== false) {
          pushRoomMessage(state.activeRoomId, {
            kind: "text",
            uid: u.uid,
            name: u.name,
            rank: u.rank,
            color: u.color,
            msgBgColor: "#fef3c7",
            msgColor: "#92400e",
            msgBold: true,
            time: formatNow(),
            text: `🎁 أهدى ${u.name} إلى ${receiver.name} عدد (${giftVal} 💎) ألماسة!`
          });
        }
        openFeatureSheet("wallet");
        showToast(`🎁 تم إهداء ${giftVal} ألماسة إلى ${receiver.name}`);
      });
      el.featureSheetBody.appendChild(form);
    } else {
      const note = document.createElement("p");
      note.className = "admin-muted-note";
      note.textContent = "تُمنح الألماس من المالك أو سوبر الإدارة، ويمكنك إهداؤها للأعضاء المتصلين هنا.";
      el.featureSheetBody.appendChild(note);
    }
  } else if (sheetType === "blocks") {
    setHead("🚫", "قوائم الحظر والتجاهل الشخصي");
    const uids = u.blockedUids || [];
    if (!uids.length) {
      el.featureSheetBody.innerHTML = `<p class="admin-muted-note">قائمة التجاهل الخاصة بك فارغة حالياً.</p>`;
    } else {
      for (const buid of uids) {
        const peer = state.members.find((m) => m.uid === buid);
        const row = document.createElement("div");
        row.className = "sheet-item-card";
        const nm = document.createElement("strong");
        nm.textContent = peer ? peer.name : `عضو (${buid.slice(0, 8)})`;
        const unBtn = document.createElement("button");
        unBtn.type = "button";
        unBtn.className = "mini-action-btn";
        unBtn.textContent = "إلغاء التجاهل";
        unBtn.addEventListener("click", () => {
          u.blockedUids = u.blockedUids.filter((x) => x !== buid);
          saveSessionState();
          renderMessages();
          openFeatureSheet("blocks");
        });
        row.append(nm, unBtn);
        el.featureSheetBody.appendChild(row);
      }
    }
  } else if (sheetType === "pages") {
    setHead("📄", "قوانين وصفحات الموقع");
    const c1 = document.createElement("div");
    c1.className = "admin-white-card";
    c1.innerHTML = `<h3 class="admin-card-title">📜 قوانين شات زوزو العرب</h3>`;
    const p1 = document.createElement("p");
    p1.className = "admin-muted-note";
    p1.style.whiteSpace = "pre-line";
    p1.textContent = state.siteSettings.rulesPage || "الاحترام المتبادل بين الجميع.";
    c1.appendChild(p1);

    const c2 = document.createElement("div");
    c2.className = "admin-white-card";
    c2.innerHTML = `<h3 class="admin-card-title">ℹ️ نبذة عن الموقع</h3>`;
    const p2 = document.createElement("p");
    p2.className = "admin-muted-note";
    p2.textContent = state.siteSettings.aboutPage || "شات زوزو العرب.";
    c2.appendChild(p2);
    el.featureSheetBody.append(c1, c2);
  } else if (sheetType === "contact") {
    setHead("✉️", "تواصل مع الإدارة");
    const form = document.createElement("form");
    form.className = "admin-white-card";
    const ta = document.createElement("textarea");
    ta.className = "admin-light-textarea";
    ta.rows = 4;
    ta.required = true;
    ta.maxLength = 300;
    ta.placeholder = "اكتب اقتراحك أو بلاغك أو طلبك ليصل إلى لوحة الإدارة مباشرة...";
    const btn = document.createElement("button");
    btn.type = "submit";
    btn.className = "admin-blue-btn";
    btn.textContent = "إرسال للإدارة ✉️";
    form.append(ta, btn);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const message = ta.value.trim();
      if (!message) return;
      const entry = {
        id: `c_${Date.now()}`,
        uid: u.uid,
        name: u.name,
        message,
        time: formatNow(),
        createdAt: Date.now()
      };
      state.supportContacts.unshift(entry);
      if (rtdb.ready) {
        const { ref, push, set } = rtdb.api;
        const cRef = push(ref(rtdb.db, "supportContacts"));
        set(cRef, stripUndefined({ ...entry, id: cRef.key })).catch(() => {});
      }
      closeModal("featureSheetModal");
      showToast("✅ تم إرسال رسالتك لإدارة الموقع بنجاح");
    });
    el.featureSheetBody.appendChild(form);
  } else if (sheetType === "chatprefs") {
    setHead("⚙️", "إعدادات الدردشة");
    const card = document.createElement("div");
    card.className = "admin-white-card";
    const makeRow = (label, checked, onChange) => {
      const lbl = document.createElement("label");
      lbl.className = "admin-switch-line";
      const sp = document.createElement("span");
      sp.textContent = label;
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = checked;
      cb.addEventListener("change", () => {
        onChange(cb.checked);
        try { localStorage.setItem("zozo_chat_prefs_v1", JSON.stringify(state.chatPrefs)); } catch { /* ignore */ }
      });
      lbl.append(sp, cb);
      return lbl;
    };
    card.append(
      makeRow("تشغيل أصوات التنبيهات", state.chatPrefs.sounds !== false, (v) => { state.chatPrefs.sounds = v; }),
      makeRow("عرض إشعارات دخول الأعضاء بالغرفة", state.chatPrefs.showJoinAlerts !== false, (v) => { state.chatPrefs.showJoinAlerts = v; renderMessages(); }),
      makeRow("استقبال رسائل وطلبات الخاص", state.chatPrefs.allowDmRequests !== false, (v) => { state.chatPrefs.allowDmRequests = v; })
    );
    el.featureSheetBody.appendChild(card);
  } else if (sheetType === "levelinfo") {
    setHead("📊", "معلومات المستوى والتفاعل");
    const lvl = u.level || 1;
    const pub = Number(u.publicMsgCount || 0);
    const prog = pub % 10;
    const rem = 10 - prog;
    el.featureSheetBody.innerHTML = `
      <div class="sheet-stat-banner">🏆 مستواك الحالي: المستوى ${lvl} • رسائل العام: ${pub}</div>
      <div class="admin-white-card">
        <p class="admin-muted-note">• التقدم الحالي: <strong>${prog} / 10</strong> رسالة بالعام (متبقي <strong>${rem}</strong> رسالة ليرتفع مستواك +4).</p>
        <p class="admin-muted-note">• كل <strong>10 رسائل بالعام فقط</strong> تزيد مستواك بـ <strong>4 مستويات</strong> (×4). الوسائط والرسائل الخاصة لا تُحتسب في رفع المستوى.</p>
      </div>`;
  } else if (sheetType === "roomopts") {
    setHead("🛠️", "خيارات الغرفة الحالية");
    const rm = state.rooms.find((r) => r.id === state.activeRoomId) || state.rooms[0];
    const card = document.createElement("div");
    card.className = "admin-white-card";
    card.innerHTML = `<h3 class="admin-card-title">🏠 ${rm?.name || "العام"}</h3><p class="admin-muted-note">${rm?.topic || ""}</p>`;
    if (hasPerm("rooms") && rm) {
      const lockBtn = document.createElement("button");
      lockBtn.type = "button";
      lockBtn.className = "admin-blue-btn";
      lockBtn.textContent = rm.locked ? "🔓 فتح الغرفة الآن" : "🔒 قفل الغرفة الآن";
      lockBtn.addEventListener("click", () => {
        rm.locked = !rm.locked;
        if (rtdb.ready) {
          const { ref, update } = rtdb.api;
          update(ref(rtdb.db, `rooms/${rm.id}`), { locked: rm.locked }).catch(() => {});
        }
        el.roomLockBadge?.classList.toggle("hidden", !rm.locked);
        renderRooms();
        openFeatureSheet("roomopts");
      });
      card.appendChild(lockBtn);
    }
    el.featureSheetBody.appendChild(card);
  } else if (sheetType === "services") {
    setHead("✨", "لوحة الخدمات الملكية واستوديو النك");
    if (!canUseNickStudio(u) && !canUseFramePerks(u)) {
      const lockedHero = document.createElement("div");
      lockedHero.className = "services-pro-hero";
      lockedHero.innerHTML = `
        <div>
          <small>الخدمات الملكية مقفلة حالياً</small>
          <strong>احصل على اللينك من الإدارة أو اشترِ من المتجر</strong>
        </div>
        <span class="store-hero-badge">🔒 محمي</span>`;
      const goShopBtn = document.createElement("button");
      goShopBtn.type = "button";
      goShopBtn.className = "admin-blue-btn";
      goShopBtn.textContent = "💎 فتح المتجر الماسي الآن";
      goShopBtn.addEventListener("click", () => openFeatureSheet("shop"));
      el.featureSheetBody.append(lockedHero, goShopBtn);
    } else {
      const rankLbl = u.rank === "member"
        ? (u.nickPerksGranted ? "عضو • ممنوح اللينك ✨" : "عضو • باقة الإطارات 🪄")
        : (RANKS[u.rank]?.label || "رتبة مميزة");
      const hero = document.createElement("div");
      hero.className = "services-pro-hero";
      hero.innerHTML = `
        <div>
          <small>عضويتك • رصيدك ${Number(u.diamonds || 0)} 💎</small>
          <strong>${rankLbl}</strong>
        </div>
        <span class="store-hero-badge">مفعّل ✅</span>`;
      el.featureSheetBody.appendChild(hero);

      // اختيار فوري من 20 إطار فخم بارز مباشرة داخل لوحة الخدمات
      const framesStrip = document.createElement("div");
      framesStrip.className = "services-quick-strip";
      const fTitle = document.createElement("h4");
      fTitle.textContent = "🪄 تبديل فوري لإطارات الصورة الشخصية الفخمة (20 إطار بارز)";
      const fRow = document.createElement("div");
      fRow.className = "services-quick-frames";
      for (const f of AVATAR_FRAMES) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `services-frame-chip ${normalizeFrameId(u.avatarAnim) === f.id ? "selected" : ""}`;
        const av = document.createElement("span");
        av.className = `avatar avatar-md ${f.id !== "none" ? `frame-${f.id}` : ""}`.trim();
        fillAvatarElement(av, { ...u, avatarAnim: f.id });
        const sm = document.createElement("small");
        sm.textContent = f.label;
        chip.append(av, sm);
        chip.addEventListener("click", () => {
          u.avatarAnim = f.id;
          if (u.isRegistered && u.accountId) {
            updateAccountInFirebase(u.accountId, { avatarAnim: f.id });
          }
          saveSessionState();
          syncUserCard();
          syncPresenceToFirebase();
          renderMembers();
          renderMessages();
          openFeatureSheet("services");
          showToast(`🪄 تم تفعيل إطار: ${f.label}`);
        });
        fRow.appendChild(chip);
      }
      framesStrip.append(fTitle, fRow);
      el.featureSheetBody.appendChild(framesStrip);

      // تعديل فوري للحالة الشخصية (البايو)
      const bioStrip = document.createElement("div");
      bioStrip.className = "services-quick-strip";
      const bTitle = document.createElement("h4");
      bTitle.textContent = "📝 تحديث سريع لعبارة حالتك بالملف الشخصي";
      const bRow = document.createElement("div");
      bRow.className = "services-bio-row";
      const bInput = document.createElement("input");
      bInput.type = "text";
      bInput.maxLength = 90;
      bInput.placeholder = "اكتب حالتك المميزة هنا...";
      bInput.value = u.bio || "";
      const bSave = document.createElement("button");
      bSave.type = "button";
      bSave.className = "mini-action-btn";
      bSave.textContent = "حفظ";
      bSave.addEventListener("click", () => {
        u.bio = bInput.value.trim();
        if (u.isRegistered && u.accountId) {
          updateAccountInFirebase(u.accountId, { bio: u.bio });
        }
        saveSessionState();
        syncUserCard();
        syncPresenceToFirebase();
        showToast("✅ تم تحديث حالتك الشخصية فوراً");
      });
      bRow.append(bInput, bSave);
      bioStrip.append(bTitle, bRow);
      el.featureSheetBody.appendChild(bioStrip);

      const grid = document.createElement("div");
      grid.className = "store-pro-grid";
      const perks = [
        { icon: "🎨", title: "استوديو النك والزخارف", desc: "تغيير ألوان الاسم والخلفيات والاسم المتحرك الفخم", actionLabel: "فتح الاستوديو", fn: () => openNickStudio() },
        { icon: "🖌️", title: "تلوين وتنسيق الكلام بالعام", desc: "اختيار لون الخط وخلفية رسائلك والخط العريض", actionLabel: "تنسيق الآن", fn: () => { renderColorPaletteModal(); openModal("textColorModal"); } },
        { icon: "👁️", title: "زوار ملفي الشخصي", desc: `تعرّف على كل من زار ملفك (${getMyProfileVisitors(u).length} زيارة)`, actionLabel: "عرض الزوار", fn: () => openFeatureSheet("visitors") },
        { icon: "💎", title: "متجر الألماس والمحفظة", desc: `رصيدك الحالي ${Number(u.diamonds || 0)} ألماسة للشراء والإهداء`, actionLabel: "المتجر", fn: () => openFeatureSheet("shop") }
      ];
      for (const p of perks) {
        const card = document.createElement("div");
        card.className = "services-pro-card";
        card.innerHTML = `<div class="spc-left"><div class="spc-ico">${p.icon}</div><div class="spc-info"><strong>${p.title}</strong><small>${p.desc}</small></div></div>`;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "spc-buy-btn";
        btn.textContent = p.actionLabel;
        btn.addEventListener("click", p.fn);
        card.appendChild(btn);
        grid.appendChild(card);
      }
      el.featureSheetBody.appendChild(grid);
    }
  }
  openModal("featureSheetModal");
}

function publishSystemModNotice({ actionLabel, text, reason = "", durationLabel = "", relief = false }) {
  pushRoomMessage(state.activeRoomId, {
    kind: "system_action",
    uid: "__system__",
    name: "النظام",
    actionLabel: actionLabel || "إجراء إداري",
    text: text || "",
    reason: reason || "",
    durationLabel: durationLabel || "",
    relief: Boolean(relief),
    time: formatNow()
  });
  renderMessages();
}

function openBanReasonPrompt(actionCfg) {
  state.pendingBanAction = actionCfg;
  let targetLabel = "";
  let durationList = DURATION_OPTIONS_TIMED;
  let modalTitle = "⛔ تحديد سبب ومدة الحجب";
  let btnText = "تأكيد الحجب";

  if (actionCfg.mode === "kick") {
    if (!canActOnTarget(state.currentUser, actionCfg.member) || !hasPerm("kick")) {
      showToast("🛡️ لا تملك صلاحية طرد هذه الرتبة");
      return;
    }
    targetLabel = `طرد المستخدم: ${actionCfg.member.name}`;
    durationList = DURATION_OPTIONS_TIMED.filter((o) => o.id !== "perm");
    modalTitle = "🥾 طرد مؤقت بمدة محددة";
    btnText = "تنفيذ الطرد";
  } else if (actionCfg.mode === "mute") {
    if (!canActOnTarget(state.currentUser, actionCfg.member) || !hasPerm("mute")) {
      showToast("🛡️ لا تملك صلاحية كتم هذه الرتبة");
      return;
    }
    targetLabel = `كتم المستخدم: ${actionCfg.member.name}`;
    durationList = DURATION_OPTIONS_MUTE;
    modalTitle = "🔇 كتم المستخدم";
    btnText = "تنفيذ الكتم";
  } else if (actionCfg.mode === "member") {
    if (!canBanTarget(state.currentUser, actionCfg.member)) {
      showToast("🛡️ لا تملك صلاحية حجب هذه الرتبة");
      return;
    }
    targetLabel = `حجب المستخدم: ${actionCfg.member.name}`;
  } else if (actionCfg.mode === "ip") {
    targetLabel = `حجب عنوان IP: ${actionCfg.ip}`;
  } else if (actionCfg.mode === "name") {
    targetLabel = `حجب الاسم: ${actionCfg.name}`;
  }

  if (el.modDurationSelect) {
    el.modDurationSelect.textContent = "";
    for (const opt of durationList) {
      const o = document.createElement("option");
      o.value = opt.id;
      o.textContent = opt.label;
      el.modDurationSelect.appendChild(o);
    }
  }
  el.modDurationFieldWrap?.classList.remove("hidden");
  if (el.banReasonModalTitle) el.banReasonModalTitle.textContent = modalTitle;
  if (el.banReasonSubmitBtn) el.banReasonSubmitBtn.textContent = btnText;
  if (el.banReasonTargetLabel) el.banReasonTargetLabel.textContent = targetLabel;
  if (el.banReasonInput) el.banReasonInput.value = "";
  openModal("banReasonModal");
  el.banReasonInput?.focus();
}

function kickMemberTimed(member, reason = "مخالفة قوانين الدردشة", durationOpt = { id: "5m", ms: 5 * 60 * 1000, label: "5 دقائق" }) {
  if (!member) return;
  if (!canActOnTarget(state.currentUser, member) || !hasPerm("kick")) {
    showToast("🛡️ لا تملك صلاحية طرد هذه الرتبة");
    return;
  }
  const cleanReason = (reason || "مخالفة قوانين الدردشة").trim();
  const ms = Math.max(60 * 1000, Number(durationOpt?.ms || 5 * 60 * 1000));
  const durLabel = durationOpt?.label || "5 دقائق";
  const expiresAt = Date.now() + ms;
  const kickKey = safeFbKey(member.deviceFp || member.uid || member.name);
  const kickRecord = {
    id: kickKey,
    uid: member.uid || "",
    accountId: member.accountId || "",
    name: member.name || "مستخدم",
    ip: member.ip || "",
    deviceFp: member.deviceFp || "",
    reason: cleanReason,
    durationLabel: durLabel,
    expiresAt,
    kickedBy: state.currentUser.name,
    kickedAt: formatNow()
  };

  state.kickedRecords = state.kickedRecords.filter((k) => k.id !== kickKey);
  state.kickedRecords.push(kickRecord);
  if (rtdb.ready) {
    const { ref, set } = rtdb.api;
    set(ref(rtdb.db, `bans/kicks/${kickKey}`), stripUndefined(kickRecord)).catch(() => {});
  }
  if (member.uid) {
    updateRemoteMemberInFirebase(member.uid, {
      kicked: true,
      kickExpiresAt: expiresAt,
      kickReason: cleanReason,
      kickDurationLabel: durLabel,
      kickedBy: state.currentUser.name
    });
    state.members = state.members.filter((m) => m.uid !== member.uid);
  }
  addAdminLog(`طرد ${member.name} لمدة (${durLabel}) — السبب: ${cleanReason}`);
  publishSystemModNotice({
    actionLabel: "طرد عضو",
    text: `قام النظام بطرد المستخدم (${member.name}) من الدردشة`,
    reason: cleanReason,
    durationLabel: durLabel
  });
  renderMembers();
  if (!document.getElementById("adminModal")?.classList.contains("hidden")) renderAdminModal();
  showToast(`🥾 تم طرد ${member.name} لمدة (${durLabel})`);
}

function unkickRecord(record) {
  if (!record || !hasPerm("kick")) return;
  state.kickedRecords = state.kickedRecords.filter((k) => k.id !== record.id);
  if (rtdb.ready && record.id) {
    const { ref, remove } = rtdb.api;
    remove(ref(rtdb.db, `bans/kicks/${record.id}`)).catch(() => {});
  }
  addAdminLog(`فك طرد المستخدم (${record.name || "عضو"}) بواسطة ${state.currentUser.name}`);
  publishSystemModNotice({
    actionLabel: "فك الطرد",
    text: `قام النظام بفك الطرد عن المستخدم (${record.name || "عضو"})`,
    relief: true
  });
  checkIfCurrentUserBanned();
  renderAdminModal();
  showToast(`✅ تم فك الطرد عن ${record.name || "المستخدم"}`);
}

function muteMemberTimed(member, reason = "مخالفة قوانين الدردشة", durationOpt = { id: "5m", ms: 5 * 60 * 1000, label: "5 دقائق" }) {
  if (!member) return;
  if (!canActOnTarget(state.currentUser, member) || !hasPerm("mute")) {
    showToast("🛡️ لا تملك صلاحية كتم هذه الرتبة");
    return;
  }
  const cleanReason = (reason || "مخالفة قوانين الدردشة").trim();
  const ms = Number(durationOpt?.ms || 0);
  const mutedUntil = ms > 0 ? Date.now() + ms : 0;
  const durLabel = durationOpt?.label || "دائم";
  member.muted = true;
  member.mutedUntil = mutedUntil;
  member.muteLabel = durLabel;
  if (isMe(member.uid)) {
    state.currentUser.muted = true;
    state.currentUser.mutedUntil = mutedUntil;
    state.currentUser.muteLabel = durLabel;
    saveSessionState();
  }
  updateRemoteMemberInFirebase(member.uid, { muted: true, mutedUntil, muteLabel: durLabel });
  addAdminLog(`كتم ${member.name} (${durLabel}) — السبب: ${cleanReason}`);
  publishSystemModNotice({
    actionLabel: "كتم عضو",
    text: `قام النظام بكتم المستخدم (${member.name}) عن الكتابة`,
    reason: cleanReason,
    durationLabel: durLabel
  });
  renderMembers();
  if (!document.getElementById("adminModal")?.classList.contains("hidden")) renderAdminModal();
  showToast(`🔇 تم كتم ${member.name} (${durLabel})`);
}

function unmuteMember(member) {
  if (!member) return;
  if (!canActOnTarget(state.currentUser, member) || !hasPerm("mute")) {
    showToast("🛡️ لا تملك صلاحية فك كتم هذه الرتبة");
    return;
  }
  member.muted = false;
  member.mutedUntil = 0;
  member.muteLabel = "";
  if (isMe(member.uid)) {
    state.currentUser.muted = false;
    state.currentUser.mutedUntil = 0;
    state.currentUser.muteLabel = "";
    saveSessionState();
  }
  updateRemoteMemberInFirebase(member.uid, { muted: false, mutedUntil: 0, muteLabel: "" });
  addAdminLog(`فك كتم ${member.name} بواسطة ${state.currentUser.name}`);
  publishSystemModNotice({
    actionLabel: "فك الكتم",
    text: `قام النظام بفك الكتم عن المستخدم (${member.name})`,
    relief: true
  });
  renderMembers();
  if (!document.getElementById("adminModal")?.classList.contains("hidden")) renderAdminModal();
  showToast(`🔊 تم فك الكتم عن ${member.name}`);
}

function openAdminDiamondsModal(target) {
  if (!canGrantDiamonds(state.currentUser)) {
    showToast("🔒 منح الألماس متاح فقط للرتب العليا (مالك الموقع، سوبر إدارة، أونر، أدمن)");
    return;
  }
  state.pendingDiamondsTarget = target;
  if (el.adminDiamondsTargetLabel) {
    el.adminDiamondsTargetLabel.textContent = `العضو: ${target.name} • الرصيد الحالي: ${Number(target.diamonds || 0)} 💎`;
  }
  if (el.adminDiamondsAmountInput) el.adminDiamondsAmountInput.value = "50";
  const canResetD = canAccessAdminPanel(state.currentUser);
  el.adminResetDiamondsBtn?.classList.toggle("hidden", !canResetD);
  openModal("adminDiamondsModal");
}

function openAdminChangePassModal(accountId, targetName) {
  state.pendingPassAccountId = accountId;
  if (el.adminChangePassTargetLabel) {
    el.adminChangePassTargetLabel.textContent = `تعيين كلمة مرور جديدة للحساب: ${targetName}`;
  }
  if (el.adminNewPassInput) el.adminNewPassInput.value = "";
  openModal("adminChangePassModal");
  el.adminNewPassInput?.focus();
}

function strictBanMember(
  member,
  opts = { banName: true, banIp: true, banDevice: true },
  reason = "مخالفة قوانين الدردشة",
  durationOpt = { id: "perm", ms: 0, label: "دائم" }
) {
  if (!member) return;
  if (!canBanTarget(state.currentUser, member)) {
    showToast("🛡️ لا تملك صلاحية حجب هذه الرتبة");
    return;
  }
  const cleanReason = (reason || "مخالفة قوانين الدردشة").trim();
  const durMs = Number(durationOpt?.ms || 0);
  const expiresAt = durMs > 0 ? Date.now() + durMs : 0;
  const durLabel = durationOpt?.label || "دائم";

  if (opts.banIp && member.ip && member.ip !== "غير متوفر") banByIp(member.ip, member.name, cleanReason, durationOpt, true);
  if (opts.banName && member.name) banByName(member.name, cleanReason, durationOpt, true);
  if (opts.banDevice && member.deviceFp) {
    const devEntry = {
      deviceFp: member.deviceFp,
      label: member.name || "جهاز محظور",
      reason: cleanReason,
      durationLabel: durLabel,
      expiresAt,
      bannedBy: state.currentUser.name,
      bannedByRank: state.currentUser.rank,
      bannedAt: formatNow()
    };
    state.bannedDevices = state.bannedDevices.filter((d) => d.deviceFp !== member.deviceFp);
    state.bannedDevices.push(devEntry);
    if (rtdb.ready) {
      const { ref, set } = rtdb.api;
      set(ref(rtdb.db, `bans/devices/${safeFbKey(member.deviceFp)}`), stripUndefined(devEntry)).catch(() => {});
    }
  }
  if (member.uid) {
    updateRemoteMemberInFirebase(member.uid, { kicked: true });
    state.members = state.members.filter((m) => m.uid !== member.uid);
  }
  publishSystemModNotice({
    actionLabel: "حجب عضو",
    text: `قام النظام بحجب المستخدم (${member.name}) من الدردشة`,
    reason: cleanReason,
    durationLabel: durLabel
  });
  renderMembers();
  if (!document.getElementById("adminModal")?.classList.contains("hidden")) renderAdminModal();
}

function banByIp(ip, label = "مستخدم", reason = "مخالفة قوانين الدردشة", durationOpt = { id: "perm", ms: 0, label: "دائم" }, silentPublic = false) {
  if (!ip) return;
  const target = [state.currentUser, ...state.members].find((m) => m.ip === ip);
  if (target && !canBanTarget(state.currentUser, target)) {
    showToast("🛡️ لا تملك صلاحية حجب IP هذه الرتبة");
    return;
  }
  const cleanReason = (reason || "مخالفة قوانين الدردشة").trim();
  const durMs = Number(durationOpt?.ms || 0);
  const expiresAt = durMs > 0 ? Date.now() + durMs : 0;
  const durLabel = durationOpt?.label || "دائم";
  const entry = {
    ip,
    label,
    reason: cleanReason,
    durationLabel: durLabel,
    expiresAt,
    bannedBy: state.currentUser.name,
    bannedByRank: state.currentUser.rank,
    bannedAt: formatNow()
  };
  state.bannedIps = state.bannedIps.filter((b) => b.ip !== ip);
  state.bannedIps.push(entry);
  if (rtdb.ready) {
    const { ref, set } = rtdb.api;
    set(ref(rtdb.db, `bans/ips/${safeFbKey(ip)}`), stripUndefined(entry)).catch(() => {});
  }
  state.members = state.members.filter((m) => m.ip !== ip);
  addAdminLog(`حجب IP (${ip}) [${durLabel}] — السبب: ${cleanReason} — بواسطة: ${state.currentUser.name}`);
  if (!silentPublic) {
    publishSystemModNotice({
      actionLabel: "حجب IP",
      text: `قام النظام بحجب المستخدم (${label || ip}) عبر العنوان`,
      reason: cleanReason,
      durationLabel: durLabel
    });
  }
  renderMembers();
  if (!document.getElementById("adminModal")?.classList.contains("hidden")) renderAdminModal();
  checkIfCurrentUserBanned();
  showToast(`⛔ تم حجب IP (${ip}) — السبب: ${cleanReason}`);
}

function banByName(name, reason = "مخالفة قوانين الدردشة", durationOpt = { id: "perm", ms: 0, label: "دائم" }, silentPublic = false) {
  const clean = (name || "").trim();
  if (!clean) return;
  const target = [state.currentUser, ...state.members, ...state.registeredAccounts].find((m) => m.name.toLowerCase() === clean.toLowerCase());
  if (target && isProtectedFromBan(target, state.currentUser)) {
    showToast("🛡️ لا تملك صلاحية حجب هذه الرتبة المحمية");
    return;
  }
  const cleanReason = (reason || "مخالفة قوانين الدردشة").trim();
  const durMs = Number(durationOpt?.ms || 0);
  const expiresAt = durMs > 0 ? Date.now() + durMs : 0;
  const durLabel = durationOpt?.label || "دائم";
  const entry = {
    name: clean,
    reason: cleanReason,
    durationLabel: durLabel,
    expiresAt,
    bannedBy: state.currentUser.name,
    bannedByRank: state.currentUser.rank,
    bannedAt: formatNow()
  };
  state.bannedNames = state.bannedNames.filter((b) => b.name.toLowerCase() !== clean.toLowerCase());
  state.bannedNames.push(entry);
  if (rtdb.ready) {
    const { ref, set } = rtdb.api;
    set(ref(rtdb.db, `bans/names/${safeFbKey(clean)}`), stripUndefined(entry)).catch(() => {});
  }
  state.members = state.members.filter((m) => m.name.toLowerCase() !== clean.toLowerCase());
  addAdminLog(`حجب الاسم (${clean}) [${durLabel}] — السبب: ${cleanReason} — بواسطة: ${state.currentUser.name}`);
  if (!silentPublic) {
    publishSystemModNotice({
      actionLabel: "حجب اسم",
      text: `قام النظام بحجب المستخدم (${clean}) عن الدردشة`,
      reason: cleanReason,
      durationLabel: durLabel
    });
  }
  renderMembers();
  if (!document.getElementById("adminModal")?.classList.contains("hidden")) renderAdminModal();
  checkIfCurrentUserBanned();
  showToast(`⛔ تم حجب الاسم (${clean}) — السبب: ${cleanReason}`);
}

function buildVoiceElement(msg) {
  const box = document.createElement("div");
  box.className = "voice-card";
  const playBtn = document.createElement("button");
  playBtn.type = "button";
  playBtn.className = "voice-play-btn";
  playBtn.textContent = "▶";
  let playing = false;
  playBtn.addEventListener("click", () => {
    playing = !playing;
    playBtn.textContent = playing ? "⏸" : "▶";
    if (playing) setTimeout(() => { playing = false; playBtn.textContent = "▶"; }, 2200);
  });
  const wave = document.createElement("div");
  wave.className = "voice-wave";
  [8, 16, 12, 20, 14, 18, 10, 15, 9, 17].forEach((h) => {
    const b = document.createElement("i");
    b.style.height = `${h}px`;
    wave.appendChild(b);
  });
  const dur = document.createElement("span");
  dur.style.fontSize = "0.75rem";
  dur.textContent = msg.duration || "0:06";
  box.append(playBtn, wave, dur);
  return box;
}

function awardPublicMessageProgress() {
  const u = state.currentUser;
  u.publicMsgCount = Number(u.publicMsgCount || 0) + 1;
  const nextLvl = Math.floor(u.publicMsgCount / 10) * 4 + 1;
  u.xp = u.publicMsgCount * 10;
  if (nextLvl > Number(u.level || 1)) {
    u.level = nextLvl;
    showToast(`🎉 مبروك! أتممت ${u.publicMsgCount} رسالة بالعام وارتفع مستواك +4 إلى المستوى ${nextLvl}`);
  }
  syncUserCard();
  syncPresenceToFirebase();
}

function syncUserCard() {
  const u = state.currentUser;
  el.currentUserAvatar.className = `avatar avatar-md clickable-avatar ${getAvatarAnimClass(u)}`.trim();
  fillAvatarElement(el.currentUserAvatar, u);

  if (el.headerUserAvatar) {
    el.headerUserAvatar.className = `avatar avatar-mini-header ${getAvatarAnimClass(u)}`.trim();
    fillAvatarElement(el.headerUserAvatar, u);
  }
  if (el.avatarMenuName) el.avatarMenuName.textContent = u.name;
  if (el.avatarMenuRank) {
    el.avatarMenuRank.className = `rank-badge rank-${u.rank}`;
    el.avatarMenuRank.textContent = RANKS[u.rank]?.label || "عضو";
  }

  const bgClass = normalizeNickBg(u.nickGif || u.nickBg || "");
  const movingClassRaw = normalizeMovingNick(u.movingNick || "");
  const movingClass = movingClassRaw ? `moving-nick ${movingClassRaw}` : "";
  el.currentUserName.className = bgClass ? `nick-pill-wrap ${bgClass}` : movingClass;
  el.currentUserName.textContent = "";
  if (bgClass && movingClass) {
    const span = document.createElement("span");
    span.className = movingClass;
    span.textContent = u.name;
    el.currentUserName.appendChild(span);
  } else {
    el.currentUserName.textContent = u.name;
    el.currentUserName.style.color = bgClass || movingClass ? "" : u.color;
  }

  el.currentUserBlueTick.classList.toggle("hidden", !(u.blueVerified || RANKS[u.rank]?.verified));
  el.currentUserRank.className = `rank-badge rank-${u.rank}`;
  el.currentUserRank.textContent = RANKS[u.rank]?.label || "عضو";
  const pubCount = Number(u.publicMsgCount || 0);
  const prog = pubCount % 10;
  el.currentLevelText.textContent = `المستوى ${u.level} • ${prog}/10 بالعام`;
  el.xpBarFill.style.width = `${prog * 10}%`;
  document.documentElement.style.setProperty("--font-main", u.font);
  updateAdminVisibility();
}

function openSettingsStudio() {
  const u = state.currentUser;
  el.settingsAvatarPreview.className = `avatar avatar-xl ${getAvatarAnimClass(u)}`.trim();
  fillAvatarElement(el.settingsAvatarPreview, u);
  el.displayNameInput.value = u.name;
  el.bioInput.value = u.bio;
  el.nameColorInput.value = u.color || "#0284c7";
  el.ringColorInput.value = u.ringColor || "#0ea5e9";

  const framesUnlocked = canUseFramePerks(u);
  el.avatarAnimSelect.textContent = "";
  for (const f of AVATAR_FRAMES) {
    const opt = document.createElement("option");
    opt.value = f.id;
    opt.disabled = !framesUnlocked && f.id !== "none";
    opt.textContent = !framesUnlocked && f.id !== "none" ? `🔒 ${f.mark} ${f.label} (نجمة/تاج+)` : `${f.mark} ${f.label}`;
    el.avatarAnimSelect.appendChild(opt);
  }
  el.avatarAnimSelect.value = framesUnlocked ? normalizeFrameId(u.avatarAnim) : "none";

  updateAdminVisibility();
  if (isSiteOwner(u)) {
    if (el.ownerEntranceThemeSelect) el.ownerEntranceThemeSelect.value = state.ownerEntranceConfig.theme || "abyss";
    if (el.ownerEntranceEnabledToggle) el.ownerEntranceEnabledToggle.checked = state.ownerEntranceConfig.enabled !== false;
    if (el.ownerEntranceMessageInput) el.ownerEntranceMessageInput.value = state.ownerEntranceConfig.message || "";
    renderOwnerEntrancePreview();
  }

  el.presetAvatarsRow.textContent = "";
  PRESET_AVATARS.forEach((src, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "preset-avatar-btn";
    b.title = `صورة جاهزة ${i + 1}`;
    const img = document.createElement("img");
    img.src = src;
    img.alt = `أفاتار ${i + 1}`;
    b.appendChild(img);
    b.addEventListener("click", () => {
      u.avatarUrl = src;
      fillAvatarElement(el.settingsAvatarPreview, u);
      syncUserCard();
      syncPresenceToFirebase();
      if (u.isRegistered && u.accountId) {
        updateAccountInFirebase(u.accountId, { avatarUrl: src });
      }
      saveSessionState();
      renderMembers();
      showToast("تم اختيار الصورة الشخصية");
    });
    el.presetAvatarsRow.appendChild(b);
  });

  if (el.selfCurrentPassInput) el.selfCurrentPassInput.value = "";
  if (el.selfNewPassInput) el.selfNewPassInput.value = "";
  openModal("settingsModal");
}

/* =====================================================================
   حماية ضد الفلود والتكرار السريع + حماية محاولات الدخول
   ===================================================================== */
const floodGuard = {
  timestamps: [],
  lastText: "",
  repeatCount: 0,
  lockedUntil: 0,
  timer: null
};

function showFloodWarning(msg, durationMs = 2600) {
  if (el.floodWarningBanner) {
    el.floodWarningBanner.textContent = msg;
    el.floodWarningBanner.classList.remove("hidden");
    clearTimeout(floodGuard.timer);
    floodGuard.timer = setTimeout(() => {
      el.floodWarningBanner?.classList.add("hidden");
    }, durationMs);
  }
  showToast(msg);
}

function checkAntiFlood(text = "") {
  if (isSiteOwner(state.currentUser)) return true;
  const now = Date.now();

  if (now < floodGuard.lockedUntil) {
    const secs = Math.max(1, Math.ceil((floodGuard.lockedUntil - now) / 1000));
    showFloodWarning(`⏳ لا تكرر سريع! انتظر ${secs} ثانية قبل الإرسال مجدداً`, 2400);
    return false;
  }

  if (now - state.lastSentAt < Math.max(800, Number(state.siteSettings.floodMs) || 1600)) {
    showFloodWarning("⏳ لا تكرر سريع! انتظر لحظة بين كل رسالة وأخرى", 2200);
    return false;
  }

  floodGuard.timestamps = floodGuard.timestamps.filter((ts) => now - ts < 7000);
  if (floodGuard.timestamps.length >= 4) {
    floodGuard.lockedUntil = now + 8000;
    floodGuard.timestamps = [];
    showFloodWarning("🚫 تم إيقاف الإرسال مؤقتاً (8 ثوانٍ) بسبب التكرار السريع — انتظر!", 4000);
    return false;
  }

  const norm = String(text || "").trim().toLowerCase();
  if (norm && norm === floodGuard.lastText) {
    floodGuard.repeatCount += 1;
  } else {
    floodGuard.lastText = norm;
    floodGuard.repeatCount = 1;
  }

  if (floodGuard.repeatCount >= 3) {
    floodGuard.lockedUntil = now + 6000;
    floodGuard.repeatCount = 0;
    showFloodWarning("🚫 لا تكرر نفس الرسالة بشكل متواصل! انتظر 6 ثوانٍ", 3500);
    return false;
  }

  floodGuard.timestamps.push(now);
  state.lastSentAt = now;
  el.floodWarningBanner?.classList.add("hidden");
  return true;
}

function readLoginGuard() {
  try {
    const raw = localStorage.getItem(LOGIN_GUARD_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (parsed.lockedUntil && Date.now() >= parsed.lockedUntil) {
          const reset = { attempts: 0, lockedUntil: 0 };
          saveLoginGuard(reset);
          return reset;
        }
        return {
          attempts: Number(parsed.attempts) || 0,
          lockedUntil: Number(parsed.lockedUntil) || 0
        };
      }
    }
  } catch { /* ignore */ }
  return { attempts: 0, lockedUntil: 0 };
}

function saveLoginGuard(guard) {
  try {
    localStorage.setItem(LOGIN_GUARD_KEY, JSON.stringify(guard));
  } catch { /* ignore */ }
}

function clearLoginGuard() {
  saveLoginGuard({ attempts: 0, lockedUntil: 0 });
}

function refreshLoginLockUI() {
  const guard = readLoginGuard();
  const isLocked = guard.lockedUntil > Date.now();
  if (el.loginSubmitBtn) el.loginSubmitBtn.disabled = isLocked;
  if (isLocked && el.loginError) {
    const secs = Math.max(1, Math.ceil((guard.lockedUntil - Date.now()) / 1000));
    el.loginError.textContent = `🔒 تم قفل تسجيل الدخول مؤقتاً بسبب تكرار المحاولات الخاطئة. انتظر ${secs} ثانية.`;
    el.loginError.classList.remove("hidden");
  }
  return !isLocked;
}

function sendMediaMessage(kind, mediaUrl, extra = {}) {
  if (!state.allowPublicMedia && !canModerate()) {
    showToast("🚫 إرسال الوسائط بالعام مقفول حالياً من الإدارة");
    return;
  }
  const room = state.rooms.find((r) => r.id === state.activeRoomId);
  if (room?.locked && !canModerate()) {
    showToast("🔒 هذه الغرفة مقفلة حالياً من قِبل الإدارة");
    return;
  }
  if (state.currentUser.muted) {
    showToast("🔇 أنت مكتوم حالياً ولا يمكنك الإرسال");
    return;
  }
  if (!checkAntiFlood(`[media:${kind}]`)) return;

  const u = state.currentUser;
  pushRoomMessage(state.activeRoomId, {
    kind,
    mediaUrl,
    ...extra,
    uid: u.uid,
    deviceFp: u.deviceFp,
    ip: u.ip,
    name: u.name,
    avatarUrl: u.avatarUrl,
    color: u.color,
    ringColor: u.ringColor,
    nickBg: u.nickBg,
    movingNick: u.movingNick,
    nickGif: u.nickGif,
    rank: u.rank,
    blueVerified: u.blueVerified,
    avatarAnim: u.avatarAnim,
    font: u.font,
    time: formatNow()
  });
  saveSessionState();
  state.isAtBottom = true;
  renderMessages();
}

function sendTextMessage(text) {
  if (state.currentUser.muted && state.currentUser.mutedUntil > 0 && Date.now() >= state.currentUser.mutedUntil) {
    state.currentUser.muted = false;
    state.currentUser.mutedUntil = 0;
    state.currentUser.muteLabel = "";
    syncPresenceToFirebase();
    saveSessionState();
  }
  const room = state.rooms.find((r) => r.id === state.activeRoomId);
  if (room?.locked && !canModerate()) {
    showToast("🔒 هذه الغرفة مقفلة حالياً من قِبل الإدارة");
    return false;
  }
  if (state.currentUser.muted) {
    const rem = state.currentUser.mutedUntil > 0 ? ` (${formatRemainingMs(state.currentUser.mutedUntil - Date.now())})` : "";
    showToast(`🔇 أنت مكتوم حالياً ولا يمكنك الإرسال${rem}`);
    return false;
  }
  if (state.blockLinks && !canModerate() && /(https?:\/\/|www\.|\.[a-z]{2,}\/)/i.test(text)) {
    showToast("🔗 إرسال الروابط ممنوع حالياً بقرار من الإدارة");
    return false;
  }
  if (state.slowMode && !isTopAdmin() && Date.now() - state.lastSentAt < 4000) {
    showFloodWarning("⏳ الوضع البطيء مفعّل: انتظر بضع ثوانٍ", 2500);
    return false;
  }
  if (!checkAntiFlood(text)) return false;

  let cleanText = text;
  for (const bad of state.badWords) {
    if (bad && cleanText.includes(bad)) cleanText = cleanText.replaceAll(bad, "***");
  }
  const u = state.currentUser;
  const activeMention = state.activeMentionTarget && cleanText.includes(state.activeMentionTarget.name)
    ? { ...state.activeMentionTarget }
    : null;
  pushRoomMessage(state.activeRoomId, {
    kind: "text",
    uid: u.uid,
    deviceFp: u.deviceFp,
    ip: u.ip,
    name: u.name,
    avatarUrl: u.avatarUrl,
    color: u.color,
    msgColor: u.msgColor,
    msgBgColor: u.msgBgColor || "",
    msgWeight: getEffectiveMsgWeight(u),
    msgBold: getEffectiveMsgWeight(u) === "bold",
    msgItalic: u.msgItalic,
    ringColor: u.ringColor,
    nickBg: u.nickBg,
    movingNick: u.movingNick,
    nickGif: u.nickGif,
    rank: u.rank,
    blueVerified: u.blueVerified,
    avatarAnim: u.avatarAnim,
    isDj: Boolean(u.isDj),
    font: u.font,
    time: formatNow(),
    mentionTarget: activeMention,
    replyTo: state.replyTo ? { ...state.replyTo } : null,
    text: cleanText
  });
  state.activeMentionTarget = null;
  awardPublicMessageProgress();
  saveSessionState();
  clearReply();
  state.isAtBottom = true;
  renderMessages();
  return true;
}

function renderPickers() {
  const catData = EMOJI_CATEGORIES[state.emojiCategory] || EMOJI_CATEGORIES.smileys;
  const isWordsTab = state.emojiCategory === "words";
  el.emojiGrid.classList.toggle("words-mode", isWordsTab);
  el.emojiGrid.textContent = "";

  for (const wToken of (catData.wordTokens || [])) {
    const wCfg = ANIMATED_WORDS[wToken];
    if (!wCfg) continue;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = isWordsTab ? "word-picker-btn" : "word-picker-btn span-2";
    const preview = document.createElement("span");
    preview.className = `chat-word-sticker word-style-${wCfg.style}`;
    preview.textContent = wCfg.text;
    btn.appendChild(preview);
    btn.addEventListener("click", () => {
      el.messageInput.value = `${el.messageInput.value} ${wToken} `.trimStart();
      el.messageInput.focus();
    });
    el.emojiGrid.appendChild(btn);
  }

  for (const token of (catData.tokens || [])) {
    const svgSrc = CLASSIC_SMILEYS[token];
    if (!svgSrc) continue;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "emoji-item";
    const img = document.createElement("img");
    img.className = "chat-smiley-img";
    img.src = svgSrc;
    img.alt = token;
    btn.appendChild(img);
    btn.addEventListener("click", () => {
      el.messageInput.value = `${el.messageInput.value} ${token} `.trimStart();
      el.messageInput.focus();
    });
    el.emojiGrid.appendChild(btn);
  }

  for (const emoji of (catData.emojis || [])) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "emoji-item";
    btn.textContent = emoji;
    btn.addEventListener("click", () => {
      el.messageInput.value += emoji;
      el.messageInput.focus();
    });
    el.emojiGrid.appendChild(btn);
  }
}

function renderLeaderboard() {
  const seen = new Set();
  const all = [state.currentUser, ...state.members]
    .filter((m) => {
      if (!m || !m.uid || seen.has(m.uid)) return false;
      seen.add(m.uid);
      return true;
    })
    .sort((a, b) => (b.xp || 0) - (a.xp || 0));
  el.leaderboardList.textContent = "";
  all.forEach((m, i) => {
    const li = document.createElement("li");
    li.className = "board-item";
    const left = createStyledNameElement(m, "span");
    const right = document.createElement("span");
    right.textContent = `#${i + 1} • المستوى ${m.level || 1} (${m.xp || 0} XP)`;
    right.style.fontSize = "0.78rem";
    li.append(left, right);
    el.leaderboardList.appendChild(li);
  });
}

function switchDrawerTab(target) {
  document.querySelectorAll(".drawer-nav-btn[data-tab]").forEach((t) => {
    t.classList.toggle("active", t.dataset.tab === target);
  });
  const tabMembers = document.getElementById("tabMembers");
  const tabRooms = document.getElementById("tabRooms");
  if (tabMembers) tabMembers.hidden = target !== "members";
  if (tabRooms) tabRooms.hidden = target !== "rooms";
}

function sendDmPayload(dmObj) {
  setDmTypingStatus(false);
  const thread = state.dmThreads[state.activeDmUid] || (state.dmThreads[state.activeDmUid] = []);
  const peer = state.members.find((m) => m.uid === state.activeDmUid);
  if (rtdb.ready && peer) {
    const { ref, push, set } = rtdb.api;
    const key = dmThreadKey(state.currentUser.uid, state.activeDmUid);
    const dmRef = push(ref(rtdb.db, `dms/${key}`));
    dmObj.id = dmRef.key;
    state.seenDmIds.add(dmObj.id);
    thread.push(dmObj);
    set(dmRef, stripUndefined(dmObj)).catch(() => {});
  } else {
    thread.push(dmObj);
  }
  renderDmMessages();
  renderMembers();
}

async function toggleDmVoiceRecording() {
  if (!state.activeDmUid) return;
  if (dmVoiceState.recording && dmVoiceState.recorder) {
    dmVoiceState.recorder.stop();
    dmVoiceState.recording = false;
    el.dmVoiceBtn.classList.remove("recording");
    el.dmVoiceBtn.textContent = "🎙️";
    return;
  }

  if (navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined") {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      dmVoiceState.chunks = [];
      dmVoiceState.startedAt = Date.now();
      dmVoiceState.recorder = recorder;
      dmVoiceState.recording = true;
      el.dmVoiceBtn.classList.add("recording");
      el.dmVoiceBtn.textContent = "⏹";
      showToast("🎙️ جاري تسجيل البصمة للخاص... اضغط ⏹ للإرسال");

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) dmVoiceState.chunks.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(dmVoiceState.chunks, { type: "audio/webm" });
        const secs = Math.max(1, Math.round((Date.now() - dmVoiceState.startedAt) / 1000));
        const reader = new FileReader();
        reader.onload = () => {
          const dataUrl = typeof reader.result === "string" && reader.result.length < 420000 ? reader.result : "";
          sendDmPayload({
            uid: state.currentUser.uid,
            senderName: state.currentUser.name,
            kind: "voice",
            audioUrl: dataUrl,
            duration: `0:${String(secs).padStart(2, "0")}`,
            text: "🎙️ بصمة صوتية",
            time: formatNow(),
            createdAt: Date.now()
          });
        };
        reader.readAsDataURL(blob);
      };
      recorder.start();
      return;
    } catch {
      dmVoiceState.recording = false;
      el.dmVoiceBtn.classList.remove("recording");
      el.dmVoiceBtn.textContent = "🎙️";
    }
  }

  sendDmPayload({
    uid: state.currentUser.uid,
    senderName: state.currentUser.name,
    kind: "voice",
    duration: "0:06",
    text: "🎙️ بصمة صوتية",
    time: formatNow(),
    createdAt: Date.now()
  });
}

function toggleRadioStream() {
  state.radioPlaying = !state.radioPlaying;
  if (el.radioPlayIcon) el.radioPlayIcon.textContent = state.radioPlaying ? "⏸" : "▶";
  if (state.radioPlaying) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        radioAudioCtx = new Ctx();
        const playChord = () => {
          if (!state.radioPlaying || !radioAudioCtx) return;
          const chord = [261.63, 329.63, 392.0];
          chord.forEach((f) => {
            const osc = radioAudioCtx.createOscillator();
            const g = radioAudioCtx.createGain();
            osc.type = "sine";
            osc.frequency.value = f;
            g.gain.setValueAtTime(0.001, radioAudioCtx.currentTime);
            g.gain.exponentialRampToValueAtTime(0.025, radioAudioCtx.currentTime + 0.3);
            g.gain.exponentialRampToValueAtTime(0.001, radioAudioCtx.currentTime + 2.2);
            osc.connect(g);
            g.connect(radioAudioCtx.destination);
            osc.start();
            osc.stop(radioAudioCtx.currentTime + 2.25);
          });
        };
        playChord();
        radioInterval = setInterval(playChord, 2500);
      }
    } catch { /* ignore */ }
    showToast("📻 تم تشغيل راديو زوزو العرب المباشر");
  } else {
    clearInterval(radioInterval);
    radioInterval = null;
    try { radioAudioCtx?.close(); } catch { /* ignore */ }
    radioAudioCtx = null;
    showToast("📻 تم إيقاف الراديو");
  }
}

/* =====================================================================
   ربط جميع الأحداث والأزرار
   ===================================================================== */
function bindEvents() {
  el.openLoginModalBtn.addEventListener("click", () => {
    el.loginError?.classList.add("hidden");
    refreshLoginLockUI();
    openModal("loginModal");
  });
  el.openGuestModalBtn.addEventListener("click", () => {
    if (!state.allowGuests) {
      showToast("دخول الزوار مغلق حالياً من قِبل الإدارة");
      return;
    }
    el.guestError?.classList.add("hidden");
    openModal("guestModal");
  });
  el.openRegisterModalBtn.addEventListener("click", () => {
    if (state.siteSettings.allowRegistration === false) {
      showToast("🔒 تسجيل العضويات الجديدة مغلق حالياً من قِبل الإدارة");
      return;
    }
    openModal("registerModal");
  });
  el.maintenanceLogoutBtn?.addEventListener("click", () => logoutToLanding(true));

  el.forgotPassBtn.addEventListener("click", () => {
    showToast("تم إرسال رابط استعادة كلمة المرور لبريدك المسجل.");
  });

  el.loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (checkIfCurrentUserBanned()) return;
    if (!refreshLoginLockUI()) return;

    const identity = el.loginIdentityInput.value.trim();
    const pass = el.loginPasswordInput.value.trim();
    if (!identity || !pass) {
      el.loginError.textContent = "يرجى إدخال اسم المستخدم وكلمة المرور.";
      el.loginError.classList.remove("hidden");
      return;
    }

    const foundAcc = state.registeredAccounts.find((a) => {
      const nameMatch = (a.name || "").trim().toLowerCase() === identity.toLowerCase();
      const emailMatch = a.email && a.email.trim().toLowerCase() === identity.toLowerCase();
      return (nameMatch || emailMatch) && a.pass === pass;
    });

    if (!foundAcc) {
      const maxAtt = Math.max(3, Number(state.siteSettings.maxLoginAttempts) || LOGIN_MAX_ATTEMPTS);
      const guard = readLoginGuard();
      guard.attempts += 1;
      if (guard.attempts >= maxAtt) {
        guard.lockedUntil = Date.now() + LOGIN_LOCKOUT_MS;
        saveLoginGuard(guard);
        refreshLoginLockUI();
      } else {
        saveLoginGuard(guard);
        const rem = maxAtt - guard.attempts;
        el.loginError.textContent = `بيانات الدخول غير صحيحة. (المحاولات المتبقية قبل القفل: ${rem})`;
        el.loginError.classList.remove("hidden");
      }
      return;
    }

    clearLoginGuard();
    el.loginError.classList.add("hidden");
    closeModal("loginModal");

    const accRank = RANKS[foundAcc.rank] ? foundAcc.rank : "member";
    const perksUnlocked = Boolean(foundAcc.nickPerksGranted) || ["site_owner", "super_admin", "owner", "admin"].includes(accRank);
    const loginPayload = {
      accountId: foundAcc.accountId,
      name: foundAcc.name,
      bio: foundAcc.bio || (accRank === "site_owner" ? "صاحب ومالك شات زوزو العرب الرسمي" : ""),
      avatarUrl: foundAcc.avatarUrl || "",
      color: foundAcc.color || "#0284c7",
      ringColor: foundAcc.ringColor || "#0ea5e9",
      rank: accRank,
      isRegistered: true,
      nickPerksGranted: perksUnlocked,
      framesUnlocked: Boolean(foundAcc.framesUnlocked) || perksUnlocked,
      blueVerified: Boolean(foundAcc.blueVerified || RANKS[accRank]?.verified),
      diamonds: Math.max(0, Number(foundAcc.diamonds || 0)),
      dmLocked: Boolean(foundAcc.dmLocked),
      nickBg: foundAcc.nickBg || (accRank === "site_owner" ? "nick-bg-obsidian-gold" : ""),
      movingNick: foundAcc.movingNick || (accRank === "site_owner" ? "moving-nick-crimson-ember" : ""),
      nickGif: foundAcc.nickGif || "",
      avatarAnim: (perksUnlocked || Boolean(foundAcc.framesUnlocked)) ? (foundAcc.avatarAnim || (accRank === "site_owner" ? "crimson-royale" : "none")) : "none"
    };

    if (["site_owner", "super_admin", "owner"].includes(accRank)) {
      state.pendingStealthLogin = loginPayload;
      if (el.stealthEntranceUserName) {
        el.stealthEntranceUserName.textContent = `${foundAcc.name} • ${RANKS[accRank]?.label || ""}`;
      }
      openModal("stealthEntranceModal");
    } else {
      enterChatAsUser({ ...loginPayload, stealth: false });
    }
  });

  el.enterNormalModeBtn?.addEventListener("click", () => {
    const payload = state.pendingStealthLogin;
    state.pendingStealthLogin = null;
    closeModal("stealthEntranceModal");
    if (payload) enterChatAsUser({ ...payload, stealth: false });
  });

  el.enterStealthModeBtn?.addEventListener("click", () => {
    const payload = state.pendingStealthLogin;
    state.pendingStealthLogin = null;
    closeModal("stealthEntranceModal");
    if (payload) enterChatAsUser({ ...payload, stealth: true });
  });

  el.guestForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (checkIfCurrentUserBanned()) return;
    const name = el.guestNameInput.value.trim();
    const age = (el.guestAgeSelect?.value || "").trim();
    const gender = (el.guestGenderSelect?.value || "").trim();
    if (name.length < 2) {
      el.guestError.textContent = "الرجاء إدخال اسم مستخدم صحيح (حرفان على الأقل).";
      el.guestError.classList.remove("hidden");
      return;
    }
    if (!age) {
      el.guestError.textContent = "اختيار العمر إجباري للدخول.";
      el.guestError.classList.remove("hidden");
      return;
    }
    if (!gender) {
      el.guestError.textContent = "اختيار الجنس (ذكر / أنثى) إجباري للدخول.";
      el.guestError.classList.remove("hidden");
      return;
    }
    if (state.bannedNames.some((b) => b.name.toLowerCase() === name.toLowerCase())) {
      el.guestError.textContent = "هذا الاسم محجوب من الإدارة.";
      el.guestError.classList.remove("hidden");
      return;
    }
    el.guestError.classList.add("hidden");
    closeModal("guestModal");
    enterChatAsUser({
      accountId: "",
      name,
      age,
      bio: "",
      rank: "member",
      isRegistered: false,
      nickPerksGranted: false,
      blueVerified: false,
      diamonds: 0,
      stealth: false,
      nickBg: "",
      movingNick: "",
      nickGif: "",
      avatarAnim: "none"
    });
  });

  el.registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (state.siteSettings.allowRegistration === false) {
      showToast("🔒 تسجيل الحسابات الجديدة مغلق حالياً من قِبل الإدارة");
      return;
    }
    if (checkIfCurrentUserBanned()) return;
    const name = el.regNameInput.value.trim();
    const email = el.regEmailInput.value.trim();
    const pass = el.regPasswordInput.value.trim();
    const minLen = Math.max(4, Number(state.siteSettings.minPassLen) || 4);
    if (name.length < 2 || !email || pass.length < minLen) {
      el.registerError.textContent = `يرجى تعبئة جميع الحقول بشكل صحيح (كلمة المرور ${minLen} أحرف على الأقل).`;
      el.registerError.classList.remove("hidden");
      return;
    }
    if (state.bannedNames.some((b) => b.name.toLowerCase() === name.toLowerCase())) {
      el.registerError.textContent = "هذا الاسم محجوب من الإدارة.";
      el.registerError.classList.remove("hidden");
      return;
    }
    const duplicate = state.registeredAccounts.some(
      (a) => (a.name || "").trim().toLowerCase() === name.toLowerCase() || (a.email && a.email.trim().toLowerCase() === email.toLowerCase())
    );
    if (duplicate) {
      el.registerError.textContent = "هذا الاسم أو البريد مسجل مسبقاً، يرجى اختيار اسم آخر أو تسجيل الدخول.";
      el.registerError.classList.remove("hidden");
      return;
    }

    const accountId = `acc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    const newAcc = {
      accountId,
      name,
      email,
      pass,
      rank: "member",
      nickPerksGranted: false,
      gender: el.regGenderSelect.value,
      bio: "",
      diamonds: 0,
      dmLocked: false,
      color: "#0284c7",
      ringColor: "#0ea5e9",
      nickBg: "",
      movingNick: "",
      nickGif: "",
      avatarAnim: "none",
      createdAt: Date.now()
    };
    state.registeredAccounts.push(newAcc);
    saveAccountsCache(state.registeredAccounts);
    if (rtdb.ready) {
      const { ref, set } = rtdb.api;
      set(ref(rtdb.db, `accounts/${accountId}`), stripUndefined(newAcc)).catch(() => {});
    }
    el.registerError.classList.add("hidden");
    closeModal("registerModal");
    enterChatAsUser({
      accountId,
      name,
      bio: "",
      rank: "member",
      isRegistered: true,
      nickPerksGranted: false,
      blueVerified: false,
      diamonds: 0,
      stealth: false,
      nickBg: "",
      movingNick: "",
      nickGif: "",
      avatarAnim: "none"
    });
    showToast("🎉 تم تسجيلك في زوزو العرب! يفتح الاستوديو عند الحصول على اللينك أو الترقية");
  });

  el.logoutBtn.addEventListener("click", () => logoutToLanding(true));
  el.closeSidebarBtn.addEventListener("click", () => toggleSidebar(false));
  el.sidebarBackdrop.addEventListener("click", () => toggleSidebar(false));

  document.querySelectorAll(".drawer-nav-btn[data-tab]").forEach((tab) => {
    tab.addEventListener("click", () => switchDrawerTab(tab.dataset.tab));
  });
  el.drawerSearchFocusBtn.addEventListener("click", () => {
    switchDrawerTab("members");
    el.memberSearchInput.focus();
  });

  /* أزرار الشريط العلوي 6 أعمدة (بدون أي تكرار) */
  el.headerAvatarBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    el.headerAvatarMenu.classList.toggle("hidden");
  });
  el.menuViewProfileBtn.addEventListener("click", () => {
    el.headerAvatarMenu.classList.add("hidden");
    openUserProfileModal(state.currentUser);
  });
  el.menuOpenMainMenuBtn?.addEventListener("click", () => {
    el.headerAvatarMenu.classList.add("hidden");
    openMainMenu();
  });
  el.menuEditProfileBtn.addEventListener("click", () => {
    el.headerAvatarMenu.classList.add("hidden");
    openSettingsStudio();
  });
  el.menuNickStudioBtn.addEventListener("click", () => {
    el.headerAvatarMenu.classList.add("hidden");
    openNickStudio();
  });
  el.menuOwnerEntranceBtn.addEventListener("click", () => {
    el.headerAvatarMenu.classList.add("hidden");
    openSettingsStudio();
    setTimeout(() => el.ownerEntranceSettingsBox?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
  });

  const openAdmin = () => {
    if (!canAccessAdminPanel()) {
      showToast("🛡️ لوحة الإدارة متاحة فقط لمالك الموقع وسوبر الإدارة");
      return;
    }
    el.headerAvatarMenu.classList.add("hidden");
    toggleSidebar(false);
    renderAdminModal();
    openModal("adminModal");
  };
  el.openAdminPanelBtn?.addEventListener("click", openAdmin);
  el.menuOpenAdminBtn?.addEventListener("click", openAdmin);
  el.menuLogoutBtn.addEventListener("click", () => logoutToLanding(true));

  el.headerNotifyBtn.addEventListener("click", () => {
    state.unreadNotifications = 0;
    updateNotifyBadges();
    renderNotificationsModal();
    openModal("notificationsModal");
  });

  el.headerRequestsBtn.addEventListener("click", () => {
    state.inboxTab = "requests";
    state.dmRequestsCount = 0;
    updateNotifyBadges();
    syncInboxTabsUI();
    renderDmInboxModal();
    openModal("dmInboxModal");
  });

  el.headerDmBtn.addEventListener("click", () => {
    state.inboxTab = "incoming";
    state.dmUnreadTotal = 0;
    updateDmBadge();
    syncInboxTabsUI();
    renderDmInboxModal();
    openModal("dmInboxModal");
  });

  el.headerRichBtn.addEventListener("click", () => {
    renderLeaderboard();
    openModal("leaderboardModal");
  });

  el.headerVipBtn.addEventListener("click", () => {
    renderVipMembersModal();
    openModal("vipMembersModal");
  });

  /* أزرار الشريط السفلي المطور (4 أزرار فريدة بدون تكرار) */
  el.bottomMembersBtn.addEventListener("click", () => {
    switchDrawerTab("members");
    toggleSidebar(true);
  });
  el.bottomRoomsBtn.addEventListener("click", () => {
    switchDrawerTab("rooms");
    toggleSidebar(true);
  });
  el.bottomFormatBtn.addEventListener("click", () => {
    renderColorPaletteModal();
    openModal("textColorModal");
  });
  el.radioToggleBtn.addEventListener("click", toggleRadioStream);

  /* صندوق الوارد (الوارد / طلبات فقط — بدون مجموعات) */
  function syncInboxTabsUI() {
    el.inboxTabIncoming?.classList.toggle("active", state.inboxTab === "incoming");
    el.inboxTabRequests?.classList.toggle("active", state.inboxTab === "requests");
  }
  el.inboxTabIncoming?.addEventListener("click", () => {
    state.inboxTab = "incoming";
    syncInboxTabsUI();
    renderDmInboxModal();
  });
  el.inboxTabRequests?.addEventListener("click", () => {
    state.inboxTab = "requests";
    syncInboxTabsUI();
    renderDmInboxModal();
  });
  el.clearAllDmRequestsBtn?.addEventListener("click", () => {
    state.dmRequestsCount = 0;
    updateNotifyBadges();
    renderDmInboxModal();
    showToast("🗑️ تم حذف جميع طلبات المراسلة");
  });
  el.inboxMoreBtn?.addEventListener("click", () => {
    renderDmInboxModal();
    showToast("🔄 تم تحديث صندوق الوارد");
  });

  /* نافذة الترقية والإعلان العائم */
  el.promoOpenFramesBtn?.addEventListener("click", () => {
    closeModal("promotionAlertModal");
    openNickStudio();
  });
  el.closeLiveAnnounceBtn?.addEventListener("click", () => {
    clearTimeout(rtdb.announceTimer);
    el.liveAnnouncementOverlay?.classList.add("hidden");
  });

  /* قائمة + الدائرية للإرسال بالعام (صورة • مقطع • YouTube) */
  el.composerPlusBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    el.emojiPicker.classList.add("hidden");
    el.composerMediaPopover.classList.toggle("hidden");
  });
  el.sendPhotoBtn.addEventListener("click", () => {
    el.composerMediaPopover.classList.add("hidden");
    el.chatImageInput.click();
  });
  el.sendVideoBtn.addEventListener("click", () => {
    el.composerMediaPopover.classList.add("hidden");
    el.chatVideoInput.click();
  });
  el.openYoutubeShareBtn.addEventListener("click", () => {
    el.composerMediaPopover.classList.add("hidden");
    openModal("youtubeModal");
  });
  el.openPlusColorFormatBtn?.addEventListener("click", () => {
    el.composerMediaPopover.classList.add("hidden");
    renderColorPaletteModal();
    openModal("textColorModal");
  });

  el.youtubeForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const url = el.youtubeUrlInput.value.trim();
    if (!url) return;
    closeModal("youtubeModal");
    sendMediaMessage("youtube", "", { youtubeUrl: url });
    el.youtubeUrlInput.value = "";
  });

  el.chatImageInput.addEventListener("change", async () => {
    const file = el.chatImageInput.files?.[0];
    if (!file) return;
    const dataUrl = await compressImageDataUrl(file, 720, 0.78);
    if (dataUrl) sendMediaMessage("image", dataUrl);
    el.chatImageInput.value = "";
  });

  el.chatVideoInput.addEventListener("change", () => {
    const file = el.chatVideoInput.files?.[0];
    if (!file) return;
    if (file.size <= 1.8 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") sendMediaMessage("video", reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      showToast("⚠️ الفيديو كبير للإرسال الأونلاين (الحد 1.8MB)؛ تم عرضه محلياً فقط");
      const url = URL.createObjectURL(file);
      const u = state.currentUser;
      (state.messagesByRoom[state.activeRoomId] || []).push({
        id: `local_vid_${Date.now()}`, kind: "video", mediaUrl: url, uid: u.uid, name: u.name,
        avatarUrl: u.avatarUrl, color: u.color, ringColor: u.ringColor, nickBg: u.nickBg,
        movingNick: u.movingNick, nickGif: u.nickGif, rank: u.rank, blueVerified: u.blueVerified,
        avatarAnim: u.avatarAnim, font: u.font, time: formatNow()
      });
      renderMessages();
    }
    el.chatVideoInput.value = "";
  });

  /* نافذة الألوان والخلفية والخط بالعام (مجاني للجميع) */
  el.colorModeTabText?.addEventListener("click", () => {
    state.colorEditMode = "text";
    renderColorPaletteModal();
  });
  el.colorModeTabBg?.addEventListener("click", () => {
    state.colorEditMode = "bg";
    renderColorPaletteModal();
  });
  el.quickFontSelect?.addEventListener("change", () => {
    state.currentUser.font = el.quickFontSelect.value;
    saveSessionState();
    syncUserCard();
    syncComposerFormatUI();
    syncPresenceToFirebase();
  });
  el.quickResetColorBtn?.addEventListener("click", () => {
    state.currentUser.msgColor = "#0f172a";
    state.currentUser.msgBgColor = "";
    state.currentUser.msgWeight = "normal";
    state.currentUser.msgBold = false;
    state.currentUser.msgItalic = false;
    saveSessionState();
    renderColorPaletteModal();
    syncComposerFormatUI();
    syncPresenceToFirebase();
  });
  const setMsgWeight = (nextW) => {
    const curr = getEffectiveMsgWeight(state.currentUser);
    const chosen = curr === nextW ? "normal" : nextW;
    state.currentUser.msgWeight = chosen;
    state.currentUser.msgBold = chosen === "bold";
    saveSessionState();
    syncComposerFormatUI();
    syncPresenceToFirebase();
  };
  el.quickBoldBtn?.addEventListener("click", () => setMsgWeight("bold"));
  el.quickMediumBtn?.addEventListener("click", () => setMsgWeight("medium"));
  el.quickThinBtn?.addEventListener("click", () => setMsgWeight("thin"));
  el.quickItalicBtn?.addEventListener("click", () => {
    state.currentUser.msgItalic = !state.currentUser.msgItalic;
    saveSessionState();
    syncComposerFormatUI();
    syncPresenceToFirebase();
  });

  /* السمايلات المتحركة */
  el.emojiBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    el.composerMediaPopover.classList.add("hidden");
    el.emojiPicker.classList.toggle("hidden");
  });
  el.closeEmojiPickerBtn?.addEventListener("click", () => {
    el.emojiPicker.classList.add("hidden");
  });
  document.querySelectorAll("#emojiCategoryTabs .emoji-cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#emojiCategoryTabs .emoji-cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.emojiCategory = btn.dataset.cat || "smileys";
      renderPickers();
    });
  });

  /* استوديو النك والإطارات */
  el.openNickStudioFooterBtn.addEventListener("click", openNickStudio);
  el.openNickStudioFromSettingsBtn.addEventListener("click", () => {
    closeModal("settingsModal");
    openNickStudio();
  });
  el.nickCustomNameInput.addEventListener("input", renderNickLivePreview);
  document.querySelectorAll("#nickSymbolChips .decor-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (chip.dataset.insert) {
        el.nickCustomNameInput.value = `${el.nickCustomNameInput.value} ${chip.dataset.insert}`.trim();
      } else if (chip.dataset.wrap) {
        const [p, s] = chip.dataset.wrap.split("|");
        const clean = el.nickCustomNameInput.value.replace(/[『』꧁꧂*]/g, "").trim() || "اسمك";
        el.nickCustomNameInput.value = `${p}${clean}${s}`;
      }
      renderNickLivePreview();
    });
  });

  el.saveNickCustomBtn.addEventListener("click", () => {
    const u = state.currentUser;
    const hasNick = canUseNickPerks(u);
    const hasFrames = canUseFramePerks(u);
    if (!hasNick && !hasFrames) {
      showToast("🔒 الاستوديو مخفي: تحتاج إلى اللينك أو باقة الإطارات");
      closeModal("nickCustomModal");
      return;
    }
    if (hasNick) {
      const newName = el.nickCustomNameInput.value.trim();
      if (newName && newName !== u.name) {
        if (state.bannedNames.some((b) => b.name.toLowerCase() === newName.toLowerCase())) {
          showToast("⛔ هذا الاسم محجوب من الإدارة");
          return;
        }
        if (u.isRegistered && u.accountId) {
          const conflict = state.registeredAccounts.some(
            (a) => a.accountId !== u.accountId && (a.name || "").trim().toLowerCase() === newName.toLowerCase()
          );
          if (conflict) {
            showToast("❌ هذا الاسم مستخدم لحساب آخر بالفعل");
            return;
          }
        }
        u.name = newName;
      }
      u.nickBg = state.nickDraft.nickBg;
      u.movingNick = state.nickDraft.movingNick;
      u.nickGif = state.nickDraft.nickGif;
    }
    if (hasFrames) {
      u.avatarAnim = state.nickDraft.avatarAnim || "none";
    }

    if (u.isRegistered && u.accountId) {
      updateAccountInFirebase(u.accountId, {
        name: u.name,
        nickBg: u.nickBg,
        movingNick: u.movingNick,
        nickGif: u.nickGif,
        avatarAnim: u.avatarAnim
      });
    }
    saveSessionState();
    syncUserCard();
    syncPresenceToFirebase();
    renderMembers();
    renderMessages();
    closeModal("nickCustomModal");
    showToast("✨ تم حفظ وتطبيق التخصيص والإطار للجميع");
  });

  el.deleteNickCustomBtn.addEventListener("click", () => {
    const u = state.currentUser;
    u.nickBg = "";
    u.movingNick = "";
    u.nickGif = "";
    u.avatarAnim = "none";
    state.nickDraft = { nickBg: "", movingNick: "", nickGif: "", avatarAnim: "none" };
    if (u.isRegistered && u.accountId) {
      updateAccountInFirebase(u.accountId, { nickBg: "", movingNick: "", nickGif: "", avatarAnim: "none" });
    }
    saveSessionState();
    renderNickCustomizationGrids(canUseNickPerks(u), canUseFramePerks(u));
    renderNickLivePreview();
    syncUserCard();
    syncPresenceToFirebase();
    renderMembers();
    renderMessages();
    showToast("🗑️ تم حذف التخصيص والإطار");
  });

  el.openSettingsBtn.addEventListener("click", openSettingsStudio);
  el.currentUserAvatar.addEventListener("click", () => openMemberActionPopup(state.currentUser));
  el.uploadAvatarBtn.addEventListener("click", () => el.avatarFileInput.click());
  el.removeAvatarBtn.addEventListener("click", () => {
    state.currentUser.avatarUrl = "";
    fillAvatarElement(el.settingsAvatarPreview, state.currentUser);
    syncUserCard();
    syncPresenceToFirebase();
    if (state.currentUser.isRegistered && state.currentUser.accountId) {
      updateAccountInFirebase(state.currentUser.accountId, { avatarUrl: "" });
    }
    saveSessionState();
    renderMembers();
    showToast("تمت إزالة الصورة الشخصية");
  });
  el.avatarFileInput.addEventListener("change", async () => {
    const file = el.avatarFileInput.files?.[0];
    if (!file) return;
    const dataUrl = await compressImageDataUrl(file, 180, 0.82);
    if (dataUrl) {
      state.currentUser.avatarUrl = dataUrl;
      fillAvatarElement(el.settingsAvatarPreview, state.currentUser);
      syncUserCard();
      syncPresenceToFirebase();
      if (state.currentUser.isRegistered && state.currentUser.accountId) {
        updateAccountInFirebase(state.currentUser.accountId, { avatarUrl: dataUrl });
      }
      saveSessionState();
      renderMembers();
      renderMessages();
      showToast("📷 تم تحديث صورتك الشخصية للجميع!");
    }
    el.avatarFileInput.value = "";
  });

  el.changeSelfPassBtn?.addEventListener("click", () => {
    const u = state.currentUser;
    if (!u.isRegistered || !u.accountId) {
      showToast("⚠️ تغيير كلمة المرور متاح للحسابات المسجلة فقط");
      return;
    }
    const currPass = (el.selfCurrentPassInput?.value || "").trim();
    const newPass = (el.selfNewPassInput?.value || "").trim();
    const myAcc = state.registeredAccounts.find((a) => a.accountId === u.accountId);
    if (!myAcc || currPass !== myAcc.pass) {
      showToast("❌ كلمة المرور الحالية غير صحيحة");
      return;
    }
    if (newPass.length < 4) {
      showToast("⚠️ كلمة المرور الجديدة يجب أن لا تقل عن 4 أحرف");
      return;
    }
    updateAccountInFirebase(u.accountId, { pass: newPass });
    if (el.selfCurrentPassInput) el.selfCurrentPassInput.value = "";
    if (el.selfNewPassInput) el.selfNewPassInput.value = "";
    showToast("🔐 تم تغيير كلمة مرورك بنجاح! استخدمها في الدخول القادم");
  });

  el.settingsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = state.currentUser;
    const newName = el.displayNameInput.value.trim() || u.name;
    if (newName !== u.name) {
      if (state.bannedNames.some((b) => b.name.toLowerCase() === newName.toLowerCase())) {
        showToast("⛔ هذا الاسم محجوب من الإدارة");
        return;
      }
      if (u.isRegistered && u.accountId) {
        const conflict = state.registeredAccounts.some(
          (a) => a.accountId !== u.accountId && (a.name || "").trim().toLowerCase() === newName.toLowerCase()
        );
        if (conflict) {
          showToast("❌ هذا الاسم مسجل لحساب آخر بالفعل");
          return;
        }
      }
    }

    u.name = newName;
    u.bio = el.bioInput.value.trim();
    u.color = el.nameColorInput.value;
    u.ringColor = el.ringColorInput.value;
    if (canUseFramePerks(u)) {
      u.avatarAnim = el.avatarAnimSelect.value || "none";
    }

    if (u.isRegistered && u.accountId) {
      updateAccountInFirebase(u.accountId, {
        name: u.name,
        bio: u.bio,
        color: u.color,
        ringColor: u.ringColor,
        avatarAnim: u.avatarAnim,
        avatarUrl: (u.avatarUrl || "").length < 180000 ? u.avatarUrl : ""
      });
    }

    if (isSiteOwner(u)) {
      state.ownerEntranceConfig = {
        theme: el.ownerEntranceThemeSelect?.value || "abyss",
        enabled: el.ownerEntranceEnabledToggle?.checked !== false,
        message: el.ownerEntranceMessageInput?.value.trim() || OWNER_ENTRANCE_THEMES[el.ownerEntranceThemeSelect?.value || "abyss"].defaultSub
      };
      syncSystemToFirebase();
    }

    saveSessionState();
    syncUserCard();
    syncPresenceToFirebase();
    renderMembers();
    renderMessages();
    closeModal("settingsModal");
    checkIfCurrentUserBanned();
    showToast("✨ تم حفظ اسمك وبيانات حسابك بنجاح");
  });

  document.querySelectorAll("#settingsForm .decor-chip[data-wrap]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const [prefix, suffix] = chip.dataset.wrap.split("|");
      const raw = el.displayNameInput.value.replace(/[『』✿*★♡꧁꧂]/g, "").trim() || "اسمك";
      el.displayNameInput.value = `${prefix}${raw}${suffix}`;
    });
  });

  el.ownerEntranceThemeSelect?.addEventListener("change", renderOwnerEntrancePreview);
  el.ownerEntranceMessageInput?.addEventListener("input", renderOwnerEntrancePreview);
  el.previewOwnerEntranceBtn?.addEventListener("click", () => {
    const u = state.currentUser;
    if (!isSiteOwner(u)) return;
    const rawTheme = el.ownerEntranceThemeSelect?.value || state.ownerEntranceConfig.theme || "abyss";
    const themeKey = OWNER_ENTRANCE_THEMES[rawTheme] ? rawTheme : "abyss";
    const themeCfg = OWNER_ENTRANCE_THEMES[themeKey];
    const customMsg = (el.ownerEntranceMessageInput?.value ?? state.ownerEntranceConfig.message ?? "").trim();
    closeModal("settingsModal");
    showSiteOwnerEntranceBanner({
      uid: u.uid,
      name: u.name,
      color: u.color,
      nickBg: u.nickBg || "nick-bg-obsidian-gold",
      movingNick: u.movingNick || "moving-nick-crimson-ember",
      nickGif: u.nickGif || "",
      theme: themeKey,
      customMessage: customMsg || themeCfg.defaultSub,
      ts: Date.now()
    });
    showToast("👁️ معاينة دخول المالك لك وحدك بالشات (بدون نشر للأعضاء)");
  });

  /* الخاص (قفل/فتح + صور + فيديو + سمايلات + بصمة + يكتب الآن) */
  el.dmLockToggleHeaderBtn?.addEventListener("click", toggleDmLock);
  el.dmInboxLockBtn?.addEventListener("click", toggleDmLock);
  el.mmDmLockBtn?.addEventListener("click", toggleDmLock);
  el.dmBannerUnlockBtn?.addEventListener("click", toggleDmLock);

  el.dmPhotoBtn?.addEventListener("click", () => el.dmImageInput?.click());
  el.dmImageInput?.addEventListener("change", async () => {
    const file = el.dmImageInput.files?.[0];
    if (!file) return;
    const dataUrl = await compressImageDataUrl(file, 720, 0.78);
    if (dataUrl) sendDmMedia("image", dataUrl);
    el.dmImageInput.value = "";
  });

  el.dmVideoBtn?.addEventListener("click", () => el.dmVideoInput?.click());
  el.dmVideoInput?.addEventListener("change", () => {
    const file = el.dmVideoInput.files?.[0];
    if (!file) return;
    if (file.size <= 1.8 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") sendDmMedia("video", reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      showToast("⚠️ الفيديو كبير للإرسال الأونلاين (الحد 1.8MB)؛ تم إرساله محلياً");
      sendDmMedia("video", URL.createObjectURL(file));
    }
    el.dmVideoInput.value = "";
  });

  el.dmEmojiBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    renderDmEmojiGrid();
    el.dmEmojiPicker?.classList.toggle("hidden");
  });
  el.closeDmEmojiBtn?.addEventListener("click", () => el.dmEmojiPicker?.classList.add("hidden"));

  let dmTypingIdleTimer = null;
  el.dmMessageInput?.addEventListener("input", () => {
    if (!state.activeDmUid || state.activeDmUid === "__system__") return;
    const hasText = Boolean(el.dmMessageInput.value.trim());
    clearTimeout(dmTypingIdleTimer);
    if (hasText) {
      setDmTypingStatus(true);
      dmTypingIdleTimer = setTimeout(() => setDmTypingStatus(false), 2200);
    } else {
      setDmTypingStatus(false);
    }
  });

  el.dmVoiceBtn.addEventListener("click", toggleDmVoiceRecording);
  el.dmMessageForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = el.dmMessageInput.value.trim();
    if (!text || !state.activeDmUid) return;
    if (state.currentUser.dmLocked) {
      showToast("🔒 الخاص لديك مقفول حالياً — افتحه أولاً للإرسال");
      return;
    }
    const peer = state.members.find((m) => m.uid === state.activeDmUid);
    if (peer?.dmLocked) {
      showToast(`🔒 قام ${peer.name} بقفل الخاص حالياً`);
      return;
    }
    clearTimeout(dmTypingIdleTimer);
    sendDmPayload({
      uid: state.currentUser.uid,
      senderName: state.currentUser.name,
      kind: "text",
      text,
      time: formatNow(),
      createdAt: Date.now()
    });
    el.dmMessageInput.value = "";
    el.dmEmojiPicker?.classList.add("hidden");
  });

  /* تنقل مركز الإدارة الاحترافي (الدرج الجانبي + القوائم الفرعية + البحث) */
  el.adminDrawerToggleBtn?.addEventListener("click", () => toggleAdminDrawer());
  el.adminMobileMenuOpenBtn?.addEventListener("click", () => toggleAdminDrawer(true));
  el.adminDrawerBackdrop?.addEventListener("click", () => toggleAdminDrawer(false));
  el.adminQuickSettingsBtn?.addEventListener("click", () => switchAdminSection("sys-general"));
  el.adminSystemAccordionBtn?.addEventListener("click", () => {
    const isHidden = el.adminSystemSubmenu?.classList.toggle("hidden");
    el.adminSystemAccordionBtn.setAttribute("aria-expanded", isHidden ? "false" : "true");
  });
  document.querySelectorAll("[data-adminsec]").forEach((btn) => {
    btn.addEventListener("click", () => switchAdminSection(btn.dataset.adminsec));
  });
  document.querySelectorAll("[data-jumpsec]").forEach((btn) => {
    btn.addEventListener("click", () => switchAdminSection(btn.dataset.jumpsec));
  });
  document.querySelectorAll("[data-regtab]").forEach((btn) => {
    btn.addEventListener("click", () => switchRegSubTab(btn.dataset.regtab || "general"));
  });
  el.adminMemberSearchInput?.addEventListener("input", () => renderAdminModal());

  /* إعدادات النظام العامة + الصيانة */
  const saveMaintenanceSettings = () => {
    if (el.adminSiteNameInput?.value.trim()) state.siteSettings.siteName = el.adminSiteNameInput.value.trim();
    if (el.adminSiteSloganInput) state.siteSettings.slogan = el.adminSiteSloganInput.value.trim();
    if (el.maintenanceModeSelect) {
      state.maintenanceMode = el.maintenanceModeSelect.value === "on";
      if (el.maintenanceModeToggle) el.maintenanceModeToggle.checked = state.maintenanceMode;
    } else if (el.maintenanceModeToggle) {
      state.maintenanceMode = Boolean(el.maintenanceModeToggle.checked);
    }
    const customMsg = el.maintenanceMessageInput?.value.trim();
    if (customMsg) state.maintenanceMessage = customMsg;
    syncSystemToFirebase();
    applyRuntimeAddonModuleUI();
    addAdminLog(`حفظ الإعدادات العامة (${state.maintenanceMode ? "الصيانة مفعّلة" : "الموقع مفتوح"})`);
    renderAdminModal();
    applyMaintenanceGate();
    showToast("✅ تم حفظ الإعدادات العامة وحالة الموقع");
  };
  el.maintenanceModeToggle?.addEventListener("change", saveMaintenanceSettings);
  el.saveMaintenanceBtn?.addEventListener("click", saveMaintenanceSettings);

  /* إعدادات التسجيل (العامة والزوار) */
  el.saveRegGeneralBtn?.addEventListener("click", () => {
    state.siteSettings.allowRegistration = el.allowRegistrationSelect?.value !== "no";
    state.siteSettings.minPassLen = Math.max(4, Number(el.minPassLenSelect?.value) || 4);
    syncSystemToFirebase();
    addAdminLog("تحديث إعدادات تسجيل الحسابات الجديدة");
    showToast("✅ تم حفظ إعدادات التسجيل العامة");
  });
  el.saveRegGuestBtn?.addEventListener("click", () => {
    state.allowGuests = el.allowGuestsSelect?.value !== "no";
    if (el.allowGuestsToggle) el.allowGuestsToggle.checked = state.allowGuests;
    state.siteSettings.maxGuestsPerIpDay = Number(el.maxGuestIpPerDaySelect?.value) || 5;
    syncSystemToFirebase();
    addAdminLog(`تحديث دخول الزوار: ${state.allowGuests ? "مسموح" : "مغلق"}`);
    showToast("✅ تم حفظ إعدادات دخول الزوار");
  });

  /* إعدادات العرض (بدون ثيمات وبدون وضع ليلي) */
  el.saveDisplaySettingsBtn?.addEventListener("click", () => {
    state.displaySettings.logStyle = el.displayLogStyleSelect?.value || "bicolor";
    state.displaySettings.rankBorders = el.displayRankBordersSelect?.value !== "no";
    state.displaySettings.geoFlag = el.displayGeoFlagSelect?.value !== "no";
    state.displaySettings.joinAlerts = el.displayJoinAlertsSelect?.value !== "no";
    syncSystemToFirebase();
    renderMessages();
    addAdminLog("تحديث إعدادات العرض وسجل الدردشة");
    showToast("✅ تم حفظ إعدادات العرض");
  });

  /* إعدادات الأمان والفلود */
  el.saveSecuritySettingsBtn?.addEventListener("click", () => {
    state.slowMode = Boolean(el.slowModeToggle?.checked);
    state.blockLinks = Boolean(el.blockLinksToggle?.checked);
    state.siteSettings.floodMs = Number(el.securityFloodSecSelect?.value) || 1600;
    state.siteSettings.maxLoginAttempts = Number(el.securityMaxLoginSelect?.value) || 10;
    syncSystemToFirebase();
    addAdminLog("تحديث إعدادات الأمان ومنع الفلود");
    showToast("🔐 تم حفظ إعدادات الأمان بنجاح");
  });

  /* إعدادات المساعد التلقائي والترحيب */
  el.saveAiBotBtn?.addEventListener("click", () => {
    state.aiBotSettings.welcomeBot = Boolean(el.aiWelcomeBotToggle?.checked);
    state.aiBotSettings.autoMod = Boolean(el.aiAutoModToggle?.checked);
    syncSystemToFirebase();
    addAdminLog("تحديث إعدادات المساعد الآلي والترحيب");
    showToast("🤖 تم حفظ إعدادات المساعد التلقائي");
  });

  /* إعدادات الدردشة والوسائط */
  el.saveChatSettingsAdminBtn?.addEventListener("click", () => {
    state.allowPublicMedia = Boolean(el.allowPublicMediaToggle?.checked);
    state.siteSettings.allowYoutube = Boolean(el.allowYoutubeShareToggle?.checked);
    state.siteSettings.allowDmVoice = Boolean(el.allowDmVoiceToggle?.checked);
    syncSystemToFirebase();
    applyRuntimeAddonModuleUI();
    addAdminLog("تحديث إعدادات الدردشة والوسائط");
    showToast("✅ تم حفظ إعدادات الدردشة");
  });

  /* قاعدة البيانات والنسخ الاحتياطي */
  el.exportDatabaseJsonBtn?.addEventListener("click", () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      rooms: state.rooms,
      accountsCount: state.registeredAccounts.length,
      siteSettings: state.siteSettings,
      storePrices: state.storePrices,
      modules: state.modules,
      addons: state.addons,
      bans: { ips: state.bannedIps, names: state.bannedNames, devices: state.bannedDevices, kicks: state.kickedRecords }
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `zozo-arab-backup-${Date.now()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    addAdminLog("تصدير نسخة احتياطية JSON من قاعدة البيانات");
    showToast("⬇️ تم تنزيل النسخة الاحتياطية JSON");
  });
  el.syncDbNowBtn?.addEventListener("click", () => {
    syncSystemToFirebase();
    syncPresenceToFirebase();
    addAdminLog("مزامنة فورية مع قاعدة البيانات");
    showToast("🔄 تمت مزامنة جميع الإعدادات مع الخادم");
  });

  /* التأخير والتخزين المؤقت */
  el.saveDelaySettingsBtn?.addEventListener("click", () => {
    state.siteSettings.sessionTimeoutMin = Number(el.delaySessionMinSelect?.value) || 10;
    state.siteSettings.announceDurationMs = Number(el.delayAnnounceSecSelect?.value) || 8000;
    syncSystemToFirebase();
    addAdminLog("تحديث إعدادات التأخير والجلسات");
    showToast("⏱️ تم حفظ إعدادات التأخير");
  });
  el.clearTempCacheBtn?.addEventListener("click", () => {
    for (const r of state.rooms) {
      state.messagesByRoom[r.id] = (state.messagesByRoom[r.id] || []).slice(-15);
    }
    renderMessages();
    renderAdminModal();
    showToast("🧹 تم تفريغ التخزين المؤقت للرسائل القديمة");
  });

  /* أسعار المتجر ومنح/تصفير الألماس (للمالك وسوبر الإدارة) */
  el.saveStorePricesBtn?.addEventListener("click", () => {
    if (!isSiteOwner(state.currentUser) && state.currentUser.rank !== "super_admin") {
      showToast("🔒 تعديل أسعار المتجر متاح فقط لمالك الموقع أو سوبر الإدارة");
      return;
    }
    state.storePrices = {
      verify: Math.max(0, Number(el.priceVerifyInput?.value) || 0),
      room: Math.max(0, Number(el.priceRoomInput?.value) || 0),
      framesPack: Number(state.storePrices.framesPack ?? 55),
      glow: Math.max(0, Number(el.priceGlowInput?.value) || 0),
      link: Math.max(0, Number(el.priceLinkInput?.value) || 0),
      starRank: Math.max(0, Number(el.priceStarRankInput?.value) || 0),
      crownRank: Math.max(0, Number(el.priceCrownRankInput?.value) || 0)
    };
    syncSystemToFirebase();
    addAdminLog(`تحديث أسعار متجر الألماس بواسطة ${state.currentUser.name}`);
    showToast("💎 تم حفظ أسعار المتجر لجميع الأعضاء");
  });

  el.adminDiamondsPresets?.querySelectorAll("[data-dgrant]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (el.adminDiamondsAmountInput) el.adminDiamondsAmountInput.value = btn.dataset.dgrant || "50";
    });
  });

  el.adminDiamondsForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!canGrantDiamonds(state.currentUser)) {
      showToast("🔒 منح الألماس متاح فقط للرتب العليا (مالك الموقع، سوبر إدارة، أونر، أدمن)");
      return;
    }
    const target = state.pendingDiamondsTarget;
    if (!target) return;
    const grantVal = Math.max(1, Number(el.adminDiamondsAmountInput?.value) || 0);
    const tsNow = Date.now();
    const newTotal = Number(target.diamonds || 0) + grantVal;
    target.diamonds = newTotal;

    if (target.uid && isMe(target.uid)) {
      state.currentUser.diamonds = newTotal;
      saveSessionState();
      syncPresenceToFirebase();
    } else if (target.uid) {
      const onlineRec = state.members.find((m) => m.uid === target.uid);
      if (onlineRec) onlineRec.diamonds = newTotal;
      updateRemoteMemberInFirebase(target.uid, { diamonds: newTotal, diamondsUpdatedAt: tsNow });
    }
    const accId = target.accountId || state.registeredAccounts.find((a) => a.name === target.name)?.accountId;
    if (accId) {
      updateAccountInFirebase(accId, { diamonds: newTotal, diamondsUpdatedAt: tsNow });
    }
    addAdminLog(`منح (${grantVal} 💎) إلى ${target.name} ليصبح رصيده (${newTotal} 💎)`);
    state.pendingDiamondsTarget = null;
    closeModal("adminDiamondsModal");
    renderMembers();
    renderMainMenu();
    if (!document.getElementById("adminModal")?.classList.contains("hidden")) renderAdminModal();
    showToast(`💎 تم منح ${grantVal} ألماسة إلى ${target.name}`);
  });

  el.adminResetDiamondsBtn?.addEventListener("click", () => {
    if (!isSiteOwner(state.currentUser) && state.currentUser.rank !== "super_admin") {
      showToast("🔒 تصفير الألماس متاح فقط لمالك الموقع أو سوبر الإدارة");
      return;
    }
    const target = state.pendingDiamondsTarget;
    if (!target) return;
    const tsNow = Date.now();
    target.diamonds = 0;

    if (target.uid && isMe(target.uid)) {
      state.currentUser.diamonds = 0;
      saveSessionState();
      syncPresenceToFirebase();
    } else if (target.uid) {
      const onlineRec = state.members.find((m) => m.uid === target.uid);
      if (onlineRec) onlineRec.diamonds = 0;
      updateRemoteMemberInFirebase(target.uid, { diamonds: 0, diamondsUpdatedAt: tsNow });
    }
    const accId = target.accountId || state.registeredAccounts.find((a) => a.name === target.name)?.accountId;
    if (accId) {
      updateAccountInFirebase(accId, { diamonds: 0, diamondsUpdatedAt: tsNow });
    }
    addAdminLog(`تصفير رصيد الألماس للمستخدم (${target.name}) إلى 0 💎`);
    state.pendingDiamondsTarget = null;
    closeModal("adminDiamondsModal");
    renderMembers();
    renderMainMenu();
    if (!document.getElementById("adminModal")?.classList.contains("hidden")) renderAdminModal();
    showToast(`🧹 تم تصفير ألماس ${target.name} إلى 0 💎`);
  });

  /* إدارة الوحدات */
  el.saveModulesBtn?.addEventListener("click", () => {
    state.modules.profileLikes = el.modProfileLikesSelect?.value !== "off";
    state.modules.chatRooms = el.modChatRoomsSelect?.value !== "off";
    state.modules.geoLocation = el.modGeoLocationSelect?.value !== "off";
    state.modules.cookies = el.modCookiesSelect?.value !== "off";
    syncSystemToFirebase();
    applyRuntimeAddonModuleUI();
    addAdminLog("تحديث وحدات النظام (الإعجاب، الغرف، الموقع الجغرافي)");
    showToast("📦 تم حفظ إعدادات الوحدات");
  });

  /* إنشاء غرفة سريع من لوحة الإدارة */
  el.adminQuickCreateRoomForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!hasPerm("rooms")) {
      showToast("🔒 ليس لديك صلاحية إنشاء الغرف");
      return;
    }
    const name = el.adminQuickRoomName?.value.trim();
    const topic = el.adminQuickRoomTopic?.value.trim() || "غرفة دردشة";
    if (!name) return;
    const r = { id: `room_${Date.now()}`, name, topic, online: 1, unread: 0, locked: false, createdAt: Date.now() };
    state.rooms.push(r);
    state.messagesByRoom[r.id] = [];
    if (rtdb.ready) {
      const { ref, set } = rtdb.api;
      set(ref(rtdb.db, `rooms/${r.id}`), stripUndefined({ id: r.id, name: r.name, topic: r.topic, locked: false, createdAt: r.createdAt })).catch(() => {});
    }
    if (el.adminQuickRoomName) el.adminQuickRoomName.value = "";
    if (el.adminQuickRoomTopic) el.adminQuickRoomTopic.value = "";
    addAdminLog(`إنشاء غرفة ${r.name}`);
    renderRooms();
    renderAdminModal();
    showToast(`🏠 تم إنشاء غرفة: ${r.name}`);
  });

  /* استعادة الإضافات • نمط الملف • السجلات • الأدوات • الموسيقى • DJ • الصفحات • الوهميين */
  el.resetDefaultAddonsBtn?.addEventListener("click", () => {
    for (const a of DEFAULT_ADDONS) state.addons[a.id] = true;
    syncSystemToFirebase();
    applyRuntimeAddonModuleUI();
    renderAdminAddonsList();
    showToast("🧩 تم تحديث وتفعيل جميع الإضافات");
  });
  el.saveProfileStyleAdminBtn?.addEventListener("click", () => {
    state.siteSettings.defaultProfileMode = el.defaultProfileModeSelect?.value || "enhanced";
    state.siteSettings.enableProfileVisitors = Boolean(el.enableProfileVisitorsToggle?.checked);
    state.siteSettings.enableAvatarGlow = Boolean(el.enableAvatarGlowToggle?.checked);
    syncSystemToFirebase();
    addAdminLog("تحديث إعدادات نمط الملف الشخصي");
    showToast("🪪 تم حفظ إعدادات الملف الشخصي");
  });
  el.clearAdminLogsBtn?.addEventListener("click", () => {
    state.adminLogs = [`${formatNow()} — تم مسح سجل الأحداث القديم بواسطة ${state.currentUser.name}`];
    renderAdminModal();
    showToast("🗑️ تم مسح سجل الأحداث");
  });
  el.clearAllRoomsMsgsBtn?.addEventListener("click", () => {
    if (!hasPerm("rooms")) {
      showToast("🔒 ليس لديك صلاحية تنظيف الغرف");
      return;
    }
    for (const r of state.rooms) {
      state.messagesByRoom[r.id] = [];
      if (rtdb.ready) {
        const { ref, remove } = rtdb.api;
        remove(ref(rtdb.db, `messages/${r.id}`)).catch(() => {});
      }
    }
    addAdminLog("تنظيف جميع الغرف");
    renderMessages();
    renderAdminModal();
    showToast("🧹 تم تنظيف رسائل جميع الغرف");
  });
  el.resetAllFloodLocksBtn?.addEventListener("click", () => {
    floodGuard.timestamps = [];
    floodGuard.repeatCount = 0;
    floodGuard.lockedUntil = 0;
    clearLoginGuard();
    showToast("⚡ تم تصفير قيود الفلود ومحاولات الدخول");
  });
  el.saveMusicSettingsBtn?.addEventListener("click", () => {
    state.siteSettings.enableRadio = Boolean(el.enableRadioPlayerToggle?.checked);
    state.siteSettings.radioStation = el.radioStationSelect?.value || "chill";
    syncSystemToFirebase();
    applyRuntimeAddonModuleUI();
    addAdminLog("تحديث إعدادات مشغل الموسيقى والراديو");
    showToast("▶️ تم حفظ إعدادات الراديو");
  });
  el.enableDjSystemToggle?.addEventListener("change", () => {
    state.siteSettings.enableDjSystem = Boolean(el.enableDjSystemToggle?.checked);
    syncSystemToFirebase();
    renderMessages();
    showToast(state.siteSettings.enableDjSystem ? "🎵 تم تفعيل نظام DJ" : "تم إيقاف نظام DJ");
  });
  el.savePagesBtn?.addEventListener("click", () => {
    state.siteSettings.rulesPage = el.pageRulesInput?.value.trim() || "";
    state.siteSettings.aboutPage = el.pageAboutInput?.value.trim() || "";
    syncSystemToFirebase();
    addAdminLog("تحديث محتوى صفحات الموقع والقوانين");
    showToast("📄 تم حفظ صفحات الموقع");
  });
  el.savePhantomCountBtn?.addEventListener("click", () => {
    if (!isSiteOwner(state.currentUser) && state.currentUser.rank !== "super_admin") return;
    state.siteSettings.phantomCount = Math.max(0, Math.min(500, Number(el.phantomCountInput?.value) || 0));
    syncSystemToFirebase();
    updateConnectionLabels();
    addAdminLog(`ضبط الزوار الوهميين إلى ${state.siteSettings.phantomCount}`);
    showToast(`👻 تم ضبط العدد الإضافي إلى ${state.siteSettings.phantomCount}`);
  });

  /* أزرار القائمة الرئيسية الخضراء (#mainMenuModal) بدون ثيمات أو وضع ليلي */
  document.querySelectorAll("#menuStatusPills .mstatus-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const nextSt = pill.dataset.ustatus || "online";
      state.currentUser.presenceStatus = nextSt;
      state.currentUser.busy = nextSt === "busy";
      saveSessionState();
      syncPresenceToFirebase();
      renderMainMenu();
      showToast("✅ تم تحديث حالتك");
    });
  });
  el.menuServiceSearchInput?.addEventListener("input", () => {
    filterMainMenuServices(el.menuServiceSearchInput.value);
  });
  el.mmProfileViewBtn?.addEventListener("click", () => {
    openUserProfileModal(state.currentUser);
  });
  el.mmNickStudioBtn?.addEventListener("click", () => {
    openNickStudio();
  });
  el.mmServicesOverviewBtn?.addEventListener("click", () => openFeatureSheet("services"));
  el.mmTextFormatBtn?.addEventListener("click", () => {
    renderColorPaletteModal();
    openModal("textColorModal");
  });
  el.mmPhantomBtn?.addEventListener("click", () => {
    renderAdminModal();
    switchAdminSection("phantom");
    openModal("adminModal");
  });
  el.mmShopBtn?.addEventListener("click", () => openFeatureSheet("shop"));
  el.mmFriendsBtn?.addEventListener("click", () => openFeatureSheet("friends"));
  el.mmVisitorsBtn?.addEventListener("click", () => openFeatureSheet("visitors"));
  el.mmAccountBtn?.addEventListener("click", () => {
    openSettingsStudio();
  });
  el.mmProfileStyleBtn?.addEventListener("click", () => {
    state.currentUser.profileStyle = state.currentUser.profileStyle === "standard" ? "enhanced" : "standard";
    saveSessionState();
    renderMainMenu();
    showToast(`📚 تم التبديل إلى النمط: ${state.currentUser.profileStyle === "standard" ? "عادي" : "مطوّر"}`);
  });
  el.mmChangeAvatarBtn?.addEventListener("click", () => {
    openSettingsStudio();
  });
  el.mmBlockListsBtn?.addEventListener("click", () => openFeatureSheet("blocks"));
  el.mmSitePagesBtn?.addEventListener("click", () => openFeatureSheet("pages"));
  el.mmChatSettingsBtn?.addEventListener("click", () => openFeatureSheet("chatprefs"));
  el.mmLevelInfoBtn?.addEventListener("click", () => openFeatureSheet("levelinfo"));
  el.mmWalletBtn?.addEventListener("click", () => openFeatureSheet("wallet"));
  el.mmRoomOptionsBtn?.addEventListener("click", () => openFeatureSheet("roomopts"));
  el.mmControlPanelBtn?.addEventListener("click", () => {
    openAdmin();
  });
  el.mmLeaveRoomBtn?.addEventListener("click", () => {
    closeModal("mainMenuModal");
    switchDrawerTab("rooms");
    toggleSidebar(true);
  });
  el.mmLogoutBtn?.addEventListener("click", () => logoutToLanding(true));

  el.memberSearchInput.addEventListener("input", renderMembers);
  el.toggleSearchBtn.addEventListener("click", () => {
    el.messageSearchBar.classList.toggle("hidden");
    if (!el.messageSearchBar.classList.contains("hidden")) el.messageSearchInput.focus();
  });
  el.closeSearchBtn.addEventListener("click", () => {
    state.searchTerm = "";
    el.messageSearchInput.value = "";
    el.messageSearchBar.classList.add("hidden");
    renderMessages();
  });
  el.messageSearchInput.addEventListener("input", () => {
    state.searchTerm = el.messageSearchInput.value;
    renderMessages();
  });

  document.addEventListener("click", (e) => {
    if (!el.emojiPicker.contains(e.target) && e.target !== el.emojiBtn) {
      el.emojiPicker.classList.add("hidden");
    }
    if (!el.composerMediaPopover.contains(e.target) && e.target !== el.composerPlusBtn) {
      el.composerMediaPopover.classList.add("hidden");
    }
    if (!el.headerAvatarMenu.contains(e.target) && !el.headerAvatarBtn.contains(e.target)) {
      el.headerAvatarMenu.classList.add("hidden");
    }
  });

  el.messageForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = el.messageInput.value.trim();
    if (!text) return;
    if (sendTextMessage(text)) {
      el.messageInput.value = "";
    }
  });

  el.cancelReplyBtn.addEventListener("click", clearReply);
  el.messagesViewport.addEventListener("scroll", () => {
    const vp = el.messagesViewport;
    state.isAtBottom = vp.scrollHeight - vp.scrollTop - vp.clientHeight < 65;
    el.scrollBottomBtn.classList.toggle("hidden", state.isAtBottom);
  });
  el.scrollBottomBtn.addEventListener("click", () => {
    state.isAtBottom = true;
    el.messagesViewport.scrollTop = el.messagesViewport.scrollHeight;
    el.scrollBottomBtn.classList.add("hidden");
  });

  el.manualIpBanForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const ip = el.manualIpInput.value.trim();
    if (!ip) return;
    el.manualIpInput.value = "";
    openBanReasonPrompt({ mode: "ip", ip, label: "حجب يدوي صارم" });
  });

  el.manualNameBanForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nm = el.manualNameBanInput.value.trim();
    if (!nm) return;
    el.manualNameBanInput.value = "";
    openBanReasonPrompt({ mode: "name", name: nm });
  });

  el.banReasonQuickChips?.querySelectorAll("[data-reason]").forEach((chip) => {
    chip.addEventListener("click", () => {
      if (el.banReasonInput) {
        el.banReasonInput.value = chip.dataset.reason || chip.textContent.trim();
        el.banReasonInput.focus();
      }
    });
  });

  el.banReasonForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const reason = (el.banReasonInput?.value || "").trim() || "مخالفة قوانين الدردشة";
    const durId = el.modDurationSelect?.value || "perm";
    const allOpts = [...DURATION_OPTIONS_TIMED, ...DURATION_OPTIONS_MUTE];
    const durOpt = allOpts.find((o) => o.id === durId) || { id: "perm", ms: 0, label: "دائم" };
    const act = state.pendingBanAction;
    state.pendingBanAction = null;
    closeModal("banReasonModal");
    if (!act) return;
    if (act.mode === "kick") {
      kickMemberTimed(act.member, reason, durOpt);
    } else if (act.mode === "mute") {
      muteMemberTimed(act.member, reason, durOpt);
    } else if (act.mode === "member") {
      strictBanMember(act.member, act.opts || { banName: true, banIp: true, banDevice: true }, reason, durOpt);
    } else if (act.mode === "ip") {
      banByIp(act.ip, act.label || "حجب يدوي صارم", reason, durOpt);
    } else if (act.mode === "name") {
      banByName(act.name, reason, durOpt);
    }
  });

  el.adminChangePassForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const canChange = isSiteOwner(state.currentUser) || (state.currentUser.rank === "super_admin" && hasPerm("changePasswords"));
    if (!canChange) {
      showToast("🔒 تغيير كلمات المرور متاح فقط لمالك الموقع أو سوبر الإدارة");
      return;
    }
    const accId = state.pendingPassAccountId;
    const newPass = (el.adminNewPassInput?.value || "").trim();
    const acc = state.registeredAccounts.find((a) => a.accountId === accId);
    if (!acc) {
      closeModal("adminChangePassModal");
      return;
    }
    if (!isSiteOwner(state.currentUser) && rankLevel(state.currentUser.rank) <= rankLevel(acc.rank)) {
      showToast("🛡️ لا يمكنك تغيير كلمة مرور رتبة مساوية أو أعلى منك");
      return;
    }
    if (newPass.length < 4) {
      showToast("⚠️ كلمة المرور الجديدة يجب أن لا تقل عن 4 أحرف");
      return;
    }
    updateAccountInFirebase(accId, { pass: newPass });
    addAdminLog(`تغيير كلمة مرور الحساب (${acc.name}) بواسطة ${state.currentUser.name}`);
    state.pendingPassAccountId = null;
    if (el.adminNewPassInput) el.adminNewPassInput.value = "";
    closeModal("adminChangePassModal");
    renderAdminModal();
    showToast(`🔑 تم تغيير كلمة مرور (${acc.name}) بنجاح`);
  });

  el.allowGuestsToggle?.addEventListener("change", () => {
    state.allowGuests = el.allowGuestsToggle.checked;
    if (el.allowGuestsSelect) el.allowGuestsSelect.value = state.allowGuests ? "yes" : "no";
    syncSystemToFirebase();
    addAdminLog(`${state.allowGuests ? "تفعيل" : "تعطيل"} دخول الزوار`);
    renderAdminModal();
  });

  el.slowModeToggle?.addEventListener("change", () => {
    state.slowMode = el.slowModeToggle.checked;
    syncSystemToFirebase();
    addAdminLog(`${state.slowMode ? "تفعيل" : "إيقاف"} الوضع البطيء`);
    renderAdminModal();
  });

  el.blockLinksToggle?.addEventListener("change", () => {
    state.blockLinks = el.blockLinksToggle.checked;
    syncSystemToFirebase();
    addAdminLog(`${state.blockLinks ? "تفعيل" : "إلغاء"} منع الروابط`);
    renderAdminModal();
    showToast(state.blockLinks ? "🔗 تم منع إرسال الروابط بالعام" : "✅ تم السماح بالروابط");
  });

  el.allowPublicMediaToggle?.addEventListener("change", () => {
    state.allowPublicMedia = el.allowPublicMediaToggle.checked;
    syncSystemToFirebase();
    addAdminLog(`${state.allowPublicMedia ? "السماح" : "منع"} بالوسائط بالعام`);
    renderAdminModal();
    showToast(state.allowPublicMedia ? "🖼️ تم السماح بالوسائط" : "🚫 تم إيقاف إرسال الوسائط");
  });

  el.clearCurrentRoomBtn?.addEventListener("click", () => {
    if (!hasPerm("rooms")) {
      showToast("🔒 ليس لديك صلاحية تنظيف الغرف");
      return;
    }
    const rmId = state.activeRoomId;
    state.messagesByRoom[rmId] = [];
    if (rtdb.ready) {
      const { ref, remove } = rtdb.api;
      remove(ref(rtdb.db, `messages/${rmId}`)).catch(() => {});
    }
    addAdminLog(`مسح جميع رسائل الغرفة (${rmId})`);
    renderMessages();
    renderAdminModal();
    showToast("🧹 تم مسح جميع رسائل الغرفة الحالية");
  });

  el.kickAllGuestsBtn?.addEventListener("click", () => {
    if (!hasPerm("kick")) {
      showToast("🔒 ليس لديك صلاحية طرد الزوار");
      return;
    }
    const guests = state.members.filter((m) => !m.isRegistered && m.rank === "member");
    for (const g of guests) {
      updateRemoteMemberInFirebase(g.uid, { kicked: true });
    }
    state.members = state.members.filter((m) => m.isRegistered || m.rank !== "member");
    addAdminLog(`طرد جماعي لجميع الزوار (${guests.length})`);
    renderMembers();
    renderAdminModal();
    showToast(`🥾 تم إخراج ${guests.length} زائر من الشات`);
  });

  el.globalBroadcastForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!hasPerm("announce")) {
      showToast("🔒 ليس لديك صلاحية إرسال إعلان للشات");
      return;
    }
    const msg = el.globalBroadcastInput.value.trim();
    if (!msg) return;
    broadcastAdvancedAnnouncement(msg);
    addAdminLog(`إرسال إعلان متطور للشات: ${msg}`);
    el.globalBroadcastInput.value = "";
    renderMessages();
    renderAdminModal();
    showToast("📢 تم إرسال الإعلان الإداري المتطور للجميع");
  });

  el.badWordForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const w = el.badWordInput.value.trim();
    if (!w) return;
    if (!state.badWords.includes(w)) state.badWords.push(w);
    syncSystemToFirebase();
    addAdminLog(`إضافة كلمة للفلتر: ${w}`);
    el.badWordInput.value = "";
    renderAdminModal();
  });

  el.createRoomBtn.addEventListener("click", () => openModal("createRoomModal"));
  el.createRoomForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = el.newRoomNameInput.value.trim();
    const topic = el.newRoomTopicInput.value.trim();
    if (!name) return;
    const r = { id: `room_${Date.now()}`, name, topic, online: 1, unread: 0, locked: false, createdAt: Date.now() };
    state.rooms.push(r);
    state.messagesByRoom[r.id] = [];
    if (rtdb.ready) {
      const { ref, set } = rtdb.api;
      set(ref(rtdb.db, `rooms/${r.id}`), stripUndefined({ id: r.id, name: r.name, topic: r.topic, locked: false, createdAt: r.createdAt })).catch(() => {});
    }
    addAdminLog(`إنشاء غرفة ${r.name}`);
    el.createRoomForm.reset();
    closeModal("createRoomModal");
    switchRoom(r);
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });
  el.chatAvatarCardModal?.addEventListener("click", (e) => {
    if (e.target === el.chatAvatarCardModal) closeModal("chatAvatarCardModal");
  });

  window.addEventListener("beforeunload", () => {
    if (state.isLoggedIn) {
      saveSessionState();
      removePresenceFromFirebase();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      if (state.isLoggedIn) saveSessionState();
    } else if (document.visibilityState === "visible") {
      checkSessionTimeoutOnReturn();
    }
  });

  window.addEventListener("focus", () => {
    checkSessionTimeoutOnReturn();
  });

  let lastActivityWrite = 0;
  const touchSessionActivity = () => {
    if (!state.isLoggedIn) return;
    const now = Date.now();
    if (now - lastActivityWrite > 15000) {
      lastActivityWrite = now;
      saveSessionState();
    }
  };
  document.addEventListener("pointerdown", touchSessionActivity, { passive: true });
  document.addEventListener("keydown", touchSessionActivity, { passive: true });
  setInterval(() => {
    if (state.isLoggedIn && document.visibilityState === "visible") {
      saveSessionState();
    }
  }, 20000);

  setInterval(() => {
    const now = Date.now();
    if (state.isLoggedIn && state.currentUser.muted && state.currentUser.mutedUntil > 0 && now >= state.currentUser.mutedUntil) {
      state.currentUser.muted = false;
      state.currentUser.mutedUntil = 0;
      state.currentUser.muteLabel = "";
      syncPresenceToFirebase();
      saveSessionState();
      renderMembers();
      showToast("🔊 انتهت مدة الكتم، يمكنك التحدث الآن");
    }
    const adminOpen = !document.getElementById("adminModal")?.classList.contains("hidden");
    if (adminOpen && state.activeAdminSec === "actions") {
      renderAdminActiveKicks();
      renderAdminActiveMutes();
    }
  }, 5000);
}

function insertInlineMentionReply(msg) {
  if (!msg?.name || !el.messageInput) return;
  const tag = String(msg.name).trim();
  const current = el.messageInput.value || "";
  if (!current.includes(tag)) {
    const trimmedStart = current.replace(/^\s+/, "");
    el.messageInput.value = trimmedStart ? `${tag} ${trimmedStart}` : `${tag} `;
  }
  state.activeMentionTarget = {
    uid: msg.uid || "",
    name: tag,
    color: msg.color || "#0284c7",
    rank: msg.rank || "member"
  };
  el.messageInput.focus();
  const len = el.messageInput.value.length;
  try { el.messageInput.setSelectionRange(len, len); } catch { /* ignore */ }
}

function setReply(msg) {
  state.replyTo = { name: msg.name, text: (msg.text || "وسائط").slice(0, 60) };
  el.replySender.textContent = state.replyTo.name;
  el.replySnippet.textContent = state.replyTo.text;
  el.replyPreview.classList.remove("hidden");
  el.messageInput.focus();
}

function clearReply() {
  state.replyTo = null;
  el.replyPreview.classList.add("hidden");
}

function toggleSidebar(open) {
  el.sidebar.classList.toggle("open", open);
  el.sidebarBackdrop.classList.toggle("visible", open);
}

let topModalZIndex = 110;
function openModal(id) {
  const node = document.getElementById(id);
  if (!node) return;
  node.classList.remove("hidden");
  topModalZIndex = Math.min(220, topModalZIndex + 1);
  node.style.zIndex = String(topModalZIndex);
}
function closeModal(id) {
  if (id === "dmWindowModal") setDmTypingStatus(false);
  const node = document.getElementById(id);
  if (!node) return;
  node.classList.add("hidden");
  node.style.zIndex = "";
  const anyOpen = document.querySelector(".modal-overlay:not(.hidden), .admin-fullpage-overlay:not(.hidden)");
  if (!anyOpen) topModalZIndex = 110;
}
function formatNow() {
  return new Intl.DateTimeFormat("ar-SA", { hour: "2-digit", minute: "2-digit" }).format(new Date());
}

function showToast(msg) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = msg;
  el.toastContainer.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

/* استعادة بصمة/حظر IndexedDB عند بدء التشغيل */
idbGet("nabd_strict_ban").then((raw) => {
  if (raw && !readLocalBanLock()) {
    try { saveLocalBanLock(JSON.parse(raw)); } catch { /* ignore */ }
  }
  checkIfCurrentUserBanned();
});

populateGuestAgeSelect();
bindEvents();
renderPickers();
rebuildMembersList();
renderRooms();
renderMembers();
renderMessages();
syncUserCard();
syncComposerFormatUI();
updateConnectionLabels();
checkIfCurrentUserBanned();
resolveRealIp();
initFirebaseRealtime();
restoreSessionIfValid();
