import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { tru, songTru } from "./database-check.mjs";
// Chìa như file-key.mjs: vòng chìa là đĩa trừ lỗ, ba phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
export const tron = (r) => `M15 ${19 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M17.6667 19H23", RANG = "M21 19V21";
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, van = (f) => "275L 1, 385S .6, 435L .6, 575S 1".replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
// Chìa lùi vào chỗ hở của trụ: hai vành rút đầu nét lại đúng quãng đó, chìa đâm tới thì vươn ra theo.
const rut = (d) => ({ d: `150O ${d}, 180L ${d}, 275F 0` });
/** Hình 4 style; them: lỗ khoét thêm ở khối mờ Fill Duo (chỉ bản tự do cần). */
export const veChia = (them = "") => tru({
  giua: "M3.6667 12C3.6667 13.3773 6.2432 14.5373 9.7556 14.89", day: "M3.6667 18.3333C3.6667 19.5632 5.7236 20.6211 8.6673 21.0839", phai: 15,
  ho: them + den("chia", tron(5.6667)) + netDen("chia", THAN, 6),
}, chia);
export default {
  y: "Chìa khoá lùi lại chúi mũi, đâm thẳng tới rồi vặn một nấc quanh thân, cú vặn đẩy sóng truyền từ đáy trụ lên: vành dưới, vành giữa rồi mặt đĩa nhấc lên và đặt xuống lần lượt",
  spec: spec(DUR, {
    chia: { o: "15 19", tx: "2L -.1333, 150O -2, 180L -2, 275F -.1333, 897L -.1333, 899L 0", ty: "150O .2667, 180L .2667, 275F 0", r: "150O 7, 180L 7, 275F 4, 435L 4, 575G -3, 740G 0" },
    vong: { o: "15 19", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "15 19", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "21 19", up: "chia", d: van((c) => (1 - c) * 1.5) },
    ...songTru(DUR, 325, { qua: 0.5867 }, { day: rut(0.32), giua: rut(0.22) }),
  }, { tron: true }),
  ve: veChia(),
};
