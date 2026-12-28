// Tìm icon theo tên, tag và danh mục. Xếp hạng: trùng tên > icon chuẩn của từ khoá (BEST) > từ đầu của tên
// > một từ trong tên > trùng tag > tên hoặc tag chỉ khớp phần đầu từ > danh mục > chứa chuỗi. Nhiều từ: icon phải khớp mọi từ.
// Kiểm tra bằng `npm run search:check` (CI chạy): 200 từ hay tìm trong data/search-words.json phải ra đúng icon.

import type { IconMeta } from "@/lib/icon-types";

/** Phần của icon cần cho tìm kiếm: dùng chung cho bộ 2D và 2.5D. */
export type Searchable = Pick<IconMeta, "n" | "c" | "t">;

const norm = (s: string) => s.toLowerCase().trim();
const singular = (w: string) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);

// Từ hay tìm -> icon chuẩn, xếp trên các icon chỉ có từ đó trong tên ("home" ra `house` trước `enter-home`).
const BEST: Record<string, string[]> = {
  x: ["xmark"],
  home: ["house"],
  search: ["magnifier"],
  find: ["magnifier"],
  lookup: ["magnifier"],
  settings: ["gear"],
  setting: ["gear"],
  cog: ["gear"],
  preferences: ["gear", "sliders"],
  options: ["gear", "sliders", "dots"],
  edit: ["pen", "pencil"],
  write: ["pen", "pencil"],
  delete: ["trash"],
  remove: ["trash", "minus"],
  bin: ["trash"],
  save: ["floppy-disk", "bookmark"],
  close: ["xmark"],
  cancel: ["xmark", "ban"],
  dismiss: ["xmark"],
  cross: ["xmark"],
  clear: ["xmark", "eraser"],
  add: ["plus"],
  new: ["plus"],
  create: ["plus"],
  tick: ["check"],
  done: ["check", "circle-check"],
  success: ["circle-check", "check"],
  confirm: ["check", "circle-check"],
  error: ["circle-xmark", "circle-warning", "triangle-warning"],
  danger: ["triangle-warning"],
  alert: ["triangle-warning", "bell"],
  warning: ["triangle-warning", "circle-warning"],
  mail: ["envelope"],
  email: ["envelope"],
  letter: ["envelope"],
  notification: ["bell"],
  account: ["user"],
  profile: ["user"],
  avatar: ["user"],
  person: ["user"],
  team: ["users"],
  group: ["users"],
  community: ["users"],
  followers: ["users"],
  like: ["thumbs-up", "heart"],
  love: ["heart"],
  favorite: ["star", "heart"],
  rating: ["star"],
  review: ["star"],
  login: ["rect-login", "circle-login"],
  signin: ["rect-login", "circle-login"],
  logout: ["rect-logout", "circle-logout"],
  signout: ["rect-logout", "circle-logout"],
  exit: ["rect-logout", "exit-door"],
  register: ["user-plus"],
  signup: ["user-plus"],
  follow: ["user-plus"],
  subscribe: ["bell-plus"],
  unsubscribe: ["bell-slash"],
  more: ["dots", "dots-vertical"],
  ellipsis: ["dots", "dots-vertical"],
  kebab: ["dots-vertical"],
  hamburger: ["menu"],
  time: ["clock"],
  date: ["calendar"],
  schedule: ["calendar"],
  play: ["media-play"],
  beer: ["drink", "glass"],
  pause: ["media-pause"],
  stop: ["media-stop"],
  next: ["media-next", "arrow-right"],
  previous: ["media-previous", "arrow-left"],
  back: ["arrow-left"],
  forward: ["arrow-right"],
  mute: ["volume-off", "microphone-slash"],
  sound: ["volume-up", "volume"],
  audio: ["volume-up", "volume"],
  mic: ["microphone"],
  song: ["music-note", "music"],
  movie: ["film"],
  picture: ["image"],
  photo: ["image"],
  gallery: ["images"],
  document: ["file"],
  attach: ["paperclip"],
  attachment: ["paperclip"],
  url: ["link"],
  reload: ["refresh"],
  sync: ["refresh"],
  loading: ["loader"],
  spinner: ["loader"],
  send: ["paper-plane"],
  submit: ["paper-plane"],
  reply: ["share-left"],
  money: ["money-bill", "coin"],
  payment: ["credit-card", "wallet"],
  cash: ["money-bill"],
  bank: ["vault", "bank-statement"],
  store: ["shop"],
  checkout: ["credit-card"],
  discount: ["discount-tag"],
  work: ["suitcase"],
  job: ["suitcase"],
  briefcase: ["suitcase"],
  security: ["shield", "lock"],
  privacy: ["shield", "lock"],
  private: ["lock"],
  passkey: ["fingerprint", "key"],
  otp: ["password"],
  "2fa": ["password"],
  unlock: ["lock-open"],
  hide: ["eye-slash"],
  invisible: ["eye-slash"],
  show: ["eye"],
  view: ["eye"],
  visible: ["eye"],
  preview: ["eye"],
  location: ["pin", "map-pin"],
  gps: ["pin"],
  marker: ["pin"],
  world: ["globe", "earth"],
  internet: ["globe", "wifi"],
  analytics: ["chart-line", "chart"],
  statistics: ["chart-bar", "chart"],
  graph: ["chart-line", "chart"],
  trending: ["arrow-trend-up", "chart-trend-up"],
  growth: ["arrow-trend-up"],
  idea: ["lightbulb"],
  bulb: ["lightbulb"],
  launch: ["rocket"],
  ai: ["sparkle"],
  award: ["trophy"],
  mention: ["at-sign"],
  unpin: ["pin-tack-slash"],
  report: ["flag"],
  block: ["ban"],
  question: ["circle-question"],
  help: ["circle-question"],
  faq: ["circle-question"],
  info: ["circle-info"],
  support: ["headset"],
  light: ["sun"],
  dark: ["moon"],
  fast: ["bolt"],
  electric: ["bolt"],
  hot: ["flame", "fire"],
  tools: ["wrench"],
  plugin: ["plug", "puzzle-piece"],
  extension: ["puzzle-piece"],
  accordion: ["chevron-down"],
  dropdown: ["chevron-down"],
  drag: ["grip-dots-vertical", "grip-dots"],
  fullscreen: ["expand", "full-screen"],
  collapse: ["reduce"],
  call: ["phone"],
  chat: ["chat-bubble"],
  talk: ["chat-bubble", "microphone"],
  comment: ["chat-bubble"],
  backup: ["cloud-upload"],
  paste: ["clipboard"],
  present: ["gift"],
  birthday: ["cake"],
  thumbsup: ["thumbs-up"],
  eyedropper: ["eye-dropper"],
  color: ["palette"],
  network: ["wifi", "nodes"],
  desktop: ["monitor"],
  screen: ["monitor"],
  bike: ["bicycle"],
  luggage: ["suitcase"],
  hotel: ["bed"],
  tax: ["receipt"],
  bill: ["receipt"],
  spam: ["octagon-warning"],
  news: ["newspaper"],
  building: ["city-building", "apartment-building"],
  warehouse: ["storehouse"],
  factory: ["industry"],
  reset: ["refresh"],
  update: ["refresh"],
  clean: ["broom"],
  restore: ["undo"],
  emoji: ["face-smile"],
  smile: ["face-smile"],
  man: ["person"],
  health: ["heart-pulse"],
  zoom: ["magnifier-plus", "magnifier-minus"],
  flip: ["flip-horizontal", "flip-vertical"],
  package: ["box"],
  modify: ["pen"],
  goal: ["target"],
  savings: ["piggy-bank"],
  cut: ["scissors"],
  up: ["arrow-up"],
  down: ["arrow-down"],
  left: ["arrow-left"],
  right: ["arrow-right"],
  restaurant: ["knife-fork"],
  football: ["ball-soccer"],
  vote: ["ballot-rect"],
  feedback: ["message-pen"],
  lab: ["flask"],
  pill: ["medicine"],
};

function scoreWord(icon: Searchable, word: string, categoryLabel: string): number {
  const name = icon.n;
  const parts = name.split("-");
  const w = singular(word);
  if (name === word) return 100;
  const best = Object.hasOwn(BEST, word) ? BEST[word].indexOf(name) : -1;
  if (best >= 0) return 95 - best * 3;
  if (name.startsWith(`${word}-`)) return 80;
  if (parts.includes(word) || parts.includes(w)) return 70;
  if (icon.t.some((t) => t === word || singular(t) === w)) return 50;
  if (parts.some((p) => p.startsWith(word))) return name.startsWith(word) ? 45 : 40;
  if (icon.t.some((t) => t.startsWith(word))) return 30;
  if (norm(categoryLabel).includes(word) || icon.c.includes(word)) return 20;
  if (name.includes(word)) return 10;
  return 0;
}

export function searchIcons<T extends Searchable>(icons: T[], query: string, labelOf: (slug: string) => string): T[] {
  const typed = norm(query).replace(/[-_]/g, " ").split(/\s+/).filter(Boolean);
  // "sign out", "log in": từ ghép viết rời thì tìm như viết liền.
  const words = typed.length === 2 && Object.hasOwn(BEST, typed.join("")) ? [typed.join("")] : typed;
  if (!words.length) return icons;
  const joined = words.join("-");
  const scored: { icon: T; score: number }[] = [];
  for (const icon of icons) {
    let total = 0;
    let all = true;
    for (const w of words) {
      const s = scoreWord(icon, w, labelOf(icon.c));
      if (!s) {
        all = false;
        break;
      }
      total += s;
    }
    if (!all) continue;
    if (icon.n === joined) total += 200;
    else if (words.length > 1 && icon.n.startsWith(joined)) total += 50;
    scored.push({ icon, score: total - icon.n.length * 0.1 });
  }
  return scored.sort((a, b) => b.score - a.score).map((x) => x.icon);
}

// ---- Gợi ý khi không có kết quả ----
// Từ đồng nghĩa hay gặp (từ người dùng gõ -> từ có trong tên / tag của bộ icon).
const SYNONYMS: Record<string, string[]> = {
  trash: ["delete", "bin"],
  remove: ["delete", "minus"],
  bin: ["delete", "trash"],
  cog: ["gear", "settings"],
  setting: ["gear", "settings"],
  magnifier: ["search"],
  find: ["search"],
  person: ["user"],
  people: ["users"],
  profile: ["user"],
  house: ["home"],
  mail: ["envelope", "email"],
  email: ["envelope", "mail"],
  picture: ["image", "photo"],
  photo: ["image", "camera"],
  bell: ["notification"],
  alert: ["warning", "notification"],
  error: ["warning", "xmark"],
  close: ["xmark"],
  cross: ["xmark"],
  tick: ["check"],
  done: ["check"],
  plus: ["add"],
  add: ["plus"],
  edit: ["pen", "pencil"],
  write: ["pen", "pencil"],
  love: ["heart"],
  like: ["heart", "thumbs-up"],
  favorite: ["star", "heart"],
  money: ["dollar", "wallet"],
  cart: ["shopping"],
  time: ["clock"],
  date: ["calendar"],
  phone: ["mobile", "call"],
  chat: ["message", "comment"],
  lock: ["security", "padlock"],
  beer: ["drink", "glass"],
  rss: ["podcast", "blog"],
};

function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      best = Math.min(best, cur[j]);
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

// Từ vựng của bộ icon kèm số lần xuất hiện (từ dùng nhiều được gợi ý trước, tránh gợi ý từ gõ sai trong tag).
let vocabCache: { icons: Searchable[]; words: Map<string, number> } | null = null;
const vocabulary = (icons: Searchable[]) => {
  if (vocabCache?.icons === icons) return vocabCache.words;
  const words = new Map<string, number>();
  const add = (w: string, n: number) => words.set(w, (words.get(w) ?? 0) + n);
  for (const i of icons) {
    for (const p of i.n.split("-")) if (p.length > 2) add(p, 3);
    for (const t of i.t) if (t.length > 2 && !t.includes(" ")) add(t.toLowerCase(), 1);
  }
  vocabCache = { icons, words };
  return words;
};

/** Gợi ý từ khoá thay thế khi tìm không ra: từ đồng nghĩa, rồi từ gần đúng chính tả. Chỉ trả từ có kết quả. */
export function suggestQueries(icons: Searchable[], query: string, labelOf: (slug: string) => string, limit = 4): string[] {
  const words = norm(query).replace(/[-_]/g, " ").split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const out: string[] = [];
  const push = (q: string) => {
    if (!out.includes(q) && q !== norm(query) && searchIcons(icons, q, labelOf).length) out.push(q);
  };
  const last = words[words.length - 1];
  const head = words.slice(0, -1).join(" ");
  const withHead = (w: string) => (head ? `${head} ${w}` : w);
  for (const s of SYNONYMS[last] ?? SYNONYMS[singular(last)] ?? []) push(withHead(s));
  const max = last.length <= 4 ? 1 : 2;
  const near = [...vocabulary(icons)]
    .map(([w, freq]) => ({ w, freq, d: editDistance(last, w, max) }))
    .filter((x) => x.d <= max)
    .sort((a, b) => a.d - b.d || b.freq - a.freq);
  for (const { w } of near) {
    if (out.length >= limit) break;
    push(withHead(w));
  }
  // Nhiều từ mà không khớp: thử từng từ riêng.
  if (!out.length && words.length > 1) for (const w of words) push(w);
  return out.slice(0, limit);
}

/** Sửa chính tả từng từ theo từ vựng của bộ icon ("arow up rigth" thành "arrow up right"). Từ đã có trong từ vựng giữ nguyên. */
export function correctQuery(icons: Searchable[], query: string): string {
  const vocab = vocabulary(icons);
  return norm(query)
    .replace(/[-_]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => {
      if (vocab.has(w) || w.length < 3) return w;
      const max = w.length <= 4 ? 1 : 2;
      // Bằng khoảng cách thì ưu tiên từ cùng chữ cái đầu (hart thành heart, không thành chart), rồi từ dùng nhiều.
      let best: { w: string; d: number; s: number; f: number } | null = null;
      for (const [v, f] of vocab) {
        const d = editDistance(w, v, max);
        const same = v[0] === w[0] ? 1 : 0;
        if (d <= max && (!best || d < best.d || (d === best.d && (same > best.s || (same === best.s && f > best.f))))) best = { w: v, d, s: same, f };
      }
      return best?.w ?? w;
    })
    .join(" ");
}
