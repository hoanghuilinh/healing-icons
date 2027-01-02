import { spec, net } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veHop, veTenKhung } from "./square-arrow-up.mjs";
// ===== Cạnh đáy là cánh bật, bản lề ở chỗ cung góc dưới phải chạm đáy =====
// Khung hở (`khungh`: khúc cuộn, vách trái, nóc, vách phải, góc dưới phải) đứng yên, cánh đáy (`canh`) xoay thật quanh bản lề; nền và hai bản tô đổi dáng theo cùng góc.
const s = (n) => `${+n.toFixed(2) + 0}`, B = [17.6667, 20.3333], RAD = Math.PI / 180;
const T = { chop: [15, 9], canh: [[9, 9], [15, 15]], duoi: [7.0813, 16.9187] }, TD = { ...T, duoi: [6.3333, 17.6667] };
/** Điểm (x, y) tính từ bản lề, sau khi cánh mở a độ xuống dưới. */
const quay = (a, x, y) => { const c = Math.cos(a * RAD), z = Math.sin(a * RAD); return [B[0] + x * c + y * z, B[1] - x * z + y * c]; }, w = (p) => p.map(s).join(" ");
/** Nền: góc dưới phải cong chuyển sang cánh, hết cánh thì vuốt lên vách trái. b, R: cỡ của nền; thu: cánh mở thì nền rút về sát đầu cánh bao nhiêu. */
const nen = (b, R, thu) => ([a]) => {
  const t = Math.min(1, Math.max(0, a / 8)), x1 = 24 - b, y3 = b - R, d = b - B[1], l = B[0] - x1 - R - thu * t, k = R * 0.5525;
  return `M${s(x1)} ${s(y3)}V${s(x1 + R)}A${s(R)} ${s(R)} 0 0 1 ${s(x1 + R)} ${s(x1)}H${s(y3)}A${s(R)} ${s(R)} 0 0 1 ${s(b)} ${s(x1 + R)}V${s(y3)}A${s(R)} ${s(R)} 0 0 1 ${s(y3)} ${s(b)}C${s(y3 - 1)} ${s(b)} ${w(quay(a, -1.4, d))} ${w(quay(a, -2.6, d))}L${w(quay(a, -l, d))}C${w(quay(a, -l - k * (1 - 0.3 * t), d))} ${s(x1)} ${s(y3 + k)} ${s(x1)} ${s(y3)}Z`;
};
// Bản Fill Duo thân mũi tên dài hơn một chút nên có thân động riêng (`cand`).
const DUO = (x) => x.replace('data-part="can"', 'data-part="cand"');
/** Miệng hở của bản Fill: môi trái đứng yên, môi dưới tròn theo đầu cánh. */
const mieng = ([a]) => { const P = quay(a, -8.7573, 1), C = quay(a, -10.5386, 1), sau = P[1] - 21.3333; return `M${w(P)}C${w(C)} ${s(6.238 - 0.1 * sau)} ${s(19.1787 + 0.5 * sau)} 7.4947 17.9187l1.5-1.5-1.4147-1.4147-1.5 1.5c-1.26 1.26-3.4147.368-3.4147-1.4147H-12V44H${s(P[0])}Z`; };
/** mo_: cánh mở xuống bao nhiêu độ (âm là quật quá lên trong, chỉ nét quật, mảng tô dừng ở phẳng); nac: nấc đổi dáng của nền, độ. */
export const bat = (dur, mo_, root, ten, nac = 1) => {
  const A = doc("tx", mo_, dur), P = dangNe(dur, "h", (t) => [Math.max(0, A(t))], [nac]), KH = "M7.0813 16.9187C5.8213 18.1787 3.6667 17.2867 3.6667 15.504V6.3333C3.6667 4.86 4.86 3.6667 6.3333 3.6667H17.6667C19.14 3.6667 20.3333 4.86 20.3333 6.3333V17.6667C20.3333 19.14 19.14 20.3333 17.6667 20.3333", CA = "M17.6667 20.3333H9";
  const ho = (thu) => veHop(P, T, { net_: nen(20.3333, 2.6667, 0), nen: nen(20.3333, 2.6667, thu), nenDuo: nen(20, 2.56, 2.4), lo: lopDang(P, mieng, "mang", "#000"), TD }), goc = ho(0), vien = net("khungh", KH) + net("canh", CA);
  const boc = (x) => x.replace(lopDang(P, nen(20.3333, 2.6667, 0), "net"), vien);
  return { spec: spec(dur, { root: { o: "12 12", ...root }, ...P.bp, khungh: { o: "12 12" }, canh: { o: B.join(" "), r: mo_.split(",").map((m) => { const [t, v] = m.trim().split(" "); return `${t} ${-v}`; }).join(", ") }, ...nhe({ ...tenKeo(dur, T, ten), cand: tenKeo(dur, TD, ten).can }) }, { tron: true }), ve: { ...goc, "fill-duo": DUO(ho(0.8)["fill-duo"]), outline: vien + veTenKhung(T), "outline-duo": boc(goc["outline-duo"]) } };
};
export default {
  y: "Cạnh đáy hở là cánh bật của máy bắn bi: mũi tên lùi xuống đè cánh bật sập ra, rồi cánh quật phắt lên quá đà, hất mũi tên vọt vào góc trên phải kéo cả hộp nhấc theo, hộp rơi về thì cánh hé ra một chút rồi khép",
  ...bat(940, "185S 12, 232L 12, 312F -4, 350L -4, 470S 0, 600L 0, 690S 5, 800S -1, 870S 0", {
    tx: "352L 0, 480O 1.5, 530L 1.5, 680G 0", ty: "352L 0, 480O -2, 530L -2, 665F 0, 720O .5, 825S 0",
  }, {
    mui: "185S -2, 292L -2, 352F 2.6, 420O 3.2, 530L 3.1, 690G -.7, 835S 0", cup: "185S -6, 292L -6, 347S 8, 440S -3, 560S 0",
  }),
};
