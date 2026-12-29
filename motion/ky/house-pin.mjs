import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { nhaKhuyet, hichNha } from "./house-link.mjs";
const GIOT = "M14.5 17.25C14.5 17.25 11.75 15.741 11.75 13.5C11.75 11.981 12.981 10.75 14.5 10.75C16.019 10.75 17.25 11.981 17.25 13.5C17.25 15.741 14.5 17.25 14.5 17.25Z", CHAM = "M14.5 14.25C14.914 14.25 15.25 13.914 15.25 13.5C15.25 13.086 14.914 12.75 14.5 12.75C14.086 12.75 13.75 13.086 13.75 13.5C13.75 13.914 14.086 14.25 14.5 14.25Z";
const GIOTT = "M14.5 10C12.5703 10 11 11.5703 11 13.5C11 16.1543 14.0107 17.8369 14.1396 17.9072C14.2519 17.9687 14.3759 18 14.5 18C14.6241 18 14.748 17.9688 14.8604 17.9072C14.9893 17.8369 18 16.1543 18 13.5C18 11.5703 16.4297 10 14.5 10Z", LO = "M14.5 14.5C13.9478 14.5 13.5 14.0522 13.5 13.5C13.5 12.9478 13.9478 12.5 14.5 12.5C15.0522 12.5 15.5 12.9477 15.5 13.5C15.5 14.0523 15.0522 14.5 14.5 14.5Z";
const DUR = 900, T = 410, V = -0.14;
// Ghim nhổ lên quanh tâm đầu ghim (mũi văng sang trái) rồi cắm xuống; gốc của bộ phận là mũi ghim nên phần nhổ đổi sang dịch mũi. V: lùi khỏi mép 18 tới sát lúc hết.
const NGHIENG = track("r", `95G 0, 265S 26, 315L 26, ${T}F 0`, DUR), NGANG = track("tx", `2L ${V}, 95L ${V}, 265S -.4, 315L -.4, ${T}F ${V}, 897L ${V}, 899L 0`, DUR), CAO = track("ty", `2L ${V}, 95L ${V}, 265S -1.35, 315L -1.35, ${T}F ${V}, 897L ${V}, 899L 0`, DUR);
const LAC = track("r", `${T + 20}L 0, ${T + 110}G -6, ${T + 230}G 2.5, ${T + 370}G 0`, DUR), NEN = track("sy", `95O .9, 235O 1, ${T}L 1, ${T + 85}O .86, ${T + 215}G 1.01, ${T + 320}G 1`, DUR);
const dau = khung(DUR, "14.5 18", undefined, (t) => { const n = tai(NGHIENG, t), a = (n * Math.PI) / 180, l = tai(LAC, t); return { r: n + l, sy: tai(NEN, t), tx: tai(NGANG, t) - 4.5 * Math.sin(a) - 0.09 * Math.max(0, l), ty: tai(CAO, t) + 4.5 * (Math.cos(a) - 1) }; }, [2, 897, 899]);
export default {
  y: "Ghim được nhổ lên nghiêng mũi sang bên, kéo một bên nhà nhấc khỏi mặt đất, rồi ghim cắm phập xuống, nhà đập xuống theo lún một nhịp, ghim lắc quanh mũi nhọn",
  spec: spec(DUR, {
    dau, vong: { o: "14.5 13.5", up: "dau", ty: `95G 0, 265S .2, ${T}F -.1, ${T + 80}O .2, ${T + 220}G 0` },
    // Nhà nhấc theo ghim, trễ 55 ms; ghim cắm xong nhà mới chạm đất.
    ...hichNha(145, { do_: 6, dai: 140, giu: 65, roi: 115 }),
  }, { tron: true }),
  ve: nhaKhuyet({
    mep: [7.8047, 9.43701], ho: den("dau", GIOTT, 'stroke="#000" stroke-width="2.7" stroke-linejoin="round"'),
    nen: "V8.38005C15.25 8.44324 15.2021 8.5484 15.1395 8.54041C14.9301 8.51373 14.7166 8.5001 14.5 8.5001C11.7384 8.5001 9.5 10.7385 9.5 13.5001C9.50002 14.4301 9.75567 15.2449 10.112 15.933C10.1257 15.9594 10.1189 15.9915 10.1008 16.0251C10.0022 16.2084 9.76446 16.2501 9.55639 16.2501",
    to: "V8.72958C15.5263 8.58043 15.0224 8.5 14.5 8.5C11.7419 8.5 9.5 10.7419 9.5 13.5C9.5 14.9476 10.118 16.1292 10.8045 17",
  }, (c, s) => (/fill/.test(s) ? khoet(den("vong", LO), mang("dau", GIOTT, c), "t") : (s === "outline-duo" ? mang("dau", GIOT, 2, 'opacity=".3"') : "") + net("dau", GIOT, c) + mang("vong", CHAM, c))),
};
