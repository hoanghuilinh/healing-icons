import { spec, net, mang, mo, khoet, track, AN } from "./_dung.mjs";
import { tai, khung } from "./file.mjs";
import { nghi, hien } from "./folder-4.mjs";
// Đoạn ngang cuối hai cạnh giấy không bao giờ được vẽ, chỉ nới khung bao cho mép nét khỏi răng cưa.
const GIAY = "M5 3H18.9696L19 6.3333", MEP = "M5 3H18.9696", TRAI = "M5 3V17h2h-4", PHAI = "M19 3V17h2h-4";
const BIA = "M10.832 10.3333H18.3333C19.8061 10.3333 21 11.5272 21 13V17.6667C21 19.1395 19.8061 20.3333 18.3333 20.3333H5.6667C4.1939 20.3333 3 19.1395 3 17.6667 3 17.6667 3 11.1897 3.0003 8.33 3.0003 7.5936 3.5972 7 4.3336 7H8.4717C8.9967 7 9.4728 7.308 9.688 7.7869L10.832 10.3333Z";
const BIAT = "M2.0003 8.33C2.0003 7.0381 3.0482 6 4.3336 6H8.4717C9.3904 6 10.2236 6.539 10.6001 7.3771L11.479 9.3333H18.3333C20.3584 9.3333 22 10.9749 22 13V17.6667C22 19.6917 20.3584 21.3333 18.3333 21.3333H5.6667C3.6416 21.3333 2 19.6917 2 17.6665L2.0003 8.33Z";
// Giấy tô đặc vẽ trọn cả tờ, khoảng trắng 2 đơn vị quanh bìa là lỗ đi theo bìa, nên lúc nào khe cũng đều như hình gốc.
const GIAYT = "M4 3C4 2.4477 4.4477 2 5 2H18.9696C19.5183 2 19.9645 2.4422 19.9696 2.9909L20 6.3333V18H4Z", KHE = `<path data-part="bia" fill="#000" stroke="#000" stroke-width="4" stroke-linejoin="round" d="${BIAT}"/>`;
/** giay: động tác tờ giấy { ty, tx, r }; bia: động tác của bìa (gốc giữa đáy). Hai cạnh giấy mọc dài đúng tới cách mép bìa một khe như lúc nghỉ. */
export const rut = (dur, { giay, bia }) => {
  const oG = "12 10", oB = "12 21.3333", T = (p, k, n) => (p[k] ? track(k, p[k], dur) : [[0, n, null]]);
  const G = Object.fromEntries(["tx", "ty", "r"].map((k) => [k, T(giay, k, 0)])), B = Object.fromEntries([["tx", 0], ["ty", 0], ["r", 0], ["sx", 1], ["sy", 1]].map(([k, n]) => [k, T(bia, k, n)]));
  const v = (tr, t) => (tr.length < 2 ? tr[0][1] : tai(tr, t)), op = hien(dur);
  // Mép bìa (điểm x0, y0 trên bìa) quy về hệ của tờ giấy: cạnh giấy được dài tới đâu.
  const canh = (x, x0, y0, nghiDai) => ({ ...khung(dur, oG, undefined, (t) => {
    const a = (v(B.r, t) * Math.PI) / 180, X = (x0 - 12) * v(B.sx, t), Y = (y0 - 21.3333) * v(B.sy, t), bx = 12 + v(B.tx, t) + X * Math.cos(a) - Y * Math.sin(a), by = 21.3333 + v(B.ty, t) + X * Math.sin(a) + Y * Math.cos(a);
    const g = (-v(G.r, t) * Math.PI) / 180, px = bx - 12 - v(G.tx, t), py = by - 10 - v(G.ty, t), y = 10 + px * Math.sin(g) + py * Math.cos(g);
    return { ...Object.fromEntries(["tx", "ty", "r"].map((k) => [k, v(G[k], t)])), d: (1 - Math.max(0.01, y - y0 + nghiDai) / 20) / 1.01 };
  }), op });
  return { yen: { o: oG, op: nghi(dur) }, giay: { o: oG, ...giay }, mep: { ...khung(dur, oG, undefined, (t) => Object.fromEntries(["tx", "ty", "r"].map((k) => [k, v(G[k], t)]))), op }, trai: canh(5, 5, 7, 0), phai: canh(19, 19, 10.3333, 3.3333), bia: { o: oB, ...bia } };
};
const giayN = (c) => net("yen", GIAY, c) + net("trai", TRAI, c, AN) + net("phai", PHAI, c, AN) + net("mep", MEP, c, AN);
const DUR = 940;
export default {
  y: "Tờ giấy kẹt trong bìa bị kéo lên làm bìa nhấc theo, tuột phựt ra khiến bìa rơi xuống bẹp một cái, giấy còn treo lơ lửng rồi tụt tọt vào trong, bìa nẩy nhẹ",
  spec: spec(DUR, rut(DUR, {
    giay: { ty: "140O .9, 180L .9, 330G -1.2, 420G -1.5, 520L -1.5, 645F .5, 745G -.2, 860G 0", r: "180L 0, 340G -2.5, 420G .7, 520L .7, 630F 0" },
    bia: { ty: "140O 1.2, 180L 1.2, 330G -.9, 430F 2.1, 650L 2.1, 820G 0", sy: "140O .93, 180L .93, 310G 1.04, 420F 1, 480O .88, 570G .95, 645L .95, 700O .89, 800G 1.01, 890G 1", sx: "140O 1.02, 180L 1.02, 310G .985, 420F 1, 480O 1.04, 570G 1.01, 645L 1.01, 700O 1.035, 800G 1, 890G 1" },
  }), { tron: true }),
  ve: {
    outline: giayN(2) + net("bia", BIA),
    "outline-duo": mang("bia", BIA, 2, 'opacity=".3"') + giayN(1) + net("bia", BIA),
    fill: khoet(KHE, mang("giay", GIAYT, 2)) + mang("bia", BIAT),
    "fill-duo": mo(0.4, khoet(KHE, mang("giay", GIAYT, 2))) + mang("bia", BIAT),
  },
};
