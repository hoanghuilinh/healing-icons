import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { yenDong } from "./chats.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
// ===== Hích đầu dòng: chấm lấy đà rồi húc vào đầu dòng của mục mình, dòng trên bị dồn, cú giật truyền xuống dòng dưới; xong mục một tới mục hai =====
// Dòng là một nét dài vẽ bao nhiêu dài bấy nhiêu; đoạn đứng ở cuối đường không vẽ tới, chỉ để nới khung bao cho mép nét mịn.
const YD = [5.6667, 10.3333, 15, 19.6667], X0 = 11.6667, DAI = 9.3333, HET = 15, TONG = HET + 12, KHE = 0.5;
/** cham: mốc chấm chạy ngang; dau, cuoi: mốc đầu dòng, cuối dòng lúc văng theo đà (dòng trên); nhe2: dòng dưới nhẹ bằng mấy phần; tre: [dòng dưới sau dòng trên, mục hai sau mục một] ms. */
export const hichDong = (dur, { cham, dau, cuoi, phu = 0.72, tre }) => {
  const op = yenDong(dur), [V, D, E] = [cham, dau, cuoi].map((m) => doc("tx", m, dur)), bp = {};
  const c = (t, m) => V(t - m * tre[1]), a0 = (t) => (t <= 0 ? 0 : Math.max(D(t), V(t) - 2 + KHE)), a = (t, i) => { const u = t - (i >> 1) * tre[1] - (i & 1) * tre[0]; return (i & 1 ? phu : 1) * a0(u); }, b = (t, i) => { const u = t - (i >> 1) * tre[1] - (i & 1) * tre[0]; return (i & 1 ? phu : 1) * E(u); };
  for (const m of [0, 1]) bp[`v${m}`] = nhe({ x: khung(dur, "5.3333 12", undefined, (t) => ({ tx: t > dur - 1 ? 0 : c(t, m) })) }).x;
  YD.forEach((y, i) => { const o = `${X0} ${y}`; bp[`l${i}y`] = { o, op: op.yen }; bp[`l${i}`] = { ...nhe({ x: khung(dur, o, undefined, (t) => ({ tx: a(t, i), d: (1 - (DAI + b(t, i) - a(t, i)) / TONG) / 1.01 })) }).x, op: op.dong }; });
  const dong = (k) => YD.map((y, i) => net(`l${i}y`, `M11.6667 ${y}H21`, k) + net(`l${i}`, `M11.6667 ${y}H${X0 + HET}v-4v8`, k, AN)).join("");
  const YV = [5.3333, 14.6667], vt = (y) => `M5.3333 ${y + 2.3333}C6.622 ${y + 2.3333} 7.6667 ${y + 1.288} 7.6667 ${y} 7.6667 ${+(y - 1.288).toFixed(4)} 6.622 ${+(y - 2.3333).toFixed(4)} 5.3333 ${+(y - 2.3333).toFixed(4)} 4.0447 ${+(y - 2.3333).toFixed(4)} 3 ${+(y - 1.288).toFixed(4)} 3 ${y} 3 ${y + 1.288} 4.0447 ${y + 2.3333} 5.3333 ${y + 2.3333}Z`;
  const vong = (k) => YV.map((y, m) => net(`v${m}`, vt(y), k)).join(""), dia = (k) => [5.6667, 15].map((y, m) => mang(`v${m}`, `M2 ${y}a3 3 0 1 0 6 0a3 3 0 1 0-6 0Z`, k)).join("");
  return { c, a, b, spec: spec(dur, bp, { tron: true }), ve: { outline: dong(1) + vong(2), "outline-duo": YV.map((y, m) => mang(`v${m}`, vt(y), 2, 'opacity=".3"')).join("") + dong(1) + vong(1), fill: dong(1) + dia(2), "fill-duo": mo(0.4, dong(2)) + dia(1) } };
};
const { spec: sp, ve } = hichDong(900, {
  cham: "90S -1.1, 110L -1.1, 215F 3.4, 250L 3.4, 430G -.7, 560S .2, 660S 0",
  dau: "204L 0, 300O 4, 325L 4, 500G -.8, 630S .25, 740S 0", cuoi: "212L 0, 300O 1.2, 335L 1.2, 515G -.6, 640S .15, 745S 0", tre: [32, 140],
});
export default { y: "Hích đầu dòng: chấm của mục một lùi lấy đà rồi húc vào đầu dòng, dòng chữ bị dồn ngắn lại văng sang phải, cú giật truyền xuống dòng dưới, rồi bật giãn về đẩy chấm lùi, kế đó chấm của mục hai làm y như vậy, như đọc tới đâu điểm tới đó", spec: sp, ve };
