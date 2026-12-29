import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { vi2, batKhuy } from "./wallet-2-check.mjs";
// Chìa như file-key.mjs: vòng chìa là đĩa trừ lỗ, ba phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M2.75 ${14.25 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M4.75 14.25H8.75", RANG = "M7.25 14.25V15.75";
const chia = (c) => khoet(den("ruot", tron(1.25)), mang("vong", tron(2.75), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, VAN = "325L 1, 430S .6, 465L .6, 590S 1", van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
// Mảng dưới thân chìa cũng khoét theo, để lúc chìa hếch lên không sót mỏm nhọn giữa khoảng hở và chỗ khuyết cũ.
const HO = den("chia", tron(4.15)) + netDen("chia", THAN, 3.9) + den("chia", "M3 14.25H10.66L10.1 16L9 18H3z");
// Vòng chìa chạm mép trái 0 nên không lùi ngang được: chìa thụt xuống chúi mũi lấy đà, rồi hếch mũi đâm chéo tới quai cài. Lúc động giữ lùi vào 0,12.
export default {
  y: "Chìa khoá thụt xuống chúi mũi, hếch lên đâm thẳng tới quai cài rồi vặn một nấc quanh thân, ví giật nảy, quai tuột ra, nắp hé rồi quai bấm tách vào chỗ khi chìa về",
  spec: spec(DUR, {
    chia: { o: "2.75 14.25", tx: `2L .12, 165O .12, 195L .12, 325F .5, 480L .5, 640G .12, ${DUR - 3}L .12, ${DUR - 1}L 0`, ty: "165O .5, 195L .5, 325F -.4, 480L -.4, 640G .1, 780G 0", r: "165O 5, 195L 5, 325F -25, 480L -25, 640G 2, 780G 0" },
    vong: { o: "2.75 14.25", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "2.75 14.25", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "7.25 14.25", up: "chia", d: van((c) => (1 - c) * 1.5) },
    ...batKhuy(380, { tre: 0 }),
  }, { tron: true }),
  ve: vi2({
    khung: [11.5711, 9.30048], ho: HO, hoN: HO,
    mep: "10.1643C10.6741 15.5875 11 14.9568 11 14.25C11 13.0074 9.99264 12 8.75 12H6.35576C5.60526 10.7994 4.27216 10 2.75 10C2.31497 10 1.89521 10.0654 1.5 10.1868V",
    nen: "M15.75 10V6.5C15.75 5.395 14.855 4.5 13.75 4.5H4.25C3.145 4.5 2.25 5.395 2.25 6.5V10.0505C2.416 10.0307 2.5788 10 2.75 10C4.2256 10 5.57621 10.7832 6.33981 12H8.75C9.9902 12 11 13.0093 11 14.25C11 14.4975 10.9583 14.7348 10.8831 14.9571C10.849 15.058 10.9294 15.2177 11.0647 15.25H13.75C14.855 15.25 15.75 14.355 15.75 13.25Z",
  }, chia),
};
