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
  owner: { label: "أونر", groupTitle: "Owner", emblem: "👑", iconLeft: "★", level: 8, verified: true },
  super_admin: { label: "سوبر إدارة", groupTitle: "Super Admin", emblem: "⚡", iconLeft: "★", level: 7, verified: true },
  admin: { label: "أدمن", groupTitle: "Admin", emblem: "🛡️", iconLeft: "★", level: 6, verified: true },
  moderator: { label: "مشرف", groupTitle: "Moderator", emblem: "🛡️", iconLeft: "💎", level: 5, verified: true },
  host: { label: "هوست", groupTitle: "Host", emblem: "🎙️", iconLeft: "💎", level: 4, verified: true },
  plus: { label: "بلس", groupTitle: "Mumayaz • بلس", emblem: "💎", iconLeft: "💎", level: 3, verified: true },
  verified: { label: "موثق", groupTitle: "Verified ✓", emblem: "✓", iconLeft: "✓", level: 2, verified: true },
  member: { label: "عضو عادي", groupTitle: "Members • الأعضاء", emblem: "👤", iconLeft: "•", level: 1, verified: false }
};

const NICK_BG_LIST = [
  "nick-bg-orange", "nick-bg-gold-black", "nick-bg-pink-gloss", "nick-bg-gold-horizon", "nick-bg-silver-frost",
  "nick-bg-ruby-gloss", "nick-bg-glitter-pink", "nick-bg-blue-plasma", "nick-bg-red-diamonds", "nick-bg-golden-galaxy",
  "nick-bg-green-lightning", "nick-bg-amber-stars", "nick-bg-purple-crystal", "nick-bg-cube-3d", "nick-bg-lava-cracks",
  "nick-bg-marble-mix", "nick-bg-rainbow-prism", "nick-bg-royal-swirl", "nick-bg-aqua-ornate", "nick-bg-royal-gold"
];

const MOVING_NICK_LIST = [
  "moving-nick-royal-shimmer", "moving-nick-rainbow-flow", "moving-nick-emerald-gold", "moving-nick-rose-violet",
  "moving-nick-neon-lime", "moving-nick-solar-fire", "moving-nick-aqua-mint", "moving-nick-royal-purple",
  "moving-nick-crimson-spark", "moving-nick-chrome-silver", "moving-nick-cyber-pulse", "moving-nick-sunset-glow"
];

const NICK_GIF_LIST = [
  "nick-gif-fire-flow", "nick-gif-ice-flash", "nick-gif-emerald-pulse", "nick-gif-laser-beam",
  "nick-gif-hazard-gold", "nick-gif-starburst-pink", "nick-gif-gold-flare", "nick-gif-neon-galaxy",
  "nick-gif-electric-green", "nick-gif-crimson-storm", "nick-gif-rainbow-wave", "nick-gif-diamond-tunnel"
];

const PRESET_AVATARS = [
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><defs><linearGradient id='g1' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23f59e0b'/><stop offset='100%' stop-color='%23b45309'/></linearGradient></defs><rect width='80' height='80' fill='url(%23g1)'/><text x='40' y='52' text-anchor='middle' font-size='38'>👑</text></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><defs><linearGradient id='g2' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%230ea5e9'/><stop offset='100%' stop-color='%236366f1'/></linearGradient></defs><rect width='80' height='80' fill='url(%23g2)'/><text x='40' y='52' text-anchor='middle' font-size='38'>🦁</text></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><defs><linearGradient id='g3' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23ec4899'/><stop offset='100%' stop-color='%238b5cf6'/></linearGradient></defs><rect width='80' height='80' fill='url(%23g3)'/><text x='40' y='52' text-anchor='middle' font-size='38'>🦋</text></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><defs><linearGradient id='g4' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%2310b981'/><stop offset='100%' stop-color='%23065f46'/></linearGradient></defs><rect width='80' height='80' fill='url(%23g4)'/><text x='40' y='52' text-anchor='middle' font-size='38'>🦅</text></svg>"
];

const QUICK_TEXT_COLORS = ["#f8fafc", "#fef3c7", "#38bdf8", "#f472b6", "#4ade80", "#fb923c", "#c084fc"];
const EMOJIS = ["😊", "😂", "❤️", "🔥", "👏", "🎉", "✨", "😎", "🤔", "💯", "🌹", "☕", "🚀", "👑", "💎", "🦋", "✿", "☠"];
const STICKERS = ["🔥 أسطوري!", "👏 أهلاً وسهلاً", "💯 كلام سليم", "🚀 إلى القمة", "☕ قهوة المساء", "🎉 مبروك للجميع"];
const GIFTS = [
  { icon: "👑", name: "تاج ملكي", xp: 100 },
  { icon: "💎", name: "ماسة نادرة", xp: 75 },
  { icon: "🚀", name: "صاروخ الدعم", xp: 50 },
  { icon: "🌹", name: "باقة ورد", xp: 25 }
];
const QUICK_REACTIONS = ["❤️", "🔥", "😂", "👏"];

const PERMISSION_LABELS = {
  announce: "إرسال إعلان للشات",
  editRanks: "تعديل رتب الأعضاء",
  mute: "كتم وفك كتم الأعضاء",
  kick: "طرد الأعضاء",
  ban: "حجب الاسم و IP",
  rooms: "إدارة وقفل الغرف",
  grantNickPerks: "منح مميزات النك"
};

const DEFAULT_ROOMS = [
  { id: "general", name: "# المجلس العام", topic: "أهلاً بالجميع في أكبر تجمع عربي للدردشة الفورية", online: 1, unread: 0, locked: false },
  { id: "tech", name: "# التقنية والذكاء", topic: "أخبار البرمجة، الويب، وأدوات المستقبل", online: 0, unread: 0, locked: false },
  { id: "gaming", name: "# الألعاب والبطولات", topic: "تحديات، بث مباشر، ومناقشة أحدث الألعاب", online: 0, unread: 0, locked: false },
  { id: "design", name: "# التصميم والإبداع", topic: "نقد الأعمال الفنية والخطوط العربية", online: 0, unread: 0, locked: false },
  { id: "lounge", name: "# استراحة القهوة", topic: "سوالف هادئة وخواطر مسائية", online: 0, unread: 0, locked: false }
];

const DEMO_MEMBERS = [
  {
    uid: "demo_owner_1", ip: "10.0.0.1", name: "! 𝑅𝑎𝑦𝑞𝑎𝐻 🦋", bio: "كوتي كوتي ☺️", avatarUrl: PRESET_AVATARS[2],
    color: "#fb7185", msgColor: "#ffe4e6", ringColor: "#ec4899",
    nickBg: "nick-bg-pink-gloss", movingNick: "moving-nick-royal-shimmer", nickGif: "",
    rank: "super_admin", isRegistered: true, nickPerksGranted: true, blueVerified: true, avatarAnim: "gold-spin",
    xp: 3100, level: 22, muted: false, busy: false, isDemo: true
  },
  {
    uid: "demo_sa_2", ip: "172.16.2.10", name: "✿ 𝒥𝓊𝐿𝒾𝒶 ✿", bio: "واثقة في نفسي", avatarUrl: "",
    color: "#38bdf8", msgColor: "#e0f2fe", ringColor: "#ec4899",
    nickBg: "", movingNick: "moving-nick-cyber-pulse", nickGif: "",
    rank: "super_admin", isRegistered: true, nickPerksGranted: true, blueVerified: true, avatarAnim: "pulse-ring",
    xp: 2200, level: 17, muted: false, busy: false, isDemo: true
  },
  {
    uid: "demo_owner_2", ip: "172.16.2.19", name: "عشق الروح", bio: "إدارة وتنظيم الغرف", avatarUrl: PRESET_AVATARS[0],
    color: "#f472b6", msgColor: "#fce7f3", ringColor: "#a855f7",
    nickBg: "nick-bg-purple-crystal", movingNick: "moving-nick-chrome-silver", nickGif: "",
    rank: "owner", isRegistered: true, nickPerksGranted: true, blueVerified: true, avatarAnim: "pulse-ring",
    xp: 1950, level: 16, muted: false, busy: false, isDemo: true
  },
  {
    uid: "demo_plus_1", ip: "192.168.1.77", name: "*الصقر الجريح*", bio: "✋ لا أمان للبشر ✋", avatarUrl: PRESET_AVATARS[3],
    color: "#ffffff", msgColor: "#e0f2fe", ringColor: "#0ea5e9",
    nickBg: "nick-bg-aqua-ornate", movingNick: "", nickGif: "",
    rank: "plus", isRegistered: true, nickPerksGranted: true, blueVerified: true, avatarAnim: "pulse-ring",
    xp: 1320, level: 11, muted: false, busy: false, isDemo: true
  },
  {
    uid: "demo_plus_2", ip: "192.168.1.88", name: "!! ★ ♡ ︵‿ 𝑆𝑜𝑢𝑙", bio: "صامتون وفي قلوبنا ألف حكاية ♡", avatarUrl: "",
    color: "#f472b6", msgColor: "#fce7f3", ringColor: "#ec4899",
    nickBg: "", movingNick: "moving-nick-rainbow-flow", nickGif: "",
    rank: "plus", isRegistered: true, nickPerksGranted: true, blueVerified: true, avatarAnim: "pulse-ring",
    xp: 980, level: 9, muted: false, busy: false, isDemo: true
  },
  {
    uid: "demo_mem_1", ip: "192.168.1.99", name: "! 𝑡𝑜𝑚𝑎𝑛𝑑", bio: "حاضر للاستمتاع والتواصل", avatarUrl: "",
    color: "#34d399", msgColor: "#f8fafc", ringColor: "#2563eb",
    nickBg: "", movingNick: "", nickGif: "",
    rank: "member", isRegistered: false, nickPerksGranted: false, blueVerified: false, avatarAnim: "none",
    xp: 260, level: 3, muted: false, busy: false, isDemo: true
  }
];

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

function getDeviceIp() {
  try {
    let ip = localStorage.getItem("nabd_device_ip");
    if (!ip) {
      const a = 20 + Math.floor(Math.random() * 200);
      const b = 10 + Math.floor(Math.random() * 230);
      ip = `46.185.${a}.${b}`;
      localStorage.setItem("nabd_device_ip", ip);
    }
    return ip;
  } catch {
    return `46.185.42.${Math.floor(10 + Math.random() * 220)}`;
  }
}

const SESSION_UID = getSessionUid();
const DEVICE_IP = getDeviceIp();

const state = {
  isLoggedIn: false,
  activeRoomId: "general",
  activeDmUid: null,
  actionTargetUid: null,
  botPulse: false,
  allowGuests: true,
  slowMode: false,
  lastSentAt: 0,
  searchTerm: "",
  replyTo: null,
  isAtBottom: true,
  pinnedText: "مرحباً بكم في مجلس نبض! استمتعوا بإرسال الصور والمقاطع وتخصيص النك والإدارة الكاملة.",
  badWords: ["كلمة_ممنوعة"],
  adminLogs: ["تم ربط مجلس نبض بقاعدة Firebase Realtime Database المباشرة"],
  rolePermissions: {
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
  nickDraft: { nickBg: "", movingNick: "", nickGif: "" },
  registeredAccounts: [
    { name: "『ksa』 سهم آلقلوب", email: "admin@nabd.chat", pass: "123456", rank: "super_admin", gender: "ذكر" }
  ],
  currentUser: {
    uid: SESSION_UID,
    ip: DEVICE_IP,
    name: "『ksa』 سهم آلقلوب",
    bio: "أنا أتنفس قوة لا عليكم بأحزاني",
    avatarUrl: "",
    color: "#fbbf24",
    msgColor: "#fef3c7",
    msgBold: false,
    msgItalic: false,
    ringColor: "#0ea5e9",
    nickBg: "nick-bg-royal-gold",
    movingNick: "moving-nick-royal-shimmer",
    nickGif: "",
    rank: "super_admin",
    isRegistered: true,
    nickPerksGranted: true,
    blueVerified: true,
    avatarAnim: "gold-spin",
    font: "'Cairo', sans-serif",
    bubbleStyle: "royal",
    xp: 1240,
    level: 12,
    muted: false,
    busy: false
  },
  rooms: DEFAULT_ROOMS.map((r) => ({ ...r })),
  remoteOnlineUsers: [],
  members: [...DEMO_MEMBERS],
  dmThreads: {
    demo_owner_1: [
      { uid: "demo_owner_1", text: "أهلاً! اضغط على أي عضو متصل لفتح الخاص أو الإدارة (كتم - طرد - حجب - منح) 💬", time: "08:12 م", createdAt: 1 }
    ]
  },
  dmUnreadTotal: 0,
  seenDmIds: new Set(),
  bannedIps: [],
  bannedNames: [],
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
  initialDmLoaded: false
};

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
  demoRecoverBanBtn: document.getElementById("demoRecoverBanBtn"),

  sidebar: document.getElementById("sidebar"),
  sidebarBackdrop: document.getElementById("sidebarBackdrop"),
  openSidebarBtn: document.getElementById("openSidebarBtn"),
  closeSidebarBtn: document.getElementById("closeSidebarBtn"),
  drawerSearchFocusBtn: document.getElementById("drawerSearchFocusBtn"),
  roomsList: document.getElementById("roomsList"),
  membersGroupedContainer: document.getElementById("membersGroupedContainer"),
  dmsList: document.getElementById("dmsList"),
  dmBadge: document.getElementById("dmBadge"),
  memberSearchInput: document.getElementById("memberSearchInput"),
  activeRoomTitle: document.getElementById("activeRoomTitle"),
  activeRoomTopic: document.getElementById("activeRoomTopic"),
  roomOnlineCount: document.getElementById("roomOnlineCount"),
  roomLockBadge: document.getElementById("roomLockBadge"),
  pinnedMessageContent: document.getElementById("pinnedMessageContent"),
  editPinnedBtn: document.getElementById("editPinnedBtn"),
  messagesViewport: document.getElementById("messagesViewport"),
  messagesContainer: document.getElementById("messagesContainer"),
  scrollBottomBtn: document.getElementById("scrollBottomBtn"),
  typingIndicator: document.getElementById("typingIndicator"),
  typingText: document.getElementById("typingText"),
  replyPreview: document.getElementById("replyPreview"),
  replySender: document.getElementById("replySender"),
  replySnippet: document.getElementById("replySnippet"),
  cancelReplyBtn: document.getElementById("cancelReplyBtn"),

  sendPhotoBtn: document.getElementById("sendPhotoBtn"),
  sendVideoBtn: document.getElementById("sendVideoBtn"),
  chatImageInput: document.getElementById("chatImageInput"),
  chatVideoInput: document.getElementById("chatVideoInput"),
  openNickCustomBarBtn: document.getElementById("openNickCustomBarBtn"),
  toggleChatFormatBtn: document.getElementById("toggleChatFormatBtn"),
  chatFormatStrip: document.getElementById("chatFormatStrip"),
  quickTextColorDots: document.getElementById("quickTextColorDots"),
  quickTextColorPicker: document.getElementById("quickTextColorPicker"),
  quickFontSelect: document.getElementById("quickFontSelect"),
  quickBubbleStyleSelect: document.getElementById("quickBubbleStyleSelect"),
  quickBoldBtn: document.getElementById("quickBoldBtn"),
  quickItalicBtn: document.getElementById("quickItalicBtn"),

  messageForm: document.getElementById("messageForm"),
  messageInput: document.getElementById("messageInput"),
  emojiBtn: document.getElementById("emojiBtn"),
  voiceSimBtn: document.getElementById("voiceSimBtn"),
  emojiPicker: document.getElementById("emojiPicker"),
  emojiGrid: document.getElementById("emojiGrid"),
  stickerGrid: document.getElementById("stickerGrid"),
  giftGrid: document.getElementById("giftGrid"),
  toggleSearchBtn: document.getElementById("toggleSearchBtn"),
  messageSearchBar: document.getElementById("messageSearchBar"),
  messageSearchInput: document.getElementById("messageSearchInput"),
  closeSearchBtn: document.getElementById("closeSearchBtn"),
  toggleBotPulseBtn: document.getElementById("toggleBotPulseBtn"),
  openPollBtn: document.getElementById("openPollBtn"),
  openSettingsBtn: document.getElementById("openSettingsBtn"),
  openNickStudioFooterBtn: document.getElementById("openNickStudioFooterBtn"),
  headerProfileBtn: document.getElementById("headerProfileBtn"),
  logoutBtn: document.getElementById("logoutBtn"),
  openLeaderboardBtn: document.getElementById("openLeaderboardBtn"),
  openAdminPanelBtn: document.getElementById("openAdminPanelBtn"),
  openAdminFromRoomsBtn: document.getElementById("openAdminFromRoomsBtn"),
  headerAdminBtn: document.getElementById("headerAdminBtn"),
  headerDmBtn: document.getElementById("headerDmBtn"),
  createRoomBtn: document.getElementById("createRoomBtn"),

  actionTargetAvatar: document.getElementById("actionTargetAvatar"),
  actionTargetNameWrap: document.getElementById("actionTargetNameWrap"),
  actionTargetRankBadge: document.getElementById("actionTargetRankBadge"),
  actionTargetStatusTag: document.getElementById("actionTargetStatusTag"),
  actionTargetBio: document.getElementById("actionTargetBio"),
  superAdminProtectedNotice: document.getElementById("superAdminProtectedNotice"),
  memberActionButtonsGrid: document.getElementById("memberActionButtonsGrid"),

  nickLivePreview: document.getElementById("nickLivePreview"),
  nickPerksLockBanner: document.getElementById("nickPerksLockBanner"),
  nickCustomNameInput: document.getElementById("nickCustomNameInput"),
  nickBgGrid: document.getElementById("nickBgGrid"),
  movingNickGrid: document.getElementById("movingNickGrid"),
  nickGifGrid: document.getElementById("nickGifGrid"),
  saveNickCustomBtn: document.getElementById("saveNickCustomBtn"),
  deleteNickCustomBtn: document.getElementById("deleteNickCustomBtn"),

  dmPeerAvatar: document.getElementById("dmPeerAvatar"),
  dmPeerName: document.getElementById("dmPeerName"),
  dmMessagesViewport: document.getElementById("dmMessagesViewport"),
  dmMessageForm: document.getElementById("dmMessageForm"),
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
  globalBroadcastForm: document.getElementById("globalBroadcastForm"),
  globalBroadcastInput: document.getElementById("globalBroadcastInput"),
  badWordForm: document.getElementById("badWordForm"),
  badWordInput: document.getElementById("badWordInput"),
  badWordsChips: document.getElementById("badWordsChips"),
  adminLogsList: document.getElementById("adminLogsList"),

  lightboxImage: document.getElementById("lightboxImage"),
  pollForm: document.getElementById("pollForm"),
  pollQuestionInput: document.getElementById("pollQuestionInput"),
  pollOpt1Input: document.getElementById("pollOpt1Input"),
  pollOpt2Input: document.getElementById("pollOpt2Input"),
  pollOpt3Input: document.getElementById("pollOpt3Input"),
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
   أدوات مساعدة لقاعدة البيانات Firebase Realtime Database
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
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/[.#$\[\]/]/g, "_");
}

function dmThreadKey(uidA, uidB) {
  return [uidA, uidB].sort().join("__");
}

function isMe(uid) {
  return uid === state.currentUser.uid;
}

function updateConnectionLabels() {
  const realCount = Math.max(
    state.remoteOnlineUsers.length + (state.isLoggedIn && !state.remoteOnlineUsers.some((u) => u.uid === state.currentUser.uid) ? 1 : 0),
    state.isLoggedIn ? 1 : state.remoteOnlineUsers.length || 1
  );
  if (el.landingOnlineCount) {
    el.landingOnlineCount.textContent = String(realCount);
  }
  if (el.connectionStatusText) {
    el.connectionStatusText.classList.toggle("offline", !rtdb.connected);
    const label = rtdb.connected ? "متصل أونلاين (Firebase)" : "وضع محلي مؤقت";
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
  const realOthers = state.remoteOnlineUsers.filter((u) => u.uid !== state.currentUser.uid);
  const combined = [...realOthers];
  if (state.botPulse || realOthers.length === 0) {
    for (const demo of DEMO_MEMBERS) {
      if (!combined.some((u) => u.uid === demo.uid)) {
        combined.push(demo);
      }
    }
  }
  state.members = combined;
}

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
      if (rtdb.connected && state.isLoggedIn) {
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
  } catch (err) {
    console.warn("Firebase offline fallback:", err);
    rtdb.connected = false;
    updateConnectionLabels();
  }
}

function syncPresenceToFirebase() {
  if (!rtdb.ready || !state.isLoggedIn) return;
  const { ref, set, onDisconnect } = rtdb.api;
  const u = state.currentUser;
  const userRef = ref(rtdb.db, `onlineUsers/${u.uid}`);
  onDisconnect(userRef).remove().catch(() => {});
  const payload = stripUndefined({
    uid: u.uid,
    ip: u.ip,
    name: u.name,
    bio: u.bio || "",
    avatarUrl: (u.avatarUrl || "").length < 180000 ? u.avatarUrl : "",
    color: u.color,
    msgColor: u.msgColor,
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
    bubbleStyle: u.bubbleStyle || "glass",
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
      if (!isSuperAdminProtected(state.currentUser)) {
        let changed = false;
        if (myRemote.rank && myRemote.rank !== state.currentUser.rank) {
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
    if (!document.getElementById("adminModal").classList.contains("hidden")) {
      renderAdminModal();
    }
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
    if (!document.getElementById("adminModal").classList.contains("hidden")) {
      renderAdminModal();
    }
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

    if (roomId === state.activeRoomId) {
      renderMessages();
    }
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
    set(newRef, stripUndefined(msg)).catch((err) => {
      console.warn("Firebase send error:", err);
      showToast("⚠️ تعذر مزامنة الرسالة مع الخادم");
    });
  } else {
    msg.id = msg.id || `m_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
    list.push(msg);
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
              newIncoming = { name: m.senderName || "عضو", peerUid };
            }
          }
        }
      }
    }

    rtdb.initialDmLoaded = true;
    updateDmBadge();
    renderMembers();
    if (!document.getElementById("dmWindowModal").classList.contains("hidden") && state.activeDmUid) {
      renderDmMessages();
    }
    if (newIncoming) {
      showToast(`💬 رسالة خاصة جديدة من ${newIncoming.name}`);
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
    checkIfCurrentUserBanned();
    if (!document.getElementById("adminModal").classList.contains("hidden")) {
      renderAdminModal();
    }
  });
}

function listenSystem() {
  if (!rtdb.ready) return;
  const { ref, onValue } = rtdb.api;
  onValue(ref(rtdb.db, "system"), (snap) => {
    const val = snap.val();
    if (!val) return;
    if (typeof val.pinnedText === "string") {
      state.pinnedText = val.pinnedText;
      el.pinnedMessageContent.textContent = val.pinnedText;
    }
    if (typeof val.allowGuests === "boolean") {
      state.allowGuests = val.allowGuests;
      el.allowGuestsToggle.checked = val.allowGuests;
    }
    if (typeof val.slowMode === "boolean") {
      state.slowMode = val.slowMode;
      el.slowModeToggle.checked = val.slowMode;
    }
    if (Array.isArray(val.badWords)) {
      state.badWords = val.badWords;
    }
    if (val.rolePermissions) {
      for (const [k, cfg] of Object.entries(val.rolePermissions)) {
        if (k !== "super_admin" && state.rolePermissions[k]) {
          state.rolePermissions[k].locked = Boolean(cfg.locked);
          if (cfg.perms) state.rolePermissions[k].perms = { ...state.rolePermissions[k].perms, ...cfg.perms };
        }
      }
    }
    if (!document.getElementById("adminModal").classList.contains("hidden")) {
      renderAdminModal();
    }
  });
}

function syncSystemToFirebase() {
  if (!rtdb.ready) return;
  const { ref, set } = rtdb.api;
  set(ref(rtdb.db, "system"), stripUndefined({
    pinnedText: state.pinnedText,
    allowGuests: state.allowGuests,
    slowMode: state.slowMode,
    badWords: state.badWords,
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
      { name: "『ksa』 سهم آلقلوب", email: "admin@nabd.chat", pass: "123456", rank: "super_admin", gender: "ذكر" }
    ];
    for (const acc of remote) {
      if (acc && acc.name && !merged.some((x) => x.name === acc.name)) {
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
   الصلاحيات والتحقق الأساسي
   ===================================================================== */
function hasPerm(permKey) {
  const rank = state.currentUser.rank;
  if (rank === "super_admin") return true;
  const rp = state.rolePermissions[rank];
  return Boolean(rp?.perms?.[permKey]);
}

function canUseNickPerks(userObj = state.currentUser) {
  return Boolean(
    userObj.isRegistered ||
    userObj.nickPerksGranted ||
    userObj.rank === "super_admin" ||
    userObj.rank === "owner"
  );
}

function isOwnerOrSuper(userObj = state.currentUser) {
  return userObj.rank === "owner" || userObj.rank === "super_admin";
}

function isSuperAdminProtected(target) {
  return target?.rank === "super_admin";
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
  el.landingScreen.classList.add("hidden");
  el.appShell.classList.remove("hidden");
  syncUserCard();
  syncComposerFormatUI();
  rebuildMembersList();
  renderRooms();
  renderMembers();
  renderMessages();
  updateDmBadge();
  syncPresenceToFirebase();
  updateConnectionLabels();
}

function logoutToLanding() {
  state.isLoggedIn = false;
  removePresenceFromFirebase();
  el.appShell.classList.add("hidden");
  el.landingScreen.classList.remove("hidden");
  toggleSidebar(false);
  updateConnectionLabels();
}

function addAdminLog(text) {
  state.adminLogs.unshift(`${formatNow()} — ${text}`);
  state.adminLogs = state.adminLogs.slice(0, 30);
}

function createStyledNameElement(userObj, tag = "span") {
  const bgClass = userObj.nickGif || userObj.nickBg || "";
  const movingClass = userObj.movingNick ? `moving-nick ${userObj.movingNick}` : "";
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
  if (!movingClass) elName.style.color = userObj.color || "#f8fafc";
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
    avEl.textContent = userObj.name.replace(/[^\p{L}\p{N}]/gu, "").charAt(0) || userObj.name.trim().charAt(0);
    avEl.style.background = `linear-gradient(135deg, ${userObj.color || "#0ea5e9"}, #312e81)`;
  }
  avEl.style.borderColor = userObj.ringColor || "#ec4899";
  avEl.style.boxShadow = `0 0 10px ${userObj.ringColor || "#ec4899"}66`;
}

function createStyledAvatar(userObj) {
  const av = document.createElement("span");
  av.className = `avatar ${getAvatarAnimClass(userObj)}`;
  fillAvatarElement(av, userObj);
  const dot = document.createElement("i");
  dot.className = `avatar-status-dot ${userObj.busy ? "busy" : ""}`;
  av.appendChild(dot);
  return av;
}

function getAvatarAnimClass(userObj) {
  if (userObj.avatarAnim && userObj.avatarAnim !== "none") return `anim-${userObj.avatarAnim}`;
  return "";
}

function checkIfCurrentUserBanned() {
  if (isSuperAdminProtected(state.currentUser)) {
    el.banLockOverlay.classList.add("hidden");
    return false;
  }
  const ipMatch = state.bannedIps.find((b) => b.ip === state.currentUser.ip);
  if (ipMatch) {
    el.banLockTitle.textContent = "تم حجب IP الخاص بك بالكامل";
    el.banLockReason.textContent = "تم إخراجك ومنع دخولك للموقع من قِبل الإدارة.";
    el.banLockTarget.textContent = ipMatch.ip;
    el.banLockOverlay.classList.remove("hidden");
    removePresenceFromFirebase();
    return true;
  }
  const nameMatch = state.bannedNames.find(
    (b) => b.name.toLowerCase() === state.currentUser.name.trim().toLowerCase()
  );
  if (nameMatch) {
    el.banLockTitle.textContent = "تم حجب الاسم المستخدم";
    el.banLockReason.textContent = "هذا الاسم محجوب في الموقع، ولا يمكنك المشاركة به.";
    el.banLockTarget.textContent = nameMatch.name;
    el.banLockOverlay.classList.remove("hidden");
    removePresenceFromFirebase();
    return true;
  }
  el.banLockOverlay.classList.add("hidden");
  return false;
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
  el.dmsList.textContent = "";

  const rankOrder = ["owner", "super_admin", "admin", "moderator", "host", "plus", "verified", "member"];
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
      card.className = `member-card-pro ${rKey === "super_admin" || rKey === "owner" ? "card-highlight-super" : ""}`;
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
      const onlineTag = m.isDemo ? "" : "🟢 ";
      bioLine.textContent = m.muted ? "🔇 مكتوم مؤقتاً" : `${onlineTag}${m.bio || rInfo.label}`;
      textCol.append(nameRow, bioLine);
      right.appendChild(textCol);

      const leftEmblem = document.createElement("span");
      leftEmblem.className = "member-rank-emblem";
      leftEmblem.textContent = rInfo.emblem;
      card.append(right, leftEmblem);

      card.addEventListener("click", () => {
        if (isMe(m.uid)) openSettingsStudio();
        else openMemberActionPopup(m);
      });
      el.membersGroupedContainer.appendChild(card);

      if (!isMe(m.uid)) {
        const dmItem = document.createElement("li");
        dmItem.className = "member-item";
        const info = document.createElement("div");
        info.className = "member-info";
        info.appendChild(createStyledAvatar(m));
        const meta = document.createElement("div");
        meta.className = "member-meta";
        meta.appendChild(createStyledNameElement(m, "span"));
        const lastMsg =