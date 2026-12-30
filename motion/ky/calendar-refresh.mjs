import { spec, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { veLai, quayLai, MUI } from "./file-refresh.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
// Chỗ khuyết của tờ lịch chỉ là vòng tròn; mẩu khuyết quanh đầu mũi tên là một khoảng hở riêng (hom) đi theo mũi tên, thu vào trong vòng tròn lúc quay rồi nở lại khi mũi tên khớp.
const TO = "M1.5 5.5V13.75A2.75 2.75 0 0 0 4.25 16.5H9.67A5 5 0 0 1 16.5 9.67V5.5Z";
const DUR = 880, T = 540, A = 215, B = 610, X = 14, Y = 14;
// Tờ lịch đi một vòng tròn nhỏ cùng chiều mũi tên: sang trái, lên cao, sang phải, rồi hạ về.
const vong = (f) => Array.from({ length: 41 }, (_, i) => { const u = i / 40, p = 2 * Math.PI * u * u * (3 - 2 * u); return `${(A + (B - A) * u).toFixed(1)}L ${f(p).toFixed(4)}`; }).join(", ");
const LAI = quayLai(DUR, X, Y, T), HO = den("lai", `M${X} ${Y - 4.85}a4.85 4.85 0 1 0 0 9.7a4.85 4.85 0 1 0 0-9.7`) + netDen("hom", MUI(X, Y), 4.5);
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, cuốn cả tờ lịch lượn một vòng tròn nhỏ cùng chiều trên hai khoen treo rồi hạ về chỗ",
  spec: spec(DUR, {
    lai: LAI, hom: { ...LAI, s: `30L 1, 170G .76, ${T - 110}L .76, ${T + 15}G 1` },
    ...nhac(DUR, {
      ngang: `${vong((p) => -0.65 * Math.sin(p) * (p > Math.PI ? 0.5 : 1))}, 800L 0`,
      xuong: `${vong((p) => -0.5 * (1 - Math.cos(p)))}, 700O .2, 810G 0`,
      goc: `${vong((p) => (p > Math.PI ? 1.2 : 3.4) * Math.sin(p))}, 800L 0`,
    }),
  }, { tron: true }),
  ve: lich({ canh: 7.9092, day: 8.5224, to: TO, ho: HO }, (c) => veLai(X, Y, c)),
};
