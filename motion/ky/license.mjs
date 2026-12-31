import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const TO = "M17.6667 2.3333H6.3333C4.86 2.3333 3.6667 3.5267 3.6667 5V19C3.6667 20.4733 4.86 21.6667 6.3333 21.6667H17.6667C19.14 21.6667 20.3333 20.4733 20.3333 19V5C20.3333 3.5267 19.14 2.3333 17.6667 2.3333Z";
const TOT = "M6.3333 1.3333C4.3077 1.3333 2.6667 2.9744 2.6667 5V19C2.6667 21.0256 4.3077 22.6667 6.3333 22.6667H17.6667C19.6923 22.6667 21.3333 21.0256 21.3333 19V5C21.3333 2.9744 19.6923 1.3333 17.6667 1.3333H6.3333Z";
const tron = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, DAU = tron(15.3333, 16.6667, 2), DAUD = tron(15, 16.3333, 2.3333);
const D = [["d1", "M7.6667 7H16.3333"], ["d2", "M7.6667 11H12.3333"]], chu = (f) => D.map(([p, d]) => f(p, d)).join("");
/** Một dòng ký: rút êm tới co trong [0, rut], chờ tới chay rồi chạy vụt ra trong lau, quá đà to lần rồi về. */
export const dongKy = (y, { co, rut, chay, lau, to }) => ({ o: `7.6667 ${y}`, up: "to", d: `${rut}S ${co}, ${chay}L ${co}, ${chay + lau}O 0`, sx: `${chay}L 1, ${chay + lau}O ${to}, ${chay + lau + 25}L ${to}, ${chay + lau + 150}G 1` });
export default {
  y: "Hai dòng ký thụt vào lề rồi lần lượt chạy vụt ra, con dấu nhấc khỏi góc giấy rồi đóng phập xuống, tờ giấy bị đóng trúng góc giật xoay một cái rồi thẳng lại",
  spec: spec(900, {
    to: { o: "12 12", r: "180L 0, 370S -3, 455L -3, 540O 7, 575L 7, 720G -1.5, 850G 0", ty: "455L 0, 540O .5, 575L .5, 720G 0", s: "455L 1, 530O .95, 565L .95, 700G 1.01, 840G 1" },
    d1: dongKy(7, { co: 0.6, rut: 130, chay: 140, lau: 130, to: 1.08 }), d2: dongKy(11, { co: 0.42, rut: 150, chay: 235, lau: 120, to: 1.05 }),
    dau: { o: "15.3333 16.6667", up: "to", ty: "130S .5, 170L .5, 350O -2.4, 385L -2.4, 460F 0", tx: "170L 0, 350O 1.1, 385L 1.1, 460F 0", s: "130S .9, 170L .9, 350O 1.08, 385L 1.08, 460F 1, 510O .9, 560L .9, 680G 1.12, 820G 1" },
  }, { tron: true }),
  ve: {
    outline: chu((p, d) => net(p, d, 2)) + net("to", TO) + mang("dau", DAU, 2),
    "outline-duo": mang("to", TO, 2, 'opacity=".3"') + chu((p, d) => net(p, d)) + net("to", TO) + mang("dau", DAU),
    fill: khoet(chu((p, d) => netDen(p, d)) + den("dau", DAU), mang("to", TOT)),
    "fill-duo": mang("to", TOT, 2, 'opacity=".4"') + chu((p, d) => net(p, d)) + mang("dau", DAUD),
  },
};
