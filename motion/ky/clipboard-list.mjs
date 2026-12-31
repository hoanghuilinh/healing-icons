import { spec, net } from "./_dung.mjs";
import { BANG, KEP, nen, bangTo, bangDuo } from "./clipboard-user.mjs";
import { netDen } from "./file.mjs";
const HANG = [["g1", "M8.3333 11.6667H11.6667"], ["c1", "M15 11.6667H15.6667"], ["g2", "M8.3333 15.6667H11.6667"], ["c2", "M15 15.6667H15.6667"]];
const hang = (c) => HANG.map(([n, d]) => net(n, d, c)).join("");
/** Một hàng của danh sách: gạch thụt ngắn, chấm dồn vào trái, rồi lúc t gạch vụt ra hất chấm văng sang phải. xa: chấm văng quá chỗ bao nhiêu; cao: chấm nẩy cao bao nhiêu. */
export const hangTich = (n, y, dau, t, xa, cao) => ({
  [`g${n}`]: { o: `8.3333 ${y}`, up: "bang", d: `${dau}S .6, ${t}L .6, ${t + 130}O 0`, sx: `${t}L 1, ${t + 130}O 1.15, ${t + 280}G 1` },
  [`c${n}`]: { o: `15.3333 ${y}`, up: "bang", tx: `${dau}S -2.45, ${t}L -2.45, ${t + 145}O ${xa}, ${t + 185}L ${xa}, ${t + 330}G 0`, ty: `${t}L 0, ${t + 80}O ${-cao}, ${t + 170}F 0`, s: `${dau}S .85, ${t}L .85, ${t + 120}O 1.1, ${t + 330}G 1` },
});
/** Kẹp ngả ngược chiều bảng; r: góc; mo: [bắt đầu, hé hẳn, bắt đầu khép, khép hẳn] của khe quanh kẹp ở Fill. */
export const kepLac = (r, [a, b, c, d], ty = "0L 0") => ({ kep: { o: "12 3.6667", up: "bang", r, ty }, ho: { o: "12 3.6667", up: "bang", r, ty, sx: `${a}L 1, ${b}O 1.57, ${c}L 1.57, ${d}F 1`, sy: `${a}L 1, ${b}O 2.05, ${c}L 2.05, ${d}F 1` } });
export default {
  y: "Hai hàng danh sách thụt vào, rồi từng hàng được tích: gạch vụt ra hất chấm nẩy sang phải, hàng trên đẩy bảng ngả sang phải, hàng dưới hất chân bảng làm bảng lắc ngược lại, kẹp lắc theo",
  spec: spec(960, {
    bang: { o: "12 12.6667", r: "140O -3, 215L -3, 350O 7.5, 480S -1, 520L -1, 625O -7, 780G 1.6, 890G 0", tx: "140O -.5, 215L -.5, 350O 1.1, 480S 0, 520L 0, 625O 1.1, 780G -.2, 890G 0" },
    ...hangTich(1, 11.6667, 140, 165, 0.9, 0.9), ...hangTich(2, 15.6667, 170, 440, 0.9, 0.7),
    ...kepLac("230L 0, 370O -7, 500S 2, 535L 2, 650O 7, 800G -1.5, 890G 0", [225, 290, 780, 880]),
  }, { tron: true }),
  ve: {
    outline: net("bang", BANG) + net("kep", KEP, 2) + hang(2),
    "outline-duo": nen() + net("bang", BANG) + net("kep", KEP) + hang(1),
    fill: bangTo(HANG.map(([n, d]) => netDen(n, d)).join("")),
    "fill-duo": bangDuo("", hang(1)),
  },
};
