import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { tru, batTang } from "./database-check.mjs";
// Chìa như file-key.mjs: vòng chìa là đĩa trừ lỗ, ba phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M15 ${19 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M17.6667 19H23", RANG = "M21 19V21";
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, van = (f) => "265L 1, 415S .62, 455L .62, 550S 1".replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
/** Trụ bị chìa mở khoá: vành dưới, vành giữa, mặt đĩa nấc lên lần lượt từ lúc T, cách nhau `tre`, mỗi nấc `len` ms, cao theo `cao` (vành dưới và giữa đừng quá 1,28 để khe tới tầng trên chưa nấc còn từ 1,5); tới lúc `sap` thì cả ba cùng sập xuống một lượt trong `roi` ms, dằn thêm `dan` rồi yên. */
export const nacTru = (dur, T, { cao = [1.2, 1.2667, 1.4], tre = 50, len = 60, sap = 465, roi = 90, dan = [0, 0.3333, 0.6667], lang = 170 } = {}, them = {}) =>
  batTang(dur, ...cao.map((h, i) => { const a = T + i * tre; return `${a}L 0, ${a + len}O ${-h}, ${sap}L ${-h}, ${sap + roi}F 0` + (dan[i] ? `, ${sap + roi + 50}O ${dan[i]}, ${sap + roi + 50 + lang}G 0` : ""); }), them);
// Chìa lùi vào chỗ hở của trụ: hai vành rút đầu nét lại đúng quãng đó, chìa đâm tới thì vươn ra theo.
const rut = (d) => ({ d: `150O ${d}, 180L ${d}, 265F 0` });
export default {
  y: "Chìa khoá lùi lại chúi mũi, đâm thẳng tới rồi vặn quanh thân, trụ được mở khoá: vành dưới, vành giữa rồi mặt đĩa nấc lên từng tầng dứt khoát, chìa vặn về thì cả ba tầng cùng sập xuống một lượt",
  spec: spec(DUR, {
    chia: { o: "15 19", tx: "2L -.1333, 150O -2, 180L -2, 265F -.1333, 897L -.1333, 899L 0", ty: "150O .2667, 180L .2667, 265F 0", r: "150O 7, 180L 7, 265F 4, 455L 4, 560G -3, 730G 0" },
    vong: { o: "15 19", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "15 19", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "21 19", up: "chia", d: van((c) => (1 - c) * 1.5) },
    ...nacTru(DUR, 290, {}, { day: rut(0.32), giua: rut(0.22) }),
  }, { tron: true }),
  ve: tru({
    giua: "M3.6667 12C3.6667 13.3773 6.2432 14.5373 9.7556 14.89", day: "M3.6667 18.3333C3.6667 19.5632 5.7236 20.6211 8.6673 21.0839", phai: 15,
    ho: den("chia", tron(5.6667)) + netDen("chia", THAN, 6),
  }, chia),
};
