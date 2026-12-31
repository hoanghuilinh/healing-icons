import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { vi2, batKhuy } from "./wallet-2-check.mjs";
// Chìa như file-key.mjs: vòng chìa là đĩa trừ lỗ, ba phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M3.6667 ${19 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M6.3333 19H11.6667", RANG = "M9.6667 19V21";
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, VAN = "325L 1, 430S .6, 465L .6, 590S 1", van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
// Mảng dưới thân chìa cũng khoét theo, để lúc chìa hếch lên không sót mỏm nhọn giữa khoảng hở và chỗ khuyết cũ.
const HO = den("chia", tron(5.5333)) + netDen("chia", THAN, 5.2) + den("chia", "M4 19H14.2133L13.4667 21.3333L12 24H4z");
// Vòng chìa chạm mép trái 0 nên không lùi ngang được: chìa thụt xuống chúi mũi lấy đà, rồi hếch mũi đâm chéo tới quai cài. Lúc động giữ lùi vào 0,12.
export default {
  y: "Chìa khoá thụt xuống chúi mũi, hếch lên đâm thẳng tới quai cài rồi vặn một nấc quanh thân, ví giật nảy, quai tuột ra, nắp hé rồi quai bấm tách vào chỗ khi chìa về",
  spec: spec(DUR, {
    chia: { o: "3.6667 19", tx: `2L .16, 165O .16, 195L .16, 325F .6667, 480L .6667, 640G .16, ${DUR - 3}L .16, ${DUR - 1}L 0`, ty: "165O .6667, 195L .6667, 325F -.5333, 480L -.5333, 640G .1333, 780G 0", r: "165O 5, 195L 5, 325F -25, 480L -25, 640G 2, 780G 0" },
    vong: { o: "3.6667 19", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "3.6667 19", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "9.6667 19", up: "chia", d: van((c) => (1 - c) * 1.5) },
    ...batKhuy(380, { tre: 0 }),
  }, { tron: true }),
  ve: vi2({
    khung: [15.4281, 12.4006], ho: HO, hoN: HO,
    mep: "13.5524C14.2321 20.7833 14.6667 19.9424 14.6667 19C14.6667 17.3432 13.3235 16 11.6667 16H8.4743C7.4737 14.3992 5.6962 13.3333 3.6667 13.3333C3.0866 13.3333 2.5269 13.4205 2 13.5824V",
    nen: "M21 13.3333V8.6667C21 7.1933 19.8067 6 18.3333 6H5.6667C4.1933 6 3 7.1933 3 8.6667V13.4007C3.2213 13.3743 3.4384 13.3333 3.6667 13.3333C5.6341 13.3333 7.4349 14.3776 8.4531 16H11.6667C13.3203 16 14.6667 17.3457 14.6667 19C14.6667 19.33 14.6111 19.6464 14.5108 19.9428C14.4653 20.0773 14.5725 20.2903 14.7529 20.3333H18.3333C19.8067 20.3333 21 19.14 21 17.6667Z",
  }, chia),
};
