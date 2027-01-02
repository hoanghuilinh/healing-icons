import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
// Mũi và đuôi vòng quay riêng quanh tâm: vòng dài ra khi mũi bỏ xa đuôi, ngắn lại khi đuôi văng tới. Vòng chỉ một đường, đuôi dài ngắn bằng nét đứt nên chạy liền, không theo nấc.
const TAM = [12.026, 12], RAD = Math.PI / 180, DAU = 202.9, DAI = 302.9, DU = 33, BU = -2.9, N = 12, s = (n) => `${+n.toFixed(3)}`, P = (g) => TAM.map((c, i) => s(c + 9 * (i ? Math.sin(g * RAD) : Math.cos(g * RAD)))).join(" ");
const VONG = `M${P(DAU)}` + Array.from({ length: N }, (_, i) => `A9 9 0 0 1 ${P(DAU + ((DAI + DU) * (i + 1)) / N)}`).join("");
const YEN = "M4.578 17.0536c1.6188 2.3823 4.3511 3.9464 7.4483 3.9464 4.9705 0 9-4.0295 9-9s-4.0295-9-9-9c-3.7276 0-6.9252 2.2661-8.2916 5.4949";
const ve = (c) => net("yen", YEN, c) + net("vong", VONG, c, AN), MUI = net("muiy", "M8.4943 8.2867L3.384 9L2.6759 3.8891") + net("canhA", "M3.384 9L8.4943 8.2867", 1, AN) + net("canhB", "M3.384 9L2.6759 3.8891", 1, AN);
/** mui, duoi: góc quay của đầu mũi, của đuôi (độ, âm là quay lại); xo: cả vòng xô ngang; nhay: cả vòng nẩy dọc; cup: hai cánh cụp (độ). */
export const quayLai = (dur, { mui, duoi, xo, nhay, cup }) => {
  const M = doc("r", mui, dur), D = doc("r", duoi, dur), C = doc("r", cup, dur), o = TAM.join(" "), op = yenDong(dur), canh = (h) => ({ up: "mui", op: op.dong, ...khung(dur, "3.384 9", "mui", (t) => ({ r: h * C(t) })) });
  return {
    spec: spec(dur, { root: { o: "12 12", tx: xo, ty: nhay }, mui: { o, r: mui }, nen: { o: "12 12" }, yen: { o, op: op.yen }, muiy: { o, op: op.yen }, ...nhe({ canhA: canh(-1), canhB: canh(1.35), vong: { up: "mui", op: op.dong, ...khung(dur, o, "mui", (t) => ({ d: Math.max(0, (DU + BU + M(t) - D(t)) / (DAI + DU) / 1.01) })) } }) }, { tron: true }),
    ve: { outline: ve(2) + MUI, "outline-duo": mang("nen", "M12 21C16.9705 21 21 16.9705 21 12S16.9705 3 12 3 3 7.0295 3 12 7.0295 21 12 21Z", 2, 'opacity=".3"') + MUI + ve(1), fill: ve(2) + MUI, "fill-duo": mo(0.4, ve(2)) + MUI },
  };
};
export default {
  y: "Người đi quá bến: mũi tên thong thả trôi tới trước một quãng ngắn, giật mình khựng lại xoè hai cánh, cả vòng giật lùi, rồi quay phắt ngược trở lại, lao quá cả chỗ cũ, đuôi vòng còn ngơ ngác ở lại rồi mới văng theo, xong mũi rón rén lùi về đúng chỗ",
  ...quayLai(900, {
    mui: "165S 15, 222L 15, 390S -72, 420O -74, 450L -74, 790S 4, 885S 0", duoi: "185S 11, 290L 11, 450S -50, 500L -48, 800S 3, 885S 0",
    xo: "150L 0, 200O 1.2, 270L 1.7, 640L 1.7, 780S 0", nhay: "150L 0, 200O -.3, 235L -.3, 420S .9, 640S -.2, 780S 0", cup: "150L 0, 195O -6, 232L -6, 268S 12, 640L 12, 780S 0",
  }),
};
