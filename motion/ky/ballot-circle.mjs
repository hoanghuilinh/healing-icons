import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { yenDong } from "./chats.mjs";
import { khung } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Hai nút đài cơ: nút này bật lên thì nút kia bị ấn thụt, dòng của nút nào dài ngắn theo nút ấy =====
// Vòng của hai bản Outline vẽ lại theo bán kính (r0x0, r1x0...) nên nét luôn dày 2; đĩa của hai bản Fill và nền nhạt (v0, v1) chỉ co giãn.
// Dòng là một nét dài vẽ bao nhiêu dài bấy nhiêu; đoạn đứng ở cuối đường không bao giờ vẽ tới, chỉ để nới khung bao cho mép nét mịn.
const YV = [6.6667, 17.3333], YD = [7, 17], X0 = 14, DAI = 6.3333, HET = 14, R = 3.3333, TONG = HET + 12;
/** nut: [trên, dưới] mốc cỡ nút; dai: mốc dòng dài thêm (đơn vị); day: mốc cả dòng bị đẩy ngang. */
export const nutDai = (dur, { nut, dai, day }) => {
  const op = yenDong(dur), bp = {}, V = nut.map((m, i) => { const f = doc("s", m, dur); return dangNe(dur, `r${i}x`, giuNac(dur, (t) => [R * (f(t) - 1)], [0.14]), [0.01], { o: `6.6667 ${YV[i]}` }); });
  for (const i of [0, 1]) {
    const L = doc("tx", dai[i], dur), D = doc("tx", day[i], dur), o = `${X0} ${YD[i]}`;
    Object.assign(bp, V[i].bp);
    bp[`v${i}`] = { o: `6.6667 ${YV[i]}`, s: nut[i] };
    bp[`l${i}y`] = { o, op: op.yen };
    bp[`l${i}`] = { ...khung(dur, o, undefined, (t) => ({ tx: D(t), d: (1 - (DAI + L(t)) / TONG) / 1.01 })), op: op.dong };
  }
  const dong = (c) => [0, 1].map((i) => net(`l${i}y`, `M14 ${YD[i]}H20.3333`, c) + net(`l${i}`, `M14 ${YD[i]}H${X0 + HET}v-4v8`, c, AN)).join("");
  const n = (x) => +x.toFixed(2), tron = (i, r) => `M${n(6.6667 - r)} ${YV[i]}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
  const nen = [0, 1].map((i) => mang(`v${i}`, tron(i, R), 2, 'opacity=".3"')).join(""), vong = [0, 1].map((i) => lopDang(V[i], ([q]) => tron(i, R + q), "net")).join(""), dia = [0, 1].map((i) => mang(`v${i}`, tron(i, 4))).join("");
  return { spec: spec(dur, bp, { tron: true }), ve: { outline: dong(2) + vong, "outline-duo": nen + dong(1) + vong, fill: dong(2) + dia, "fill-duo": mo(0.4, dong(2)) + dia } };
};
export default {
  y: "Hai nút của chiếc đài cơ: nút trên bật phồng lên bắn dòng của nó dài ra, nút dưới bị ấn thụt và dòng dưới rút ngắn, rồi cạch một cái hai nút đổi vai, sau đó cả hai nhả về bằng nhau",
  ...nutDai(900, {
    nut: ["90S .93, 205O 1.12, 275L 1.12, 410G .8, 510L .8, 700S 1.05, 830S 1", "90L 1, 200O .9, 290L .9, 425O 1.22, 520L 1.22, 710S .96, 840S 1"],
    dai: ["90S -.7, 110L -.7, 235O .9, 280L .9, 410G -3.8, 510L -3.8, 710S .4, 840S 0", "90L 0, 210O -1.8, 310L -1.8, 460O 1.3, 530L 1.3, 730S -.4, 850S 0"],
    day: ["110L 0, 215O .2, 280L .2, 410G -.5, 510L -.5, 710S 0", "90L 0, 210O -.3, 310L -.3, 440O .2, 530L .2, 730S 0"],
  }),
};
