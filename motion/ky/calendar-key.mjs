import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { lich, treo } from "./calendar-alert.mjs";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M11.25 ${14.25 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M13.25 14.25H17.25", RANG = "M15.75 14.25V15.75";
const chia = (c) => khoet(den("ruot", tron(1.25)), mang("vong", tron(2.75), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const TO = "m7,14.25c0-2.3433,1.9062-4.25,4.25-4.25,1.4756,0,2.8262.7832,3.5898,2h1.6602v-6.5H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h3.4091c-.4114-.6543-.6591-1.4219-.6591-2.25Z";
// Tờ lịch xoay quanh giữa tờ (goc và ngang ngược nhau), nên trông như bị vặn tại chỗ chứ không đu như con lắc.
const DUR = 900, T = 295, VAN = `${T}L 1, ${T + 105}S .6, ${T + 135}L .6, ${T + 250}S 1`, van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, tờ lịch bị vặn xoay tại chỗ theo tay chìa, hai khoen bị kéo xiên, chìa vặn về thì tờ lịch xoay trả lại",
  spec: spec(DUR, {
    chia: { o: "11.25 14.25", tx: `2L -.12, 165O -1.3, 200L -1.3, ${T}F -.12, 898.6L -.12, 899.3L 0`, ty: `165O -.6, 200L -.6, ${T}F -.1, 445L -.1, 600G 0`, r: `165O 5.5, 200L 5.5, ${T}F 1.5, ${T + 105}G 4, ${T + 135}L 4, ${T + 250}G -3.5, 700G 0` },
    chia1: { o: "11.25 14.25", tx: `165O -.7, 200L -.7, ${T}F 0`, ty: `165O -.45, 200L -.45, ${T}F 0`, r: `165O 2.5, 200L 2.5, ${T}F 0` },
    vong: { o: "11.25 14.25", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "11.25 14.25", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "15.75 14.25", up: "chia", d: van((c) => (1 - c) * 1.5) },
    ...treo(DUR, { goc: `${T + 20}L 0, ${T + 120}O -5, ${T + 145}L -5, ${T + 270}S 3.8, 725S -1, 850S 0`, ngang: `${T + 20}L 0, ${T + 120}O -.6, ${T + 145}L -.6, ${T + 270}S .45, 725S -.12, 850S 0` }),
  }, { tron: true }),
  ve: lich({ canh: 11.25, day: 6.4804, to: TO, ho: den("chia", tron(4.15)) + netDen("chia", THAN, 4.3) + den("chia1", tron(4.15)) + netDen("chia1", THAN, 4.3) }, chia),
};
