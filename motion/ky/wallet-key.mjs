import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { vi, haMieng } from "./wallet-check.mjs";
// Chìa như wallet-2-key.mjs: vòng chìa là đĩa trừ lỗ, ba phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M4.3333 ${19 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M7 19H12.3333", RANG = "M10.3333 19V21";
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, VAN = "325L 1, 430S .6, 465L .6, 590S 1", van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
// Hai đĩa đi theo mũi chìa được 1/3 và 2/3 đường, lấp chỗ gãy giữa khoảng hở đang đi và chỗ khuyết sẵn; lúc nghỉ nằm lọt trong chỗ khuyết.
const dia = (n, r) => den(n, `M12.3333 ${19 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`), theo = (f) => ({ o: "12.3333 19", tx: `195L 0, 325F ${(0.12 * f).toFixed(3)}, 480L ${(0.12 * f).toFixed(3)}, 640G 0`, ty: `195L 0, 325F ${(-2.25 * f).toFixed(3)}, 480L ${(-2.25 * f).toFixed(3)}, 640G 0` });
// Mảng dưới thân chìa cũng khoét theo, để lúc chìa hếch lên không sót mỏm nhọn giữa khoảng hở và chỗ khuyết cũ.
const HO = den("chia", tron(5.5333)) + netDen("chia", THAN, 5.2) + den("chia", "M4.6667 19H14.9333C14.8933 19.9333 14.6667 20.6 14.1867 21.3333L14.1333 22.8L12.4 25.0667H4.6667z") + dia("h1", 2.8667) + dia("h2", 2.7333);
export default {
  y: "Chìa khoá lùi ra chúi mũi, hếch lên đâm chéo tới khuy ví rồi vặn một nấc quanh thân, thân ví nén lại, tấm sau bật hé quanh nếp gấp trái rồi khép phập khi chìa về",
  spec: spec(DUR, {
    chia: { o: "4.3333 19", tx: "165O -.4667, 195L -.4667, 325F .6, 480L .6, 640G -.1333, 780G 0", ty: "165O .5333, 195L .5333, 325F -.4, 480L -.4, 640G .1333, 780G 0", r: "165O 6, 195L 6, 325F -19, 480L -19, 640G 2, 780G 0" },
    vong: { o: "4.3333 19", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "4.3333 19", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "10.3333 19", up: "chia", d: van((c) => (1 - c) * 1.5) },
    h1: theo(0.4667), h2: theo(0.9333),
    ...haMieng(380),
  }, { tron: true }),
  ve: vi({
    khung: [16.1041, 12.4675], khuy2: true, ho: HO, hoN: HO,
    mep: "14.2191C14.8988 20.7833 15.3333 19.9424 15.3333 19C15.3333 17.3432 13.9901 16 12.3333 16H9.141C8.1403 14.3992 6.3629 13.3333 4.3333 13.3333C3.5015 13.3333 2.7116 13.5125 2 13.8345V",
    nen: "M19.6667 9H5.3333C3.86 9 3 7.8067 3 6.3333V13.4588C3.4297 13.3543 3.872 13.3333 4.3333 13.3333C6.3021 13.3333 8.1023 14.3776 9.1204 16H12.3333C13.9876 16 15.3333 17.3457 15.3333 19C15.3333 19.3513 15.2703 19.6873 15.1575 20C15.1163 20.1144 15.2993 20.3333 15.4457 20.3333H19.6667C20.4027 20.3333 21 19.736 21 19V10.3333C21 9.5973 20.4027 9 19.6667 9Z",
  }, chia),
};
