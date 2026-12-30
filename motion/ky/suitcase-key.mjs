import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { giua } from "./suitcase-alert.mjs";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M11.25 ${14.75 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M13.25 14.75H17.25", RANG = "M15.75 14.75V16.25";
const chia = (c) => khoet(den("ruot", tron(1.25)), mang("vong", tron(2.75), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, T = 295, VAN = `${T}L 1, ${T + 110}S .6, ${T + 140}L .6, ${T + 255}S 1`, van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
const CHIA = { o: "11.25 14.75", tx: `2L -.12, 165O -.95, 200L -.95, ${T}F -.12, 898.6L -.12, 899.3L 0`, ty: `165O -.55, 200L -.55, ${T}F -.1, 445L -.1, 600G 0`, r: `165O 6, 200L 6, ${T}F 1, ${T + 110}G 3, ${T + 140}L 3, ${T + 255}G -2.5, 700G 0` };
// Vặn quanh trục đứng nhìn chếch: xoay cộng nghiêng xiên cùng góc thì hai cạnh bên vẫn đứng thẳng, chỉ cạnh trên và đáy dốc đi.
const GOC = `${T + 20}L 0, ${T + 130}S -7, ${T + 155}L -7, ${T + 285}S 2.4, ${T + 420}S 0`, G = doc(GOC, DUR);
const NGANG = `${T}L 0, ${T + 70}O -.45, ${T + 155}L -.45, ${T + 285}S .1, ${T + 420}S 0`, X = doc(NGANG, DUR);
const NUA = [1, 2, 3], nua = (w) => giua(DUR, [11.25, 14.75], { o: "11.25 14.75", f: (t) => ({ r: 0, tx: X(t), ty: 2.25 * Math.tan((G(t) * Math.PI) / 180) }) }, CHIA, w);
const HO = [["chia", 0], ...NUA.map((i) => [`ho${i}`, 0.04])].map(([p, b]) => den(p, tron(4.08 - b)) + netDen(p, THAN, 4.16 - 2 * b)).join("");
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm phập tới xô vali rồi vặn một nấc, cả vali bị vặn lệch theo tay chìa, quai ngả theo trễ hơn, chìa vặn về thì vali trả thẳng lại",
  spec: spec(DUR, {
    chia: CHIA,
    vong: { o: "11.25 14.75", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "11.25 14.75", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "15.75 14.75", up: "chia", d: van((c) => (1 - c) * 1.5) },
    ...Object.fromEntries(NUA.map((i) => [`ho${i}`, nua(i / 4)])),
    than: { o: "9 10", r: GOC, k: GOC, tx: NGANG },
    quai: { o: "9 5", up: "than", k: `${T}L 0, ${T + 70}O 5, ${T + 170}G -6, ${T + 300}G 3, ${T + 430}G 0`, ty: `${T + 20}L 0, ${T + 130}S .3, ${T + 155}L .3, ${T + 285}S 0` },
  }, { tron: true }),
  ve: vali({
    mep: [11.75, 6.25], ho: HO, hoN: HO,
    nen: "M6.9706 14.7647C6.9706 12.4214 8.9068 10.5 11.25 10.5C12.765 10.5 14.0881 11.3032 14.8408 12.5H16.25V6.75C16.25 5.645 15.3546 4.75 14.25 4.75H3.75C2.6454 4.75 1.75 5.645 1.75 6.75V13.25C1.75 14.355 2.6454 15.25 3.75 15.25H6.9941C6.9743 15.084 6.9706 14.9358 6.9706 14.7647Z",
    to: "M7.187 16a4.25 4.25 0 0 1 7.669-3.5H17V",
  }, chia),
};
