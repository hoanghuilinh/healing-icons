import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { hopThang, batNap } from "./box-check.mjs";
const GIOT = "M14.5 17.25C14.5 17.25 11.75 15.741 11.75 13.5C11.75 11.981 12.981 10.75 14.5 10.75C16.019 10.75 17.25 11.981 17.25 13.5C17.25 15.741 14.5 17.25 14.5 17.25Z", CHAM = "M14.5 14.25C14.914 14.25 15.25 13.914 15.25 13.5C15.25 13.086 14.914 12.75 14.5 12.75C14.086 12.75 13.75 13.086 13.75 13.5C13.75 13.914 14.086 14.25 14.5 14.25Z";
const GIOTT = "M14.5 10C12.5703 10 11 11.5703 11 13.5C11 16.1543 14.0107 17.8369 14.1396 17.9072C14.2519 17.9687 14.3759 18 14.5 18C14.6241 18 14.748 17.9688 14.8604 17.9072C14.9893 17.8369 18 16.1543 18 13.5C18 11.5703 16.4297 10 14.5 10Z", LO = "M14.5 14.5C13.9478 14.5 13.5 14.0522 13.5 13.5C13.5 12.9478 13.9478 12.5 14.5 12.5C15.0522 12.5 15.5 12.9477 15.5 13.5C15.5 14.0523 15.0522 14.5 14.5 14.5Z";
const DUR = 950, T = 395;
// Ghim nhổ lên quanh tâm đầu ghim (mũi văng sang trái) rồi cắm xuống; gốc xoay của bộ phận là mũi ghim nên phần nhổ đổi sang dịch mũi.
const NGHIENG = track("r", `90G 0, 250S 30, ${T}F 0`, DUR), NGANG = track("tx", `2L -.17, 90L -.17, 250S -.5, ${T}F -.17, 948.9L -.17, 949.5L 0`, DUR), CAO = track("ty", `2L -.17, 90L -.17, 250S -.6, ${T}F -.17, 948.9L -.17, 949.5L 0`, DUR);
const LAC = track("r", `${T + 35}L 0, ${T + 130}G -9, ${T + 250}G 2.5, ${T + 390}G 0`, DUR), NEN = track("sy", `90O .92, 235O 1, ${T}L 1, ${T + 65}O .85, ${T + 190}G 1, 800G 1`, DUR);
const dau = khung(DUR, "14.5 18", undefined, (t) => { const a = (tai(NGHIENG, t) * Math.PI) / 180; return { r: tai(NGHIENG, t) + tai(LAC, t), sy: tai(NEN, t), tx: tai(NGANG, t) - 4.5 * Math.sin(a) - .09 * Math.max(0, tai(LAC, t)), ty: tai(CAO, t) + 4.5 * (Math.cos(a) - 1) }; }, [2, 948.9, 949.5]);
export default {
  y: "Ghim được nhổ lên nghiêng mũi sang bên rồi cắm phập xuống, thùng lún xuống làm hai cánh nắp bật hé, ghim lắc quanh mũi nhọn, nắp sập lại và băng dính vỗ xuống trễ",
  spec: spec(DUR, { dau, vong: { o: "14.5 13.5", up: "dau", ty: `90G 0, 250S .2, ${T}F -.1, ${T + 80}O .2, ${T + 220}G 0` }, ...batNap(T + 45) }, { tron: true }),
  ve: hopThang({
    khung: "M15.25 7.8047V7.25C15.25 6.146 14.355 5.25 13.25 5.25H4.75C3.645 5.25 2.75 6.146 2.75 7.25V13.25C2.75 14.354 3.645 15.25 4.75 15.25H9.0281",
    nen: "M4.75 5.25H13.25C14.3546 5.25 15.25 6.1454 15.25 7.25C15.25 7.3748 15.3304 8.5650 15.1448 8.5411C14.9337 8.5140 14.7185 8.5 14.5 8.5C11.7384 8.5 9.5 10.7384 9.5 13.5C9.5 14.0536 9.5900 14.5667 9.7380 15.0365C9.8218 15.3025 5.3000 15.25 4.75 15.25C3.6454 15.25 2.75 14.3546 2.75 13.25V7.25C2.75 6.1454 3.6454 5.25 4.75 5.25Z",
    to: "M9.5 13.5C9.5 10.743 11.743 8.5 14.5 8.5C15.026 8.5 15.523 8.604 16 8.755V7.75C16 6.233 14.767 5 13.25 5H4.75C3.233 5 2 6.233 2 7.75V13.25C2 14.767 3.233 16 4.75 16H10.148C9.763 15.277 9.5 14.445 9.5 13.5Z",
    toD: "M4.75 4.5C3.2306 4.5 2 5.7312 2 7.25V13.25C2 14.7687 3.2306 16 4.75 16H10.1466C9.7677 15.2904 9.5 14.4529 9.5 13.5C9.5 10.7419 11.7419 8.5 14.5 8.5C15.0224 8.5 15.5263 8.5804 16 8.7295V7.25C16 5.7312 14.7693 4.5 13.25 4.5H4.75Z",
    ho: den("dau", GIOTT, 'stroke="#000" stroke-width="2.6" stroke-linejoin="round"'),
  }, (c, s) => (/fill/.test(s) ? khoet(den("vong", LO), mang("dau", GIOTT, c), "t") : (s === "outline-duo" ? mang("dau", GIOT, 2, 'opacity=".3"') : "") + net("dau", GIOT, c) + mang("vong", CHAM, c))),
};
