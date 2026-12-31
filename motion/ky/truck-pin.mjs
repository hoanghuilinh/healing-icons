import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { xeTai, nhunXe } from "./truck-check.mjs";
const GIOT = "M4.6667 9.6667C4.6667 9.6667 1 7.6547 1 4.6667C1 2.6413 2.6413 1 4.6667 1C6.692 1 8.3333 2.6413 8.3333 4.6667C8.3333 7.6547 4.6667 9.6667 4.6667 9.6667Z", CHAM = "M4.6667 5.6667C5.2187 5.6667 5.6667 5.2187 5.6667 4.6667C5.6667 4.1147 5.2187 3.6667 4.6667 3.6667C4.1147 3.6667 3.6667 4.1147 3.6667 4.6667C3.6667 5.2187 4.1147 5.6667 4.6667 5.6667Z";
const GIOTT = "M4.6667 0C2.0937 0 0 2.0937 0 4.6667C0 8.2057 4.0143 10.4492 4.1861 10.5429C4.3359 10.6249 4.5012 10.6667 4.6667 10.6667C4.8321 10.6667 4.9973 10.6251 5.1472 10.5429C5.3191 10.4492 9.3333 8.2057 9.3333 4.6667C9.3333 2.0937 7.2396 0 4.6667 0Z", LO = "M4.6667 6C3.9304 6 3.3333 5.4029 3.3333 4.6667C3.3333 3.9304 3.9304 3.3333 4.6667 3.3333C5.4029 3.3333 6 3.9303 6 4.6667C6 5.4031 5.4029 6 4.6667 6Z";
const DUR = 960, T = 380, V = 0.1867;
// Đầu ghim đã sát mép trên nên phần nhổ là mũi văng sang phải quanh tâm đầu ghim; cắm xuống thì cả ghim ấn sâu xuống nóc xe rồi nẩy về. Gốc của bộ phận là mũi ghim nên phần văng đổi sang dịch mũi.
const NGHIENG = track("r", `90G 0, 240S -30, 285L -30, ${T}F 0`, DUR), NGANG = track("tx", `2L ${V}, 90L ${V}, 240S .56, 285L .56, ${T}F ${V}, ${DUR - 1.4}L ${V}, ${DUR - 0.7}L 0`, DUR), CAO = track("ty", `2L ${V}, 90L ${V}, 240S .2133, 285L .2133, ${T}F .6, ${T + 100}S 1.36, ${T + 220}G ${V}, ${DUR - 1.4}L ${V}, ${DUR - 0.7}L 0`, DUR);
const LAC = track("r", `${T + 20}L 0, ${T + 120}G 1.8, ${T + 250}G -2.5, ${T + 390}G 0`, DUR), NEN = track("sy", `90O .92, 240O .94, 285L .94, ${T}F 1.04, ${T + 70}O .87, ${T + 210}G 1.01, ${T + 330}G 1`, DUR);
const dau = khung(DUR, "4.6667 10.6667", undefined, (t) => { const n = tai(NGHIENG, t), a = (n * Math.PI) / 180, l = tai(LAC, t); return { r: n + l, sy: tai(NEN, t), tx: tai(NGANG, t) - 6 * Math.sin(a) + 0.12 * Math.max(0, -l), ty: tai(CAO, t) + 6 * (Math.cos(a) - 1) }; }, [2, DUR - 1.4, DUR - 0.7]);
const HO = den("dau", GIOTT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"');
const ve = xeTai({
  noc: 12.2677, vai: 11.9867,
  nen: [1.6453, "M1.645 11.2251C1.9231 11.4455 2.1804 11.6314 2.3991 11.7811C2.666 11.9638 2.9383 12.1399 3.2218 12.2958C4.1207 12.789 5.2126 12.789 6.1115 12.2958C7.0067 11.8035 7.8371 11.1593 8.5733 10.4554C9.6918 9.3859 11.3333 7.3959 11.3333 4.6666C11.3333 4.3901 11.3165 4.1175 11.2838 3.8499C11.2439 3.5229 13.4368 3.6667 13.6667 3.6667", 3.6667],
  to: "M0 6.3333C0 4.3107 1.644 2.6667 3.6667 2.6667",
  ho: HO,
}, (c, s) => (/fill/.test(s) ? khoet(den("vong", LO), mang("dau", GIOTT, c), "t") : (s === "outline-duo" ? mang("dau", GIOT, 2, 'opacity=".3"') : "") + net("dau", GIOT, c) + mang("vong", CHAM, c)));
// Mũi ghim văng vào lòng thùng xe nên nền nhạt Outline Duo cũng hở theo ghim.
ve["outline-duo"] = ve["outline-duo"].replace(/<g data-lop="" opacity="0\.3">.*?<\/g>/, (g) => khoet(HO, g, "n"));
export default {
  y: "Ghim được nhổ lên văng mũi sang bên rồi cắm phập xuống, thùng xe lún sâu trên giảm xóc, rồi xe bật dậy rướn tới một chút về phía điểm đến, ghim lắc quanh mũi nhọn, xe lùi về đứng yên",
  spec: spec(DUR, {
    dau, vong: { o: "4.6667 4.6667", up: "dau", ty: `90G 0, 240S .2667, 285L .2667, ${T}F -.1333, ${T + 80}O .2667, ${T + 220}G 0` },
    ...nhunXe(T - 5, { lun: 2, chui: 0.8, nay: 0.5333, dai: 110, giu: 10, ve: 160, ruon: 0.6, het: DUR }),
  }, { tron: true }),
  ve,
};
