import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { nhaKhuyet, hichNha } from "./house-link.mjs";
const GIOT = "M19.3333 23C19.3333 23 15.6667 20.988 15.6667 18C15.6667 15.9747 17.308 14.3333 19.3333 14.3333C21.3587 14.3333 23 15.9747 23 18C23 20.988 19.3333 23 19.3333 23Z", CHAM = "M19.3333 19C19.8853 19 20.3333 18.552 20.3333 18C20.3333 17.448 19.8853 17 19.3333 17C18.7813 17 18.3333 17.448 18.3333 18C18.3333 18.552 18.7813 19 19.3333 19Z";
const GIOTT = "M19.3333 13.3333C16.7604 13.3333 14.6667 15.4271 14.6667 18C14.6667 21.5391 18.6809 23.7825 18.8528 23.8763C19.0025 23.9583 19.1679 24 19.3333 24C19.4988 24 19.664 23.9584 19.8139 23.8763C19.9857 23.7825 24 21.5391 24 18C24 15.4271 21.9063 13.3333 19.3333 13.3333Z", LO = "M19.3333 19.3333C18.5971 19.3333 18 18.7363 18 18C18 17.2637 18.5971 16.6667 19.3333 16.6667C20.0696 16.6667 20.6667 17.2636 20.6667 18C20.6667 18.7364 20.0696 19.3333 19.3333 19.3333Z";
const DUR = 900, T = 410, V = -0.1867;
// Ghim nhổ lên quanh tâm đầu ghim (mũi văng sang trái) rồi cắm xuống; gốc của bộ phận là mũi ghim nên phần nhổ đổi sang dịch mũi. V: lùi khỏi mép 24 tới sát lúc hết.
const NGHIENG = track("r", `95G 0, 265S 26, 315L 26, ${T}F 0`, DUR), NGANG = track("tx", `2L ${V}, 95L ${V}, 265S -.5333, 315L -.5333, ${T}F ${V}, 897L ${V}, 899L 0`, DUR), CAO = track("ty", `2L ${V}, 95L ${V}, 265S -1.8, 315L -1.8, ${T}F ${V}, 897L ${V}, 899L 0`, DUR);
const LAC = track("r", `${T + 20}L 0, ${T + 110}G -4, ${T + 230}G 2.5, ${T + 370}G 0`, DUR), NEN = track("sy", `95O .9, 235O 1, ${T}L 1, ${T + 85}O .86, ${T + 215}G 1.01, ${T + 320}G 1`, DUR);
const dau = khung(DUR, "19.3333 24", undefined, (t) => { const n = tai(NGHIENG, t), a = (n * Math.PI) / 180, l = tai(LAC, t); return { r: n + l, sy: tai(NEN, t), tx: tai(NGANG, t) - 6 * Math.sin(a) - 0.12 * Math.max(0, l), ty: tai(CAO, t) + 6 * (Math.cos(a) - 1) }; }, [2, 897, 899]);
export default {
  y: "Ghim được nhổ lên nghiêng mũi sang bên, kéo một bên nhà nhấc khỏi mặt đất, rồi ghim cắm phập xuống, nhà đập xuống theo lún một nhịp, ghim lắc quanh mũi nhọn",
  spec: spec(DUR, {
    dau, vong: { o: "19.3333 18", up: "dau", ty: `95G 0, 265S .2667, ${T}F -.1333, ${T + 80}O .2667, ${T + 220}G 0` },
    // Nhà nhấc theo ghim, trễ 55 ms; ghim cắm xong nhà mới chạm đất.
    ...hichNha(145, { do_: 6, dai: 140, giu: 65, roi: 115 }),
  }, { tron: true }),
  ve: nhaKhuyet({
    mep: [10.4063, 12.5827], ho: den("dau", GIOTT, 'stroke="#000" stroke-width="3.6" stroke-linejoin="round"'),
    nen: "V11.1734C20.3333 11.2577 20.2695 11.3979 20.186 11.3872C19.9068 11.3516 19.6221 11.3335 19.3333 11.3335C15.6512 11.3335 12.6667 14.318 12.6667 18.0001C12.6667 19.2401 13.0076 20.3265 13.4827 21.244C13.5009 21.2792 13.4919 21.322 13.4677 21.3668C13.3363 21.6112 13.0193 21.6668 12.7419 21.6668",
    to: "V11.6394C20.7017 11.4406 20.0299 11.3333 19.3333 11.3333C15.6559 11.3333 12.6667 14.3225 12.6667 18C12.6667 19.9301 13.4907 21.5056 14.406 22.6667",
  }, (c, s) => (/fill/.test(s) ? khoet(den("vong", LO), mang("dau", GIOTT, c), "t") : (s === "outline-duo" ? mang("dau", GIOT, 2, 'opacity=".3"') : "") + net("dau", GIOT, c) + mang("vong", CHAM, c))),
};
