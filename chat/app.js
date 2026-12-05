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
  owner: { label: "أونر", groupTitle: "Owner • الأونر", emblem: "👑", iconLeft: "👑", level: 8, verified: true },
  super_admin: { label: "سوبر إدارة", groupTitle: "Super Admin • سوبر إدارة", emblem: "⚡", iconLeft: "⚡", level: 7, verified: true },
  admin: { label: "أدمن", groupTitle: "Admin • الإدارة", emblem: "🛡️", iconLeft: "🛡️", level: 6, verified: true },
  moderator: { label: "مشرف", groupTitle: "Moderator • المشرفين", emblem: "🔰", iconLeft: "🔰", level: 5, verified: true },
  host: { label: "هوست", groupTitle: "Host • الهوست", emblem: "🎙️", iconLeft: "🎙️", level: 4, verified: true },
  plus: { label: "تاج", groupTitle: "تاج 👑 • VIP", emblem: "👑", iconLeft: "👑", level: 3, verified: true },
  verified: { label: "نجمة", groupTitle: "نجمة ⭐ • الموثقين", emblem: "⭐", iconLeft: "⭐", level: 2, verified: true },
  member: { label: "عضو عادي", groupTitle: "Members • الأعضاء", emblem: "👤", iconLeft: "•", level: 1, verified: false }
};

/* إطارات فخمة واقعية (معدنية وكريستال ومجوهرات وأجنحة فيكتور — بدون إيموجيات كرتونية) */
const AVATAR_FRAMES = [
  { id: "none", label: "بدون إطار", mark: "○" },
  { id: "gold-crown", label: "التاج الذهبي", mark: "♛" },
  { id: "obsidian-wings", label: "أجنحة السبج", mark: "⚜" },
  { id: "diamond-bezel", label: "الألماس البلاتيني", mark: "❖" },
  { id: "crimson-royale", label: "القرمزي الملكي", mark: "🔱" },
  { id: "sapphire-orbit", label: "مدار الياقوت", mark: "◈" },
  { id: "emerald-cut", label: "الزمرد المصقول", mark: "✦" },
  { id: "rose-pearl", label: "الذهب الوردي", mark: "✿" },
  { id: "titanium-gold", label: "تيتانيوم وذهب", mark: "⚙" },
  { id: "platinum-halo", label: "هالة البلاتين", mark: "✧" },
  { id: "solar-filigree", label: "الغار الذهبي", mark: "✺" },
  { id: "ruby-velvet", label: "الياقوت المخملي", mark: "◆" },
  { id: "imperial-crest", label: "الأجنحة الملكية", mark: "♔" }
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
    crest: "☠️ 🔱 👑",
    alert: "⚡ حضور مالك الموقع زوزو العرب ⚡",
    defaultSub: "ترتجف الغرف لهيبة الحضور.. أهلاً بصاحب الموقع"
  },
  thunder: {
    crest: "⚡ 💠 👑",
    alert: "🌩️ برق السماء — دخول مالك زوزو العرب 🌩️",
    defaultSub: "تضاء الغرف بنور الصاعقة الملكية لصاحب الموقع"
  },
  dragon: {
    crest: "🐉 🔥 🔱",
    alert: "🐉 زئير التنين الأسود — مالك الموقع حضر 🐉",
    defaultSub: "انحنت التيجان احتراماً لحضور مالك زوزو العرب"
  },
  sultan: {
    crest: "👑 ✨ 🕌",
    alert: "👑 موكب السلطان — مالك زوزو العرب 👑",
    defaultSub: "بأمر السلطان.. أرقى تحية لحضور مالك الموقع"
  },
  inferno: {
    crest: "🔥 ⚔️ 👑",
    alert: "🔥 جحيم الفخامة — دخول المالك الأعلى 🔥",
    defaultSub: "تشتعل الشاشات ترحيباً بعودة مالك الموقع"
  },
  frost: {
    crest: "❄️ 💎 🔱",
    alert: "❄️ صقيع الملوك — دخول مالك زوزو العرب ❄️",
    defaultSub: "هدوء وفخامة.. حضور حصري لصاحب زوزو العرب"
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
  editRanks: "تعديل رتب الأعضاء",
  mute: "كتم وفك كتم الأعضاء",
  kick: "طرد الأعضاء",
  ban: "حجب صارم (IP + جهاز + اسم)",
  rooms: "إدارة وقفل الغرف",
  grantNickPerks: "منح مميزات النك والإطارات"
};

const DEFAULT_ROOMS = [
  { id: "general", name: "المجلس العام", topic: "أهلاً بكم في شات زوزو العرب — غرف دردشة عربية", online: 1, unread: 0, locked: false },
  { id: "tech", name: "سوالف وضحك", topic: "تعارف ولمة عربية حلوة في زوزو العرب", online: 0, unread: 0, locked: false },
  { id: "gaming", name: "التحدي والألعاب", topic: "نرد، مسابقات، وسوالف حماسية", online: 0, unread: 0, locked: false },
  { id: "design", name: "إبداع وخواطر", topic: "خواطر مسائية وشعر وذوق عربي", online: 0, unread: 0, locked: false },
  { id: "lounge", name: "استراحة القهوة", topic: "قهوة وسمر وهدوء", online: 0, unread: 0, locked: false }
];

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

const SESSION_UID = getSessionUid();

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
  adminLogs: ["تم تشغيل شات زوزو العرب وربط Firebase Realtime Database المباشر"],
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
      label: "مالك الموقع (رتبة واحدة ثابتة ومحصّنة)",
      immutable: true,
      locked: true,
      perms: { announce: true, editRanks: true, mute: true, kick: true, ban: true, rooms: true, grantNickPerks: true }
    },
    super_admin: {
      label: "سوبر إدارة (ثابت ومحصّن)",
      immutable: true,
      locked: true,
      perms: { announce: true, editRanks: true, mute: true, kick: true, ban: true, rooms: true, grantNickPerks: true }
    },
    owner: {
      label: "أونر (Owner)",
      immutable: false,
      locked: false,
      perms: { announce: true, editRanks: true, mute: true, kick: true, ban: true, rooms: true, grantNickPerks: true }
    },
    admin: {
      label: "أدمن (Admin)",
      immutable: false,
      locked: false,
      perms: { announce: true, editRanks: true, mute: true, kick: true, ban: true, rooms: true, grantNickPerks: false }
    },
    moderator: {
      label: "مشرف (Moderator)",
      immutable: false,
      locked: false,
      perms: { announce: false, editRanks: false, mute: true, kick: true, ban: false, rooms: false, grantNickPerks: false }
    }
  },
  nickDraft: { nickBg: "", movingNick: "", nickGif: "", avatarAnim: "none" },
  registeredAccounts: [
    { name: "🔱 مالك الموقع", email: "owner@nabd.chat", pass: "owner2026", rank: "site_owner", gender: "ذكر" },
    { name: "『ksa』 سهم آلقلوب", email: "admin@nabd.chat", pass: "123456", rank: "super_admin", gender: "ذكر" }
  ],
  currentUser: {
    uid: SESSION_UID,
    deviceFp: DEVICE_FP,
    ip: DEVICE_IP,
    name: "『ksa』 سهم آلقلوب",
    bio: "أنا أتنفس قوة لا عليكم بأحزاني",
    avatarUrl: "",
    color: "#0284c7",
    msgColor: "#0f172a",
    msgBgColor: "",
    msgBold: false,
    msgItalic: false,
    ringColor: "#0ea5e9",
    nickBg: "nick-bg-obsidian-gold",
    movingNick: "moving-nick-gold-foil",
    nickGif: "",
    rank: "super_admin",
    isRegistered: true,
    nickPerksGranted: true,
    blueVerified: true,
    avatarAnim: "gold-crown",
    font: "'Cairo', sans-serif",
    xp: 1240,
    level: 12,
    muted: false,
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
  messagesByRoom: {
    general: [],
    tech: [],
    gaming: [],
    design: [],
    lounge: []
  }
};

const rtdb = {
  ready: false,
  connected: false,
  db: null,
  api: null,
  roomSubs: new Set(),
  initialRoomLoaded: new Set(),
  initialDmLoaded: false,
  initialPromosLoaded: false,
  initialNotifyLoaded: false,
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
  loginError: document.getElementById("loginError"),
  forgotPassBtn: document.getElementById("forgotPassBtn"),
  guestForm: document.getElementById("guestForm"),
  guestNameInput: document.getElementById("guestNameInput"),
  guestGenderSelect: document.getElementById("guestGenderSelect"),
  guestYearSelect: document.getElementById("guestYearSelect"),
  guestMonthSelect: document.getElementById("guestMonthSelect"),
  guestDaySelect: document.getElementById("guestDaySelect"),
  guestError: document.getElementById("guestError"),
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
  chatImageInput: document.getElementById("chatImageInput"),
  chatVideoInput: document.getElementById("chatVideoInput"),

  bottomMembersBtn: document.getElementById("bottomMembersBtn"),
  bottomRoomsBtn: document.getElementById("bottomRoomsBtn"),
  bottomFormatBtn: document.getElementById("bottomFormatBtn"),
  radioToggleBtn: document.getElementById("radioToggleBtn"),
  radioPlayIcon: document.getElementById("radioPlayIcon"),

  colorModeTabText: document.getElementById("colorModeTabText"),
  colorModeTabBg: document.getElementById("colorModeTabBg"),
  colorPaletteGrid: document.getElementById("colorPaletteGrid"),
  quickFontSelect: document.getElementById("quickFontSelect"),
  quickResetColorBtn: document.getElementById("quickResetColorBtn"),
  quickBoldBtn: document.getElementById("quickBoldBtn"),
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

  dmPeerAvatar: document.getElementById("dmPeerAvatar"),
  dmPeerName: document.getElementById("dmPeerName"),
  dmMessagesViewport: document.getElementById("dmMessagesViewport"),
  dmMessageForm: document.getElementById("dmMessageForm"),
  dmVoiceBtn: document.getElementById("dmVoiceBtn"),
  dmMessageInput: document.getElementById("dmMessageInput"),

  settingsForm: document.getElementById("settingsForm"),
  settingsAvatarPreview: document.getElementById("settingsAvatarPreview"),
  uploadAvatarBtn: document.getElementById("uploadAvatarBtn"),
  removeAvatarBtn: document.getElementById("removeAvatarBtn"),
  avatarFileInput: document.getElementById("avatarFileInput"),
  presetAvatarsRow: document.getElementById("presetAvatarsRow"),
  openNickStudioFromSettingsBtn: document.getElementById("openNickStudioFromSettingsBtn"),
  displayNameInput: document.getElementById("displayNameInput"),
  bioInput: document.getElementById("bioInput"),
  nameColorInput: document.getElementById("nameColorInput"),
  ringColorInput: document.getElementById("ringColorInput"),
  avatarAnimSelect: document.getElementById("avatarAnimSelect"),
  ownerEntranceSettingsBox: document.getElementById("ownerEntranceSettingsBox"),
  ownerEntranceThemeSelect: document.getElementById("ownerEntranceThemeSelect"),
  ownerEntranceEnabledToggle: document.getElementById("ownerEntranceEnabledToggle"),
  ownerEntranceMessageInput: document.getElementById("ownerEntranceMessageInput"),

  adminStatsGrid: document.getElementById("adminStatsGrid"),
  maintenanceModeToggle: document.getElementById("maintenanceModeToggle"),
  maintenanceMessageInput: document.getElementById("maintenanceMessageInput"),
  saveMaintenanceBtn: document.getElementById("saveMaintenanceBtn"),
  adminMembersList: document.getElementById("adminMembersList"),
  adminPermissionsList: document.getElementById("adminPermissionsList"),
  adminRoomsList: document.getElementById("adminRoomsList"),
  bannedIpsList: document.getElementById("bannedIpsList"),
  bannedNamesList: document.getElementById("bannedNamesList"),
  manualIpBanForm: document.getElementById("manualIpBanForm"),
  manualIpInput: document.getElementById("manualIpInput"),
  manualNameBanForm: document.getElementById("manualNameBanForm"),
  manualNameBanInput: document.getElementById("manualNameBanInput"),
  allowGuestsToggle: document.getElementById("allowGuestsToggle"),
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

function isProtectedRank(target) {
  return target?.rank === "site_owner" || target?.rank === "super_admin";
}

function canUseFramePerks(userObj = state.currentUser) {
  const lvl = RANKS[userObj?.rank]?.level || 1;
  return lvl >= 2 || Boolean(userObj?.nickPerksGranted);
}

function canUseNickPerks(userObj = state.currentUser) {
  return Boolean(userObj?.isRegistered || userObj?.nickPerksGranted || isTopAdmin(userObj));
}

function hasPerm(permKey) {
  const rank = state.currentUser.rank;
  if (rank === "site_owner" || rank === "super_admin") return true;
  const rp = state.rolePermissions[rank];
  return Boolean(rp?.perms?.[permKey]);
}

function canModerate() {
  return ["site_owner", "owner", "super_admin", "admin", "moderator"].includes(state.currentUser.rank);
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
  const showAdmin = isTopAdmin(state.currentUser);
  const showOwnerOnly = isSiteOwner(state.currentUser);
  el.openAdminPanelBtn?.classList.toggle("hidden", !showAdmin);
  el.menuOpenAdminBtn?.classList.toggle("hidden", !showAdmin);
  el.menuOwnerEntranceBtn?.classList.toggle("hidden", !showOwnerOnly);
  el.ownerEntranceSettingsBox?.classList.toggle("hidden", !showOwnerOnly);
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
  const realCount = Math.max(
    state.remoteOnlineUsers.length + (state.isLoggedIn && !state.remoteOnlineUsers.some((u) => u.uid === state.currentUser.uid) ? 1 : 0),
    state.isLoggedIn ? 1 : state.remoteOnlineUsers.length || 1
  );
  if (el.landingOnlineCount) el.landingOnlineCount.textContent = String(realCount);
  if (el.globalUsersCount) el.globalUsersCount.textContent = String(realCount);
  if (el.connectionStatusText) {
    el.connectionStatusText.classList.toggle("offline", !rtdb.connected);
    const label = rtdb.connected ? "متصل أونلاين" : "جاري الاتصال";
    el.connectionStatusText.textContent = `${label} • ${realCount} متصل`;
  }
  const activeRoom = state.rooms.find((r) => r.id === state.activeRoomId);
  if (activeRoom && el.roomOnlineCount) {
    const roomUsersCount = Math.max(
      state.remoteOnlineUsers.filter((u) => u.activeRoomId === activeRoom.id).length + (state.isLoggedIn ? 1 : 0),
      activeRoom.online || 1
    );
    el.roomOnlineCount.textContent = String(roomUsersCount);
  }
}

function rebuildMembersList() {
  state.members = state.remoteOnlineUsers.filter((u) => u && u.uid && u.uid !== state.currentUser.uid);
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
    listenAccounts();
    listenEntrances();
    listenAnnouncements();
    listenGlobalNotifications();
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
    deviceFp: u.deviceFp,
    ip: u.ip,
    name: u.name,
    bio: u.bio || "",
    avatarUrl: (u.avatarUrl || "").length < 180000 ? u.avatarUrl : "",
    color: u.color,
    msgColor: u.msgColor,
    msgBgColor: u.msgBgColor || "",
    msgBold: Boolean(u.msgBold),
    msgItalic: Boolean(u.msgItalic),
    ringColor: u.ringColor,
    nickBg: u.nickBg || "",
    movingNick: u.movingNick || "",
    nickGif: u.nickGif || "",
    rank: u.rank,
    isRegistered: Boolean(u.isRegistered),
    nickPerksGranted: Boolean(u.nickPerksGranted),
    blueVerified: Boolean(u.blueVerified),
    avatarAnim: u.avatarAnim || "none",
    font: u.font || "'Cairo', sans-serif",
    xp: u.xp || 0,
    level: u.level || 1,
    muted: Boolean(u.muted),
    busy: Boolean(u.busy),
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

function listenOnlineUsers() {
  if (!rtdb.ready) return;
  const { ref, onValue } = rtdb.api;
  onValue(ref(rtdb.db, "onlineUsers"), (snap) => {
    const val = snap.val() || {};
    const list = Object.values(val).filter((u) => u && u.uid && !u.kicked);

    const myRemote = val[state.currentUser.uid];
    if (myRemote && state.isLoggedIn) {
      if (myRemote.kicked) {
        removePresenceFromFirebase();
        logoutToLanding();
        showToast("🥾 تم طردك من الشات من قِبل الإدارة");
        return;
      }
      if (!isProtectedRank(state.currentUser)) {
        let changed = false;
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
        if (typeof myRemote.muted === "boolean" && myRemote.muted !== state.currentUser.muted) {
          state.currentUser.muted = myRemote.muted;
          showToast(myRemote.muted ? "🔇 تم كتمك من قِبل الإدارة" : "🔊 تم فك الكتم عنك");
          changed = true;
        }
        if (changed) syncUserCard();
      }
    }

    state.remoteOnlineUsers = list;
    for (const room of state.rooms) {
      room.online = Math.max(list.filter((u) => u.activeRoomId === room.id).length, room.id === "general" ? 1 : 0);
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

    if (rtdb.initialRoomLoaded.has(roomId) && roomId !== state.activeRoomId && list.length > prevLen) {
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

  el.liveAnnounceSender.textContent = payload.senderName || "الإدارة";
  el.liveAnnounceText.textContent = payload.text;

  if (el.liveAnnounceBar) {
    el.liveAnnounceBar.style.animation = "none";
    void el.liveAnnounceBar.offsetWidth;
    el.liveAnnounceBar.style.animation = "announceCountdown 8s linear forwards";
  }

  el.liveAnnouncementOverlay.classList.remove("hidden", "fading");
  rtdb.announceTimer = setTimeout(() => {
    el.liveAnnouncementOverlay.classList.add("fading");
    setTimeout(() => {
      el.liveAnnouncementOverlay.classList.add("hidden");
      el.liveAnnouncementOverlay.classList.remove("fading");
    }, 450);
  }, 8000);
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

function showSiteOwnerEntranceBanner(payload) {
  if (!payload || !el.siteOwnerEntranceOverlay) return;
  const themeKey = payload.theme && OWNER_ENTRANCE_THEMES[payload.theme] ? payload.theme : "abyss";
  const themeCfg = OWNER_ENTRANCE_THEMES[themeKey];

  clearTimeout(rtdb.entranceTimer);
  if (el.ownerEntranceCard) {
    el.ownerEntranceCard.className = `owner-entrance-card theme-${themeKey}`;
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

function triggerSiteOwnerEntrance(roomId) {
  if (state.currentUser.rank !== "site_owner") return;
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
    const { ref, set, push } = rtdb.api;
    set(ref(rtdb.db, `entrances/${roomId}`), stripUndefined(payload)).catch(() => {});
    const nRef = push(ref(rtdb.db, "globalNotifications"));
    set(nRef, stripUndefined({
      id: nRef.key,
      type: "owner",
      title: `🔱 دخول مالك الموقع: ${u.name}`,
      body: payload.customMessage,
      time: formatNow(),
      createdAt: payload.ts
    })).catch(() => {});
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
    state.bannedIps = val.ips ? Object.values(val.ips) : [];
    state.bannedNames = val.names ? Object.values(val.names) : [];
    state.bannedDevices = val.devices ? Object.values(val.devices) : [];

    const stillBannedRemote =
      state.bannedDevices.some((b) => b.deviceFp === state.currentUser.deviceFp) ||
      state.bannedIps.some((b) => b.ip === state.currentUser.ip) ||
      state.bannedNames.some((b) => b.name.toLowerCase() === state.currentUser.name.trim().toLowerCase());

    if (!stillBannedRemote && readLocalBanLock()) {
      clearLocalBanLock();
    }

    checkIfCurrentUserBanned();
    if (!document.getElementById("adminModal").classList.contains("hidden")) renderAdminModal();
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
      if (el.maintenanceMessageInput) el.maintenanceMessageInput.value = state.maintenanceMessage;
      applyMaintenanceGate();
    }
    if (Array.isArray(val.badWords)) {
      state.badWords = val.badWords;
    }
    if (val.ownerEntranceConfig) {
      state.ownerEntranceConfig = { ...state.ownerEntranceConfig, ...val.ownerEntranceConfig };
    }
    if (val.rolePermissions) {
      for (const [k, cfg] of Object.entries(val.rolePermissions)) {
        if (k !== "site_owner" && k !== "super_admin" && state.rolePermissions[k]) {
          state.rolePermissions[k].locked = Boolean(cfg.locked);
          if (cfg.perms) state.rolePermissions[k].perms = { ...state.rolePermissions[k].perms, ...cfg.perms };
        }
      }
    }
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
    rolePermissions: {
      owner: state.rolePermissions.owner,
      admin: state.rolePermissions.admin,
      moderator: state.rolePermissions.moderator
    }
  })).catch(() => {});
}

function listenAccounts() {
  if (!rtdb.ready) return;
  const { ref, onValue } = rtdb.api;
  onValue(ref(rtdb.db, "accounts"), (snap) => {
    const val = snap.val() || {};
    const remote = Object.values(val);
    const merged = [
      { name: "🔱 مالك الموقع", email: "owner@nabd.chat", pass: "owner2026", rank: "site_owner", gender: "ذكر" },
      { name: "『ksa』 سهم آلقلوب", email: "admin@nabd.chat", pass: "123456", rank: "super_admin", gender: "ذكر" }
    ];
    for (const acc of remote) {
      if (acc && acc.name && acc.rank !== "site_owner" && !merged.some((x) => x.name === acc.name)) {
        merged.push(acc);
      }
    }
    state.registeredAccounts = merged;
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
   الحظر الصارم + بناء النص مع سمايلات الشات المتحركة
   ===================================================================== */
function checkIfCurrentUserBanned() {
  if (isProtectedRank(state.currentUser)) {
    el.banLockOverlay.classList.add("hidden");
    return false;
  }

  const localLock = readLocalBanLock();
  const deviceMatch = state.bannedDevices.find((b) => b.deviceFp === state.currentUser.deviceFp);
  const ipMatch = state.bannedIps.find((b) => b.ip === state.currentUser.ip);
  const nameMatch = state.bannedNames.find(
    (b) => b.name.toLowerCase() === state.currentUser.name.trim().toLowerCase()
  );

  const activeBan = deviceMatch || ipMatch || nameMatch || localLock;
  if (activeBan) {
    saveLocalBanLock({
      target: activeBan.ip || activeBan.name || activeBan.deviceFp || state.currentUser.ip,
      reason: deviceMatch || ipMatch
        ? "تم تطبيق حجب صارم على جهازك وعنوان IP الخاص بك ولا يمكنك العودة للموقع."
        : "هذا الاسم أو الجهاز محظور بشكل نهائي من الإدارة."
    });
    el.banLockTitle.textContent = "تم حجب وصولك نهائياً من الموقع";
    el.banLockReason.textContent = activeBan.reason || "تم إخراجك ومنع دخولك نهائياً من قِبل الإدارة.";
    el.banLockTarget.textContent = activeBan.ip || activeBan.name || activeBan.target || state.currentUser.ip;
    el.banLockOverlay.classList.remove("hidden");
    el.landingScreen.classList.add("hidden");
    el.appShell.classList.add("hidden");
    state.isLoggedIn = false;
    removePresenceFromFirebase();
    return true;
  }

  el.banLockOverlay.classList.add("hidden");
  return false;
}

function renderTextWithSmileys(container, text) {
  container.textContent = "";
  const str = String(text || "");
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
      container.appendChild(document.createTextNode(part));
    }
  }
}

function populateBirthdateSelects() {
  el.guestDaySelect.innerHTML = `<option value="">اليوم</option>`;
  for (let d = 1; d <= 31; d++) {
    const o = document.createElement("option");
    o.value = String(d);
    o.textContent = String(d);
    el.guestDaySelect.appendChild(o);
  }
  const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  el.guestMonthSelect.innerHTML = `<option value="">الشهر</option>`;
  months.forEach((m, idx) => {
    const o = document.createElement("option");
    o.value = String(idx + 1);
    o.textContent = m;
    el.guestMonthSelect.appendChild(o);
  });
  el.guestYearSelect.innerHTML = `<option value="">السنة</option>`;
  for (let y = 2008; y >= 1965; y--) {
    const o = document.createElement("option");
    o.value = String(y);
    o.textContent = String(y);
    el.guestYearSelect.appendChild(o);
  }
}

function enterChatAsUser(profileUpdates) {
  Object.assign(state.currentUser, profileUpdates);
  state.isLoggedIn = true;
  if (checkIfCurrentUserBanned()) return;
  if (applyMaintenanceGate()) return;

  el.landingScreen.classList.add("hidden");
  el.appShell.classList.remove("hidden");
  syncUserCard();
  syncComposerFormatUI();
  updateAdminVisibility();
  rebuildMembersList();
  renderRooms();
  renderMembers();
  renderMessages();
  updateDmBadge();
  updateNotifyBadges();
  syncPresenceToFirebase();
  listenUserPromotions();
  updateConnectionLabels();

  pushRoomMessage(state.activeRoomId, {
    kind: "join",
    uid: state.currentUser.uid,
    name: state.currentUser.name,
    rank: state.currentUser.rank,
    avatarUrl: state.currentUser.avatarUrl,
    color: state.currentUser.color,
    nickBg: state.currentUser.nickBg,
    movingNick: state.currentUser.movingNick,
    nickGif: state.currentUser.nickGif,
    avatarAnim: state.currentUser.avatarAnim,
    text: `انضم إلى غرفة ${state.rooms.find((r) => r.id === state.activeRoomId)?.name || "زوزو العرب"}`
  });

  if (state.currentUser.rank === "site_owner") {
    triggerSiteOwnerEntrance(state.activeRoomId);
  }
}

function logoutToLanding() {
  state.isLoggedIn = false;
  removePresenceFromFirebase();
  el.headerAvatarMenu.classList.add("hidden");
  el.maintenanceOverlay?.classList.add("hidden");
  el.appShell.classList.add("hidden");
  closeModal("adminModal");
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
  updateConnectionLabels();
  renderRooms();
  renderMessages();
  toggleSidebar(false);
  if (state.isLoggedIn && state.currentUser.rank === "site_owner") {
    triggerSiteOwnerEntrance(room.id);
  }
}

function renderMembers() {
  const term = el.memberSearchInput.value.trim().toLowerCase();
  const seen = new Set();
  const all = [state.currentUser, ...state.members].filter((m) => {
    if (!m || !m.uid || seen.has(m.uid)) return false;
    seen.add(m.uid);
    return (
      m.name.toLowerCase().includes(term) ||
      (m.bio || "").toLowerCase().includes(term) ||
      (RANKS[m.rank]?.label || "").includes(term)
    );
  });

  el.membersGroupedContainer.textContent = "";

  const rankOrder = ["site_owner", "owner", "super_admin", "admin", "moderator", "host", "plus", "verified", "member"];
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
      bioLine.textContent = m.muted ? "🔇 مكتوم مؤقتاً" : `🟢 ${m.bio || rInfo.label}`;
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
   ملف الشخصي + بطاقة إجراءات العضو
   ===================================================================== */
function openUserProfileModal(member) {
  const target = isMe(member.uid) ? state.currentUser : member;
  el.profileModalAvatar.className = `avatar avatar-xl ${getAvatarAnimClass(target)}`.trim();
  fillAvatarElement(el.profileModalAvatar, target);

  el.profileModalNameWrap.textContent = "";
  el.profileModalNameWrap.appendChild(createStyledNameElement(target, "strong"));
  if (target.blueVerified || RANKS[target.rank]?.verified) {
    const tick = document.createElement("span");
    tick.className = "blue-verified-badge";
    el.profileModalNameWrap.appendChild(tick);
  }

  el.profileModalRank.className = `rank-badge rank-${target.rank || "member"}`;
  el.profileModalRank.textContent = RANKS[target.rank]?.label || "عضو";
  el.profileModalStatus.textContent = target.muted
    ? "🔇 مكتوم"
    : (target.isRegistered ? "عضو مسجل ✓" : (target.nickPerksGranted ? "زائر ممنوح ✨" : "زائر"));
  el.profileModalBio.textContent = target.bio || "لا توجد نبذة شخصية بعد.";

  el.profileModalStats.textContent = "";
  const stats = [
    { label: "الرتبة", value: RANKS[target.rank]?.label || "عضو" },
    { label: "التفاعل", value: `المستوى ${target.level || 1} • ${target.xp || 0} XP` },
    { label: "الحالة", value: target.busy ? "مشغول 🔴" : "متصل أونلاين 🟢" },
    { label: "الإطار", value: canUseFramePerks(target) ? "مفتوح (نجمة/تاج+) ✨" : "للرتب المرقّاة ⭐" }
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
    const nickBtn = document.createElement("button");
    nickBtn.type = "button";
    nickBtn.className = "action-popup-btn grant";
    nickBtn.textContent = "✨ تخصيص النك والإطار";
    nickBtn.addEventListener("click", () => {
      closeModal("userProfileModal");
      openNickStudio();
    });
    el.profileModalActions.append(editBtn, nickBtn);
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

    if (isTopAdmin(state.currentUser) || hasPerm("mute") || hasPerm("kick") || hasPerm("ban") || hasPerm("grantNickPerks")) {
      const manageBtn = document.createElement("button");
      manageBtn.type = "button";
      manageBtn.className = "action-popup-btn grant";
      manageBtn.textContent = "🛡️ إجراءات الإدارة والمنح والترقية";
      manageBtn.addEventListener("click", () => {
        closeModal("userProfileModal");
        openMemberActionPopup(target);
      });
      el.profileModalActions.appendChild(manageBtn);
    }
  }

  openModal("userProfileModal");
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

  el.actionTargetRankBadge.className = `rank-badge rank-${target.rank || "member"}`;
  el.actionTargetRankBadge.textContent = RANKS[target.rank]?.label || "عضو";
  el.actionTargetStatusTag.textContent = target.isRegistered ? "عضو مسجل" : (target.nickPerksGranted ? "زائر ممنوح ✨" : "زائر");
  el.actionTargetBio.textContent = target.bio || "لا توجد نبذة";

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
    editBtn.textContent = "✏️ تعديل الملف الشخصي والصورة";
    editBtn.addEventListener("click", () => {
      closeModal("memberActionModal");
      openSettingsStudio();
    });
    el.memberActionButtonsGrid.appendChild(editBtn);

    const nickBtn = document.createElement("button");
    nickBtn.type = "button";
    nickBtn.className = "action-popup-btn grant";
    nickBtn.textContent = "✨ تخصيص النك والإطار الفاخر";
    nickBtn.addEventListener("click", () => {
      closeModal("memberActionModal");
      openNickStudio();
    });
    el.memberActionButtonsGrid.appendChild(nickBtn);

    if (isTopAdmin()) {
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

  const targetProtected = isProtectedRank(target);
  el.superAdminProtectedNotice.classList.toggle("hidden", !targetProtected);
  if (targetProtected) {
    el.superAdminProtectedNotice.innerHTML = target.rank === "site_owner"
      ? "🔱 رتبة <strong>مالك الموقع</strong> أعلى رتبة محصّنة — لا يمكن المساس بها أبداً."
      : "🛡️ رتبة <strong>سوبر إدارة</strong> ثابتة ومحمية — لا يمكن كتمه أو طرده أو حجبه.";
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

  if (hasPerm("editRanks") && !targetProtected) {
    const promoteStarBtn = document.createElement("button");
    promoteStarBtn.type = "button";
    promoteStarBtn.className = "action-popup-btn grant";
    promoteStarBtn.textContent = "⭐ ترقية إلى نجمة / تاج 👑";
    promoteStarBtn.addEventListener("click", () => {
      const nextRank = target.rank === "verified" ? "plus" : "verified";
      target.rank = nextRank;
      target.blueVerified = true;
      target.nickPerksGranted = true;
      updateRemoteMemberInFirebase(target.uid, { rank: nextRank, blueVerified: true, nickPerksGranted: true });
      sendPromotionAlert(target, nextRank);
      addAdminLog(`ترقية ${target.name} إلى ${RANKS[nextRank].label}`);
      showToast(`🎉 تمت ترقية ${target.name} إلى ${RANKS[nextRank].label} وإرسال إشعار له!`);
      renderMembers();
      openMemberActionPopup(target);
    });
    el.memberActionButtonsGrid.appendChild(promoteStarBtn);
  }

  if (isTopAdmin(state.currentUser) || hasPerm("grantNickPerks")) {
    const grantBtn = document.createElement("button");
    grantBtn.type = "button";
    grantBtn.className = "action-popup-btn grant";
    grantBtn.textContent = target.nickPerksGranted ? "🎁 سحب مميزات النك والزخارف" : "🎁 منح مميزات النك والإطارات";
    grantBtn.disabled = targetProtected;
    grantBtn.addEventListener("click", () => {
      target.nickPerksGranted = !target.nickPerksGranted;
      updateRemoteMemberInFirebase(target.uid, { nickPerksGranted: target.nickPerksGranted });
      addAdminLog(`${target.nickPerksGranted ? "منح" : "سحب"} مميزات النك لـ ${target.name}`);
      showToast(`${target.nickPerksGranted ? "✅ تم منح" : "تم سحب"} مميزات النك لـ ${target.name}`);
      renderMembers();
      openMemberActionPopup(target);
    });
    el.memberActionButtonsGrid.appendChild(grantBtn);
  }

  if (hasPerm("mute")) {
    const muteBtn = document.createElement("button");
    muteBtn.type = "button";
    muteBtn.className = "action-popup-btn";
    muteBtn.textContent = target.muted ? "🔊 فك الكتم" : "🔇 كتم";
    muteBtn.disabled = targetProtected;
    muteBtn.addEventListener("click", () => {
      target.muted = !target.muted;
      updateRemoteMemberInFirebase(target.uid, { muted: target.muted });
      addAdminLog(`${target.muted ? "كتم" : "فك كتم"} ${target.name}`);
      renderMembers();
      openMemberActionPopup(target);
      showToast(`${target.muted ? "🔇 تم كتم" : "🔊 تم فك كتم"} ${target.name}`);
    });
    el.memberActionButtonsGrid.appendChild(muteBtn);
  }

  if (hasPerm("kick")) {
    const kickBtn = document.createElement("button");
    kickBtn.type = "button";
    kickBtn.className = "action-popup-btn danger";
    kickBtn.textContent = "🥾 طرد";
    kickBtn.disabled = targetProtected;
    kickBtn.addEventListener("click", () => {
      updateRemoteMemberInFirebase(target.uid, { kicked: true });
      state.members = state.members.filter((x) => x.uid !== target.uid);
      addAdminLog(`طرد ${target.name} من الشات`);
      closeModal("memberActionModal");
      renderMembers();
      showToast(`🥾 تم طرد ${target.name}`);
    });
    el.memberActionButtonsGrid.appendChild(kickBtn);
  }

  if (hasPerm("ban")) {
    const banNameBtn = document.createElement("button");
    banNameBtn.type = "button";
    banNameBtn.className = "action-popup-btn danger";
    banNameBtn.textContent = "⛔ حجب الاسم";
    banNameBtn.disabled = targetProtected;
    banNameBtn.addEventListener("click", () => {
      closeModal("memberActionModal");
      strictBanMember(target, { banName: true, banIp: false, banDevice: true });
    });
    el.memberActionButtonsGrid.appendChild(banNameBtn);

    const banIpBtn = document.createElement("button");
    banIpBtn.type = "button";
    banIpBtn.className = "action-popup-btn danger";
    banIpBtn.textContent = "🚫 حجب صارم (IP + جهاز)";
    banIpBtn.disabled = targetProtected;
    banIpBtn.addEventListener("click", () => {
      closeModal("memberActionModal");
      strictBanMember(target, { banName: true, banIp: true, banDevice: true });
    });
    el.memberActionButtonsGrid.appendChild(banIpBtn);
  }

  openModal("memberActionModal");
}

/* =====================================================================
   صندوق الرسائل الخاصة (الوارد / طلبات فقط — بدون مجموعات) + الخاص الفعلي
   ===================================================================== */
function renderDmInboxModal() {
  if (!el.dmInboxList) return;
  el.dmInboxList.textContent = "";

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
    rows.push({
      uid: peerUid,
      peer,
      name: peer.name,
      status: state.members.some((m) => m.uid === peerUid) ? "متصل الآن" : "غير متصل",
      snippet: last.kind === "voice" ? "🎙️ بصمة صوتية" : (last.text || ""),
      count: msgs.length,
      isSystem: false
    });
  }

  if (rows.length <= 1 && state.inboxTab === "incoming") {
    for (const m of state.members) {
      if (rows.some((r) => r.uid === m.uid)) continue;
      rows.push({
        uid: m.uid,
        peer: m,
        name: m.name,
        status: "متصل الآن",
        snippet: "اضغط لبدء محادثة خاصة فورية",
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
      av.textContent = "🤖";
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
  state.activeDmUid = member.uid;
  state.dmUnreadTotal = 0;
  updateDmBadge();
  el.dmPeerAvatar.className = `avatar clickable-avatar ${getAvatarAnimClass(member)}`.trim();
  if (member.systemThread) {
    el.dmPeerAvatar.textContent = "🤖";
    el.dmPeerAvatar.style.background = "#16a34a";
    el.dmPeerAvatar.onclick = null;
  } else {
    fillAvatarElement(el.dmPeerAvatar, member);
    el.dmPeerAvatar.onclick = () => openMemberActionPopup(member);
  }
  el.dmPeerName.textContent = `💬 خاص: ${member.name}`;
  el.dmMessageForm.classList.toggle("hidden", Boolean(member.systemThread));
  renderDmMessages();
  openModal("dmWindowModal");
  toggleSidebar(false);
}

function renderDmMessages() {
  const list = state.dmThreads[state.activeDmUid] || [];
  el.dmMessagesViewport.textContent = "";
  if (!list.length) {
    const empty = document.createElement("p");
    empty.className = "panel-hint";
    empty.style.textAlign = "center";
    empty.textContent = "ابدأ المحادثة الخاصة المباشرة الآن... (يمكنك إرسال نص أو بصمة صوتية 🎙️)";
    el.dmMessagesViewport.appendChild(empty);
    return;
  }
  for (const m of list) {
    const div = document.createElement("div");
    div.className = `dm-msg ${isMe(m.uid) ? "own" : "other"}`;

    if (m.kind === "voice") {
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
    strong.textContent = "🤖 زوزو العرب";
    const p = document.createElement("p");
    p.textContent = "لا توجد إشعارات جديدة حالياً. ستظهر هنا إشعارات الترقية ودخول مالك الموقع.";
    li.append(strong, p);
    el.notificationsList.appendChild(li);
    return;
  }
  for (const n of state.notifications) {
    const li = document.createElement("li");
    li.className = `notify-card-item ${n.type === "promo" ? "promo" : (n.type === "owner" ? "owner" : "")}`;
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
      if (!m || !m.uid || seen.has(m.uid)) return false;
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
    if (e.target.closest("video, .sender-name, .chat-media-img, a")) return;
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
    if (e.button !== 0 || e.target.closest("video, .sender-name, .chat-media-img, a")) return;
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
  const filtered = state.searchTerm
    ? rawList.filter((m) => (m.text || "").toLowerCase().includes(state.searchTerm.toLowerCase()))
    : rawList;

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

  for (const msg of filtered) {
    if (msg.kind === "broadcast") continue;

    if (msg.kind === "join") {
      const row = document.createElement("div");
      row.className = "message-row join-row";
      const liveDot = document.createElement("span");
      liveDot.className = "join-live-dot";
      const nm = createStyledNameElement(msg, "span");
      nm.addEventListener("click", () => {
        openMemberActionPopup(isMe(msg.uid) ? state.currentUser : resolvePeerFromMessage(msg));
      });
      const txt = document.createElement("span");
      txt.textContent = msg.text || "انضم للغرفة";
      row.append(liveDot, nm, txt);
      el.messagesContainer.appendChild(row);
      continue;
    }

    const isOwn = isMe(msg.uid);
    const row = document.createElement("article");
    row.className = "message-row";

    const avatarEl = createStyledAvatar(msg);
    avatarEl.classList.add("clickable-avatar");
    avatarEl.title = isOwn ? "ملفي الشخصي" : "ملفه الشخصي";
    avatarEl.addEventListener("click", (e) => {
      e.stopPropagation();
      openMemberActionPopup(isOwn ? state.currentUser : resolvePeerFromMessage(msg));
    });
    row.appendChild(avatarEl);

    const rInfo = RANKS[msg.rank] || RANKS.member;
    if (rInfo.level >= 2) {
      const rankIco = document.createElement("span");
      rankIco.className = "msg-rank-icon";
      rankIco.title = rInfo.label;
      rankIco.textContent = rInfo.emblem;
      row.appendChild(rankIco);
    }

    const bubble = document.createElement("div");
    bubble.className = `message-bubble ${msg.msgBgColor ? "has-custom-bg" : ""}`.trim();
    if (msg.font) bubble.style.fontFamily = msg.font;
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
    nameEl.addEventListener("click", (e) => {
      e.stopPropagation();
      openMemberActionPopup(isOwn ? state.currentUser : resolvePeerFromMessage(msg));
    });
    line.appendChild(nameEl);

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
      renderTextWithSmileys(p, msg.text);
      if (msg.msgBgColor && (!msg.msgColor || msg.msgColor === "#0f172a")) {
        p.style.color = "#ffffff";
      } else if (msg.msgColor) {
        p.style.color = msg.msgColor;
      }
      if (msg.msgBold) p.style.fontWeight = "900";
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
      renderColorPaletteModal();
      syncComposerFormatUI();
      syncPresenceToFirebase();
    });
    el.colorPaletteGrid.appendChild(tile);
  }
}

function syncComposerFormatUI() {
  const u = state.currentUser;
  if (el.quickFontSelect) el.quickFontSelect.value = u.font || "'Cairo', sans-serif";
  el.quickBoldBtn?.classList.toggle("active", Boolean(u.msgBold));
  el.quickItalicBtn?.classList.toggle("active", Boolean(u.msgItalic));

  el.messageInput.style.fontFamily = u.font;
  el.messageInput.style.fontWeight = u.msgBold ? "800" : "400";
  el.messageInput.style.fontStyle = u.msgItalic ? "italic" : "normal";
}

/* =====================================================================
   مركز إدارة وصيانة الموقع (تفتح كصفحة كاملة للمالك / سوبر إدارة / أونر)
   ===================================================================== */
function renderAdminModal() {
  if (el.maintenanceModeToggle) el.maintenanceModeToggle.checked = state.maintenanceMode;
  if (el.maintenanceMessageInput) el.maintenanceMessageInput.value = state.maintenanceMessage;
  if (el.allowGuestsToggle) el.allowGuestsToggle.checked = state.allowGuests;
  if (el.slowModeToggle) el.slowModeToggle.checked = state.slowMode;
  if (el.blockLinksToggle) el.blockLinksToggle.checked = state.blockLinks;
  if (el.allowPublicMediaToggle) el.allowPublicMediaToggle.checked = state.allowPublicMedia;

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

  el.adminMembersList.textContent = "";
  const seen = new Set();
  const allTargets = [state.currentUser, ...state.members].filter((m) => {
    if (!m || !m.uid || seen.has(m.uid)) return false;
    seen.add(m.uid);
    return true;
  });

  for (const m of allTargets) {
    const isProtected = isProtectedRank(m);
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
    const metaTag = document.createElement("span");
    metaTag.style.fontSize = "0.72rem";
    metaTag.style.color = isProtected ? "#fde68a" : "#94a3b8";
    metaTag.textContent = m.rank === "site_owner"
      ? "🔱 مالك الموقع (رتبة واحدة محصّنة)"
      : (m.rank === "super_admin" ? "🛡️ سوبر إدارة (ثابت ومحصّن)" : `IP: ${m.ip || "—"}`);
    top.append(left, metaTag);

    const controls = document.createElement("div");
    controls.className = "admin-member-controls";

    const rankSel = document.createElement("select");
    rankSel.className = "admin-rank-select";
    rankSel.disabled = isProtected || !hasPerm("editRanks");
    for (const [k, v] of Object.entries(RANKS)) {
      if (k === "site_owner" && m.rank !== "site_owner") continue;
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = `الرتبة: ${v.emblem} ${v.label}`;
      opt.selected = m.rank === k;
      rankSel.appendChild(opt);
    }
    rankSel.addEventListener("change", () => {
      if (isProtected || rankSel.value === "site_owner") return;
      const oldLevel = RANKS[m.rank]?.level || 1;
      const newLevel = RANKS[rankSel.value]?.level || 1;
      m.rank = rankSel.value;
      if (RANKS[m.rank].verified) m.blueVerified = true;
      if (newLevel >= 2) m.nickPerksGranted = true;
      if (isMe(m.uid)) syncPresenceToFirebase();
      else updateRemoteMemberInFirebase(m.uid, { rank: m.rank, blueVerified: m.blueVerified, nickPerksGranted: m.nickPerksGranted });

      if (newLevel > oldLevel) {
        sendPromotionAlert(m, m.rank);
      }

      addAdminLog(`تعديل رتبة ${m.name} إلى ${RANKS[m.rank].label}`);
      syncUserCard();
      renderMembers();
      renderMessages();
      renderAdminModal();
      showToast(`🎉 تم تعديل رتبة ${m.name} إلى ${RANKS[m.rank].label}`);
    });
    controls.appendChild(rankSel);

    if (isTopAdmin(state.currentUser) || hasPerm("grantNickPerks")) {
      const grantBtn = document.createElement("button");
      grantBtn.type = "button";
      grantBtn.className = "mini-action-btn gold";
      grantBtn.textContent = m.nickPerksGranted ? "مميزات النك ✓" : "+ منح مميزات النك";
      grantBtn.disabled = isProtected;
      grantBtn.addEventListener("click", () => {
        m.nickPerksGranted = !m.nickPerksGranted;
        if (!isMe(m.uid)) updateRemoteMemberInFirebase(m.uid, { nickPerksGranted: m.nickPerksGranted });
        addAdminLog(`${m.nickPerksGranted ? "منح" : "سحب"} مميزات النك لـ ${m.name}`);
        renderMembers();
        renderAdminModal();
      });
      controls.appendChild(grantBtn);
    }

    const xpBtn = document.createElement("button");
    xpBtn.type = "button";
    xpBtn.className = "mini-action-btn gold";
    xpBtn.textContent = "+100 XP";
    xpBtn.addEventListener("click", () => {
      m.xp = (m.xp || 0) + 100;
      m.level = Math.floor(m.xp / 100) + 1;
      if (isMe(m.uid)) syncUserCard();
      if (isMe(m.uid)) syncPresenceToFirebase();
      else updateRemoteMemberInFirebase(m.uid, { xp: m.xp, level: m.level });
      addAdminLog(`إهداء +100 نقطة خبرة لـ ${m.name}`);
      showToast(`⭐ تم منح ${m.name} +100 XP`);
      renderAdminModal();
    });
    controls.appendChild(xpBtn);

    const verifyBtn = document.createElement("button");
    verifyBtn.type = "button";
    verifyBtn.className = "mini-action-btn";
    verifyBtn.textContent = m.blueVerified ? "إلغاء الأزرق" : "توثيق ✓";
    verifyBtn.disabled = isProtected;
    verifyBtn.addEventListener("click", () => {
      m.blueVerified = !m.blueVerified;
      if (isMe(m.uid)) syncPresenceToFirebase();
      else updateRemoteMemberInFirebase(m.uid, { blueVerified: m.blueVerified });
      addAdminLog(`${m.blueVerified ? "منح" : "سحب"} التوثيق الأزرق لـ ${m.name}`);
      syncUserCard();
      renderMembers();
      renderMessages();
      renderAdminModal();
    });
    controls.appendChild(verifyBtn);

    const muteBtn = document.createElement("button");
    muteBtn.type = "button";
    muteBtn.className = "mini-action-btn";
    muteBtn.textContent = m.muted ? "فك كتم" : "كتم";
    muteBtn.disabled = isProtected || !hasPerm("mute");
    muteBtn.addEventListener("click", () => {
      m.muted = !m.muted;
      if (isMe(m.uid)) syncPresenceToFirebase();
      else updateRemoteMemberInFirebase(m.uid, { muted: m.muted });
      addAdminLog(`${m.muted ? "كتم" : "فك كتم"} ${m.name}`);
      renderMembers();
      renderAdminModal();
    });
    controls.appendChild(muteBtn);

    if (!isMe(m.uid)) {
      const kickBtn = document.createElement("button");
      kickBtn.type = "button";
      kickBtn.className = "mini-action-btn danger";
      kickBtn.textContent = "طرد";
      kickBtn.disabled = isProtected || !hasPerm("kick");
      kickBtn.addEventListener("click", () => {
        updateRemoteMemberInFirebase(m.uid, { kicked: true });
        state.members = state.members.filter((x) => x.uid !== m.uid);
        addAdminLog(`طرد ${m.name} من الغرفة`);
        renderMembers();
        renderAdminModal();
        showToast(`تم طرد ${m.name}`);
      });
      controls.appendChild(kickBtn);
    }

    const banNameBtn = document.createElement("button");
    banNameBtn.type = "button";
    banNameBtn.className = "mini-action-btn danger";
    banNameBtn.textContent = "حجب الاسم";
    banNameBtn.disabled = isProtected || !hasPerm("ban");
    banNameBtn.addEventListener("click", () => strictBanMember(m, { banName: true, banIp: false, banDevice: true }));
    controls.appendChild(banNameBtn);

    const banIpBtn = document.createElement("button");
    banIpBtn.type = "button";
    banIpBtn.className = "mini-action-btn danger";
    banIpBtn.textContent = "حجب صارم";
    banIpBtn.disabled = isProtected || !hasPerm("ban");
    banIpBtn.addEventListener("click", () => strictBanMember(m, { banName: true, banIp: true, banDevice: true }));
    controls.appendChild(banIpBtn);

    card.append(top, controls);
    el.adminMembersList.appendChild(card);
  }

  el.adminPermissionsList.textContent = "";
  for (const [, roleCfg] of Object.entries(state.rolePermissions)) {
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
      lockBtn.disabled = !isTopAdmin(state.currentUser);
      lockBtn.addEventListener("click", () => {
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
      cb.disabled = roleCfg.immutable || roleCfg.locked || !isTopAdmin(state.currentUser);
      cb.addEventListener("change", () => {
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
      const txt = document.createElement("span");
      txt.textContent = `IP: ${item.ip} (${item.label})`;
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
      li.append(txt, btn);
      el.bannedIpsList.appendChild(li);
    }
    for (const dev of state.bannedDevices) {
      const li = document.createElement("li");
      li.className = "board-item";
      const txt = document.createElement("span");
      txt.textContent = `جهاز: ${dev.label || dev.deviceFp}`;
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
      li.append(txt, btn);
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
      const txt = document.createElement("span");
      txt.textContent = item.name;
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
      li.append(txt, btn);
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
}

function strictBanMember(member, opts = { banName: true, banIp: true, banDevice: true }) {
  if (!member) return;
  if (isProtectedRank(member)) {
    showToast("🛡️ لا يمكن حجب مالك الموقع أو السوبر إدارة");
    return;
  }
  if (opts.banIp && member.ip && member.ip !== "غير متوفر") banByIp(member.ip, member.name);
  if (opts.banName && member.name) banByName(member.name);
  if (opts.banDevice && member.deviceFp) {
    const devEntry = { deviceFp: member.deviceFp, label: member.name || "جهاز محظور", bannedBy: state.currentUser.name };
    if (!state.bannedDevices.some((d) => d.deviceFp === member.deviceFp)) {
      state.bannedDevices.push(devEntry);
    }
    if (rtdb.ready) {
      const { ref, set } = rtdb.api;
      set(ref(rtdb.db, `bans/devices/${safeFbKey(member.deviceFp)}`), stripUndefined(devEntry)).catch(() => {});
    }
  }
  if (member.uid) {
    updateRemoteMemberInFirebase(member.uid, { kicked: true });
    state.members = state.members.filter((m) => m.uid !== member.uid);
  }
  renderMembers();
  if (!document.getElementById("adminModal").classList.contains("hidden")) renderAdminModal();
}

function banByIp(ip, label = "مستخدم") {
  if (!ip) return;
  const target = [state.currentUser, ...state.members].find((m) => m.ip === ip);
  if (isProtectedRank(target)) {
    showToast("🛡️ لا يمكن حجب IP مالك الموقع أو السوبر إدارة");
    return;
  }
  const entry = { ip, label, bannedBy: state.currentUser.name };
  if (!state.bannedIps.some((b) => b.ip === ip)) state.bannedIps.push(entry);
  if (rtdb.ready) {
    const { ref, set } = rtdb.api;
    set(ref(rtdb.db, `bans/ips/${safeFbKey(ip)}`), stripUndefined(entry)).catch(() => {});
  }
  state.members = state.members.filter((m) => m.ip !== ip);
  addAdminLog(`حجب IP صارم (${ip})`);
  renderMembers();
  if (!document.getElementById("adminModal").classList.contains("hidden")) renderAdminModal();
  checkIfCurrentUserBanned();
  showToast(`⛔ تم حجب IP والجهاز (${ip}) بشكل نهائي`);
}

function banByName(name) {
  const clean = (name || "").trim();
  if (!clean) return;
  const target = [state.currentUser, ...state.members].find((m) => m.name.toLowerCase() === clean.toLowerCase());
  if (isProtectedRank(target)) {
    showToast("🛡️ لا يمكن حجب اسم مالك الموقع أو السوبر إدارة");
    return;
  }
  const entry = { name: clean, bannedBy: state.currentUser.name };
  if (!state.bannedNames.some((b) => b.name.toLowerCase() === clean.toLowerCase())) state.bannedNames.push(entry);
  if (rtdb.ready) {
    const { ref, set } = rtdb.api;
    set(ref(rtdb.db, `bans/names/${safeFbKey(clean)}`), stripUndefined(entry)).catch(() => {});
  }
  state.members = state.members.filter((m) => m.name.toLowerCase() !== clean.toLowerCase());
  addAdminLog(`حجب الاسم (${clean})`);
  renderMembers();
  if (!document.getElementById("adminModal").classList.contains("hidden")) renderAdminModal();
  checkIfCurrentUserBanned();
  showToast(`⛔ تم حجب الاسم نهائياً: ${clean}`);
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

function awardXp(pts) {
  state.currentUser.xp += pts;
  const lvl = Math.floor(state.currentUser.xp / 100) + 1;
  if (lvl > state.currentUser.level) {
    state.currentUser.level = lvl;
    showToast(`🎉 ارتقيت إلى المستوى ${lvl}`);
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
  el.currentLevelText.textContent = `المستوى ${u.level} • ${u.xp} XP`;
  el.xpBarFill.style.width = `${u.xp % 100}%`;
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
      renderMembers();
      showToast("تم اختيار الصورة الشخصية");
    });
    el.presetAvatarsRow.appendChild(b);
  });

  openModal("settingsModal");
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
  awardXp(20);
  state.isAtBottom = true;
  renderMessages();
}

function sendTextMessage(text) {
  const room = state.rooms.find((r) => r.id === state.activeRoomId);
  if (room?.locked && !canModerate()) {
    showToast("🔒 هذه الغرفة مقفلة حالياً من قِبل الإدارة");
    return;
  }
  if (state.currentUser.muted) {
    showToast("🔇 أنت مكتوم حالياً ولا يمكنك الإرسال");
    return;
  }
  if (state.blockLinks && !canModerate() && /(https?:\/\/|www\.|\.[a-z]{2,}\/)/i.test(text)) {
    showToast("🔗 إرسال الروابط ممنوع حالياً بقرار من الإدارة");
    return;
  }
  if (state.slowMode && !canModerate() && Date.now() - state.lastSentAt < 4000) {
    showToast("⏳ الوضع البطيء مفعّل: انتظر بضع ثوانٍ");
    return;
  }
  let cleanText = text;
  for (const bad of state.badWords) {
    if (bad && cleanText.includes(bad)) cleanText = cleanText.replaceAll(bad, "***");
  }
  state.lastSentAt = Date.now();
  const u = state.currentUser;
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
    msgBold: u.msgBold,
    msgItalic: u.msgItalic,
    ringColor: u.ringColor,
    nickBg: u.nickBg,
    movingNick: u.movingNick,
    nickGif: u.nickGif,
    rank: u.rank,
    blueVerified: u.blueVerified,
    avatarAnim: u.avatarAnim,
    font: u.font,
    time: formatNow(),
    replyTo: state.replyTo ? { ...state.replyTo } : null,
    text: cleanText
  });
  awardXp(15);
  clearReply();
  state.isAtBottom = true;
  renderMessages();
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
  el.openLoginModalBtn.addEventListener("click", () => openModal("loginModal"));
  el.openGuestModalBtn.addEventListener("click", () => {
    if (!state.allowGuests) {
      showToast("دخول الزوار مغلق حالياً من قِبل الإدارة");
      return;
    }
    openModal("guestModal");
  });
  el.openRegisterModalBtn.addEventListener("click", () => openModal("registerModal"));
  el.maintenanceLogoutBtn?.addEventListener("click", logoutToLanding);

  el.forgotPassBtn.addEventListener("click", () => {
    showToast("تم إرسال رابط استعادة كلمة المرور لبريدك المسجل.");
  });

  el.loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (checkIfCurrentUserBanned()) return;
    const identity = el.loginIdentityInput.value.trim();
    const pass = el.loginPasswordInput.value.trim();
    if (!identity || !pass) {
      el.loginError.textContent = "يرجى إدخال اسم المستخدم وكلمة المرور.";
      el.loginError.classList.remove("hidden");
      return;
    }
    const foundAcc = state.registeredAccounts.find(
      (a) => (a.name === identity || a.email === identity) && a.pass === pass
    );
    const isOwnerLogin = (identity === "شات زوزو العرب" || identity === "تسجيل العضوية") && pass === "امان";
    const isSuperAdmin = identity === "بياناتك محفوظة لدي الشات" || identity === "الحرية";

    if (!foundAcc && (isOwnerLogin || isSuperAdmin || state.registeredAccounts.some((a) => a.name === identity || a.email === identity))) {
      el.loginError.textContent = "كلمة المرور غير صحيحة.";
      el.loginError.classList.remove("hidden");
      return;
    }

    el.loginError.classList.add("hidden");
    closeModal("loginModal");
    if (isOwnerLogin || foundAcc?.rank === "site_owner") {
      enterChatAsUser({
        name: "🔱 مالك الموقع",
        bio: "صاحب ومالك شات زوزو العرب الرسمي ☠️",
        rank: "site_owner",
        isRegistered: true,
        nickPerksGranted: true,
        blueVerified: true,
        nickBg: "nick-bg-obsidian-gold",
        movingNick: "moving-nick-crimson-ember",
        nickGif: "",
        avatarAnim: "crimson-royale"
      });
    } else {
      enterChatAsUser({
        name: foundAcc ? foundAcc.name : identity,
        rank: isSuperAdmin ? "super_admin" : (foundAcc?.rank || "verified"),
        isRegistered: true,
        nickPerksGranted: true,
        blueVerified: true,
        nickBg: isSuperAdmin ? "nick-bg-obsidian-gold" : "",
        movingNick: isSuperAdmin ? "moving-nick-gold-foil" : "",
        nickGif: "",
        avatarAnim: isSuperAdmin ? "gold-crown" : "solar-filigree"
      });
    }
  });

  el.guestForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (checkIfCurrentUserBanned()) return;
    const name = el.guestNameInput.value.trim();
    if (name.length < 2) {
      el.guestError.textContent = "الرجاء إدخال اسم مستخدم صحيح.";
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
      name,
      bio: `زائر • ${el.guestGenderSelect.value}`,
      rank: "member",
      isRegistered: false,
      nickPerksGranted: false,
      blueVerified: false,
      nickBg: "",
      movingNick: "",
      nickGif: "",
      avatarAnim: "none"
    });
  });

  el.registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (checkIfCurrentUserBanned()) return;
    const name = el.regNameInput.value.trim();
    const email = el.regEmailInput.value.trim();
    const pass = el.regPasswordInput.value.trim();
    if (name.length < 2 || !email || pass.length < 4) {
      el.registerError.textContent = "يرجى تعبئة جميع الحقول بشكل صحيح.";
      el.registerError.classList.remove("hidden");
      return;
    }
    if (state.bannedNames.some((b) => b.name.toLowerCase() === name.toLowerCase())) {
      el.registerError.textContent = "هذا الاسم محجوب من الإدارة.";
      el.registerError.classList.remove("hidden");
      return;
    }
    const newAcc = { name, email, pass, rank: "verified", gender: el.regGenderSelect.value };
    state.registeredAccounts.push(newAcc);
    if (rtdb.ready) {
      const { ref, set } = rtdb.api;
      set(ref(rtdb.db, `accounts/${safeFbKey(name)}`), stripUndefined(newAcc)).catch(() => {});
    }
    el.registerError.classList.add("hidden");
    closeModal("registerModal");
    enterChatAsUser({
      name,
      bio: `عضو مسجل • ${el.regGenderSelect.value}`,
      rank: "verified",
      isRegistered: true,
      nickPerksGranted: true,
      blueVerified: true,
      nickBg: "",
      movingNick: "",
      nickGif: "",
      avatarAnim: "solar-filigree"
    });
    showToast("🎉 تم تسجيلك في زوزو العرب! حصلت على رتبة نجمة وإطارات فخمة");
  });

  el.logoutBtn.addEventListener("click", logoutToLanding);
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
  });

  const openAdmin = () => {
    if (!isTopAdmin()) {
      showToast("🛡️ الإدارة متاحة فقط لـ مالك الموقع / سوبر إدارة / أونر");
      return;
    }
    el.headerAvatarMenu.classList.add("hidden");
    toggleSidebar(false);
    renderAdminModal();
    openModal("adminModal");
  };
  el.openAdminPanelBtn?.addEventListener("click", openAdmin);
  el.menuOpenAdminBtn?.addEventListener("click", openAdmin);
  el.menuLogoutBtn.addEventListener("click", logoutToLanding);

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

  /* نافذة الألوان والخلفية */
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
    syncUserCard();
    syncComposerFormatUI();
    syncPresenceToFirebase();
  });
  el.quickResetColorBtn?.addEventListener("click", () => {
    state.currentUser.msgColor = "#0f172a";
    state.currentUser.msgBgColor = "";
    state.currentUser.msgBold = false;
    state.currentUser.msgItalic = false;
    renderColorPaletteModal();
    syncComposerFormatUI();
    syncPresenceToFirebase();
  });
  el.quickBoldBtn?.addEventListener("click", () => {
    state.currentUser.msgBold = !state.currentUser.msgBold;
    syncComposerFormatUI();
  });
  el.quickItalicBtn?.addEventListener("click", () => {
    state.currentUser.msgItalic = !state.currentUser.msgItalic;
    syncComposerFormatUI();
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
    if (canUseNickPerks(u)) {
      const newName = el.nickCustomNameInput.value.trim();
      if (newName) u.name = newName;
      u.nickBg = state.nickDraft.nickBg;
      u.movingNick = state.nickDraft.movingNick;
      u.nickGif = state.nickDraft.nickGif;
    }
    if (canUseFramePerks(u)) {
      u.avatarAnim = state.nickDraft.avatarAnim || "none";
    }
    syncUserCard();
    syncPresenceToFirebase();
    renderMembers();
    renderMessages();
    closeModal("nickCustomModal");
    showToast("✨ تم حفظ وتطبيق تخصيص النك والإطار للجميع");
  });

  el.deleteNickCustomBtn.addEventListener("click", () => {
    const u = state.currentUser;
    u.nickBg = "";
    u.movingNick = "";
    u.nickGif = "";
    u.avatarAnim = "none";
    state.nickDraft = { nickBg: "", movingNick: "", nickGif: "", avatarAnim: "none" };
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
      renderMembers();
      renderMessages();
      showToast("📷 تم تحديث صورتك الشخصية للجميع!");
    }
    el.avatarFileInput.value = "";
  });

  el.settingsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = state.currentUser;
    u.name = el.displayNameInput.value.trim() || u.name;
    u.bio = el.bioInput.value.trim();
    u.color = el.nameColorInput.value;
    u.ringColor = el.ringColorInput.value;
    if (canUseFramePerks(u)) {
      u.avatarAnim = el.avatarAnimSelect.value || "none";
    }

    if (isSiteOwner(u)) {
      state.ownerEntranceConfig = {
        theme: el.ownerEntranceThemeSelect?.value || "abyss",
        enabled: el.ownerEntranceEnabledToggle?.checked !== false,
        message: el.ownerEntranceMessageInput?.value.trim() || OWNER_ENTRANCE_THEMES[el.ownerEntranceThemeSelect?.value || "abyss"].defaultSub
      };
      syncSystemToFirebase();
    }

    syncUserCard();
    syncPresenceToFirebase();
    renderMembers();
    renderMessages();
    closeModal("settingsModal");
    checkIfCurrentUserBanned();
    showToast("✨ تم حفظ اسمك وصورتك الشخصية");
  });

  document.querySelectorAll("#settingsForm .decor-chip[data-wrap]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const [prefix, suffix] = chip.dataset.wrap.split("|");
      const raw = el.displayNameInput.value.replace(/[『』✿*★♡꧁꧂]/g, "").trim() || "اسمك";
      el.displayNameInput.value = `${prefix}${raw}${suffix}`;
    });
  });

  /* الخاص */
  el.dmVoiceBtn.addEventListener("click", toggleDmVoiceRecording);
  el.dmMessageForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = el.dmMessageInput.value.trim();
    if (!text || !state.activeDmUid) return;
    sendDmPayload({
      uid: state.currentUser.uid,
      senderName: state.currentUser.name,
      kind: "text",
      text,
      time: formatNow(),
      createdAt: Date.now()
    });
    el.dmMessageInput.value = "";
  });

  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.dataset.admintab;
      document.getElementById("adminTabPromote").classList.toggle("hidden", target !== "promote");
      document.getElementById("adminTabPerms").classList.toggle("hidden", target !== "perms");
      document.getElementById("adminTabSystem").classList.toggle("hidden", target !== "system");
      document.getElementById("adminTabRooms").classList.toggle("hidden", target !== "rooms");
      document.getElementById("adminTabIpban").classList.toggle("hidden", target !== "ipban");
      document.getElementById("adminTabNameban").classList.toggle("hidden", target !== "nameban");
    });
  });

  /* صيانة الموقع */
  const saveMaintenanceSettings = () => {
    state.maintenanceMode = Boolean(el.maintenanceModeToggle?.checked);
    const customMsg = el.maintenanceMessageInput?.value.trim();
    if (customMsg) state.maintenanceMessage = customMsg;
    syncSystemToFirebase();
    addAdminLog(`${state.maintenanceMode ? "تفعيل" : "إيقاف"} وضع صيانة الموقع`);
    renderAdminModal();
    applyMaintenanceGate();
    showToast(state.maintenanceMode ? "🔧 تم تفعيل وضع صيانة الموقع" : "✅ تم إعادة فتح الموقع للجميع");
  };
  el.maintenanceModeToggle?.addEventListener("change", saveMaintenanceSettings);
  el.saveMaintenanceBtn?.addEventListener("click", saveMaintenanceSettings);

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
    sendTextMessage(text);
    el.messageInput.value = "";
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
    banByIp(ip, "حجب يدوي صارم");
    el.manualIpInput.value = "";
  });

  el.manualNameBanForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nm = el.manualNameBanInput.value.trim();
    if (!nm) return;
    banByName(nm);
    el.manualNameBanInput.value = "";
  });

  el.allowGuestsToggle.addEventListener("change", () => {
    state.allowGuests = el.allowGuestsToggle.checked;
    syncSystemToFirebase();
    addAdminLog(`${state.allowGuests ? "تفعيل" : "تعطيل"} دخول الزوار`);
    renderAdminModal();
  });

  el.slowModeToggle.addEventListener("change", () => {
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
    closeModal("adminModal");
    showToast("📢 تم إرسال الإعلان الإداري المتطور (يظهر ثم يختفي)");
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

  window.addEventListener("beforeunload", () => {
    if (state.isLoggedIn) removePresenceFromFirebase();
  });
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

function openModal(id) { document.getElementById(id)?.classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id)?.classList.add("hidden"); }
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

populateBirthdateSelects();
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