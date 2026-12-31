import { spec, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { veLai, quayLai, MUI } from "./file-refresh.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
// Chỗ khuyết của tờ lịch chỉ là vòng tròn; mẩu khuyết quanh đầu mũi tên là một khoảng hở riêng (hom) đi theo mũi tên, thu vào trong vòng tròn lúc quay rồi nở lại khi mũi tên khớp.
const TO = "M2 7.3333V18.3333A3.6667 3.6667 0 0 0 5.6667 22H12.8933A6.6667 6.6667 0 0 1 22 12.8933V7.3333Z";
const DUR = 880, T = 540, A = 215, B = 610, X = 18.6667, Y = 18.6667;
// Tờ lịch đi một vòng tròn nhỏ cùng chiều mũi tên: sang trái, lên cao, sang phải, rồi hạ về.
const vong = (f) => Array.from({ length: 41 }, (_, i) => { const u = i / 40, p = 2 * Math.PI * u * u * (3 - 2 * u); return `${(A + (B - A) * u).toFixed(1)}L ${f(p).toFixed(4)}`; }).join(", ");
const LAI = quayLai(DUR, X, Y, T), HO = den("lai", `M${X} ${Y - 6.4667}a6.4667 6.4667 0 1 0 0 12.9333a6.4667 6.4667 0 1 0 0-12.9333`) + netDen("hom", MUI(X, Y), 6);
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, cuốn cả tờ lịch lượn một vòng tròn nhỏ cùng chiều trên hai khoen treo rồi hạ về chỗ",
  spec: spec(DUR, {
    lai: LAI, hom: { ...LAI, s: `30L 1, 170G .76, ${T - 110}L .76, ${T + 15}G 1` },
    ...nhac(DUR, {
      ngang: `${vong((p) => -0.8667 * Math.sin(p) * (p > Math.PI ? 0.5 : 1))}, 800L 0`,
      xuong: `${vong((p) => -0.6667 * (1 - Math.cos(p)))}, 700O .2667, 810G 0`,
      goc: `${vong((p) => (p > Math.PI ? 1.2 : 3.4) * Math.sin(p))}, 800L 0`,
    }),
  }, { tron: true }),
  ve: lich({ canh: 10.5456, day: 11.3632, to: TO, ho: HO }, (c) => veLai(X, Y, c)),
};
