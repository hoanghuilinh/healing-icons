// Trang so sánh animation: tải danh mục khi cần, chỉ chạy icon đang ở trên màn hình.
import { playKeyframes } from "./motion-runtime.js";
import { resolveSpec } from "./motion-presets.js";

const $ = (q) => document.querySelector(q);
const val = (n) => $(`input[name=${n}]:checked`).value;
const PER = 24, REST = 1100;
const CHUAN = ["trash", "bell", "lock", "folder", "download", "house", "gear", "heart", "envelope", "magnifier",
  "user", "calendar", "camera", "cloud", "star", "key", "eye", "clock", "compass", "mug", "umbrella", "flag", "flame", "paper-plane", "rocket", "pencil", "scissors", "hourglass", "alarm-clock", "thumbs-up", "hand-wave", "link", "book-open", "chart-bar", "balloon"]; // Linh đã duyệt
const LUOT = [
  ["user-plus", "user-minus", "user-check", "user-xmark", "users", "user-pen", "user-search", "user-lock", "user-settings", "circle-user", "calendar-check", "calendar-plus", "calendar-xmark", "calendar-clock", "calendar-heart", "folder-open", "folder-plus", "folder-check", "folder-download", "folder-lock", "file", "file-plus", "file-check", "file-download", "file-search", "file-pen", "clipboard", "clipboard-check", "copy", "archive", "cloud-upload", "cloud-download", "cloud-bolt", "cloud-snow", "cloud-showers", "sun", "moon", "wind", "snowflake", "droplet", "house-plus", "house-heart", "house-lock", "bell-plus", "bell-slash", "star-half", "heart-broken", "heart-plus", "heart-pulse", "star-sparkle", "envelope-open", "envelope-check", "envelope-plus", "paperclip", "inbox", "msg", "msgs", "chat-bubble", "msg-writing", "phone", "magnifier-plus", "magnifier-minus", "eye-slash", "filter", "sliders", "cart-shopping", "bag-shopping", "credit-card", "wallet", "gift", "circle-check", "circle-xmark", "circle-plus", "circle-info", "triangle-warning", "check", "xmark", "plus", "upload", "refresh", "arrow-right", "arrow-left", "arrow-up", "arrow-down", "share-right", "media-play", "media-pause", "volume-up", "microphone", "music", "image", "video", "headphones", "bookmark", "tag", "pin", "map", "globe", "car", "lock-open"],
  ["archive-bookmark", "archive-check", "archive-clock", "archive-download", "archive-minus", "archive-plus", "archive-search", "archive-sparkle", "box-archive-2-download", "box-archive-download", "clipboard-clock", "clipboard-link", "clipboard-slash", "clipboard-user", "file-alert", "file-ban", "file-bookmark", "file-clock", "file-cloud", "file-heart", "file-key", "file-link", "file-lock", "file-minus", "file-play", "file-refresh", "file-settings", "file-shield", "file-sparkle", "file-star", "file-user", "file-xmark", "folder-alert", "folder-ban", "folder-bolt", "folder-bookmark", "folder-clock", "folder-cloud", "folder-dots", "folder-heart", "folder-key", "folder-link", "folder-minus", "folder-pen", "folder-play", "folder-refresh", "folder-search", "folder-settings", "folder-shield", "folder-sparkle", "folder-star", "folder-user", "folder-xmark", "square-dashed-text-minus", "square-dashed-text-plus", "square-dashed-text-xmark", "tabs-minus", "tabs-plus", "text-minus", "text-plus", "text-xmark", "circle-dotted-user", "circle-user-ban", "circle-user-check", "circle-user-minus", "circle-user-plus", "circle-user-sparkle", "hexagon-user", "people-alert", "shield-user", "side-profile-heart", "side-profile-sparkle", "square-user-minus", "square-user-plus", "square-user-sparkle", "user-alert", "user-ban", "user-bookmark", "user-clock", "user-cloud", "user-dots", "user-heart", "user-key", "user-laptop-sparkle", "user-link", "user-pin", "user-refresh", "user-shield", "user-sparkle", "user-star", "users-bookmark", "users-check", "users-cloud", "users-dots", "users-heart", "users-key", "users-link", "users-lock", "users-minus", "users-pin"],
  ["users-plus", "users-search", "users-settings", "users-shield", "users-sparkle", "users-star", "window-user", "chat-bubble-check", "chat-bubble-clock", "chat-bubble-heart", "chat-bubble-lock", "chat-bubble-pen", "chat-bubble-plus", "chat-bubble-sparkle", "chat-bubble-star", "chat-bubble-user", "envelope-alert", "envelope-ban", "envelope-clock", "envelope-heart", "envelope-minus", "envelope-open-check", "envelope-open-heart", "envelope-pen", "envelope-sparkle", "feather-2-plus", "feather-2-sparkle", "feather-plus", "message-check", "message-clock", "message-heart", "message-lock", "message-pen", "message-plus", "message-sparkle", "message-star", "message-user", "msg-check", "msg-clock", "msg-heart", "msg-lock", "msg-pen", "msg-plus", "msg-sparkle", "msg-star", "msg-user", "paper-plane-4-clock", "paper-plane-4-link", "paperclip-minus", "paperclip-plus", "pen-draw-sparkle", "pen-plus", "pen-sparkle", "task-search", "hexagon-sparkle", "arrow-bold-right-sparkle", "arrow-rotate-anticlockwise-check", "arrow-rotate-anticlockwise-slash", "arrow-rotate-anticlockwise-xmark", "arrow-rotate-clockwise-plus", "arrow-rotate-clockwise-slash", "cloud-refresh", "refresh-anticlockwise-slash", "refresh-clockwise-slash", "reuse-plus", "shuffle-sparkle", "square-dashed-download", "square-dashed-upload", "window-download", "window-refresh", "circle-check-plus", "circle-copy-plus", "circle-dashed-check", "circle-dashed-xmark", "circle-info-sparkle", "clone-plus", "clone-xmark", "copies-plus", "duplicate-plus", "eye-2-slash", "gear-3-sparkle", "grid-check", "grid-circle-plus", "grid-dots", "grid-plus", "grid-search", "grid-sparkle", "hexagon-check", "square-dashed-minus", "square-dashed-plus", "square-grid-dots", "stack-2-plus", "stack-3-plus", "stack-x-plus", "stack-y-plus", "table-cols-minus", "table-cols-plus", "table-download", "table-lock", "table-rows-minus"],
  ["table-rows-plus", "table-search", "table-settings", "table-sparkle", "table-user", "trash-slash", "trash-xmark", "window-alert", "window-ban", "window-clock", "window-settings", "window-sparkle", "filter-2-minus", "filter-2-plus", "filter-minus", "filter-plus", "magnifier-alert", "magnifier-check", "magnifier-slash", "magnifier-sparkle", "magnifier-star", "window-search", "broom-sparkle", "eraser-sparkle", "image-minus", "image-plus", "link-2-slash", "link-4-slash", "link-5-slash", "link-minus", "link-plus", "link-slash", "paintbrush-sparkle", "paragraph-check", "text-a-sparkle", "text-sparkle", "bell-minus", "calendar-alert", "calendar-bolt", "calendar-bookmark", "calendar-cloud", "calendar-dots", "calendar-download", "calendar-key", "calendar-link", "calendar-lock", "calendar-minus", "calendar-pen", "calendar-pin", "calendar-refresh", "calendar-search", "calendar-settings", "calendar-shield", "calendar-sparkle", "calendar-star", "calendar-user", "circle-dashed-clock", "circle-dotted-clock", "clock-minus", "clock-plus", "hourglass-clock", "stopwatch-bolt", "hand-2-shield", "input-password-alert", "input-password-check", "input-password-settings", "input-password-xmark", "lock-key", "scan-lock", "shield-alert", "shield-check", "shield-key", "shield-lock", "shield-slash", "window-key", "window-lock", "window-shield", "globe-lock", "globe-search", "lightbulb-sparkle", "presentation-screen-check", "presentation-screen-link", "presentation-screen-minus", "presentation-screen-play", "presentation-screen-plus", "presentation-screen-sparkle", "suitcase-alert", "suitcase-bolt", "suitcase-bookmark", "suitcase-check", "suitcase-clock", "suitcase-cloud", "suitcase-heart", "suitcase-key", "suitcase-link", "suitcase-lock", "suitcase-minus", "suitcase-pen", "suitcase-pin", "suitcase-plus"],
  ["suitcase-refresh", "suitcase-search", "suitcase-settings", "suitcase-shield", "suitcase-sparkle", "suitcase-star", "suitcase-user", "wallet-2-check", "wallet-2-key", "wallet-check", "wallet-key", "bag-alert", "bag-check", "bag-clock", "bag-link", "bag-minus", "bag-pen", "bag-plus", "bag-refresh", "bag-search", "bag-user", "bag-xmark", "box-2-check", "box-2-clock", "box-2-minus", "box-2-plus", "box-2-search", "box-alert", "box-check", "box-clock", "box-heart", "box-lock", "box-minus", "box-pin", "box-plus", "box-search", "box-shield", "box-sparkle", "credit-card-alert", "credit-card-check", "credit-card-heart", "credit-card-lock", "credit-card-minus", "credit-card-pen", "credit-card-plus", "credit-card-refresh", "side-profile-question", "signboard-check", "truck-alert", "truck-check", "truck-clock", "truck-heart", "truck-pen", "truck-pin", "truck-refresh", "truck-search", "house-alert", "house-bolt", "house-bookmark", "house-cloud", "house-dots", "house-link", "house-minus", "house-pen", "house-pin", "house-search", "house-settings", "house-shield", "house-sparkle", "house-star", "house-user", "office-user", "battery-alert", "brain-sparkle", "connect-plus", "monitor-settings", "phone-check", "phone-dots", "phone-plus", "phone-slash", "plug-3-sparkle", "plug-sparkle", "microphone-2-slash", "microphone-slash", "music-note-2-plus", "music-note-2-sparkle", "music-note-slash", "music-note-sparkle", "music-plus", "volume-minus", "volume-plus", "volume-xmark", "bolt-lightning-slash", "camera-sparkle", "circle-plus-minus", "clapperboard-play", "cloud-play", "dark-mode-sparkle", "eye-sparkle", "film-play"],
]; // lượt đang chờ duyệt
const TEN = ["Đợt 100", "Đợt 2", "Đợt 3", "Đợt 4", "Đợt 5"];
const KY = [...LUOT.slice().reverse().flat(), ...CHUAN]; // lượt chờ duyệt đứng đầu
let dem = 0; // tên riêng cho mặt nạ của từng hình trên trang
let all = [], list = [], shown = 0, turn = 0, busy = false;
const packs = new Map();
const pack = (c) => {
  if (!packs.has(c)) {
    const p = fetch(`d/${c}.json`).then((r) => { if (!r.ok) throw r.status; return r.json(); }).then((a) => new Map(a.map((i) => [i.n, i])));
    p.catch(() => packs.delete(c));
    packs.set(c, p);
  }
  return packs.get(c);
};
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const svg = (body) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.innerHTML = body.replaceAll("ID", `m${dem++}-`); return s; };

// ---- chạy lặp cho cột đang nhìn thấy ----
const loops = new Map();
const play = (box) => {
  clearTimeout(loops.get(box));
  const { spec } = box._;
  const rate = +val("td");
  let ok = true;
  for (const s of box.querySelectorAll("svg")) {
    ok = playKeyframes(s, spec);
    for (const a of s.getAnimations({ subtree: true })) a.playbackRate = rate;
  }
  if (ok) loops.set(box, setTimeout(() => play(box), spec.dur / rate + REST));
};
const stop = (box) => { clearTimeout(loops.get(box)); loops.delete(box); };
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) play(e.target); else stop(e.target); }), { rootMargin: "40px" });

function column(title, body, spec, text) {
  const box = el("div", "flex flex-col gap-3 min-w-0");
  const top = el("div", "flex items-center justify-between gap-2 min-h-6");
  const small = el("span", "size-6 flex-none khung !outline-none");
  const big = el("div", "khung w-full max-w-32 aspect-square");
  const pad = el("div", "bg-muted rounded-2xl grid place-items-center p-6");
  top.append(el("span", "text-sm font-medium", title), small);
  pad.append(big);
  box.append(top, pad, el("p", "text-sm text-muted-foreground", text));
  if (body) {
    small.append(svg(body));
    big.append(svg(body));
    box._ = { spec };
    seen.observe(box);
  }
  return box;
}
function card(i, cat) {
  const st = val("st"), c = el("section", "card"), h = el("header"), g = el("section", "grid grid-cols-2 gap-4");
  c.id = `i-${i.n}`;
  const l = LUOT.findIndex((a) => a.includes(i.n)), t = el("span", "badge", CHUAN.includes(i.n) ? "Đã duyệt" : l < 0 ? "Bản nháp" : `${TEN[l]}, chờ duyệt`);
  if (!CHUAN.includes(i.n)) t.dataset.variant = l < 0 ? "outline" : "secondary";
  const a = el("div", "card-action");
  a.append(t);
  h.append(el("h2", "", i.n), a);
  g.append(
    column("Hiện tại", i.cu[st], resolveSpec(i.kc ?? undefined, i.n, cat, st, i.fit ?? undefined), i.tc),
    column("Bản mới", i.moi?.[st], i.km, i.tm),
  );
  c.append(h, g);
  return c;
}

async function more() {
  if (busy || shown >= list.length) return;
  busy = true;
  const my = turn, part = list.slice(shown, shown + PER);
  try {
    const got = await Promise.all(part.map(async ([n, c]) => [(await pack(c)).get(n), c]));
    if (my !== turn) return;
    if (!shown) $("#ds").replaceChildren();
    $("#ds").append(...got.map(([i, c]) => card(i, c)));
    shown += part.length;
    document.body.dataset.ok = shown;
  } catch {
    if (my === turn && !shown) $("#ds").replaceChildren(el("p", "text-muted-foreground", "Không tải được icon, hãy mở lại trang."));
    return;
  } finally {
    if (my === turn) busy = false;
  }
  if ($("#cuoi").getBoundingClientRect().top < innerHeight + 600) more();
}
new IntersectionObserver((es) => { if (es[0].isIntersecting) more(); }, { rootMargin: "600px" }).observe($("#cuoi"));

function render(keep) {
  turn++;
  busy = false;
  for (const b of [...loops.keys()]) stop(b);
  seen.disconnect();
  const q = $("#tim").value.trim().toLowerCase().replace(/\s+/g, "-"), cat = $("#dm").value;
  list = all.filter(([n, c, t]) => (!cat || c === cat) && (!q || n.includes(q) || (q.length > 2 && t.includes(q))));
  if (q) list.sort((a, b) => (b[0].startsWith(q) ? 1 : 0) - (a[0].startsWith(q) ? 1 : 0));
  shown = 0;
  $("#dem").textContent = `${list.length.toLocaleString("vi-VN")} icon`;
  if (!list.length) $("#ds").replaceChildren(el("p", "text-muted-foreground", "Không có icon nào khớp. Thử từ khác hoặc chọn Tất cả danh mục."));
  else if (!keep && $("#ds").childElementCount > 1) scrollTo({ top: 0 });
  more();
}
// Đổi style: vẽ lại đúng những thẻ đang có, giữ chỗ đang cuộn.
async function restyle() {
  const my = turn;
  for (const c of [...$("#ds").querySelectorAll(":scope > .card")]) {
    const n = c.id.slice(2), cat = all.find((a) => a[0] === n)[1], i = (await pack(cat)).get(n);
    if (my !== turn) return;
    c.querySelectorAll(".min-w-0").forEach((b) => { stop(b); seen.unobserve(b); });
    c.replaceWith(card(i, cat));
  }
}
const again = () => { for (const b of [...loops.keys()]) play(b); };

const fromHash = () => { const h = location.hash.slice(1); if ([...$("#dm").options].some((o) => o.value === h)) $("#dm").value = h; };
fetch("d/index.json").then((r) => r.json()).then(({ lab, icons }) => {
  all = [...KY.map((n) => icons.find((i) => i[0] === n)), ...icons.filter((i) => !KY.includes(i[0])).sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0], "en", { numeric: true }))];
  const count = {};
  for (const [, c] of icons) count[c] = (count[c] ?? 0) + 1;
  for (const c of Object.keys(count).sort()) $("#dm").add(new Option(`${lab[c] ?? c} (${count[c]})`, c));
  fromHash();
  render();
  let t;
  $("#tim").oninput = () => { clearTimeout(t); t = setTimeout(render, 180); };
  $("#dm").onchange = () => { history.replaceState(null, "", `#${$("#dm").value}`); render(); };
  addEventListener("hashchange", () => { fromHash(); render(); });
  document.querySelectorAll("input[name=st]").forEach((e) => (e.onchange = restyle));
  document.querySelectorAll("input[name=td]").forEach((e) => (e.onchange = again));
  $("#lai").onclick = again;
}).catch(() => $("#ds").replaceChildren(el("p", "text-muted-foreground", "Không tải được icon, hãy mở lại trang.")));
