import { spec, mang, khoet, den } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./circle-open-arrow-down-left.mjs";
const RAD = Math.PI / 180, XA = 3.1, O = "12 12";
const TREN = "m11.392 6.71-2.26 2.637a.8.8 0 0 0 .608 1.32h4.52a.8.8 0 0 0 .608-1.32l-2.26-2.638a.8.8 0 0 0-1.215 0Z", DUOI = "m11.392 17.29-2.26-2.637a.8.8 0 0 1 .608-1.32h4.52a.8.8 0 0 1 .608 1.32l-2.26 2.638a.8.8 0 0 1-1.215 0Z";
const TO = "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Z";
/** Hai tam giác đổi chỗ quanh tâm vòng. moc.tren, moc.duoi: { quanh: góc đi quanh tâm, xa: cách tâm (nghỉ 3,1), lat: nghiêng thêm quanh chính nó }; x, y: dời của vòng; xt, yt: dời của tam giác theo vòng; xoay: vòng nghiêng. Nửa vòng là trùng hình cũ. */
export const doiCho = (dur, { tren, duoi, x = "0L 0", y = "0L 0", theo = 1, s }) => {
  const X = doc("tx", x, dur), Y = doc("ty", y, dur);
  const mot = (m, dau) => { const q = doc("r", m.quanh, dur), p = doc("tx", `0L ${XA}, ${m.xa}`, dur), l = doc("r", m.lat ?? "0L 0", dur);
    return { ...khung(dur, O, undefined, (t) => { const a = q(t) * RAD, b = (q(t) + l(t)) * RAD, P = p(t); return { tx: dau * (P * Math.sin(a) - XA * Math.sin(b)) + theo * X(t), ty: dau * (-P * Math.cos(a) + XA * Math.cos(b)) + theo * Y(t), r: q(t) + l(t) }; }) }; };
  const g = gon({ tren: mot(tren, 1), duoi: mot(duoi, -1), vong: khung(dur, O, undefined, (t) => ({ tx: X(t), ty: Y(t) })) });
  return { tren: { ...g.tren, deu: 180 }, duoi: { ...g.duoi, deu: 180 }, vong: { ...g.vong, ...(s ? { s } : {}) } };
};
const hai = (f) => f("tren", TREN) + f("duoi", DUOI), VONG = "M12 21.6667a9.6667 9.6667 0 1 0 0-19.3333 9.6667 9.6667 0 0 0 0 19.3333Z";
const TRON = '<circle data-part="vong" cx="12" cy="12" r="9.667" fill="none" stroke="currentColor" stroke-width="2"/>';
const DUR = 900;
export default {
  y: "Hai tam giác chụm lại vặn ngược lấy đà, rồi đổi chỗ như tung hứng: cái trên được ném vòng rộng sang phải rơi xuống dưới, cái dưới luồn sát trong lên trên, vòng giật theo cái bay ngoài rồi lún xuống lúc bắt được",
  spec: spec(DUR, doiCho(DUR, {
    tren: { quanh: "150S -18, 185L -18, 530S 186, 690S 179, 800G 180", xa: "150S 2.75, 185L 2.75, 350S 5.8, 520S 3.5, 680S 3, 800G 3.1", lat: "185L 0, 350S -24, 545S 6, 700S 0" },
    duoi: { quanh: "150S -18, 215L -18, 570S 187, 720S 179, 820G 180", xa: "150S 2.75, 215L 2.75, 375S 2.9, 560S 3.7, 700S 3, 820G 3.1", lat: "215L 0, 380S -20, 585S 5, 730S 0" },
    x: "150S -.4, 185L -.4, 360S 1.05, 520S -.2, 660G 0", y: "150S .3, 185L .3, 350S -.6, 505F .2, 565O 1.1, 715S -.35, 850G 0", theo: 0.5,
  }), { tron: true }),
  ve: {
    outline: TRON + hai((n, d) => mang(n, d, 2)),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + TRON + hai((n, d) => mang(n, d)),
    fill: khoet(hai(den), mang("vong", TO)),
    "fill-duo": mang("vong", TO, 2, 'opacity=".4"') + hai((n, d) => mang(n, d)),
  },
};
