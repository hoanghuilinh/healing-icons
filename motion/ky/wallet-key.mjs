import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { vi, haMieng } from "./wallet-check.mjs";
// Chìa như wallet-2-key.mjs: vòng chìa là đĩa trừ lỗ, ba phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M3.25 ${14.25 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M5.25 14.25H9.25", RANG = "M7.75 14.25V15.75";
const chia = (c) => khoet(den("ruot", tron(1.25)), mang("vong", tron(2.75), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, VAN = "325L 1, 430S .6, 465L .6, 590S 1", van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
// Hai đĩa đi theo mũi chìa được 1/3 và 2/3 đường, lấp chỗ gãy giữa khoảng hở đang đi và chỗ khuyết sẵn; lúc nghỉ nằm lọt trong chỗ khuyết.
const dia = (n, r) => den(n, `M9.25 ${14.25 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`), theo = (f) => ({ o: "9.25 14.25", tx: `195L 0, 325F ${(0.12 * f).toFixed(3)}, 480L ${(0.12 * f).toFixed(3)}, 640G 0`, ty: `195L 0, 325F ${(-2.25 * f).toFixed(3)}, 480L ${(-2.25 * f).toFixed(3)}, 640G 0` });
// Mảng dưới thân chìa cũng khoét theo, để lúc chìa hếch lên không sót mỏm nhọn giữa khoảng hở và chỗ khuyết cũ.
const HO = den("chia", tron(4.15)) + netDen("chia", THAN, 3.9) + den("chia", "M3.5 14.25H11.2C11.17 14.95 11 15.45 10.64 16L10.6 17.1L9.3 18.8H3.5z") + dia("h1", 2.15) + dia("h2", 2.05);
export default {
  y: "Chìa khoá lùi ra chúi mũi, hếch lên đâm chéo tới khuy ví rồi vặn một nấc quanh thân, thân ví nén lại, tấm sau bật hé quanh nếp gấp trái rồi khép phập khi chìa về",
  spec: spec(DUR, {
    chia: { o: "3.25 14.25", tx: "165O -.35, 195L -.35, 325F .45, 480L .45, 640G -.1, 780G 0", ty: "165O .4, 195L .4, 325F -.3, 480L -.3, 640G .1, 780G 0", r: "165O 6, 195L 6, 325F -19, 480L -19, 640G 2, 780G 0" },
    vong: { o: "3.25 14.25", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "3.25 14.25", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "7.75 14.25", up: "chia", d: van((c) => (1 - c) * 1.5) },
    h1: theo(0.35), h2: theo(0.7),
    ...haMieng(380),
  }, { tron: true }),
  ve: vi({
    khung: [12.0781, 9.35059], khuy2: true, ho: HO, hoN: HO,
    mep: "10.6643C11.1741 15.5875 11.5 14.9568 11.5 14.25C11.5 13.0074 10.4926 12 9.25 12H6.85576C6.10526 10.7994 4.77217 10 3.25 10C2.62615 10 2.03369 10.1344 1.5 10.3759V",
    nen: "M14.75 6.75H4C2.895 6.75 2.25 5.855 2.25 4.75V10.0941C2.5723 10.0157 2.904 10 3.25 10C4.7266 10 6.0767 10.7832 6.8403 12H9.25C10.4907 12 11.5 13.0093 11.5 14.25C11.5 14.5135 11.4527 14.7655 11.3681 15C11.3372 15.0858 11.4745 15.25 11.5843 15.25H14.75C15.302 15.25 15.75 14.802 15.75 14.25V7.75C15.75 7.198 15.302 6.75 14.75 6.75Z",
  }, chia),
};
