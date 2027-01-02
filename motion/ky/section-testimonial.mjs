import { spec, net, mang, mo } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { thua } from "./section.mjs";
// Đầu tròn lăn trên tấm ván, cái bệ dưới là chân đỡ. Mọi bộ phận chỉ dời và xoay, vị trí tính từ cùng một cơ cấu nên đầu luôn nằm trên ván, ván luôn tựa lên bệ.
const RAD = Math.PI / 180, tron = (r) => `M${12 - r} 6a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const BE = "M16.3333 17H7.6667C6.9303 17 6.3333 17.597 6.3333 18.3333V19.6667C6.3333 20.403 6.9303 21 7.6667 21H16.3333C17.0697 21 17.6667 20.403 17.6667 19.6667V18.3333C17.6667 17.597 17.0697 17 16.3333 17Z";
const BET = "M16.3333 22H7.6667C6.3803 22 5.3333 20.9531 5.3333 19.6667V18.3333C5.3333 17.047 6.3803 16 7.6667 16H16.3333C17.6197 16 18.6667 17.047 18.6667 18.3333V19.6667C18.6667 20.9531 17.6197 22 16.3333 22Z";
/** lan: đầu lăn dọc ván; cao: tâm đầu cách ván thêm bao nhiêu (nghỉ 7, sát ván là -1,4); nga: ván chúi bao nhiêu độ; be: bệ chạy ngang; nhun: ván và bệ lún xuống; nghieng: bệ ngả. */
export const giuThangBang = (dur, { lan, cao, nga, be, nhun = "0L 0", nghieng = "0L 0" }) => {
  const [q, h, a, b, n] = [lan, cao, nga, be, nhun].map((m, i) => doc("tx", m, dur)), van = (t) => { const g = a(t) * RAD; return [b(t) - b(t) * Math.cos(g), -b(t) * Math.sin(g) + n(t)]; };
  const dau = (t) => { const g = a(t) * RAD, [x, y] = van(t), c = 7 + h(t); return [x + q(t) * Math.cos(g) + c * Math.sin(g), y + q(t) * Math.sin(g) + 7 - c * Math.cos(g)]; }, G = (f) => thua(ghi(f, dur));
  const v = (c) => net("van", "M2.3333 13H21.6667", c);
  return { spec: spec(dur, { dau: { o: "12 6", tx: G((t) => dau(t)[0]), ty: G((t) => dau(t)[1]) }, van: { o: "12 13", tx: G((t) => van(t)[0]), ty: G((t) => van(t)[1]), r: nga }, be: { o: "12 21", tx: be, r: nghieng } }, { tron: true }), ve: {
    outline: net("dau", tron(3)) + v(2) + net("be", BE), "outline-duo": mo(0.3, mang("dau", tron(3), 2), mang("be", BE, 2)) + net("dau", tron(3)) + v(1) + net("be", BE),
    fill: mang("dau", tron(4)) + v(2) + mang("be", BET), "fill-duo": mang("dau", tron(4)) + mo(0.4, v(2)) + mang("be", BET),
  } };
};
export default {
  y: "Xiếc thăng bằng: cái đầu tròn nhích sang trái rồi lăn tuột sang phải, tấm ván chúi theo sắp đổ, cái bệ vội trượt sang phải đỡ đúng dưới đầu, ván bật ngang hất đầu nẩy lên, rồi cả hai cùng trôi về giữa, ván lắc nhẹ một cái rồi yên",
  ...giuThangBang(950, {
    lan: "120S -1.3, 145L -1.3, 345G 5.7, 460L 5.7, 700S -.5, 860S 0", cao: "145L 0, 330S -1.35, 425L -1.35, 510O .9, 640S -.5, 780S 0",
    nga: "120S -3.5, 145L -3.5, 350G 13.5, 375L 13.5, 480S -4, 640S -2, 760S 1.2, 880S 0", be: "340L 0, 470G 4.3, 520L 4.3, 740S -.4, 870S 0",
  }),
};
