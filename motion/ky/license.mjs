import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const TO = "M17.6667 2.3333H6.3333C4.86 2.3333 3.6667 3.5267 3.6667 5V19C3.6667 20.4733 4.86 21.6667 6.3333 21.6667H17.6667C19.14 21.6667 20.3333 20.4733 20.3333 19V5C20.3333 3.5267 19.14 2.3333 17.6667 2.3333Z";
const TOT = "M6.3333 1.3333C4.3077 1.3333 2.6667 2.9744 2.6667 5V19C2.6667 21.0256 4.3077 22.6667 6.3333 22.6667H17.6667C19.6923 22.6667 21.3333 21.0256 21.3333 19V5C21.3333 2.9744 19.6923 1.3333 17.6667 1.3333H6.3333Z";
const tron = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, DAU = tron(15.3333, 16.6667, 2), DAUD = tron(15, 16.3333, 2.3333);
const D = [["d1", "M7.6667 7H16.3333"], ["d2", "M7.6667 11H12.3333"]], chu = (f) => D.map(([p, d]) => f(p, d)).join("");
/** Một dòng ký: rút êm tới co trong [0, rut], chờ tới chay rồi chạy vụt ra trong lau, quá đà to lần rồi về. */
export const dongKy = (y, { co, rut, chay, lau, to }) => ({ o: `7.6667 ${y}`, up: "to", d: `${rut}S ${co}, ${chay}L ${co}, ${chay + lau}O 0`, sx: `${chay}L 1, ${chay + lau}O ${to}, ${chay + lau + 25}L ${to}, ${chay + lau + 150}G 1` });
export default {
  y: "Con dấu nhún xuống rồi nhấc bổng lên cao trên trang giấy, dòng ngắn nép lại nhường chỗ, khựng một nhịp rồi dập thẳng xuống góc bẹp dí, tờ giấy đang đứng yên bị cú dập giật nghiêng hẳn đi rồi bật trả về",
  spec: spec(900, {
    to: { o: "7 5", r: "525L 0, 605O 8, 635L 8, 765G -1.6, 870G 0", tx: "525L 0, 605O 1.1, 635L 1.1, 765G -.1, 870G 0", ty: "525L 0, 605O -.35, 635L -.35, 765G 0" },
    d1: { o: "7.6667 7", up: "to" }, d2: { o: "7.6667 11", up: "to", d: "100L 0, 205S .4, 540L .4, 680O 0" },
    dau: { o: "15.3333 16.6667", up: "to", ty: "110S .6, 140L .6, 320O -4.7, 420L -4.7, 495F 0", tx: "140L 0, 320O .3, 420L .3, 495F 0", s: "110S .88, 140L .88, 320O 1.15, 420L 1.15, 495F 1", sx: "490L 1, 525O 1.22, 575L 1.22, 720G .97, 820G 1", sy: "490L 1, 525O .76, 575L .76, 720G 1.05, 820G 1" },
  }, { tron: true }),
  ve: {
    outline: chu((p, d) => net(p, d, 2)) + net("to", TO) + mang("dau", DAU, 2),
    "outline-duo": mang("to", TO, 2, 'opacity=".3"') + chu((p, d) => net(p, d)) + net("to", TO) + mang("dau", DAU),
    fill: khoet(chu((p, d) => netDen(p, d)) + den("dau", DAU), mang("to", TOT)),
    "fill-duo": mang("to", TOT, 2, 'opacity=".4"') + chu((p, d) => net(p, d)) + mang("dau", DAUD),
  },
};
