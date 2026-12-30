import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Nhà tách ba phần như house-minus (mái, tường co ngắn quanh y 14, nền); cả ba cùng xô xiên quanh mặt đất nên vách vẫn khít mái.
const MAI = "M2.75 6.746c0-.313.146-.607.395-.796l5.25-3.99a1 1 0 0 1 1.21 0l5.25 3.99a1 1 0 0 1 .395.796", COT = "M2.75 6.746V14M15.25 6.746V14", NEN = "M2.75 14v.25a2 2 0 0 0 2 2h8.5a2 2 0 0 0 2-2V14";
const KM = "M10.06 1.363a1.75 1.75 0 0 0-2.119 0l-5.25 3.99A1.75 1.75 0 0 0 2 6.746V7.6h1v2h12v-2h1V6.746a1.75 1.75 0 0 0-.691-1.393z", KC = "M2 7h14v7.2H2z", KN = "M2 13.6v.65A2.75 2.75 0 0 0 4.75 17h8.5A2.75 2.75 0 0 0 16 14.25v-.65h-1V12H3v1.6z";
const THAN = "M9 7.25V10.25", CHAM = "M9 14a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z", THAND = "M9 7.75V10.5", CHAMD = "M9 13.5a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const T = 300;
// Cú nện dội lên: mái nảy khỏi vách 0,95 rồi sập, vách co giãn đúng quãng đó.
const CAO = [[T + 45, "L", 0], [T + 130, "O", -0.95], [T + 165, "L", -0.95], [T + 270, "F", 0], [T + 335, "O", 0.5], [T + 460, "G", 0]];
const XO = `${T + 45}L 0, ${T + 165}S -7, ${T + 315}S 3.6, ${T + 470}G 0`;
const nha = (o, k = {}) => ({ o, up: "nha", ...k });
export default {
  y: "Dấu than rút lên sát mái rồi gõ mạnh xuống sàn, mái nhà giật nảy khỏi vách, cả nhà xô nghiêng sang một bên rồi bên kia quanh mặt đất và đứng yên",
  spec: spec(880, {
    nha: { o: "9 17", k: XO },
    dau: nha("9 14", { ty: `150O -2.1, 200L -2.1, ${T}F .5, ${T + 65}L .5, 510G 0`, s: `150O .84, 200L .84, ${T}F 1.06, 390L 1.06, 560G 1` }),
    mai: nha("9 6.746", { ty: CAO.map(([t, e, v]) => `${t}${e} ${v}`).join() }),
    cot: nha("9 14", { sy: CAO.map(([t, e, v]) => `${t}${e} ${+(1 - v / 7.254).toFixed(4)}`).join() }),
    nen: nha("9 14"),
  }, { tron: true }),
  ve: {
    outline: net("cot", COT) + net("mai", MAI) + net("nen", NEN) + net("dau", THAN, 2) + mang("dau", CHAM, 2),
    "outline-duo": mo(0.3, mang("mai", MAI + "V9.5H2.75z", 2), mang("cot", "M2.75 6.6h12.5v7.6H2.75z", 2), mang("nen", NEN + "V12H2.75z", 2)) + net("cot", COT) + net("mai", MAI) + net("nen", NEN) + net("dau", THAN) + mang("dau", CHAM),
    fill: khoet(netDen("dau", THAN) + den("dau", CHAM), mang("cot", KC) + mang("mai", KM) + mang("nen", KN)),
    "fill-duo": mo(0.4, mang("cot", KC, 2), mang("mai", KM, 2), mang("nen", KN, 2)) + net("dau", THAND) + mang("dau", CHAMD),
  },
};
