import { spec } from "./_td.mjs";
import { net, den, AN } from "../ky/_dung.mjs";
import { nenDuo } from "../ky/file.mjs";
import goc from "../ky/file-pen.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuGiay, hinhGiay } from "./_giay.mjs";
const DUR = 1050, HAI = thieuGiay(10.7207, 10.8875), [T0, T1, N] = [150, 440, 20], n2 = (v) => +v.toFixed(2);
// Vết ngòi: nét móc dài chạy dưới góc giấy rồi hất chéo lên ngoài mép phải, gập góc với thân bút dựng đứng.
const Q = [[13.9, 24.9], [17, 27.4], [20, 25.6], [24.2, 20.8]], B = (k, i) => (1 - k) ** 3 * Q[0][i] + 3 * (1 - k) ** 2 * k * Q[1][i] + 3 * (1 - k) * k * k * Q[2][i] + k ** 3 * Q[3][i];
const vet = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.45 * u + 0.55 * u * u * (3 - 2 * u); return { t: n2(T0 + (T1 - T0) * u), x: B(e, 0), y: B(e, 1), r: 6 - 54 * Math.min(1, 1.1 * e) }; });
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const L = dai.at(-1), LUI = 0.8, di = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "S"} ${n2(f(v))}`).join(", ");
const MUC = net("muc", "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"), 1, AN);
const but = {
  o: "14.6667 23", tx: `${di((v) => v.x - 14.6667)}, 500L 9.9, 755S -.3, 900G 0`, ty: `${di((v) => v.y - 23)}, 500L -3.2, 715S .4, 890G 0`, r: `${di((v) => v.r)}, 500L -48, 725S 4, 890G 0`,
};
const giay = { o: "12 21.6667", tx: "165L 0, 400S -4.3, 490L -4.5, 745S .7, 900G 0", r: "165L 0, 400S -4, 490L -4, 745S 1.5, 900G 0" };
const M = dua(DUR, but), vien = (ho) => moc(DUR, HAI, giay, null, (t) => [[M(t, [14.6667, 23]), M(t, [21.2, 16.5])]], { ho, v: 1.8 });
// Trang đủ góc; khoảng hở quanh bút (đúng mép cắt của hình gốc) đi theo bút.
const KN = "M11.8437 21.9557L12.8425 18.4505L12.8828 18.3229L12.9258 18.2031L12.9701 18.0924L13.0951 17.836C13.2315 17.5859 13.4032 17.3545 13.6068 17.1511L17.8216 12.9362L18.1484 12.6406L18.4779 12.3971C19.0449 12.0176 19.6817 11.7892 20.3333 11.7057L30 11.2V34H11.5Z";
const KT = "M11.6856 22.6667C11.7097 22.4484 11.758 22.2309 11.8315 22.0181L13.0593 18.4571C13.2077 18.0273 13.4519 17.6369 13.7737 17.3151L17.9903 13.0986C18.8901 12.2008 20.1249 11.7876 21.332 11.8622L31 11.5V34H11.6Z";
const TRANG = "M20.6493 7.236L15.4307 2.0173C14.9893 1.576 14.404 1.3333 13.7813 1.3333H6.3333C4.3107 1.3333 2.6667 2.9773 2.6667 5V19C2.6667 21.0227 4.3107 22.6667 6.3333 22.6667H17.6667C19.6893 22.6667 21.3333 21.0227 21.3333 19V8.8853C21.3333 8.2627 21.0907 7.676 20.6493 7.236Z";
const KHE = /<path data-part="but" fill="#000"[^>]*>/, TOT = /(data-part="giay"[^>]*? d=")M11\.8315[^"]*/;
export default {
  y: "Bút cắm xuống dưới góc giấy rồi ký một nét móc dài, hất chéo lên ra ngoài mép phải, tờ giấy bị tì trượt lùi sang trái, mực khô dần theo ngòi, rồi bút và giấy cùng về khép lại",
  spec: spec(DUR, {
    but, giay,
    muc: { o: "18 24", d: `0L 1, ${vet.map((v, i) => `${v.t}L ${n2(1 - Math.max(0, dai[i] - LUI) / L)}`).join(", ")}, 440.5L ${n2(LUI / L)}, 441.5L ${n2(-LUI / L)}, 505S -.95`, op: `${T0 + 16}L 0, ${T0 + 17}L 1, 494L 1, 495L 0` },
    noi0: vien(5.75).noi0, noi1: vien(4.6).noi1,
  }, { tron: true }),
  ve: hinhGiay(goc.ve, HAI, (s, st) => {
    const h = s.replace(/<path[^>]*data-part="muc"[^>]*>/, MUC);
    if (st === "outline-duo") return h.replace(/<path data-color="color-2" data-part="giay"[^>]*>/, nenDuo(den("but", KN)).replace(/data-part="(gm|than)"/g, 'data-part="giay"'));
    return h.replace(KHE, den("but", KT)).replace(TOT, `$1${TRANG}`);
  }),
};
