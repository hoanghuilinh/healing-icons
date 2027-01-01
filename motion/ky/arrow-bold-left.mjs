import { spec } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { tenDam, veTenDam } from "./arrow-bold-right-from-line.mjs";
// ---- Dùng chung cho mũi tên đậm chỉ sang trái và chỉ xuống: hình là bản xoay nửa vòng quanh 12 12 của bản phải và bản lên.
// Xoay nửa vòng thì góc, xiên, co giãn giữ nguyên, chỉ chỗ đứng và quãng dời đổi dấu.
const so = (n) => +n.toFixed(4), doiDau = (moc) => moc.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => `${so(-x)}`);
const doiDuong = (d) => d.replace(/([MLCAHVa])([^MLCAHVZaz]*)/g, (_, c, x) => {
  const n = x.match(/-?[\d.]+/g).map(Number), a = c === "A" || c === "a";
  return c + n.map((v, i) => (a && i % 7 < 5 ? v : so(c === "a" ? -v : 24 - v))).join(" ");
});
/** Bộ phận (của tenDam, vachCong) xoay nửa vòng. */
export const nuaVong = (bp) => Object.fromEntries(Object.entries(bp).map(([k, { o, tx, ty, ...p }]) => [k, { o: o.split(" ").map((x) => so(24 - x)).join(" "), ...(tx ? { tx: doiDau(tx) } : {}), ...(ty ? { ty: doiDau(ty) } : {}), ...p }]));
/** Bốn style của mũi tên xoay nửa vòng. H.net, H.khoi, H.khoiDuo là đường gốc của chính icon, không xoay. */
export const veNuaVong = (H) => {
  const G = { net: H.net, khoi: H.khoi, khoiDuo: H.khoiDuo ?? H.khoi }, v = veTenDam({ ...H, net: "@net", khoi: "@khoi", khoiDuo: "@khoiDuo" });
  return Object.fromEntries(Object.entries(v).map(([s, x]) => [s, x.replace(/ d="(M[^"]*)"/g, (_, d) => ` d="${doiDuong(d)}"`).replace(/ d="@(\w+)"/g, (_, k) => ` d="${G[k]}"`)]));
};
/** Cho các bộ phận (mặc định: cả mũi tên) đi theo một bộ phận chung `ten`, mốc viết thẳng theo khung nhìn. */
export const theo = (bp, ten, ca, nao = Object.keys(bp)) => ({ [ten]: ca, ...Object.fromEntries(Object.entries(bp).map(([k, p]) => [k, k === "yen" || !nao.includes(k) ? p : { ...p, up: ten }])) });
/**
 * Thân và đuôi uốn quanh cổ như đuôi cá: trượt xiên theo chiều ngang chứ không xoay, nên hai thành thân luôn bắt đầu đúng ở hai khớp cổ, không hở, không lòi mẩu.
 * o: cổ lúc nghỉ; uon: góc uốn (độ); mui: chính dãy mốc mui của tenDam, vì cổ dời theo đầu mũi (mũi tên chỉ trái).
 */
export const quayDuoi = (dur, bp, o, uon, mui) => {
  const a = doc("tx", uon, dur), m = doc("tx", mui, dur), t = (x) => Math.tan((a(x) * Math.PI) / 180);
  return theo(bp, "quay", { o, r: uon, k: uon, sx: ghi((x) => Math.hypot(1, t(x)), dur), sy: ghi((x) => 1 / Math.hypot(1, t(x)), dur), ty: ghi((x) => t(x) * m(x), dur) }, ["than", "duoi"]);
};

// ---- arrow-bold-left ----
export const HINH = {
  huong: "phai", ten: { mui: [21.5107, 0.5313, 21.8627, 0.2643], canh: [12.736, 7.188, 12.2973, 7.5213, 11.6667, 7.208, 11.6667, 6.6573], co: 11.6667, h: 3, duoi: 2.3333 },
  net: "M11.264 4.812 2.4893 11.4693C2.1373 11.736 2.1373 12.2653 2.4893 12.532L11.264 19.1893C11.7027 19.5227 12.3333 19.2093 12.3333 18.6587V15.0013H20.3333C21.0693 15.0013 21.6667 14.404 21.6667 13.668V10.3347C21.6667 9.5987 21.0693 9.0013 20.3333 9.0013H12.3333V5.344C12.3333 4.7933 11.7027 4.4787 11.264 4.812Z", khoi: "M20.3333 8h-7v-2.6573c0-.6373-.3547-1.2093-.9253-1.4933-.5693-.2827-1.24-.22-1.748.1653L1.8853 10.672c-.4187.3173-.6587.8013-.6587 1.328s.24 1.0093.6587 1.328l8.7747 6.6573c.2973.2253.6493.34 1.0053.34.2507 0 .5067-.0573.7427-.1747.572-.284.9253-.856.9253-1.4933v-2.6573h7c1.2867 0 2.3333-1.0467 2.3333-2.3333v-3.3333c0-1.2867-1.0467-2.3333-2.3333-2.3333Z", khoiDuo: "M20.3333 7.9999H13.3333V5.3426C13.3333 4.7053 12.9786 4.1333 12.408 3.8493 11.8386 3.5666 11.168 3.6293 10.66 4.0146L1.8853 10.6719C1.4666 10.9893 1.2266 11.4733 1.2266 11.9999 1.2266 12.5266 1.4666 13.0093 1.8853 13.3279L10.66 19.9852C10.9573 20.2105 11.3093 20.3252 11.6653 20.3252 11.9159 20.3252 12.172 20.2679 12.408 20.1505 12.98 19.8665 13.3333 19.2945 13.3333 18.6572V15.9999H20.3333C21.62 15.9999 22.6667 14.9532 22.6667 13.6665V10.3333C22.6667 9.0466 21.62 7.9999 20.3333 7.9999Z",
};
const DUR = 900;
const MUI = "170S -2.2, 190L -2.2, 345S 1, 460L .95, 720S -.3, 850S 0";
export const CO = "12.3333 12";
export default {
  y: "Mũi tên bơi như con cá: lùi lại vểnh đuôi lên, quẫy đuôi quật mạnh xuống, thân gập quanh cổ đẩy đầu lướt tới, đuôi quẫy ngược lên nhỏ hơn rồi trôi về chỗ",
  spec: spec(DUR, {
    root: { o: "7 12", r: "170S -7, 190L -7, 330S 9, 470S -6, 610S 2.5, 730S 0", ty: "170S .5, 190L .5, 330S -.6, 470S .5, 620S 0" },
    ...quayDuoi(DUR, nuaVong(tenDam(DUR, HINH, {
      mui: MUI, duoi: "170S .4, 190L .4, 300S -.5, 430S 1.8, 560S .9, 720S -.3, 850S 0", cup: "190L 0, 300S 1, 450S -.4, 620S 0",
    })), CO, "185S -11, 210L -11, 365S 13, 515S -9, 655S 4, 780S 0", MUI),
  }, { tron: true }),
  ve: veNuaVong(HINH),
};
