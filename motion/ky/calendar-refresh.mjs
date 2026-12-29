import { spec } from "./_dung.mjs";
import { veLai, hoLai, quayLai } from "./file-refresh.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
const TO = "m9,14c0-2.7568,2.2432-5,5-5,.4014,0,.7969.0474,1.1807.1396.3484-.3401.8098-.5576,1.3193-.6147v-3.0249H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h5.4456c-.4307-.7383-.6956-1.5852-.6956-2.5Z";
const DUR = 880, T = 540, A = 215, B = 610, X = 14, Y = 14;
// Tờ lịch đi một vòng tròn nhỏ cùng chiều mũi tên: sang trái, lên cao, sang phải, rồi hạ về.
const vong = (f) => Array.from({ length: 41 }, (_, i) => { const u = i / 40, p = 2 * Math.PI * u * u * (3 - 2 * u); return `${(A + (B - A) * u).toFixed(1)}L ${f(p).toFixed(4)}`; }).join(", ");
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, cuốn cả tờ lịch lượn một vòng tròn nhỏ cùng chiều trên hai khoen treo rồi hạ về chỗ",
  spec: spec(DUR, {
    lai: quayLai(DUR, X, Y, T),
    ...nhac(DUR, {
      ngang: `${vong((p) => -0.65 * Math.sin(p) * (p > Math.PI ? 0.5 : 1))}, 800L 0`,
      xuong: `${vong((p) => -0.5 * (1 - Math.cos(p)))}, 700O .2, 810G 0`,
      goc: `${vong((p) => (p > Math.PI ? 1.2 : 3.4) * Math.sin(p))}, 800L 0`,
    }),
  }, { tron: true }),
  ve: lich({ canh: 7.9092, day: 8.5224, to: TO, ho: hoLai(X, Y, "lai", 0.15) }, (c) => veLai(X, Y, c)),
};
