import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { lich, treo } from "./calendar-alert.mjs";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M15 ${19 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M17.6667 19H23", RANG = "M21 19V21";
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const TO = "m9.3333,19c0-3.1244,2.5416-5.6667,5.6667-5.6667,1.9675,0,3.7683 1.0443,4.7864,2.6667h2.2136v-8.6667H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h4.5455c-.5485-.8724-.8788-1.8959-.8788-3Z";
// Tờ lịch xoay quanh giữa tờ (goc và ngang ngược nhau), nên trông như bị vặn tại chỗ chứ không đu như con lắc.
const DUR = 900, T = 295, VAN = `${T}L 1, ${T + 105}S .6, ${T + 135}L .6, ${T + 250}S 1`, van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, tờ lịch bị vặn xoay tại chỗ theo tay chìa, hai khoen bị kéo xiên, chìa vặn về thì tờ lịch xoay trả lại",
  spec: spec(DUR, {
    chia: { o: "15 19", tx: `2L -.16, 165O -1.4667, 200L -1.4667, ${T}F -.16, 898.6L -.16, 899.3L 0`, ty: `165O -.9333, 200L -.9333, ${T}F -.1333, 445L -.1333, 600G 0`, r: `165O 5.5, 200L 5.5, ${T}F 1.5, ${T + 105}G 4, ${T + 135}L 4, ${T + 250}G -3.5, 700G 0` },
    chia1: { o: "15 19", tx: `165O -.8, 200L -.8, ${T}F 0`, ty: `165O -.6, 200L -.6, ${T}F 0`, r: `165O 2.5, 200L 2.5, ${T}F 0` },
    vong: { o: "15 19", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "15 19", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "21 19", up: "chia", d: van((c) => (1 - c) * 1.5) },
    ...treo(DUR, { goc: `${T + 20}L 0, ${T + 120}O -5, ${T + 145}L -5, ${T + 270}S 3.8, 725S -1, 850S 0`, ngang: `${T + 20}L 0, ${T + 120}O -.8, ${T + 145}L -.8, ${T + 270}S .6, 725S -.16, 850S 0` }),
  }, { tron: true }),
  ve: lich({ canh: 15, day: 8.6405, to: TO, ho: den("chia", tron(5.5333)) + netDen("chia", THAN, 5.7333) + den("chia1", tron(5.5333)) + netDen("chia1", THAN, 5.7333) }, chia),
};
