import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
// ===== Tấm thiệp gập: vách giữa là bản lề, hai nửa là hai cánh. Cánh vểnh bằng xiên dọc quanh x = 12 nên không bao giờ rời bản lề; cánh ngắn lại bằng cách trượt miếng ngoài (cạnh đứng kèm hai góc bo) vào trong, thân cánh co theo, nên nét đứng và góc không đổi dáng. =====
const THAN = 5, RAD = Math.PI / 180;
/** g: hai cánh vểnh lên bao nhiêu độ (âm là cụp xuống); hep: mỗi cánh ngắn lại bao nhiêu; root: kênh cả màn hình. Mốc đếm bằng khung 60 Hz. */
export const gapDoi = (dur, { g, hep, ...root }) => {
  const G = k60(g), H = k60(hep), f = doc("r", G, dur), nut = nutCua(G), cos = (t) => Math.cos(f(t) * RAD), nguoc = (s) => s.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${-v || 0}`);
  const xien = (r) => gon({ o: "12 12", r, k: r, sx: gonMoc((t) => 1 / cos(t), dur, 0.002, nut, 1, 4), sy: gonMoc(cos, dur, 0.002, nut, 1, 4) });
  const op = hienDong(dur), co = H.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${+(1 - v / THAN).toFixed(4)}`);
  return spec(dur, {
    root: { o: "12 12", ...Object.fromEntries(Object.entries(root).map(([k, m]) => [k, k === "o" ? m : k60(m)])) },
    a: xien(G), b: xien(nguoc(G)), am: { o: "12 12", up: "a", tx: H, op }, at: { o: "12 12", up: "a", sx: co, op }, bm: { o: "12 12", up: "b", tx: nguoc(H), op }, bt: { o: "12 12", up: "b", sx: co, op }, le: { o: "12 12" }, yen: yenNghi(dur),
  }, { tron: true });
};
// Thân cánh chui thêm .7 dưới miếng ngoài, mấu hẹp hơn .15 mỗi bên chui vào thân cánh: không hở sọc ở chỗ nối, mép không bị tô hai lần.
const so = (n) => +n.toFixed(4), X = (s, x) => so(12 + s * (12 - x)); // s = -1: cánh trái; 1: cánh phải (soi gương)
const cung = (s, r, x, y, q) => `A${r} ${r} 0 0 ${(s < 0) === !!q ? 1 : 0} ${X(s, x)} ${y}`;
const mauVanh = (s) => `M${X(s, 7)} 3.3333H${X(s, 5.6667)}${cung(s, 3.6667, 2, 7, 0)}V17${cung(s, 3.6667, 5.6667, 20.6667, 0)}H${X(s, 7)}v-.15H${X(s, 7.7)}v-1.7H${X(s, 7)}v-.15H${X(s, 5.6667)}${cung(s, 1.6667, 4, 17, 1)}V7${cung(s, 1.6667, 5.6667, 5.3333, 1)}H${X(s, 7)}v-.15H${X(s, 7.7)}v-1.7H${X(s, 7)}Z`;
const mauDac = (s, d = 0) => `M${X(s, 7)} ${so(3.3333 + d)}H${X(s, 5.6667)}${cung(s, 3.6667 - d, 2 + d, 7, 0)}V17${cung(s, 3.6667 - d, 5.6667, so(20.6667 - d), 0)}H${X(s, 7)}v-.15H${X(s, 7.7)}V${so(3.4833 + d)}H${X(s, 7)}Z`;
// du: thân cánh chui dưới cánh kia một chút (vát hai đầu) để ranh giới không hở sợi trắng.
const thanVanh = (s, du = "") => `M${X(s, 6.3)} 3.3333H12${du && "l.5 .6"}V5.3333H${X(s, 6.3)}ZM${X(s, 6.3)} 18.6667H12${du && "h.5V20.0667l-.5 .6"}V20.6667H${X(s, 6.3)}Z`;
const thanDac = (s, d = 0, du = "") => `M${X(s, 6.3)} ${so(3.3333 + d)}H12${du && "l.5 1V19.6667l-.5 1"}V${so(20.6667 - d)}H${X(s, 6.3)}Z`;
// Lúc nghỉ là đường gốc liền một nét, các miếng rời chỉ hiện lúc động.
const an = (h) => h.replaceAll("/>", `${AN}/>`), KHUNG = net("yen", "M18.3333 4.3333H5.6667c-1.4733 0-2.6667 1.2-2.6667 2.6667v10c0 1.4667 1.1933 2.6667 2.6667 2.6667h12.6667c1.4733 0 2.6667-1.2 2.6667-2.6667v-10c0-1.4667-1.1933-2.6667-2.6667-2.6667Z");
const NUA = "m12 3.3333h6.3333c2.0221 0 3.6667 1.6445 3.6667 3.6667v10c0 2.0221-1.6445 3.6667-3.6667 3.6667h-6.3333V3.3333Z", NUA_TRAI = "m12 3.3333h-6.3333c-2.0221 0-3.6667 1.6445-3.6667 3.6667v10c0 2.0221 1.6445 3.6667 3.6667 3.6667h6.3333V3.3333Z";
const TO = "m18.3333 3.3333H5.6667c-2.0221 0-3.6667 1.6445-3.6667 3.6667v10c0 2.0221 1.6445 3.6667 3.6667 3.6667h12.6667c2.0221 0 3.6667-1.6445 3.6667-3.6667v-10c0-2.0221-1.6445-3.6667-3.6667-3.6667ZM4 17v-10c0-.9193.7473-1.6667 1.6667-1.6667h6.3333v13.3333h-6.3333c-.9193 0-1.6667-.7473-1.6667-1.6667Z", NEN = "m12 4.3333h-6.3333c-1.4733 0-2.6667 1.1999-2.6667 2.6667v10c0 1.4668 1.1933 2.6667 2.6667 2.6667h6.3333V4.3333Z";
const LE = (c) => net("le", "M12 4.3333v15.3333", c), HAI = KHUNG + an(mang("am", mauVanh(-1)) + mang("at", thanVanh(-1)) + mang("bm", mauVanh(1)) + mang("bt", thanVanh(1))), PHAI = an(mang("bm", mauDac(1)) + mang("bt", thanDac(1)));
export const VE = {
  outline: LE(2) + HAI, "outline-duo": mo(0.3, mang("yen", NEN, 2), an(mang("am", mauDac(-1, 1), 2) + mang("at", thanDac(-1, 1), 2))) + LE(1) + HAI,
  fill: mang("yen", TO) + an(mang("am", mauVanh(-1)) + mang("at", thanVanh(-1, "du"))) + PHAI, "fill-duo": mo(0.4, mang("yen", NUA_TRAI, 2), an(mang("am", mauDac(-1), 2) + mang("at", thanDac(-1, 0, "du"), 2))) + mang("yen", NUA) + PHAI,
};
export default {
  y: "Tấm thiệp dựng đứng: hai nửa ngả nhẹ ra lấy đà rồi gập lại quanh vách giữa, sống giữa nhô cao như nóc lều, hai mép ngoài thu vào, đứng một nhịp rồi bật mở cái phập, ngả quá phẳng rồi nằm yên",
  spec: gapDoi(900, {
    g: "6S 6, 18S -26, 23L -24, 33S 11, 43S -4, 53S 0", hep: "6S -.5, 18S 2.7, 23L 2.5, 33S -.5, 43S .2, 53S 0",
    ty: "6S .8, 18S -1.6, 23L -1.4, 33S 1, 43S -.3, 53S 0",
  }),
  ve: VE,
};
