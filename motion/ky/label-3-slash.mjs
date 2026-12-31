import { spec, net, mo, AN } from "./_dung.mjs";
import { chemNgam, VACH } from "./crosshairs-slash.mjs";
import { nuaTren, nuaDuoi } from "./pin-slash.mjs";
import { nhan3 } from "./label-3-check.mjs";
// "tren": nửa đuôi nhãn, dính với vạch; "duoi": nửa mang mũi nhọn. "n1" (trên mũi) và "n2" (góc dưới trái) là hai đoạn viền chỉ mọc ra lúc vạch đã rút, thu lại khi lưỡi chém tới.
const H = nhan3(3.6667), TREN = "M5.236 18.764C4.3107 18.3453 3.6667 17.4147 3.6667 16.3333V7.6667C3.6667 6.1934 4.86 5 6.3334 5H16.6974C17.1 5 17.48 5.1813 17.7333 5.4947L18.0786 5.9214", DUOI = "M20.6096 9.0467L23 12L17.7333 18.5053C17.48 18.8187 17.1 19 16.6973 19H10.6562";
const NOI = [["n1", "M20.6096 9.0467L18.0786 5.9214"], ["n2", "M10.6562 19H6.3333C5.9433 19 5.5733 18.9164 5.236 18.764"]];
/** Nhãn bị chém gãy mũi, bản trong khung và bản tự do dùng chung. a, b: vạch bắt đầu chém, chém xong; lui: các track cả tấm nhãn lùi lại một lần lúc vạch rút; gay: { r, x, y } nửa mũi gục xuống bao nhiêu độ, rời ra bao xa; giat: nửa đuôi và vạch giật ngược. */
export const chemMui = (dur, { a, b, lui, gay: { r, x, y }, giat, dai = 125, giu = 30, ve = 175, xa = {} }) => {
  const { V, C, bp } = chemNgam(dur, { a, b, khoa: [a, b - 10], co: 1, ra: 0, xoay: 0, giat }), O = "12 12";
  const van = (k, qua = -0.12) => `${C}L 0, ${C + dai}O ${k}, ${C + dai + giu}L ${k}, ${C + dai + giu + ve}G ${(k * qua).toFixed(3)}, ${C + dai + giu + ve + 105}G 0`;
  // Đoạn nối bắt đầu đúng ở đầu tròn của nửa mũi nên hiện sẵn suốt lượt: lúc chưa mọc nó nằm khuất trong đầu nét ấy.
  const noi = (tu, toi, moc) => { const u = V.len(tu), v = V.xuong(toi) - 6; return { o: O, up: "duoi", d: `0L 1, ${u}L 1, ${u + moc}O 0, ${v}L 0, ${v + 26}L 1`, op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` }; };
  return { tren: { o: O, tx: van(-giat, -0.1), ty: van(-giat, -0.1), ...lui }, duoi: { o: O, r: van(r), tx: van(x, 0.5), ty: van(y), ...lui }, hat: { o: O, tx: van(-giat, -0.1), ty: van(-giat, -0.1) }, vach: { ...bp.vach, ...xa }, khe: { ...bp.khe, ...xa }, n1: noi(13.8, 14.4, 40), n2: noi(5.4, 9, 36) };
};
const DUR = 850, vien = net("tren", TREN) + net("duoi", DUOI) + NOI.map(([p, d]) => net(p, d, 1, AN)).join("");
export default {
  y: "Vạch rút về góc cho tấm nhãn liền lại và trượt lùi lấy đà, nhãn vừa phóng tới theo mũi nhọn thì vạch chém phập xuống, mũi nhãn gãy lìa gục xuống, đuôi nhãn giật ngược, rồi mũi được nâng lên khớp lại",
  spec: spec(DUR, chemMui(DUR, { a: 275, b: 365, lui: { tx2: "92L 0, 212O -2.2, 238L -2.2, 345S 0" }, gay: { r: 13, x: -0.35, y: 2 }, giat: 0.45 }), { tron: true }),
  ve: {
    outline: vien + net("vach", VACH, 2),
    "outline-duo": mo(0.3, nuaTren(H.nen, 2), nuaDuoi(H.nen, 2)) + vien + net("vach", VACH),
    fill: nuaTren(H.khoi, 1) + nuaDuoi(H.khoi, 1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, nuaTren(H.khoi, 2), nuaDuoi(H.khoi, 2)) + net("vach", VACH),
  },
};
