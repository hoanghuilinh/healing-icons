import { spec, net } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { vongDut } from "./circle-dashed-check.mjs";
const DUR = 920, em = (u) => 1 - (1 - u) ** 3, muot = (u) => u * u * (3 - 2 * u);
/** Vào nhanh, đi đều, ra êm: quay trọn vòng mà mỗi khung vẫn dưới 21 độ. m là phần tăng tốc và phần hãm. */
export const deu = (u, m = 0.25) => { const v = 1 / (1 - m); return u < m ? (v * u * u) / (2 * m) : u > 1 - m ? 1 - (v * (1 - u) ** 2) / (2 * m) : v * (u - m / 2); };
/** Góc quay theo mốc [lúc, góc, cách đi tới]. */
export const quay = (moc) => (t) => { const i = moc.findIndex((m) => t <= m[0]); if (i < 1) return i ? moc.at(-1)[1] : moc[0][1]; const [a, u] = moc[i - 1], [b, v, e] = moc[i]; return u + (v - u) * e((t - a) / (b - a)); };
const VONG = quay([[0, 0], [135, 14, em], [170, 14, em], [590, -187, deu], [715, -178.5, muot], [820, -180, muot]]);
const PHUT = quay([[0, 0], [135, -30, em], [170, -30, em], [600, 368, deu], [745, 360, muot]]);
const s = "135O .94, 170L .94, 560S 1, 645O 1.06, 790G 1";
export default {
  y: "Vòng nét đứt và kim ăn khớp như hai bánh răng: vặn ngược nhau lấy đà rồi kim quét trọn vòng tới trong khi vòng quay nửa vòng về phía kia, cùng khớp lại đúng 12 giờ và nảy một cái",
  spec: spec(DUR, {
    // Quay bốn nấc 45 độ là trùng hình cũ.
    vong: { ...khung(DUR, "12 12", undefined, (t) => ({ r: VONG(t) })), deu: 45, s },
    nen: { o: "12 12", s },
    phut: khung(DUR, "12 12", undefined, (t) => ({ r: PHUT(t) })),
    gio: { o: "12 12", r: "135O -26, 400L -26, 610S 7, 750G 0" },
  }, { tron: true }),
  ve: vongDut((c) => net("gio", "M12 12L16.3333 15", c) + net("phut", "M12 6.3333V12", c)),
};
