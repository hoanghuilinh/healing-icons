import { spec, net, mang, den, track, AN } from "./_dung.mjs";
import { gap, tai, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
import { diemTheo, vienHo, netVien, dauNet, rai } from "./file-clip.mjs";
import { vietNet } from "./pin-pen.mjs";
const LONG = "M14.3333 23C14.3333 23 15.2427 15.012 23 14.3333C21.0933 16.5867 23 21 18 21", LONGN = "M23 14.3333C20.7081 16.4249 24.0459 22.4773 14.9452 20.6972 17.0813 15.1121 21.5092 14.3556 23 14.3333Z";
const LONGT = "M23.8887 13.8731C23.7025 13.5137 23.3327 13.3021 22.9135 13.3372C14.4408 14.0788 13.3509 22.7988 13.3405 22.8867C13.278 23.4355 13.6725 23.9309 14.2208 23.9935C14.2599 23.998 14.2976 24 14.3353 24C14.8367 24 15.2689 23.6237 15.3275 23.1133C15.3333 23.0617 15.3656 22.8049 15.4509 22.4151C15.5673 21.8521 16.0423 20.0208 17.1048 18.8125C17.1048 18.8125 16.6673 20.5208 16.9385 22H18.0007C22.0671 22 22.5592 19.3528 22.9187 17.4199C23.0957 16.4693 23.2624 15.5723 23.7637 14.9791C24.0255 14.6699 24.0748 14.2331 23.8887 13.8731Z";
// Mép trang khuyết dọc sống lông, đi theo lông; phía sau lông mở hẳn ra ngoài trang.
const MEP = "M11.3533 22.66C11.756 19.268 14.3653 12.8867 21.3333 11.5427", MEP_DAI = [[11.1, 30], ...rai(MEP, 0.4), [30, 11]];
/** Lông viết bằng vietNet (ngòi của pin-pen) dời về ngòi 14.3333 23; nang: dòng viết cao hơn ngòi lúc nghỉ bao nhiêu; k: thân lông võng trễ theo tay viết; r: góc nghiêng cả lông. */
export const longViet = (dur, o, { nang, than, k, r }) => {
  // Mực thu về còn dưới 3,4 đơn vị thì tắt hẳn, không để lại cục ở ngòi.
  const B0 = vietNet(o), [A, het] = o.thu, D = track("d", B0.muc.d, dur), P = [...B0.net.matchAll(/([\d.]+) ([\d.]+)/g)].map((m) => [+m[1], +m[2]]), dai = P.reduce((s, q, i) => (i ? s + Math.hypot(q[0] - P[i - 1][0], q[1] - P[i - 1][1]) : 0), 0);
  let tat = A; while (tat < het - 1 && (1 + tai(D, tat)) * dai > 3.4) tat++;
  const B = { ...B0, muc: { ...B0.muc, op: `${o.T0 - 1}L 0, ${o.T0}L 1, ${tat - 1}L 1, ${tat}L 0` }, thay: (t) => (t >= tat ? [] : B0.thay(t)) }, but = { ...B.but, o: "14.3333 23", k, r, ty: B.but.ty.replace(/([\d.]+)([A-Z]) (-?[\d.]+)/g, (_, t, e, v) => `${t}${e} ${+t >= o.T0 && +t <= o.T1 ? +(+v - nang).toFixed(3) : v}`) };
  const M = diemTheo(dur, but), doi = ([x, y]) => [x + 1, y + 0.3333 - nang], ho = (t) => { const v = B.thay(t); return [{ d: MEP_DAI.map(M(t)), r: 0 }, ...(v.length ? [{ d: v.map(doi), r: 2.6 }] : [])]; };
  return { bp: { than, long: but, muc: B.muc, chu: dauNet(dur, { than, duong: "M7.6667 13H13.6667", dau: [13.6667, 13], ho, khe: 1.6 }), ...vienHo(dur, { than, phai: [20.3333, 10.7572], duoi: [10.4984, 21.6667], ho }) }, muc: B.net.replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => doi([+x, +y]).map((v) => v.toFixed(2)).join(" ")) };
};
const VIEN = "M20.3333 10.7572V8.8855C20.3333 8.532 20.1933 8.1921 19.9427 7.9428L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H10.4984", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667";
export const veLong = (muc) => {
  const HO = den("long", MEP + "L30 11V34H11.1Z") + netDen("muc", muc, 5.2, AN), m = net("muc", muc, 1, AN);
  return {
    outline: netGoc(1) + net("than", L1) + net("chu", L2) + netVien(VIEN) + m + net("long", LONG, 2),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", L1) + net("chu", L2) + netVien(VIEN) + m + mang("long", LONGN, 2, 'opacity=".3"') + net("long", LONG),
    fill: trangTo(HO + netDen("than", L1) + netDen("chu", L2)) + m + mang("long", LONGT, 2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("chu", L2) + m + mang("long", LONGT),
  };
};
const DUR = 940, L = longViet(DUR, { x: 9.1, rong: 5.6, cao: 0.9, song: 1, goc: [0, 0], T0: 180, T1: 560, dau: [[2, "L", -0.14, -0.14, 0], [95, "O", -2, -1.5, 0]], dat: "G", thu: [575, 625], ve: [[635, "G", 1.15, -0.5, 0], [800, "G", -0.35, -0.1, 0], [880, "G", -0.14, -0.14, 0], [DUR - 3, "L", -0.14, -0.14, 0], [DUR - 1, "L", 0, 0, 0]] }, {
  nang: 0.4, k: "180L 0, 300S -5, 480S 5, 640S 4, 790S 0", r: "95O 7, 180L 7, 370S 1.5, 550S -11, 640S -10.5, 800G 1, 880G 0",
  than: { o: "20.3333 8.3333", r: "110L 0, 280S 5.4, 350S 5.4, 560S -1.8, 620S -1.8, 780G .6, 890G 0", ty: "110L 0, 280S .15, 350S .15, 560S 0" },
});
export default {
  y: "Lông vũ nhấc sang trái, đặt ngòi rồi lượn một nét cong dài sang phải, thân lông võng theo, tờ giấy như ghim ở mép trên bị tay viết đẩy chân sang trái rồi kéo xoay theo về phải, lông nhấc về thì giấy đu lại chỗ cũ",
  spec: spec(DUR, { ...L.bp, ...gap(DUR, "180L 1, 330O .7, 470S 1.05, 620G .75, 780G 1.05, 890G 1") }, { tron: true }),
  ve: veLong(L.muc),
};
