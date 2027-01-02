import { spec } from "./_td.mjs";
import { net, mang, mo, AN } from "../ky/_dung.mjs";
import goc from "../ky/filter.mjs";
// Lúc chạy phễu là bốn mảnh cứng: miệng, hai vách vòi (kéo dài theo chiều dọc) và đáy vòi (chỉ dời xuống). Lúc nghỉ là đúng hình gốc.
const DUR = 1020, HIEN = `5L 0, 6L 1, ${DUR - 8}L 1, ${DUR - 7}L 0`, NGHI = `0L 1, 5L 1, 6L 0, ${DUR - 8}L 0, ${DUR - 7}L 1`;
const DAI = [[120, 0, "S"], [335, 0, "L"], [500, 3.7, "F"], [590, 3.4, "S"], [760, -0.5, "S"], [890, 0, "S"]];
const day = DAI.map(([t, v, c]) => `${t}${c} ${v}`).join(", ");
/** Vách vòi dài L: giữ đầu trên, đầu dưới đi đúng bằng đáy vòi (tính cả hai đầu tròn). */
const vach = (L) => DAI.map(([t, v, c]) => `${t}${c} ${+((L + 2 + v) / (L + 2)).toFixed(4)}`).join(", ");
const nghi = (s) => s.match(/<path [^>]*data-part="nghi"[^>]*\/>/g);
const manh = (b, c, c2, w) => {
  const mi = `M${b[0]} ${b[1]}L3.6667 3.6667H20.3333L${24 - b[0]} ${b[1]}`;
  return {
    net: (m) => net("mieng", mi, m, AN) + net("trai", `M${b[0]} ${b[1]}V${c}`, m, AN) + net("phai", `M${24 - b[0]} ${b[1]}V${c2}`, m, AN) + net("day", `M${b[0]} ${c}L${24 - b[0]} ${c2}`, m, AN),
    day: (m) => mang("mieng", mi + "Z", m, AN) + mang("phai", `M${b[0]} ${b[1] - w}H${24 - b[0]}V${c2}H${b[0]}Z`, m, AN) + mang("day", `M${b[0]} ${c2 - 2}V${c}L${24 - b[0]} ${c2}V${c2 - 2}Z`, m, AN),
  };
};
const N = manh([10, 12], 21.6667, 19.6667, 1), F = manh([10.3333, 12.4667], 21.6667, 19.8333, 1), h = Object.fromEntries(Object.entries(goc.ve).map(([k, s]) => [k, nghi(s)]));
export default {
  y: "Phễu ngả hẳn sang trái ra ngoài khung, miệng loe ra hứng đầy, rồi dựng phắt dậy trút xuống, miệng chụm lại, vòi vọt dài qua đáy khung, trút xong thì vòi rút lên và phễu đứng yên",
  spec: spec(DUR, {
    root: { o: "12 15", r: "75S 2.5, 260S -12.5, 315S -12, 470F 4, 620S -1.5, 790S 0", tx: "75S .4, 260S -3.6, 315S -3.5, 475F .5, 640S 0", ty: "75S .3, 260S -1.2, 315S -1.3, 500F .5, 590S .3, 760S -.7, 900S 0" },
    nghi: { o: "12 12", op: NGHI },
    mieng: { o: "12 12", op: HIEN, sx: "75S .97, 260S 1.05, 320L 1.05, 500F .84, 590S .87, 760S 1.04, 900S 1" },
    trai: { o: "12 11", op: HIEN, sy: vach(9.6667) }, phai: { o: "12 11", op: HIEN, sy: vach(7.6667) }, day: { o: "12 12", op: HIEN, ty: day },
  }, { tron: true }),
  ve: {
    outline: h.outline.join("") + N.net(1),
    "outline-duo": mo(0.3, h["outline-duo"][0], N.day(2)) + h["outline-duo"][1] + N.net(1),
    fill: h.fill.join("") + F.day(1) + F.net(1),
    "fill-duo": mo(0.4, h["fill-duo"][0], F.day(2), F.net(2)),
  },
};
