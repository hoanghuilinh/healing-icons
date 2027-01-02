import { spec } from "./_td.mjs";
import { net, AN } from "../ky/_dung.mjs";
import goc from "../ky/user-pen.mjs";
import { thieu, moc, dua, hinh, roi } from "./_vien.mjs";
const DUR = 1000, [T0, T1] = [165, 455], HAI = thieu([14.3257, 13.3512], [9.5064, 21.4984]), n2 = (v) => +v.toFixed(2), N = 20;
// Vết ngòi: một vạch dài võng nhẹ dưới chân người, từ cạnh vai ra hẳn ngoài mép phải.
const vet = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.5 * u + 0.5 * u * u * (3 - 2 * u); return { t: n2(T0 + (T1 - T0) * u), x: 12.6 + 11.6 * e, y: 24.9 + 0.7 * Math.sin(Math.PI * 2 * e), r: 5 - 55 * Math.min(1, 1.15 * e) }; });
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const L = dai.at(-1), di = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "S"} ${n2(f(v))}`).join(", "), LUI = 0.9;
const MUC = net("muc", "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"), 1, AN);
const but = {
  o: "13.3333 22.6667", tx: `75O .9, ${di((v) => v.x - 13.3333)}, 490L 10.87, 705S 6.3, 840S -.2, 940S 0`,
  ty: `75O -1.3, ${di((v) => v.y - 22.6667)}, 490L 2.23, 665S -5, 840S .3, 940S 0`, r: `${di((v) => v.r)}, 490L -50, 840S 3, 940S 0`,
};
const nguoi = { o: "18.4 22", r: `60L 0, 165S -3, 420G 14, 495L 14, ${roi(495, 665, 14, 0)}, 760O -2.5, 900S 0`, tx: "165L 0, 420G .9, 495L .9, 665S 0" };
const vai = { o: "12 22.6667", up: "nguoi", sy: "650L 1, 715O .9, 820G 1.03, 920G 1" };
const M = dua(DUR, but);
// Đầu hở phía vai cách thân bút xa hơn đầu hở phía chân, nên mỗi đầu một khoảng riêng (đúng bằng lúc nghỉ) để lúc hết không co giật.
const vien = (ho) => moc(DUR, HAI, vai, nguoi, (t) => [[M(t, [13.3333, 22.6667]), M(t, [20, 16])]], { ho, v: 1.6 });
export default {
  y: "Bút vạch một nét thật dài dưới chân kéo ra hẳn ngoài mép phải, người nhổm chân nhoài cả thân theo nhìn ngòi, rồi bút hất cao vòng về chỗ, người ngồi phịch lại",
  spec: spec(DUR, {
    but, nguoi, vai,
    muc: { o: "18 24.9", d: `0L 1, ${vet.map((v, i) => `${v.t}L ${n2(1 - Math.max(0, dai[i] - LUI) / L)}`).join(", ")}, 495L ${n2(LUI / L)}, 620S .97`, op: `${T0 + 20}L 0, ${T0 + 21}L 1, 606L 1, 618L 0` },
    dau: { o: "12 6", up: "nguoi", tx: "165L 0, 430G 1.3, 500L 1.3, 670S -.4, 840S 0", ty: "165L 0, 430G .9, 520L .9, 665L 0, 735O 1.4, 850G -.3, 940G 0" },
    noi0: vien(5.85).noi0, noi1: vien(3.95).noi1,
  }, { tron: true }),
  ve: hinh(goc.ve, HAI, (s) => s.replace(/<path[^>]*data-part="muc"[^>]*>/, MUC).replace('stroke-width="2.6667"', 'stroke-width="4"')),
};
