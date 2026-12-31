import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { tai, khung } from "./file.mjs";
const NAP = "M2.3333 7.6667V5C2.3333 4.264 2.9307 3.6667 3.6667 3.6667H8.7293C9.1133 3.6667 9.48 3.8333 9.7333 4.1227L12.8333 7.6667", THAN = "M19 7.6667H5C3.5272 7.6667 2.3333 8.8606 2.3333 10.3333V17.6667C2.3333 19.1395 3.5272 20.3333 5 20.3333H19C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V10.3333C21.6667 8.8606 20.4728 7.6667 19 7.6667Z";
const THANT = "M19 21.3333H5c-2.0227 0-3.6667-1.644-3.6667-3.6667V10.3333c0-2.0227 1.644-3.6667 3.6667-3.6667H19c2.0227 0 3.6667 1.644 3.6667 3.6667v7.3333c0 2.0227-1.644 3.6667-3.6667 3.6667Z", THAND = "M1.3333 10.3333C1.3333 8.3077 2.9744 6.6667 5 6.6667H19C21.0256 6.6667 22.6667 8.3077 22.6667 10.3333V17.6667C22.6667 19.6923 21.0256 21.3333 19 21.3333H5C2.9744 21.3333 1.3333 19.6923 1.3333 17.6667V10.3333Z";
const NAPD = "M1.3333 5C1.3333 3.7117 2.3784 2.6667 3.6667 2.6667H8.7293C9.4025 2.6667 10.043 2.9584 10.4857 3.4639L13.55 6.96A1 1 0 0 1 12.8 8.6667H2.3333A1 1 0 0 1 1.3333 7.6667Z";
/** Nắp tab lật quanh chân dốc. goc: góc mở. Lúc đậy nắp là nét hở cài vào thân như hình gốc; vừa nhấc thì đáy nắp khép lại và mép gài thu vào, thành một cái nắp kín, không còn cái móc (Fill Duo: mép gài thu hẳn vào trong nắp). */
export const lat = (dur, goc) => {
  const G = track("r", goc, dur), o = "12.8333 7.6667", v = (t) => Math.min(1, Math.max(0, tai(G, t) - 1) / 7), 
    qua = (dk) => Array.from({ length: dur - 1 }, (_, t) => t + 1).filter((t) => dk(v(t)) !== dk(v(t - 1))).flatMap((t) => [t - 1, t]), // bật tắt trong đúng 1 ms, không để khung nào xám
    k = (f, dk) => khung(dur, o, "than", (t) => ({ r: tai(G, t), ...f(v(t)), op: dk(v(t)) ? 1 : 0 }), qua(dk));
  return { nap: { o, up: "than", r: goc }, day: k((x) => ({ d: (1 - (6.2 + 4.3 * x) / 10.5) / 1.01 }), (x) => x > 0), mep: k((x) => ({ d: Math.max(0.001, x * 0.97) / 1.01 }), (x) => x < 0.95), mepd: khung(dur, "2.3333 7", "than", (t) => { const r = tai(G, t), a = (r * Math.PI) / 180, x = 2.3333 - 12.8333, y = 7 - 7.6667; return { r, tx: x * Math.cos(a) - y * Math.sin(a) - x, ty: x * Math.sin(a) + y * Math.cos(a) - y, sy: 1 - 0.8 * Math.min(1, Math.max(0, r - 1) / 14) }; }) };
};
const nap = (c) => net("day", "M12.8333 7.6667H2.3333", c, AN) + net("mep", "M2.3333 7.6667V10.3333", c) + net("nap", NAP, c);
const DUR = 900;
export default {
  y: "Bìa nén xuống lấy đà, nắp tab bật tung lên quanh chân dốc như nắp cài, mép trái nhấc khỏi thân, treo một nhịp rồi sập xuống gài lại, thân nhún theo",
  spec: spec(DUR, {
    than: { o: "12 21.3333", ty: "145O 1.5, 190L 1.5, 560L 1.5, 760G 0", sy: "145O .88, 190L .88, 320O 1, 540L 1, 610O .87, 730G 1.02, 830G 1", sx: "145O 1.02, 190L 1.02, 320O 1, 540L 1, 610O 1.035, 730G .995, 830G 1" },
    ...lat(DUR, "190L 0, 350O 27, 400G 25, 440G 26, 548F 0"),
  }, { tron: true }),
  ve: {
    outline: nap(2) + net("than", THAN),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + nap(1) + net("than", THAN),
    fill: nap(2) + mang("than", THANT),
    "fill-duo": mang("than", THAND, 2, 'opacity=".4"') + khoet(den("than", THAND), mang("nap", NAPD) + mang("mepd", "M1.3333 7H3.3333V9.3333A1 1 0 0 1 2.3333 10.3333H1.3333Z")),
  },
};
