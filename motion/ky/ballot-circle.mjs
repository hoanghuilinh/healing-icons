import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { yenDong } from "./chats.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Hai nút đài cơ: nút này bật lên thì nút kia bị ấn thụt, dòng của nút nào dài ngắn theo nút ấy =====
// Dòng là một nét dài vẽ bao nhiêu dài bấy nhiêu; đoạn đứng ở cuối đường không bao giờ vẽ tới, chỉ để nới khung bao cho mép nét mịn.
const YV = [6.6667, 17.3333], YD = [7, 17], X0 = 14, DAI = 6.3333, HET = 14, TONG = HET + 12;
/** nut: [trên, dưới] mốc cỡ nút; dai: mốc dòng dài thêm (đơn vị); day: mốc cả dòng bị đẩy ngang. */
export const nutDai = (dur, { nut, dai, day }) => {
  const op = yenDong(dur), bp = {};
  for (const i of [0, 1]) {
    const L = doc("tx", dai[i], dur), D = doc("tx", day[i], dur), o = `${X0} ${YD[i]}`;
    bp[`v${i}`] = { o: `6.6667 ${YV[i]}`, s: nut[i] };
    bp[`l${i}y`] = { o, op: op.yen };
    bp[`l${i}`] = { ...khung(dur, o, undefined, (t) => ({ tx: D(t), d: (1 - (DAI + L(t)) / TONG) / 1.01 })), op: op.dong };
  }
  const dong = (c) => [0, 1].map((i) => net(`l${i}y`, `M14 ${YD[i]}H20.3333`, c) + net(`l${i}`, `M14 ${YD[i]}H${X0 + HET}v-4v8`, c, AN)).join("");
  const tron = (i, r) => `M${6.6667 - r} ${YV[i]}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const nen = [0, 1].map((i) => mang(`v${i}`, tron(i, 3.3333), 2, 'opacity=".3"')).join(""), vong = [0, 1].map((i) => net(`v${i}`, tron(i, 3.3333))).join(""), dia = [0, 1].map((i) => mang(`v${i}`, tron(i, 4))).join("");
  return { spec: spec(dur, bp, { tron: true }), ve: { outline: dong(2) + vong, "outline-duo": nen + dong(1) + vong, fill: dong(2) + dia, "fill-duo": mo(0.4, dong(2)) + dia } };
};
export default {
  y: "Hai nút của chiếc đài cơ: nút trên bật phồng lên bắn dòng của nó dài ra, nút dưới bị ấn thụt và dòng dưới rút ngắn, rồi cạch một cái hai nút đổi vai, sau đó cả hai nhả về bằng nhau",
  ...nutDai(900, {
    nut: ["95S .91, 225O 1.2, 320L 1.2, 455G .82, 540L .82, 700S 1.05, 830S 1", "95L 1, 215O .84, 325L .84, 460O 1.2, 545L 1.2, 720S .96, 840S 1"],
    dai: ["95S -.9, 125L -.9, 265O 1.3, 325L 1.3, 455G -3.4, 540L -3.4, 710S .4, 840S 0", "95L 0, 225O -3.4, 355L -3.4, 500O 1.3, 555L 1.3, 730S -.4, 850S 0"],
    day: ["120L 0, 240O .2, 325L .2, 455G -.5, 540L -.5, 710S 0", "95L 0, 225O -.5, 355L -.5, 480O .2, 555L .2, 730S 0"],
  }),
};
