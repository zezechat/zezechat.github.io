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
        const lastMsg = (state.dmThreads[m.uid] || []).slice(-1)[0];
        if (lastMsg) {
          const preview = document.createElement("small");
          preview.style.color = "#94a3b8";
          preview.textContent = lastMsg.text.slice(0, 28);
          meta.appendChild(preview);
        }
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mini-action-btn";
        btn.textContent = "فتح الخاص";
        btn.addEventListener("click", () => openDmWithMember(m));
        info.appendChild(meta);
        dmItem.append(info, btn);
        el.dmsList.appendChild(dmItem);
      }
    }
  }
}

/* =====================================================================
   نافذة إجراءات العضو عند الضغط على اسمه (خاص - كتم - طرد - حجب - منح)
   ===================================================================== */
function openMemberActionPopup(member) {
  state.actionTargetUid = member.uid;
  el.actionTargetAvatar.className = `avatar avatar-lg ${getAvatarAnimClass(member)}`;
  fillAvatarElement(el.actionTargetAvatar, member);

  el.actionTargetNameWrap.textContent = "";
  el.actionTargetNameWrap.appendChild(createStyledNameElement(member, "strong"));
  if (member.blueVerified) {
    const t = document.createElement("span");
    t.className = "blue-verified-badge";
    el.actionTargetNameWrap.appendChild(t);
  }

  el.actionTargetRankBadge.className = `rank-badge rank-${member.rank}`;
  el.actionTargetRankBadge.textContent = RANKS[member.rank]?.label || "عضو";
  el.actionTargetStatusTag.textContent = member.isRegistered ? "عضو مسجل" : (member.nickPerksGranted ? "زائر ممنوح ✨" : "زائر");
  el.actionTargetBio.textContent = member.bio || "لا توجد نبذة";

  const targetProtected = isSuperAdminProtected(member);
  el.superAdminProtectedNotice.classList.toggle("hidden", !targetProtected);

  el.memberActionButtonsGrid.textContent = "";

  const dmBtn = document.createElement("button");
  dmBtn.type = "button";
  dmBtn.className = "action-popup-btn primary";
  dmBtn.textContent = "💬 إرسال خاص";
  dmBtn.addEventListener("click", () => {
    closeModal("memberActionModal");
    openDmWithMember(member);
  });
  el.memberActionButtonsGrid.appendChild(dmBtn);

  if (isOwnerOrSuper(state.currentUser) || hasPerm("grantNickPerks")) {
    const grantBtn = document.createElement("button");
    grantBtn.type = "button";
    grantBtn.className = "action-popup-btn grant";
    grantBtn.textContent = member.nickPerksGranted ? "🎁 سحب مميزات النك والزخارف" : "🎁 منح مميزات النك (خلفيات وحركات)";
    grantBtn.disabled = targetProtected;
    grantBtn.addEventListener("click", () => {
      member.nickPerksGranted = !member.nickPerksGranted;
      if (!member.isDemo) updateRemoteMemberInFirebase(member.uid, { nickPerksGranted: member.nickPerksGranted });
      addAdminLog(`${member.nickPerksGranted ? "منح" : "سحب"} مميزات النك لـ ${member.name}`);
      showToast(`${member.nickPerksGranted ? "✅ تم منح" : "تم سحب"} مميزات النك لـ ${member.name}`);
      renderMembers();
      openMemberActionPopup(member);
    });
    el.memberActionButtonsGrid.appendChild(grantBtn);
  }

  if (hasPerm("mute")) {
    const muteBtn = document.createElement("button");
    muteBtn.type = "button";
    muteBtn.className = "action-popup-btn";
    muteBtn.textContent = member.muted ? "🔊 فك الكتم" : "🔇 كتم";
    muteBtn.disabled = targetProtected;
    muteBtn.addEventListener("click", () => {
      member.muted = !member.muted;
      if (!member.isDemo) updateRemoteMemberInFirebase(member.uid, { muted: member.muted });
      addAdminLog(`${member.muted ? "كتم" : "فك كتم"} ${member.name}`);
      renderMembers();
      openMemberActionPopup(member);
      showToast(`${member.muted ? "🔇 تم كتم" : "🔊 تم فك كتم"} ${member.name}`);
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
      if (!member.isDemo) updateRemoteMemberInFirebase(member.uid, { kicked: true });
      state.members = state.members.filter((x) => x.uid !== member.uid);
      addAdminLog(`طرد ${member.name} من الشات`);
      closeModal("memberActionModal");
      renderMembers();
      showToast(`🥾 تم طرد ${member.name}`);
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
      banByName(member.name);
    });
    el.memberActionButtonsGrid.appendChild(banNameBtn);

    const banIpBtn = document.createElement("button");
    banIpBtn.type = "button";
    banIpBtn.className = "action-popup-btn danger";
    banIpBtn.textContent = "🚫 حجب IP";
    banIpBtn.disabled = targetProtected;
    banIpBtn.addEventListener("click", () => {
      closeModal("memberActionModal");
      banByIp(member.ip, member.name);
    });
    el.memberActionButtonsGrid.appendChild(banIpBtn);
  }

  openModal("memberActionModal");
}

function openDmWithMember(member) {
  state.activeDmUid = member.uid;
  state.dmUnreadTotal = 0;
  updateDmBadge();
  fillAvatarElement(el.dmPeerAvatar, member);
  el.dmPeerName.textContent = `💬 خاص: ${member.name}`;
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
    empty.textContent = "ابدأ المحادثة الخاصة المباشرة الآن...";
    el.dmMessagesViewport.appendChild(empty);
    return;
  }
  for (const m of list) {
    const div = document.createElement("div");
    div.className = `dm-msg ${isMe(m.uid) ? "own" : "other"}`;
    const body = document.createElement("span");
    body.textContent = m.text;
    const t = document.createElement("time");
    t.textContent = m.time;
    div.append(body, t);
    el.dmMessagesViewport.appendChild(div);
  }
  el.dmMessagesViewport.scrollTop = el.dmMessagesViewport.scrollHeight;
}

function updateDmBadge() {
  el.dmBadge.classList.toggle("hidden", state.dmUnreadTotal <= 0);
  el.dmBadge.textContent = String(state.dmUnreadTotal);
}

function renderMessages() {
  const rawList = state.messagesByRoom[state.activeRoomId] || [];
  const filtered = state.searchTerm
    ? rawList.filter((m) => (m.text || m.question || "").toLowerCase().includes(state.searchTerm.toLowerCase()))
    : rawList;

  el.messagesContainer.textContent = "";

  if (!filtered.length) {
    const emptyRow = document.createElement("div");
    emptyRow.className = "message-row system";
    const card = document.createElement("div");
    card.className = "gift-card";
    card.textContent = rtdb.connected
      ? "🟢 الغرفة متصلة أونلاين الآن — اكتب أول رسالة لتظهر للجميع!"
      : "💬 اكتب رسالتك هنا لبدء المحادثة في الغرفة";
    emptyRow.appendChild(card);
    el.messagesContainer.appendChild(emptyRow);
  }

  for (const msg of filtered) {
    if (msg.kind === "gift" || msg.kind === "broadcast") {
      const row = document.createElement("div");
      row.className = "message-row system";
      const card = document.createElement("div");
      card.className = "gift-card";
      card.textContent = msg.text;
      row.appendChild(card);
      el.messagesContainer.appendChild(row);
      continue;
    }

    const isOwn = isMe(msg.uid);
    const row = document.createElement("article");
    row.className = `message-row ${isOwn ? "own" : "other"}`;
    row.appendChild(createStyledAvatar(msg));

    const bubble = document.createElement("div");
    bubble.className = `message-bubble style-${msg.bubbleStyle || "glass"}`;
    if (msg.font) bubble.style.fontFamily = msg.font;

    const meta = document.createElement("div");
    meta.className = "message-meta";
    const nameEl = createStyledNameElement(msg, "span");
    nameEl.addEventListener("click", () => {
      if (isOwn) openSettingsStudio();
      else {
        const peer = state.members.find((m) => m.uid === msg.uid) || {
          uid: msg.uid, ip: msg.ip || "غير متوفر", name: msg.name, bio: "", avatarUrl: msg.avatarUrl || "",
          color: msg.color, ringColor: msg.ringColor, nickBg: msg.nickBg, movingNick: msg.movingNick,
          nickGif: msg.nickGif, rank: msg.rank || "member", blueVerified: msg.blueVerified,
          avatarAnim: msg.avatarAnim, muted: false
        };
        openMemberActionPopup(peer);
      }
    });
    meta.appendChild(nameEl);

    if (msg.blueVerified || RANKS[msg.rank]?.verified) {
      const tick = document.createElement("span");
      tick.className = "blue-verified-badge";
      meta.appendChild(tick);
    }

    const rBadge = document.createElement("span");
    rBadge.className = `rank-badge rank-${msg.rank}`;
    rBadge.textContent = RANKS[msg.rank]?.label || "عضو";
    meta.appendChild(rBadge);

    const time = document.createElement("time");
    time.className = "message-time";
    time.textContent = msg.time;
    meta.appendChild(time);
    bubble.appendChild(meta);

    if (msg.replyTo) {
      const q = document.createElement("div");
      q.className = "message-quote";
      q.textContent = `${msg.replyTo.name}: ${msg.replyTo.text}`;
      bubble.appendChild(q);
    }

    if (msg.kind === "poll") {
      bubble.appendChild(buildPollElement(msg));
    } else if (msg.kind === "voice") {
      bubble.appendChild(buildVoiceElement(msg));
    } else if (msg.kind === "image") {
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
      const wrap = document.createElement("div");
      wrap.className = "chat-media-wrap";
      const vid = document.createElement("video");
      vid.className = "chat-media-video";
      vid.src = msg.mediaUrl;
      vid.controls = true;
      vid.playsInline = true;
      wrap.appendChild(vid);
      bubble.appendChild(wrap);
    } else {
      const p = document.createElement("p");
      p.className = "message-text";
      p.textContent = msg.text;
      if (msg.msgColor) p.style.color = msg.msgColor;
      if (msg.msgBold) p.style.fontWeight = "900";
      if (msg.msgItalic) p.style.fontStyle = "italic";
      bubble.appendChild(p);
    }

    const reactBar = document.createElement("div");
    reactBar.className = "reactions-bar";
    const counts = msg.reactions || {};
    for (const emoji of QUICK_REACTIONS) {
      const count = counts[emoji] || 0;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `react-chip ${count > 0 ? "active" : ""}`;
      chip.textContent = count > 0 ? `${emoji} ${count}` : emoji;
      chip.addEventListener("click", () => {
        msg.reactions = msg.reactions || {};
        msg.reactions[emoji] = (msg.reactions[emoji] || 0) + 1;
        if (rtdb.ready && msg.id) {
          const { ref, set } = rtdb.api;
          set(ref(rtdb.db, `messages/${state.activeRoomId}/${msg.id}/reactions`), stripUndefined(msg.reactions)).catch(() => {});
        }
        awardXp(5);
        renderMessages();
      });
      reactBar.appendChild(chip);
    }
    bubble.appendChild(reactBar);

    const actions = document.createElement("div");
    actions.className = "message-actions";
    const replyBtn = document.createElement("button");
    replyBtn.type = "button";
    replyBtn.className = "msg-action-btn";
    replyBtn.textContent = "رد";
    replyBtn.addEventListener("click", () => setReply(msg));
    actions.appendChild(replyBtn);

    if (!isOwn) {
      const dmBtn = document.createElement("button");
      dmBtn.type = "button";
      dmBtn.className = "msg-action-btn";
      dmBtn.textContent = "خاص";
      dmBtn.addEventListener("click", () => {
        const peer = state.members.find((m) => m.uid === msg.uid) || {
          uid: msg.uid, name: msg.name, avatarUrl: msg.avatarUrl || "", color: msg.color, ringColor: msg.ringColor
        };
        openDmWithMember(peer);
      });
      actions.appendChild(dmBtn);
    }

    if (canModerate()) {
      const pinBtn = document.createElement("button");
      pinBtn.type = "button";
      pinBtn.className = "msg-action-btn";
      pinBtn.textContent = "تثبيت";
      pinBtn.addEventListener("click", () => {
        state.pinnedText = `${msg.name}: ${msg.text || msg.question || "وسائط مثبتة"}`;
        el.pinnedMessageContent.textContent = state.pinnedText;
        syncSystemToFirebase();
        addAdminLog(`تثبيت رسالة ${msg.name}`);
        showToast("تم تثبيت الرسالة للجميع");
      });
      actions.appendChild(pinBtn);
    }

    if (isOwn || canModerate()) {
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "msg-action-btn danger";
      delBtn.textContent = "حذف";
      delBtn.addEventListener("click", () => {
        state.messagesByRoom[state.activeRoomId] = rawList.filter((x) => x.id !== msg.id);
        if (rtdb.ready && msg.id) {
          const { ref, remove } = rtdb.api;
          remove(ref(rtdb.db, `messages/${state.activeRoomId}/${msg.id}`)).catch(() => {});
        }
        renderMessages();
      });
      actions.appendChild(delBtn);
    }

    bubble.appendChild(actions);
    row.appendChild(bubble);
    el.messagesContainer.appendChild(row);
  }

  if (state.isAtBottom) {
    el.messagesViewport.scrollTop = el.messagesViewport.scrollHeight;
  }
}

/* =====================================================================
   استوديو Nick Customization (Nick Bg / Moving Nicks / Nick Gif)
   ===================================================================== */
function openNickStudio() {
  const u = state.currentUser;
  state.nickDraft = {
    nickBg: u.nickBg || "",
    movingNick: u.movingNick || "",
    nickGif: u.nickGif || ""
  };
  el.nickCustomNameInput.value = u.name;
  const unlocked = canUseNickPerks(u);
  el.nickPerksLockBanner.classList.toggle("hidden", unlocked);
  el.saveNickCustomBtn.disabled = !unlocked;
  renderNickCustomizationGrids(unlocked);
  renderNickLivePreview();
  openModal("nickCustomModal");
}

function renderNickLivePreview() {
  const previewObj = {
    ...state.currentUser,
    name: el.nickCustomNameInput.value.trim() || state.currentUser.name,
    nickBg: state.nickDraft.nickBg,
    movingNick: state.nickDraft.movingNick,
    nickGif: state.nickDraft.nickGif
  };
  el.nickLivePreview.textContent = "";
  el.nickLivePreview.appendChild(createStyledNameElement(previewObj, "span"));
}

function renderNickCustomizationGrids(unlocked) {
  el.nickBgGrid.textContent = "";
  for (const cls of NICK_BG_LIST) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `nick-swatch-tile ${cls} ${state.nickDraft.nickBg === cls ? "selected" : ""}`;
    btn.textContent = "نك";
    btn.disabled = !unlocked;
    btn.addEventListener("click", () => {
      state.nickDraft.nickBg = state.nickDraft.nickBg === cls ? "" : cls;
      if (state.nickDraft.nickBg) state.nickDraft.nickGif = "";
      renderNickCustomizationGrids(unlocked);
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
    span.textContent = "متحرك";
    btn.appendChild(span);
    btn.disabled = !unlocked;
    btn.addEventListener("click", () => {
      state.nickDraft.movingNick = state.nickDraft.movingNick === cls ? "" : cls;
      renderNickCustomizationGrids(unlocked);
      renderNickLivePreview();
    });
    el.movingNickGrid.appendChild(btn);
  }

  el.nickGifGrid.textContent = "";
  for (const cls of NICK_GIF_LIST) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `nick-swatch-tile ${cls} ${state.nickDraft.nickGif === cls ? "selected" : ""}`;
    btn.textContent = "GIF";
    btn.disabled = !unlocked;
    btn.addEventListener("click", () => {
      state.nickDraft.nickGif = state.nickDraft.nickGif === cls ? "" : cls;
      if (state.nickDraft.nickGif) state.nickDraft.nickBg = "";
      renderNickCustomizationGrids(unlocked);
      renderNickLivePreview();
    });
    el.nickGifGrid.appendChild(btn);
  }
}

/* =====================================================================
   لوحة إدارة الشات الكاملة + منح وقفل الصلاحيات (مع ثبات السوبر إدارة)
   ===================================================================== */
function renderAdminModal() {
  el.adminMembersList.textContent = "";
  const seen = new Set();
  const allTargets = [state.currentUser, ...state.members].filter((m) => {
    if (!m || !m.uid || seen.has(m.uid)) return false;
    seen.add(m.uid);
    return true;
  });

  for (const m of allTargets) {
    const isProtectedSuper = isSuperAdminProtected(m);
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
    metaTag.style.color = isProtectedSuper ? "#fde68a" : "#94a3b8";
    metaTag.textContent = isProtectedSuper ? "🛡️ سوبر إدارة (ثابت ومحصّن)" : `IP: ${m.ip || "—"}`;
    top.append(left, metaTag);

    const controls = document.createElement("div");
    controls.className = "admin-member-controls";

    const rankSel = document.createElement("select");
    rankSel.className = "admin-rank-select";
    rankSel.disabled = isProtectedSuper || !hasPerm("editRanks");
    for (const [k, v] of Object.entries(RANKS)) {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = `الرتبة: ${v.label}`;
      opt.selected = m.rank === k;
      rankSel.appendChild(opt);
    }
    rankSel.addEventListener("change", () => {
      if (isProtectedSuper) return;
      m.rank = rankSel.value;
      if (RANKS[m.rank].verified) m.blueVerified = true;
      if (m.rank === "super_admin" || m.rank === "owner") m.nickPerksGranted = true;
      if (isMe(m.uid)) syncPresenceToFirebase();
      else if (!m.isDemo) updateRemoteMemberInFirebase(m.uid, { rank: m.rank, blueVerified: m.blueVerified, nickPerksGranted: m.nickPerksGranted });
      addAdminLog(`تعديل رتبة ${m.name} إلى ${RANKS[m.rank].label}`);
      syncUserCard();
      renderMembers();
      renderMessages();
      renderAdminModal();
      showToast(`تم تعديل رتبة ${m.name} إلى ${RANKS[m.rank].label}`);
    });
    controls.appendChild(rankSel);

    if (isOwnerOrSuper(state.currentUser) || hasPerm("grantNickPerks")) {
      const grantBtn = document.createElement("button");
      grantBtn.type = "button";
      grantBtn.className = "mini-action-btn gold";
      grantBtn.textContent = m.nickPerksGranted ? "مميزات النك ✓" : "+ منح مميزات النك";
      grantBtn.disabled = isProtectedSuper;
      grantBtn.addEventListener("click", () => {
        m.nickPerksGranted = !m.nickPerksGranted;
        if (!m.isDemo && !isMe(m.uid)) updateRemoteMemberInFirebase(m.uid, { nickPerksGranted: m.nickPerksGranted });
        addAdminLog(`${m.nickPerksGranted ? "منح" : "سحب"} مميزات النك لـ ${m.name}`);
        renderMembers();
        renderAdminModal();
      });
      controls.appendChild(grantBtn);
    }

    const verifyBtn = document.createElement("button");
    verifyBtn.type = "button";
    verifyBtn.className = "mini-action-btn";
    verifyBtn.textContent = m.blueVerified ? "إلغاء الأزرق" : "توثيق ✓";
    verifyBtn.disabled = isProtectedSuper;
    verifyBtn.addEventListener("click", () => {
      m.blueVerified = !m.blueVerified;
      if (isMe(m.uid)) syncPresenceToFirebase();
      else if (!m.isDemo) updateRemoteMemberInFirebase(m.uid, { blueVerified: m.blueVerified });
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
    muteBtn.disabled = isProtectedSuper || !hasPerm("mute");
    muteBtn.addEventListener("click", () => {
      m.muted = !m.muted;
      if (isMe(m.uid)) syncPresenceToFirebase();
      else if (!m.isDemo) updateRemoteMemberInFirebase(m.uid, { muted: m.muted });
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
      kickBtn.disabled = isProtectedSuper || !hasPerm("kick");
      kickBtn.addEventListener("click", () => {
        if (!m.isDemo) updateRemoteMemberInFirebase(m.uid, { kicked: true });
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
    banNameBtn.disabled = isProtectedSuper || !hasPerm("ban");
    banNameBtn.addEventListener("click", () => banByName(m.name));
    controls.appendChild(banNameBtn);

    const banIpBtn = document.createElement("button");
    banIpBtn.type = "button";
    banIpBtn.className = "mini-action-btn danger";
    banIpBtn.textContent = "حجب IP";
    banIpBtn.disabled = isProtectedSuper || !hasPerm("ban");
    banIpBtn.addEventListener("click", () => banByIp(m.ip, m.name));
    controls.appendChild(banIpBtn);

    card.append(top, controls);
    el.adminMembersList.appendChild(card);
  }

  el.adminPermissionsList.textContent = "";
  for (const [roleKey, roleCfg] of Object.entries(state.rolePermissions)) {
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
      lockBtn.disabled = !isOwnerOrSuper(state.currentUser);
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
      cb.disabled = roleCfg.immutable || roleCfg.locked || !isOwnerOrSuper(state.currentUser);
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
    li.className = "board-item";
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
    li.append(left, right);
    el.adminRoomsList.appendChild(li);
  }

  el.bannedIpsList.textContent = "";
  if (!state.bannedIps.length) {
    const li = document.createElement("li");
    li.className = "board-item";
    li.textContent = "لا توجد عناوين IP محجوبة حالياً.";
    el.bannedIpsList.appendChild(li);
  } else {
    for (const item of state.bannedIps) {
      const li = document.createElement("li");
      li.className = "board-item";
      const txt = document.createElement("span");
      txt.textContent = `${item.ip} (${item.label})`;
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

function banByIp(ip, label = "مستخدم") {
  if (!ip) return;
  const target = [state.currentUser, ...state.members].find((m) => m.ip === ip);
  if (isSuperAdminProtected(target)) {
    showToast("🛡️ لا يمكن حجب IP السوبر إدارة لأن رتبته ثابتة ومحمية");
    return;
  }
  const entry = { ip, label, bannedBy: state.currentUser.name };
  if (!state.bannedIps.some((b) => b.ip === ip)) {
    state.bannedIps.push(entry);
  }
  if (rtdb.ready) {
    const { ref, set } = rtdb.api;
    set(ref(rtdb.db, `bans/ips/${safeFbKey(ip)}`), stripUndefined(entry)).catch(() => {});
  }
  state.members = state.members.filter((m) => m.ip !== ip);
  addAdminLog(`حجب IP كامل (${ip})`);
  renderMembers();
  renderAdminModal();
  checkIfCurrentUserBanned();
  showToast(`⛔ تم حجب IP (${ip}) وإخراجه من الموقع`);
}

function banByName(name) {
  const clean = (name || "").trim();
  if (!clean) return;
  const target = [state.currentUser, ...state.members].find((m) => m.name.toLowerCase() === clean.toLowerCase());
  if (isSuperAdminProtected(target)) {
    showToast("🛡️ لا يمكن حجب اسم السوبر إدارة لأن رتبته ثابتة ومحمية");
    return;
  }
  const entry = { name: clean, bannedBy: state.currentUser.name };
  if (!state.bannedNames.some((b) => b.name.toLowerCase() === clean.toLowerCase())) {
    state.bannedNames.push(entry);
  }
  if (rtdb.ready) {
    const { ref, set } = rtdb.api;
    set(ref(rtdb.db, `bans/names/${safeFbKey(clean)}`), stripUndefined(entry)).catch(() => {});
  }
  state.members = state.members.filter((m) => m.name.toLowerCase() !== clean.toLowerCase());
  addAdminLog(`حجب الاسم (${clean})`);
  renderMembers();
  renderAdminModal();
  checkIfCurrentUserBanned();
  showToast(`⛔ تم حجب الاسم: ${clean}`);
}

function buildPollElement(msg) {
  const wrap = document.createElement("div");
  wrap.className = "poll-card";
  const q = document.createElement("div");
  q.className = "poll-question";
  q.textContent = `📊 ${msg.question}`;
  wrap.appendChild(q);
  const total = msg.options.reduce((a, o) => a + o.votes, 0) || 1;
  for (const opt of msg.options) {
    const pct = Math.round((opt.votes / total) * 100);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `poll-option-btn ${msg.votedOptionId === opt.id ? "voted" : ""}`;
    const fill = document.createElement("span");
    fill.className = "poll-fill";
    fill.style.width = `${pct}%`;
    const lbl = document.createElement("span");
    lbl.className = "poll-label";
    lbl.textContent = opt.label;
    const p = document.createElement("span");
    p.className = "poll-percent";
    p.textContent = `${pct}% (${opt.votes})`;
    btn.append(fill, lbl, p);
    btn.addEventListener("click", () => {
      if (msg.votedOptionId) {
        const prev = msg.options.find((o) => o.id === msg.votedOptionId);
        if (prev && prev.votes > 0) prev.votes -= 1;
      }
      msg.votedOptionId = opt.id;
      opt.votes += 1;
      if (rtdb.ready && msg.id) {
        const { ref, set } = rtdb.api;
        set(ref(rtdb.db, `messages/${state.activeRoomId}/${msg.id}/options`), stripUndefined(msg.options)).catch(() => {});
      }
      awardXp(10);
      renderMessages();
    });
    wrap.appendChild(btn);
  }
  return wrap;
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
  dur.textContent = msg.duration || "0:08";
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
  el.currentUserAvatar.className = `avatar avatar-md clickable-avatar ${getAvatarAnimClass(u)}`;
  fillAvatarElement(el.currentUserAvatar, u);

  const bgClass = u.nickGif || u.nickBg || "";
  const movingClass = u.movingNick ? `moving-nick ${u.movingNick}` : "";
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
}

function syncComposerFormatUI() {
  const u = state.currentUser;
  el.quickTextColorPicker.value = u.msgColor || "#fef3c7";
  el.quickFontSelect.value = u.font || "'Cairo', sans-serif";
  el.quickBubbleStyleSelect.value = u.bubbleStyle || "glass";
  el.quickBoldBtn.classList.toggle("active", Boolean(u.msgBold));
  el.quickItalicBtn.classList.toggle("active", Boolean(u.msgItalic));

  el.messageInput.style.color = u.msgColor || "#f8fafc";
  el.messageInput.style.fontFamily = u.font;
  el.messageInput.style.fontWeight = u.msgBold ? "800" : "400";
  el.messageInput.style.fontStyle = u.msgItalic ? "italic" : "normal";

  el.quickTextColorDots.textContent = "";
  for (const hex of QUICK_TEXT_COLORS) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `color-dot-btn ${u.msgColor?.toLowerCase() === hex.toLowerCase() ? "active" : ""}`;
    dot.style.background = hex;
    dot.title = `تغيير لون الكتابة إلى ${hex}`;
    dot.addEventListener("click", () => {
      u.msgColor = hex;
      syncComposerFormatUI();
    });
    el.quickTextColorDots.appendChild(dot);
  }
}

function openSettingsStudio() {
  const u = state.currentUser;
  el.settingsAvatarPreview.className = `avatar avatar-xl ${getAvatarAnimClass(u)}`;
  fillAvatarElement(el.settingsAvatarPreview, u);
  el.displayNameInput.value = u.name;
  el.bioInput.value = u.bio;
  el.nameColorInput.value = u.color;
  el.ringColorInput.value = u.ringColor || "#0ea5e9";
  el.avatarAnimSelect.value = u.avatarAnim;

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

function sendMediaMessage(kind, mediaUrl) {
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
    kind, mediaUrl, uid: u.uid, ip: u.ip, name: u.name, avatarUrl: u.avatarUrl,
    color: u.color, ringColor: u.ringColor, nickBg: u.nickBg, movingNick: u.movingNick, nickGif: u.nickGif,
    rank: u.rank, blueVerified: u.blueVerified, avatarAnim: u.avatarAnim, font: u.font,
    bubbleStyle: u.bubbleStyle, time: formatNow(), reactions: {}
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
    kind: "text", uid: u.uid, ip: u.ip, name: u.name, avatarUrl: u.avatarUrl, color: u.color,
    msgColor: u.msgColor, msgBold: u.msgBold, msgItalic: u.msgItalic, ringColor: u.ringColor,
    nickBg: u.nickBg, movingNick: u.movingNick, nickGif: u.nickGif, rank: u.rank,
    blueVerified: u.blueVerified, avatarAnim: u.avatarAnim, font: u.font, bubbleStyle: u.bubbleStyle,
    time: formatNow(), replyTo: state.replyTo ? { ...state.replyTo } : null, text: cleanText, reactions: {}
  });
  awardXp(15);
  clearReply();
  state.isAtBottom = true;
  renderMessages();
}

function renderPickers() {
  for (const emoji of EMOJIS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "emoji-item";
    btn.textContent = emoji;
    btn.addEventListener("click", () => {
      el.messageInput.value += emoji;
      el.messageInput.focus();
      el.emojiPicker.classList.add("hidden");
    });
    el.emojiGrid.appendChild(btn);
  }
  for (const s of STICKERS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sticker-btn";
    btn.textContent = s;
    btn.addEventListener("click", () => {
      sendTextMessage(s);
      el.emojiPicker.classList.add("hidden");
    });
    el.stickerGrid.appendChild(btn);
  }
  for (const g of GIFTS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gift-btn";
    btn.textContent = `${g.icon} ${g.name}`;
    btn.addEventListener("click", () => {
      pushRoomMessage(state.activeRoomId, {
        kind: "gift",
        text: `🎁 أرسل ${state.currentUser.name} هدية (${g.icon} ${g.name}) للغرفة (+${g.xp} XP)`
      });
      awardXp(g.xp);
      renderMessages();
      el.emojiPicker.classList.add("hidden");
    });
    el.giftGrid.appendChild(btn);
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
  document.getElementById("tabMembers").hidden = target !== "members";
  document.getElementById("tabRooms").hidden = target !== "rooms";
  document.getElementById("tabDms").hidden = target !== "dms";
}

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

  el.forgotPassBtn.addEventListener("click", () => {
    showToast("تم إرسال رابط استعادة كلمة المرور لبريدك المسجل.");
  });

  el.loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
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
    const isAdmin = identity === "『ksa』 سهم آلقلوب";
    if (!isAdmin && state.registeredAccounts.some((a) => a.name === identity || a.email === identity) && !foundAcc) {
      el.loginError.textContent = "كلمة المرور غير صحيحة.";
      el.loginError.classList.remove("hidden");
      return;
    }
    el.loginError.classList.add("hidden");
    closeModal("loginModal");
    enterChatAsUser({
      name: foundAcc ? foundAcc.name : identity,
      rank: isAdmin ? "super_admin" : (foundAcc?.rank || "verified"),
      isRegistered: true,
      nickPerksGranted: true,
      blueVerified: true,
      nickBg: isAdmin ? "nick-bg-royal-gold" : "",
      movingNick: isAdmin ? "moving-nick-royal-shimmer" : "",
      nickGif: ""
    });
  });

  el.guestForm.addEventListener("submit", (e) => {
    e.preventDefault();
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
      avatarAnim: "none",
      bubbleStyle: "glass"
    });
  });

  el.registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = el.regNameInput.value.trim();
    const email = el.regEmailInput.value.trim();
    const pass = el.regPasswordInput.value.trim();
    if (name.length < 2 || !email || pass.length < 4) {
      el.registerError.textContent = "يرجى تعبئة جميع الحقول بشكل صحيح.";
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
      bubbleStyle: "glass"
    });
    showToast("🎉 تم تسجيلك! يمكنك الآن تخصيص خلفية وحركات اسمك بحرية");
  });

  el.logoutBtn.addEventListener("click", logoutToLanding);

  el.openSidebarBtn.addEventListener("click", () => toggleSidebar(true));
  el.closeSidebarBtn.addEventListener("click", () => toggleSidebar(false));
  el.sidebarBackdrop.addEventListener("click", () => toggleSidebar(false));

  document.querySelectorAll(".drawer-nav-btn[data-tab]").forEach((tab) => {
    tab.addEventListener("click", () => switchDrawerTab(tab.dataset.tab));
  });
  el.drawerSearchFocusBtn.addEventListener("click", () => {
    switchDrawerTab("members");
    el.memberSearchInput.focus();
  });
  el.headerDmBtn.addEventListener("click", () => {
    switchDrawerTab("dms");
    toggleSidebar(true);
  });

  el.sendPhotoBtn.addEventListener("click", () => el.chatImageInput.click());
  el.sendVideoBtn.addEventListener("click", () => el.chatVideoInput.click());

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
      showToast("⚠️ الفيديو كبير للإرسال الأونلاين عبر الخادم (الحد 1.8MB)؛ تم عرضه محلياً فقط");
      const url = URL.createObjectURL(file);
      const u = state.currentUser;
      (state.messagesByRoom[state.activeRoomId] || []).push({
        id: `local_vid_${Date.now()}`, kind: "video", mediaUrl: url, uid: u.uid, name: u.name,
        avatarUrl: u.avatarUrl, color: u.color, ringColor: u.ringColor, nickBg: u.nickBg,
        movingNick: u.movingNick, nickGif: u.nickGif, rank: u.rank, blueVerified: u.blueVerified,
        avatarAnim: u.avatarAnim, font: u.font, bubbleStyle: u.bubbleStyle, time: formatNow(), reactions: {}
      });
      renderMessages();
    }
    el.chatVideoInput.value = "";
  });

  el.toggleChatFormatBtn.addEventListener("click", () => {
    el.chatFormatStrip.classList.toggle("hidden");
  });
  el.quickTextColorPicker.addEventListener("input", () => {
    state.currentUser.msgColor = el.quickTextColorPicker.value;
    syncComposerFormatUI();
  });
  el.quickFontSelect.addEventListener("change", () => {
    state.currentUser.font = el.quickFontSelect.value;
    syncUserCard();
    syncComposerFormatUI();
    syncPresenceToFirebase();
  });
  el.quickBubbleStyleSelect.addEventListener("change", () => {
    state.currentUser.bubbleStyle = el.quickBubbleStyleSelect.value;
    syncPresenceToFirebase();
  });
  el.quickBoldBtn.addEventListener("click", () => {
    state.currentUser.msgBold = !state.currentUser.msgBold;
    syncComposerFormatUI();
  });
  el.quickItalicBtn.addEventListener("click", () => {
    state.currentUser.msgItalic = !state.currentUser.msgItalic;
    syncComposerFormatUI();
  });

  el.openNickCustomBarBtn.addEventListener("click", openNickStudio);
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
    if (!canUseNickPerks(u)) {
      showToast("🔒 هذه الميزة للمسجلين أو عند المنح من المالك/السوبر إدارة");
      return;
    }
    const newName = el.nickCustomNameInput.value.trim();
    if (newName) u.name = newName;
    u.nickBg = state.nickDraft.nickBg;
    u.movingNick = state.nickDraft.movingNick;
    u.nickGif = state.nickDraft.nickGif;
    syncUserCard();
    syncPresenceToFirebase();
    renderMembers();
    renderMessages();
    closeModal("nickCustomModal");
    showToast("✨ تم حفظ وتطبيق تخصيص النك للجميع");
  });

  el.deleteNickCustomBtn.addEventListener("click", () => {
    const u = state.currentUser;
    u.nickBg = "";
    u.movingNick = "";
    u.nickGif = "";
    state.nickDraft = { nickBg: "", movingNick: "", nickGif: "" };
    renderNickCustomizationGrids(canUseNickPerks(u));
    renderNickLivePreview();
    syncUserCard();
    syncPresenceToFirebase();
    renderMembers();
    renderMessages();
    showToast("🗑️ تم حذف تخصيص النك");
  });

  el.openSettingsBtn.addEventListener("click", openSettingsStudio);
  el.headerProfileBtn.addEventListener("click", openSettingsStudio);
  el.currentUserAvatar.addEventListener("click", openSettingsStudio);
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
    u.avatarAnim = el.avatarAnimSelect.value;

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

  el.dmMessageForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = el.dmMessageInput.value.trim();
    if (!text || !state.activeDmUid) return;
    const thread = state.dmThreads[state.activeDmUid] || (state.dmThreads[state.activeDmUid] = []);
    const dmObj = {
      uid: state.currentUser.uid,
      senderName: state.currentUser.name,
      text,
      time: formatNow(),
      createdAt: Date.now()
    };

    const peer = state.members.find((m) => m.uid === state.activeDmUid);
    if (rtdb.ready && peer && !peer.isDemo) {
      const { ref, push, set } = rtdb.api;
      const key = dmThreadKey(state.currentUser.uid, state.activeDmUid);
      const dmRef = push(ref(rtdb.db, `dms/${key}`));
      dmObj.id = dmRef.key;
      state.seenDmIds.add(dmObj.id);
      thread.push(dmObj);
      set(dmRef, stripUndefined(dmObj)).catch(() => {});
    } else {
      thread.push(dmObj);
      if (peer && peer.isDemo) {
        setTimeout(() => {
          thread.push({
            uid: peer.uid,
            text: `تم استلام رسالتك الخاصة يا ${state.currentUser.name} ✨`,
            time: formatNow(),
            createdAt: Date.now()
          });
          if (!document.getElementById("dmWindowModal").classList.contains("hidden")) {
            renderDmMessages();
          } else {
            state.dmUnreadTotal += 1;
            updateDmBadge();
          }
        }, 850);
      }
    }

    el.dmMessageInput.value = "";
    renderDmMessages();
    renderMembers();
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

  document.querySelectorAll(".picker-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".picker-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const p = tab.dataset.picker;
      el.emojiGrid.classList.toggle("hidden", p !== "emojis");
      el.stickerGrid.classList.toggle("hidden", p !== "stickers");
      el.giftGrid.classList.toggle("hidden", p !== "gifts");
    });
  });

  el.memberSearchInput.addEventListener("input", renderMembers);
  el.toggleSearchBtn.addEventListener("click", () => {
    el.messageSearchBar.classList.toggle("hidden");
    el.messageSearchInput.focus();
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

  el.emojiBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    el.emojiPicker.classList.toggle("hidden");
  });
  document.addEventListener("click", (e) => {
    if (!el.emojiPicker.contains(e.target) && e.target !== el.emojiBtn) el.emojiPicker.classList.add("hidden");
  });

  el.voiceSimBtn.addEventListener("click", () => {
    const u = state.currentUser;
    pushRoomMessage(state.activeRoomId, {
      kind: "voice", uid: u.uid, ip: u.ip, name: u.name, avatarUrl: u.avatarUrl, color: u.color,
      ringColor: u.ringColor, nickBg: u.nickBg, movingNick: u.movingNick, nickGif: u.nickGif,
      rank: u.rank, blueVerified: u.blueVerified, avatarAnim: u.avatarAnim, bubbleStyle: u.bubbleStyle,
      time: formatNow(), duration: "0:09", reactions: {}
    });
    awardXp(20);
    renderMessages();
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

  el.toggleBotPulseBtn.classList.toggle("active", state.botPulse);
  el.toggleBotPulseBtn.textContent = state.botPulse ? "⚡ بوتات" : "🌐 أونلاين";
  el.toggleBotPulseBtn.addEventListener("click", () => {
    state.botPulse = !state.botPulse;
    el.toggleBotPulseBtn.classList.toggle("active", state.botPulse);
    el.toggleBotPulseBtn.textContent = state.botPulse ? "⚡ بوتات" : "🌐 أونلاين";
    rebuildMembersList();
    renderMembers();
  });

  el.editPinnedBtn.addEventListener("click", () => {
    if (!canModerate()) {
      showToast("🛡️ تعديل المثبت متاح للإدارة فقط");
      return;
    }
    state.pinnedText = "👑 تنبيه إداري: الشات متصل أونلاين الآن عبر Firebase Realtime Database!";
    el.pinnedMessageContent.textContent = state.pinnedText;
    syncSystemToFirebase();
    showToast("تم تحديث الإعلان المثبت للجميع");
  });

  const openAdmin = () => {
    if (!canModerate()) {
      showToast("🛡️ هذه اللوحة مخصصة للإدارة والمشرفين فقط");
      return;
    }
    renderAdminModal();
    openModal("adminModal");
  };
  el.openAdminPanelBtn.addEventListener("click", openAdmin);
  el.openAdminFromRoomsBtn.addEventListener("click", openAdmin);
  el.headerAdminBtn.addEventListener("click", openAdmin);

  el.manualIpBanForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const ip = el.manualIpInput.value.trim();
    if (!ip) return;
    banByIp(ip, "حجب يدوي");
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

  el.globalBroadcastForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!hasPerm("announce")) {
      showToast("🔒 ليس لديك صلاحية إرسال إعلان للشات");
      return;
    }
    const msg = el.globalBroadcastInput.value.trim();
    if (!msg) return;
    pushRoomMessage(state.activeRoomId, {
      kind: "broadcast",
      text: `📢 إعلان إداري: ${msg}`
    });
    state.pinnedText = `📢 ${msg}`;
    el.pinnedMessageContent.textContent = state.pinnedText;
    syncSystemToFirebase();
    addAdminLog(`إرسال إعلان للشات: ${msg}`);
    el.globalBroadcastInput.value = "";
    renderMessages();
    renderAdminModal();
    showToast("📢 تم إرسال الإعلان للجميع");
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

  el.demoRecoverBanBtn.addEventListener("click", () => {
    state.bannedIps = state.bannedIps.filter((b) => b.ip !== state.currentUser.ip);
    state.bannedNames = state.bannedNames.filter(
      (b) => b.name.toLowerCase() !== state.currentUser.name.trim().toLowerCase()
    );
    if (rtdb.ready) {
      const { ref, remove } = rtdb.api;
      remove(ref(rtdb.db, `bans/ips/${safeFbKey(state.currentUser.ip)}`)).catch(() => {});
      remove(ref(rtdb.db, `bans/names/${safeFbKey(state.currentUser.name)}`)).catch(() => {});
    }
    checkIfCurrentUserBanned();
    renderAdminModal();
    showToast("تم فك الحظر");
  });

  el.openPollBtn.addEventListener("click", () => openModal("pollModal"));
  el.pollForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = el.pollQuestionInput.value.trim();
    const o1 = el.pollOpt1Input.value.trim();
    const o2 = el.pollOpt2Input.value.trim();
    const o3 = el.pollOpt3Input.value.trim();
    if (!q || !o1 || !o2) return;
    const options = [{ id: "p1", label: o1, votes: 1 }, { id: "p2", label: o2, votes: 0 }];
    if (o3) options.push({ id: "p3", label: o3, votes: 0 });
    const u = state.currentUser;
    pushRoomMessage(state.activeRoomId, {
      kind: "poll", uid: u.uid, ip: u.ip, name: u.name, avatarUrl: u.avatarUrl, color: u.color,
      ringColor: u.ringColor, nickBg: u.nickBg, movingNick: u.movingNick, nickGif: u.nickGif,
      rank: u.rank, blueVerified: u.blueVerified, avatarAnim: u.avatarAnim, bubbleStyle: u.bubbleStyle,
      time: formatNow(), question: q, options, votedOptionId: "p1", reactions: {}
    });
    awardXp(25);
    el.pollForm.reset();
    closeModal("pollModal");
    renderMessages();
  });

  el.openLeaderboardBtn.addEventListener("click", () => {
    renderLeaderboard();
    openModal("leaderboardModal");
  });

  el.createRoomBtn.addEventListener("click", () => openModal("createRoomModal"));
  el.createRoomForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = el.newRoomNameInput.value.trim();
    const topic = el.newRoomTopicInput.value.trim();
    if (!name) return;
    const r = { id: `room_${Date.now()}`, name: `# ${name}`, topic, online: 1, unread: 0, locked: false, createdAt: Date.now() };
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

function startAmbientCommunityPulse() {
  const sampleLines = [
    "جربوا إرسال الرسائل الآن، جميع المستخدمين المتصلين يستقبلونها فوراً عبر Firebase 🔥",
    "اضغط على أي عضو في القائمة لتفتح لك أزرار خاص - كتم - طرد - حجب - منح 👑",
    "خلفيات وحركات النك في Nick Customization رهيبة للمسجلين والممنوحين ✨"
  ];
  setInterval(() => {
    if (el.appShell.classList.contains("hidden") || !state.botPulse) return;
    const demoPool = state.members.filter((m) => m.isDemo);
    if (!demoPool.length) return;
    const sender = demoPool[Math.floor(Math.random() * demoPool.length)];
    el.typingText.textContent = `${sender.name} يكتب الآن...`;
    el.typingIndicator.classList.remove("hidden");
    setTimeout(() => {
      el.typingIndicator.classList.add("hidden");
      if (!state.botPulse) return;
      const roomList = state.messagesByRoom[state.activeRoomId] || [];
      roomList.push({
        id: `amb_${Date.now()}`, kind: "text", uid: sender.uid, name: sender.name, avatarUrl: sender.avatarUrl,
        color: sender.color, msgColor: sender.msgColor, ringColor: sender.ringColor,
        nickBg: sender.nickBg, movingNick: sender.movingNick, nickGif: sender.nickGif,
        rank: sender.rank, blueVerified: sender.blueVerified, avatarAnim: sender.avatarAnim,
        bubbleStyle: sender.rank === "super_admin" ? "royal" : "glass",
        time: formatNow(), text: sampleLines[Math.floor(Math.random() * sampleLines.length)], reactions: {}
      });
      if (roomList.length > 80) roomList.shift();
      renderMessages();
    }, 1000);
  }, 15000);
}

function setReply(msg) {
  state.replyTo = { name: msg.name, text: (msg.text || msg.question || "وسائط").slice(0, 60) };
  el.replySender.textContent = state.replyTo.name;
  el.replySnippet.textContent = state.replyTo.text;
  el.replyPreview.classList.remove("hidden");
  el.messageInput.focus();
}

function clearReply() {
  state.replyTo = null;
  el.replyPreview.classList.add("hidden");
}

function canModerate() {
  return ["owner", "super_admin", "admin", "moderator"].includes(state.currentUser.rank);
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
startAmbientCommunityPulse();
initFirebaseRealtime();