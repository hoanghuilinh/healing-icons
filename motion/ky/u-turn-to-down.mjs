import { spec, net, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// Dòng nước là một đường liền vẽ lại từng khung: chân trái đứng yên, đỉnh vòm và cột đổ là toạ độ nên vòm không gãy, nét luôn dày 2. Hai cánh mũi là `tenKeo` bám đầu cột đổ.
const T = { chop: [15.6667, 21], canh: [[11, 16.3333], [20.3333, 16.3333]], duoi: [15.6667, 8] }, s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), m = (n) => `${+n.toFixed(1) + 0}`.replace(/^(-?)0\./, "$1."), K = 0.5523;
/** cao: đỉnh vòm dâng lên; duoi: đầu dây rút lên (âm là thò xuống); xo: đỉnh vòm ngả sang phải; xa: cột đổ dạt ra phải; mui: cột đổ dài thêm. */
const dong = ([cao, duoi, xo, xa, mui]) => {
  if (!cao && !duoi && !xo && !xa && !mui) return "M15.6667 20.67V8c0-2.7613-2.2387-5-5-5h0c-2.7613 0-5 2.2387-5 5v5";
  const b = 15.6667 + xa, x = (5.6667 + b) / 2 + xo, y = 3 - cao, v = 8 - cao * 0.55, r = v - y;
  return `M${s(b)} ${m(20.4 + mui)}V${m(v)}C${s(b)} ${m(v - r * K)} ${m(x + (b - x) * K)} ${s(y)} ${m(x)} ${s(y)}S5.67 ${m(v - r * K)} 5.67 ${m(v)}V${s(13 - duoi)}`;
};
export const phun = (dur, moc, nac = [0.16, 0.2, 0.3, 0.16, 0.3]) => {
  const f = Object.fromEntries(["cao", "duoi", "xo", "xa", "mui"].map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])), P = dangNe(dur, "n", giuNac(dur, (t) => Object.values(f).map((g) => g(t)), nac), nac.map(() => 0.01));
  const { canhA, canhB } = nhe(tenKeo(dur, T, { mui: moc.mui, cup: moc.cup, lech: moc.xa?.replace(/ (-?[\d.]+)(?=,|$)/g, (_, v) => ` ${-v}`) }));
  const nuoc = (c) => lopDang(P, dong, "net", c), dau = T.canh.map((e, i) => net(i ? "canhB" : "canhA", `M${T.chop.join(" ")}L${e.join(" ")}`)).join(""), hai = nuoc(2) + dau;
  return { spec: spec(dur, { ...P.bp, canhA, canhB }, { tron: true }), ve: { outline: hai, "outline-duo": nuoc(1) + dau, fill: hai, "fill-duo": mo(0.4, nuoc(2)) + dau } };
};
export default {
  y: "Vòi phun nước: nước tụt xuống lấy hơi rồi phụt vọt lên, vòm dâng cao, nước ở chân bị hút cạn lên theo, tràn qua đỉnh ngả sang phải rồi đổ ập xuống, mũi khép cánh lao theo, chạm đất toé hai cánh, vòm sụp thấp một nhịp rồi nước đầy lại",
  ...phun(900, {
    cao: "115S -.6, 130L -.6, 265G 1.75, 300L 1.75, 440G -1.05, 640S .3, 800S 0", duoi: "115S -.6, 130L -.6, 290G 3.3, 380L 3.3, 640S -.3, 800S 0",
    xo: "130L 0, 215S -.45, 325S .35, 450S 0", mui: "115S -.5, 215L -.5, 375F 1.5, 410O 1.75, 480L 1.75, 680S -.25, 820S 0", cup: "215L 0, 350S 13, 405O -10, 470L -10, 640S 3, 780S 0",
  }),
};
