import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { tru, songTru } from "./database-check.mjs";
// Chìa như file-key.mjs: vòng chìa là đĩa trừ lỗ, ba phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M11.25 ${14.25 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M13.25 14.25H17.25", RANG = "M15.75 14.25V15.75";
const chia = (c) => khoet(den("ruot", tron(1.25)), mang("vong", tron(2.75), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, van = (f) => "275L 1, 385S .6, 435L .6, 575S 1".replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
// Chìa lùi vào chỗ hở của trụ: hai vành rút đầu nét lại đúng quãng đó, chìa đâm tới thì vươn ra theo.
const rut = (d) => ({ d: `150O ${d}, 180L ${d}, 275F 0` });
export default {
  y: "Chìa khoá lùi lại chúi mũi, đâm thẳng tới rồi vặn một nấc quanh thân, cú vặn đẩy sóng truyền từ đáy trụ lên: vành dưới, vành giữa rồi mặt đĩa nhấc lên và đặt xuống lần lượt",
  spec: spec(DUR, {
    chia: { o: "11.25 14.25", tx: "2L -.1, 150O -1.5, 180L -1.5, 275F -.1, 897L -.1, 899L 0", ty: "150O .2, 180L .2, 275F 0", r: "150O 7, 180L 7, 275F 4, 435L 4, 575G -3, 740G 0" },
    vong: { o: "11.25 14.25", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "11.25 14.25", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "15.75 14.25", up: "chia", d: van((c) => (1 - c) * 1.5) },
    ...songTru(DUR, 325, { qua: 0.44 }, { day: rut(0.32), giua: rut(0.22) }),
  }, { tron: true }),
  ve: tru({
    giua: "M2.75 9C2.75 10.033 4.6824 10.903 7.3167 11.1675", day: "M2.75 13.75C2.75 14.6724 4.2927 15.4658 6.5005 15.8129", phai: 11.25,
    ho: den("chia", tron(4.25)) + netDen("chia", THAN, 4.5),
  }, chia),
};
