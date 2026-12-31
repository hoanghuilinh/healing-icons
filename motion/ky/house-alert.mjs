import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Nhà tách ba phần như house-minus (mái, tường co ngắn quanh y 14, nền); cả ba cùng xô xiên quanh mặt đất nên vách vẫn khít mái.
const MAI = "M3.6667 8.9947c0-.4173.1947-.8093.5267-1.0613l7-5.32a1.3333 1.3333 0 0 1 1.6133 0l7 5.32a1.3333 1.3333 0 0 1 .5267 1.0613", COT = "M3.6667 8.9947V18.6667M20.3333 8.9947V18.6667", NEN = "M3.6667 18.6667v.3333a2.6667 2.6667 0 0 0 2.6667 2.6667h11.3333a2.6667 2.6667 0 0 0 2.6667-2.6667V18.6667";
const KM = "M13.4133 1.8173a2.3333 2.3333 0 0 0-2.8253 0l-7 5.32A2.3333 2.3333 0 0 0 2.6667 8.9947V10.1333h1.3333v2.6667h16v-2.6667h1.3333V8.9947a2.3333 2.3333 0 0 0-.9213-1.8573z", KC = "M2.6667 9.3333h18.6667v9.6H2.6667z", KN = "M2.6667 18.1333v.8667A3.6667 3.6667 0 0 0 6.3333 22.6667h11.3333A3.6667 3.6667 0 0 0 21.3333 19v-.8667h-1.3333V16H4v2.1333z";
const THAN = "M12 9.6667V13.6667", CHAM = "M12 18.6667a1.3333 1.3333 0 1 0 0-2.6667a1.3333 1.3333 0 0 0 0 2.6667Z", THAND = "M12 10.3333V14", CHAMD = "M12 18a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const T = 300;
// Cú nện dội lên: mái nảy khỏi vách 0,95 rồi sập, vách co giãn đúng quãng đó.
const CAO = [[T + 45, "L", 0], [T + 130, "O", -1.2667], [T + 165, "L", -1.2667], [T + 270, "F", 0], [T + 335, "O", 0.6667], [T + 460, "G", 0]];
const XO = `${T + 45}L 0, ${T + 165}S -7, ${T + 315}S 3.6, ${T + 470}G 0`;
const nha = (o, k = {}) => ({ o, up: "nha", ...k });
export default {
  y: "Dấu than rút lên sát mái rồi gõ mạnh xuống sàn, mái nhà giật nảy khỏi vách, cả nhà xô nghiêng sang một bên rồi bên kia quanh mặt đất và đứng yên",
  spec: spec(880, {
    nha: { o: "12 22.6667", k: XO },
    dau: nha("12 18.6667", { ty: `150O -2.8, 200L -2.8, ${T}F .6667, ${T + 65}L .6667, 510G 0`, s: `150O .84, 200L .84, ${T}F 1.06, 390L 1.06, 560G 1` }),
    mai: nha("12 8.9947", { ty: CAO.map(([t, e, v]) => `${t}${e} ${v}`).join() }),
    cot: nha("12 18.6667", { sy: CAO.map(([t, e, v]) => `${t}${e} ${+(1 - v / 9.672).toFixed(4)}`).join() }),
    nen: nha("12 18.6667"),
  }, { tron: true }),
  ve: {
    outline: net("cot", COT) + net("mai", MAI) + net("nen", NEN) + net("dau", THAN, 2) + mang("dau", CHAM, 2),
    "outline-duo": mo(0.3, mang("mai", MAI + "V12.6667H3.6667z", 2), mang("cot", "M3.6667 8.8h16.6667v10.1333H3.6667z", 2), mang("nen", NEN + "V16H3.6667z", 2)) + net("cot", COT) + net("mai", MAI) + net("nen", NEN) + net("dau", THAN) + mang("dau", CHAM),
    fill: khoet(netDen("dau", THAN) + den("dau", CHAM), mang("cot", KC) + mang("mai", KM) + mang("nen", KN)),
    "fill-duo": mo(0.4, mang("cot", KC, 2), mang("mai", KM, 2), mang("nen", KN, 2)) + net("dau", THAND) + mang("dau", CHAMD),
  },
};
