import { spec, net, mo, den, AN } from "./_dung.mjs";
import { chemNgam, VACH } from "./crosshairs-slash.mjs";
import { nuaTren, nuaDuoi } from "./pin-slash.mjs";
import { dodai } from "./link-2-slash.mjs";
import { DAI, KHOI } from "./bookmark-check.mjs";
// "tren": nửa còn treo ở mép trên, đi với vạch; "duoi": nửa mang đuôi chữ V. "n1" (cạnh phải) và "n2" (góc trái, chữ V) là hai đoạn viền mọc ra theo đúng chỗ mũi vạch vừa rút qua, thu lại đúng lúc lưỡi chém tới, nên lớp mờ không lúc nào thiếu viền.
const TREN = "M5 19V5C5 3.5267 6.1933 2.3333 7.6667 2.3333H16.3333C17.8067 2.3333 19 3.5267 19 5", DUOI = "M19 10.6563V21.6667L12.3937 17.2625";
const NOI = [["n1", "M19 10.6563V5h2h-2h-2"], ["n2", "M5 19V21.6667L12 17L12.3937 17.2625"]], TREO = "12 2.3333";
// Đoạn h2h-2h-2 cuối n1 không bao giờ vẽ tới, chỉ nới khung bao cho nét thẳng đứng còn khử răng cưa; N1K là phần thật sự vẽ.
const N1K = 5.6563 / 11.6563;
// Bản Fill gốc vẽ đỉnh chữ V thấp hơn 0,33.
const KHOIF = KHOI.replace("L12 18.2017", "L12 18.536");
const DAI2 = dodai(NOI[1][1]), N2 = [[0, 3], [2.6667 / DAI2, 3.8], [6.8 / DAI2, 6.6], [11.08 / DAI2, 9.4], [1, 9.6]];
/** Dải vải bị chém, bản trong khung và bản tự do dùng chung. dua: dãy mốc cả dải đưa theo vạch lúc rút (skew, dương là sang phải); vang: { r, x, y } nửa dưới văng quanh mép trên; giu, ve: giữ bao lâu, khép về bao lâu; cho: hai đoạn nối n1, n2 mọc trễ thêm mấy ms, chờ vạch ra hẳn. */
export const chemDai = (dur, { a, b, dua, vang: { r, x, y }, giat, dai = 125, giu = 30, ve = 180, xa = {}, cho = [0, 0] }) => {
  const { V, bp } = chemNgam(dur, { a, b, khoa: [a, b - 10], co: 1, ra: 0, xoay: 0, giat }), C = b - 3;
  const van = (k, qua) => `${C}L 0, ${C + dai}O ${k}, ${C + dai + giu}L ${k}, ${C + dai + giu + ve}G ${qua}, ${C + dai + giu + ve + 105}G 0`;
  const G = van(-giat, 0.04);
  // moc: [đoạn đã vẽ (0 đến 1), hoành độ mũi vạch lúc đi ngang chỗ đó].
  const LEN = (x) => V.len(x * 0.75), XUONG = (x) => V.xuong(x * 0.75); // chemXich tính hoành độ theo khung 18
  const noi = (up, moc, tre, k = 1) => {
    const D = [...moc.map(([v, x]) => [LEN(x) + tre, k < 1 ? (1 - v * k) / 1.01 : 1 - v]), ...[...moc].reverse().map(([v, x]) => [XUONG(x) - 3, k < 1 ? (1 - v * k) / 1.01 : 1 - v])], cuoi = D.at(-1)[0];
    return { o: TREO, up, d: "0L 1, " + D.map(([t, d]) => `${t}L ${d.toFixed(4)}`).join(", "), op: `0L 0, ${D[0][0]}L 0, ${D[0][0] + 1}L 1, ${cuoi}L 1, ${cuoi + 1}L 0` };
  };
  return {
    tren: { o: TREO, k: dua, tx: G, ty: G }, duoi: { o: TREO, k: dua, r: van(r, -r * 0.14), tx: van(x, 0), ty: van(y, 0) },
    hat: { o: "12 12", tx: G, ty: G }, vach: { ...bp.vach, ...xa }, khe: { ...bp.khe, ...xa }, n1: noi("duoi", [[0, 16.2], [0.5, 17.6], [1, 19]], cho[0], N1K), n2: noi("tren", N2, cho[1]),
    // Mẩu lớp mờ dưới chữ V bên trái: hình gốc Outline Duo không tô.
    gai: { o: TREO, up: "duoi", op: `0L 1, ${LEN(4.2) + cho[1]}L 1, ${LEN(9.4) + cho[1]}L 0, ${XUONG(9.4)}L 0, ${XUONG(9.4) + 8}L 1` },
  };
};
const GAI = den("gai", "M12 17L11.3 16.3L2 25.6H12Z");
const DUR = 860, vien = net("tren", TREN) + net("duoi", DUOI) + NOI.map(([p, d]) => net(p, d, 1, AN)).join("");
export default {
  y: "Vạch rút về góc kéo dải vải liền lại đưa sang phải một lần, dải vừa rủ thẳng thì vạch chém xéo phập xuống, nửa dưới mang đuôi chữ V đứt lìa văng sang phải, nửa trên còn treo giật lên, rồi hai nửa khép lại",
  spec: spec(DUR, chemDai(DUR, { a: 290, b: 380, dua: "50L 0, 190O 9, 220L 9, 350S 0", vang: { r: -9.5, x: 0.7, y: 0.25 }, giat: 0.5 }), { tron: true }),
  ve: {
    outline: vien + net("vach", VACH, 2),
    "outline-duo": mo(0.3, nuaTren(DAI, 2), nuaDuoi(DAI, 2, "b", GAI)) + vien + net("vach", VACH),
    fill: nuaTren(KHOIF, 1) + nuaDuoi(KHOIF, 1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, nuaTren(KHOI, 2), nuaDuoi(KHOI, 2)) + net("vach", VACH),
  },
};
