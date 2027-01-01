import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { tai, khung, netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { neVat, viTri, rac, xa, YEN, DONG } from "./file-pointer.mjs";
const LUNG = "M3 11.6667V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667H8.268C9.0773 3.6667 9.8413 4.0333 10.348 4.664L11.152 5.6667H18.3333C19.8067 5.6667 21 6.86 21 8.3333V", MAT = "M21 12.5644V11.6667C21 10.1947 19.8067 9 18.3333 9H5.6667C4.1933 9 3 10.1947 3 11.6667V17.6667C3 19.1387 4.1933 20.3333 5.6667 20.3333H12.3923";
// Viền bìa lúc động: lưng, nửa phải và nửa dưới của mặt trước đều vẽ dài dư, đầu nét né mũi tên.
const VL = LUNG + "15", VP = "M12 9H18.3333C19.8067 9 21 10.1947 21 11.6667V17.6667C21 19.1387 19.8067 20.3333 18.3333 20.3333", VD = "M12 9H5.6667C4.1933 9 3 10.1947 3 11.6667V17.6667C3 19.1387 4.1933 20.3333 5.6667 20.3333H18.3333";
const KIN = "M5.6667 9H18.3333A2.6667 2.6667 0 0 1 21 11.6667V17.6667A2.6667 2.6667 0 0 1 18.3333 20.3333H5.6667A2.6667 2.6667 0 0 1 3 17.6667V11.6667A2.6667 2.6667 0 0 1 5.6667 9Z";
const BIAT = "M22 8.3333C22 6.312 20.356 4.6667 18.3333 4.6667H11.632L11.128 4.0387C10.428 3.1667 9.3853 2.6667 8.268 2.6667H5.6667C3.644 2.6667 2 4.312 2 6.3333V17.6667C2 19.6893 3.644 21.3333 5.6667 21.3333H18.3333C20.356 21.3333 22 19.6893 22 17.6667ZM4 6.3333V8.4187C4.5027 8.16 5.064 8 5.6667 8H18.3333C18.936 8 19.4973 8.16 20 8.4187V8.3333C20 7.4147 19.252 6.6667 18.3333 6.6667H11.152C10.848 6.6667 10.5613 6.528 10.372 6.292L9.568 5.2893C9.2507 4.8933 8.776 4.6667 8.268 4.6667H5.6667C4.748 4.6667 4 5.4147 4 6.3333Z";
const LUNGD = "M5.6667 2.6667C3.6411 2.6667 2 4.3077 2 6.3333V8.6667H22V8.3333C22 6.3077 20.3589 4.6667 18.3333 4.6667H11.6319L11.1276 4.0377C10.4313 3.171 9.3807 2.6667 8.268 2.6667H5.6667Z", MATD = "M22 8.6667H2V17.6667C2 19.6923 3.6411 21.3333 5.6667 21.3333H18.3333C20.3589 21.3333 22 19.6923 22 17.6667Z";
// Thân mũi tên vẽ từ đầu về đuôi, dài dư 2,6 ở đuôi để kéo giãn được lúc phóng.
const DAU = "M19.6667 16.3333L23 19.6667L19.6667 23", CUON0 = "M22.6667 19.6667H16.3333", CUONG = "M22.6667 19.6667H13.7333", DU = 2.6, L = 8.9334;
const ten = (c) => net("ten", DAU, c) + net("cuon0", CUON0, c) + net("cuong", CUONG, c, AN);
// Khoảng hở quanh mũi tên; phía phải đầu tên mở hẳn ra ngoài bìa nên tên lùi vào không để sót góc đáy.
const HO = netDen("ten", DAU, 6) + netDen("cuon0", CUON0, 6) + netDen("cuong", CUONG, 6, AN) + den("ten", "M19.6667 16.3333L21.788 14.212L22 14.424H46V46H19.6667Z");
const CAT = den("cat", "M-30 0H30V30H-30Z", AN), BO = den("bo", "M22.6 14.924V12.624H22A1.8 1.8 0 0 1 20.2 14.424V14.924Z", AN);
/** Bìa cứng lăn trên góc đáy: r nghiêng (dương là chồm sang phải), goc đáy luôn chạm đất; nay: nhấc thêm; day: gốc y của đáy. */
export const lanBia = (dur, { r, sx, sy, tx = "0L 0", nay = "0L 0" }) => {
  const R = track("r", r, dur), X = track("tx", tx, dur), N = track("ty", nay, dur), A = track("sx", sx, dur), B = track("sy", sy, dur);
  return khung(dur, "12 21.3333", undefined, (t) => { const g = (tai(R, t) * Math.PI) / 180, a = Math.abs(g); return { r: tai(R, t), sx: tai(A, t), sy: tai(B, t), tx: tai(X, t), ty: tai(N, t) - 6.3333 * Math.sin(a) - 3.6667 * (1 - Math.cos(a)) }; });
};
/** Mũi tên ngang phóng khỏi góc bìa: dau là quãng đầu tên dời, duoi là quãng đuôi dời (thân đổi dài ngắn thật); than: tấm bìa. */
export const phongBia = (dur, { dau, duoi, than, v = 3 }) => {
  const A = track("tx", dau, dur), B = track("tx", duoi, dur), o = "19.6667 19.6667", x = (t) => tai(A, t), y = (t) => tai(B, t), M = viTri(dur, than);
  const vat = (t) => { const a = x(t); return [[[46 + a, 16.3333], [19.6667 + a, 16.3333], [23 + a, 19.6667], [19.6667 + a, 23]], [[22.6667 + a, 19.6667], [16.3333 + y(t), 19.6667]]]; };
  const mot = (duong, e) => {
    const { P, D } = rac(duong), c = Math.min(...vat(0).map((d) => xa(e, d))) - 1e-3, nghi = D[P.reduce((m, p, i) => (Math.hypot(p[0] - e[0], p[1] - e[1]) < Math.hypot(P[m][0] - e[0], P[m][1] - e[1]) ? i : m), 0)];
    const n = neVat(dur, { o: than.o, up: "than", M, duong, vat, v, nghi, cach: (t) => c + (Math.min(c, 3.4) - c) * Math.min(1, t / 100, (dur - t) / 100) }), K = track("d", n.d, dur), Lg = D.at(-1);
    return { bp: { ...n, op: DONG(dur) }, e: (t) => { const q = (1 - 1.01 * tai(K, t)) * Lg, i = D.findIndex((s) => s >= q - 1e-3); return P[i < 0 ? P.length - 1 : i]; } };
  };
  const vl = mot(VL, [21, 12.1253]), vp = mot(VP, [21, 12.5644]), vd = mot(VD, [12.3923, 20.3333]);
  // Nền nhạt cắt phẳng theo đường nối hai đầu viền; hai đầu gần chập nhau thì thôi cắt.
  const xaDau = (t) => { const [a, b] = vp.e(t), [c, d] = vd.e(t); return Math.hypot(a - c, b - d); }, hien = (t) => xaDau(t) >= 0.8; let goc = 0;
  const moc = Array.from({ length: dur - 5 }, (_, i) => i + 2).filter((t) => hien(t) !== hien(t - 1)).map((t) => `${t - 1}L ${+hien(t - 1)}, ${t}L ${+hien(t)}`);
  const cat = { ...khung(dur, "0 0", "than", (t) => { const [a, b] = vp.e(t), [c, d] = vd.e(t); if (hien(t)) goc = (Math.atan2(b - d, a - c) * 180) / Math.PI; return { tx: (a + c) / 2, ty: (b + d) / 2, r: goc }; }), op: ["0L 0, 1L 1", ...moc, `${dur - 3}L 1, ${dur - 2}L 0`].join(", ") };
  // Bản tô: chỗ mép phải bị cắt được bo tròn khi tên lùi sâu.
  const bo = khung(dur, "22 14.424", "than", (t) => { const u = M(t)([22, 10])[1], w = M(t)([22, 18])[1], k = Math.min(1, Math.max(0, (-x(t) - 1) / 1.5)); return { ty: 10 + (8 * (14.424 - u)) / (w - u) - 14.424, s: Math.max(0.01, k), op: k > 0.01 ? 1 : 0 }; });
  return { than, yen: { o: than.o, up: "than", op: YEN(dur) }, vl: vl.bp, vp: vp.bp, vd: vd.bp, cat, bo, ten: { o, tx: dau }, cuong: { ...khung(dur, o, undefined, (t) => ({ d: (DU + y(t) - x(t)) / L / 1.01 })), tx: dau, op: DONG(dur) }, cuon0: { o, op: YEN(dur) } };
};
const vien = net("yen", LUNG + "12.1253") + net("yen", MAT) + net("vl", chia(VL), 1, AN) + net("vp", chia(VP), 1, AN) + net("vd", chia(VD), 1, AN);
const DUR = 920;
export default {
  y: "Mũi tên lùi thật sâu vào bìa như kéo dây cung, tấm bìa chúi về phía trước ôm lấy nó, rồi mũi tên phóng vụt ra kéo theo cái đuôi dài thành vệt, phản lực hất tấm bìa giật lùi ngả ngửa ra sau, đuôi thu về, bìa đổ lại chỗ cũ",
  spec: spec(DUR, phongBia(DUR, {
    dau: `2L -.13, 190S -5, 235L -5, 305F -.13, ${DUR - 3}L -.13, ${DUR - 1}L 0`, duoi: "190S -3.2, 250L -3.2, 305F -2.7, 335L -2.7, 440O 1.2, 480L 1.2, 620G -.3, 740G 0",
    than: lanBia(DUR, { r: "190S 4, 240L 4, 285S 1, 415O -9, 470L -9, 620F 0, 700O .8, 800G 0", tx: "190S .4, 240L .4, 285S 0, 415O -.2, 470L -.2, 620G 0", sy: "190S .94, 240L .94, 350O 1, 615L 1, 670O .95, 790G 1", sx: "190S .97, 240L .97, 285L .97, 415O .9, 470L .9, 620G 1" }),
  }), { tron: true }),
  ve: {
    outline: vien + ten(2),
    "outline-duo": khoet(HO + CAT, mang("than", KIN, 2, 'opacity=".3"'), "n") + vien + ten(1),
    fill: khoet(HO + BO, mang("than", BIAT, 1, 'fill-rule="evenodd"'), "f") + ten(2),
    "fill-duo": khoet(HO + BO, mang("than", MATD, 2, 'opacity=".4"'), "d") + mang("than", LUNGD) + ten(1),
  },
};
