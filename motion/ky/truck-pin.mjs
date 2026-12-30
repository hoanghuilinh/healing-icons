import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { xeTai, nhunXe } from "./truck-check.mjs";
const GIOT = "M3.5 7.25C3.5 7.25 .75 5.741 .75 3.5C.75 1.981 1.981 .75 3.5 .75C5.019 .75 6.25 1.981 6.25 3.5C6.25 5.741 3.5 7.25 3.5 7.25Z", CHAM = "M3.5 4.25C3.914 4.25 4.25 3.914 4.25 3.5C4.25 3.086 3.914 2.75 3.5 2.75C3.086 2.75 2.75 3.086 2.75 3.5C2.75 3.914 3.086 4.25 3.5 4.25Z";
const GIOTT = "M3.5 0C1.5703 0 0 1.5703 0 3.5C0 6.1543 3.0107 7.8369 3.1396 7.9072C3.2519 7.9687 3.3759 8 3.5 8C3.6241 8 3.748 7.9688 3.8604 7.9072C3.9893 7.8369 7 6.1543 7 3.5C7 1.5703 5.4297 0 3.5 0Z", LO = "M3.5 4.5C2.9478 4.5 2.5 4.0522 2.5 3.5C2.5 2.9478 2.9478 2.5 3.5 2.5C4.0522 2.5 4.5 2.9477 4.5 3.5C4.5 4.0523 4.0522 4.5 3.5 4.5Z";
const DUR = 960, T = 380, V = 0.14;
// Đầu ghim đã sát mép trên nên phần nhổ là mũi văng sang phải quanh tâm đầu ghim; cắm xuống thì cả ghim ấn sâu xuống nóc xe rồi nẩy về. Gốc của bộ phận là mũi ghim nên phần văng đổi sang dịch mũi.
const NGHIENG = track("r", `90G 0, 240S -30, 285L -30, ${T}F 0`, DUR), NGANG = track("tx", `2L ${V}, 90L ${V}, 240S .42, 285L .42, ${T}F ${V}, ${DUR - 1.4}L ${V}, ${DUR - 0.7}L 0`, DUR), CAO = track("ty", `2L ${V}, 90L ${V}, 240S .16, 285L .16, ${T}F .45, ${T + 100}S 1.02, ${T + 220}G ${V}, ${DUR - 1.4}L ${V}, ${DUR - 0.7}L 0`, DUR);
const LAC = track("r", `${T + 20}L 0, ${T + 120}G 1.8, ${T + 250}G -2.5, ${T + 390}G 0`, DUR), NEN = track("sy", `90O .92, 240O .94, 285L .94, ${T}F 1.04, ${T + 70}O .87, ${T + 210}G 1.01, ${T + 330}G 1`, DUR);
const dau = khung(DUR, "3.5 8", undefined, (t) => { const n = tai(NGHIENG, t), a = (n * Math.PI) / 180, l = tai(LAC, t); return { r: n + l, sy: tai(NEN, t), tx: tai(NGANG, t) - 4.5 * Math.sin(a) + 0.09 * Math.max(0, -l), ty: tai(CAO, t) + 4.5 * (Math.cos(a) - 1) }; }, [2, DUR - 1.4, DUR - 0.7]);
const HO = den("dau", GIOTT, 'stroke="#000" stroke-width="3" stroke-linejoin="round"');
const ve = xeTai({
  noc: 9.2008, vai: 8.99,
  nen: [1.234, "M1.23376 8.41881C1.44232 8.58415 1.63528 8.72352 1.79935 8.83582C1.99951 8.97285 2.20372 9.10489 2.41637 9.22183C3.09055 9.59178 3.90945 9.59178 4.58363 9.22183C5.25503 8.8526 5.87783 8.36951 6.42996 7.84156C7.26888 7.0394 8.5 5.54696 8.5 3.49997C8.5 3.29259 8.48738 3.08816 8.46286 2.88741C8.43291 2.64217 10.0776 2.75 10.25 2.75", 2.75],
  to: "M0 4.75C0 3.233 1.233 2 2.75 2",
  ho: HO,
}, (c, s) => (/fill/.test(s) ? khoet(den("vong", LO), mang("dau", GIOTT, c), "t") : (s === "outline-duo" ? mang("dau", GIOT, 2, 'opacity=".3"') : "") + net("dau", GIOT, c) + mang("vong", CHAM, c)));
// Mũi ghim văng vào lòng thùng xe nên nền nhạt Outline Duo cũng hở theo ghim.
ve["outline-duo"] = ve["outline-duo"].replace(/<g data-lop="" opacity="0\.3">.*?<\/g>/, (g) => khoet(HO, g, "n"));
export default {
  y: "Ghim được nhổ lên văng mũi sang bên rồi cắm phập xuống, thùng xe lún sâu trên giảm xóc, rồi xe bật dậy rướn tới một chút về phía điểm đến, ghim lắc quanh mũi nhọn, xe lùi về đứng yên",
  spec: spec(DUR, {
    dau, vong: { o: "3.5 3.5", up: "dau", ty: `90G 0, 240S .2, 285L .2, ${T}F -.1, ${T + 80}O .2, ${T + 220}G 0` },
    ...nhunXe(T - 5, { lun: 1.5, chui: 0.8, nay: 0.4, dai: 110, giu: 10, ve: 160, ruon: 0.6, het: DUR }),
  }, { tron: true }),
  ve,
};
