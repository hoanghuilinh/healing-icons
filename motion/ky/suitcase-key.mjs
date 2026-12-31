import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { giua } from "./suitcase-alert.mjs";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M15 ${19.6667 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M17.6667 19.6667H23", RANG = "M21 19.6667V21.6667";
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, T = 295, VAN = `${T}L 1, ${T + 110}S .6, ${T + 140}L .6, ${T + 255}S 1`, van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
const CHIA = { o: "15 19.6667", tx: `2L -.16, 165O -1.2667, 200L -1.2667, ${T}F -.16, 898.6L -.16, 899.3L 0`, ty: `165O -.7333, 200L -.7333, ${T}F -.1333, 445L -.1333, 600G 0`, r: `165O 6, 200L 6, ${T}F 1, ${T + 110}G 3, ${T + 140}L 3, ${T + 255}G -2.5, 700G 0` };
// Vặn quanh trục đứng nhìn chếch: xoay cộng nghiêng xiên cùng góc thì hai cạnh bên vẫn đứng thẳng, chỉ cạnh trên và đáy dốc đi.
const GOC = `${T + 20}L 0, ${T + 130}S -7, ${T + 155}L -7, ${T + 285}S 2.4, ${T + 420}S 0`, G = doc(GOC, DUR);
const NGANG = `${T}L 0, ${T + 70}O -.6, ${T + 155}L -.6, ${T + 285}S .1333, ${T + 420}S 0`, X = doc(NGANG, DUR);
const NUA = [1, 2, 3], nua = (w) => giua(DUR, [15, 19.6667], { o: "15 19.6667", f: (t) => ({ r: 0, tx: X(t), ty: 3 * Math.tan((G(t) * Math.PI) / 180) }) }, CHIA, w);
const HO = [["chia", 0], ...NUA.map((i) => [`ho${i}`, 0.0533])].map(([p, b]) => den(p, tron(5.44 - b)) + netDen(p, THAN, 5.5467 - 2 * b)).join("");
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm phập tới xô vali rồi vặn một nấc, cả vali bị vặn lệch theo tay chìa, quai ngả theo trễ hơn, chìa vặn về thì vali trả thẳng lại",
  spec: spec(DUR, {
    chia: CHIA,
    vong: { o: "15 19.6667", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "15 19.6667", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "21 19.6667", up: "chia", d: van((c) => (1 - c) * 1.5) },
    ...Object.fromEntries(NUA.map((i) => [`ho${i}`, nua(i / 4)])),
    than: { o: "12 13.3333", r: GOC, k: GOC, tx: NGANG },
    quai: { o: "12 6.6667", up: "than", k: `${T}L 0, ${T + 70}O 5, ${T + 170}G -6, ${T + 300}G 3, ${T + 430}G 0`, ty: `${T + 20}L 0, ${T + 130}S .4, ${T + 155}L .4, ${T + 285}S 0` },
  }, { tron: true }),
  ve: vali({
    mep: [15.6667, 8.3333], ho: HO, hoN: HO,
    nen: "M9.2941 19.6863C9.2941 16.5619 11.8757 14 15 14C17.02 14 18.7841 15.0709 19.7877 16.6667H21.6667V9C21.6667 7.5267 20.4728 6.3333 19 6.3333H5C3.5272 6.3333 2.3333 7.5267 2.3333 9V17.6667C2.3333 19.14 3.5272 20.3333 5 20.3333H9.3255C9.2991 20.112 9.2941 19.9144 9.2941 19.6863Z",
    to: "M9.5827 21.3333a5.6667 5.6667 0 0 1 10.2253-4.6667H22.6667V",
  }, chia),
};
