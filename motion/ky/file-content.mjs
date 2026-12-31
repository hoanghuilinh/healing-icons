import { spec, net } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M3.6667 19V5c0-1.4733 1.1933-2.6667 2.6667-2.6667h7.448c.3533 0 .6933.14.9427.3907l5.2187 5.2187c.2507.2507.3907.5893.3907.9427v10.1147c0 1.4733-1.1933 2.6667-2.6667 2.6667H6.3333c-1.4733 0-2.6667-1.1933-2.6667-2.6667Z";
const DONG = [["d1", "M7.6667 9H10.3333"], ["d2", "M7.6667 13H16.3333"], ["d3", "M7.6667 17H16.3333"]], chu = (f) => DONG.map(([p, d]) => f(p, d)).join("");
/** Một dòng chữ: rút êm tới co trong [0, rut], chờ tới `chay` rồi chạy vụt ra hết trong `lau`, quá đà to lần, giữ, về. */
export const dongChay = (y, { co, rut, chay, lau, to, giu = 40 }) => ({ o: `7.6667 ${y}`, up: "than", d: `${rut}S ${co}, ${chay}L ${co}, ${chay + lau}O 0`, sx: `${chay}L 1, ${chay + lau}O ${to}, ${chay + lau + giu}L ${to}, ${chay + lau + giu + 140}G 1` });
export default {
  y: "Ba dòng chữ thụt vào lề, tờ giấy nhún rồi lần lượt mỗi dòng chạy vụt ra là giấy khuỵu một nhịp, nhịp sau sâu hơn nhịp trước, góc giấy gập nẩy theo, chữ đủ thì giấy vươn thẳng lại",
  spec: spec(940, {
    than: { o: "12 22.6667", sy: "150O 1.03, 180L 1.03, 240O .94, 315S 1.015, 380O .925, 460S 1.015, 540O .87, 690G 1.025, 830G 1", sx: "180L 1, 240O 1.025, 315S 1, 380O 1.03, 460S 1, 540O 1.055, 690G .99, 830G 1" },
    ...gap(940, "185L 1, 265O .76, 340S 1.04, 410O .72, 490S 1.04, 575O .5, 725G 1.08, 850G 1"),
    d1: dongChay(9, { co: 0.6, rut: 140, chay: 170, lau: 130, to: 1.22 }),
    d2: dongChay(13, { co: 0.62, rut: 150, chay: 310, lau: 150, to: 1.06 }),
    d3: dongChay(17, { co: 0.64, rut: 160, chay: 455, lau: 160, to: 1.06 }),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + chu((p, d) => net(p, d, 2)),
    "outline-duo": nenDuo() + netGoc(1) + net("than", VIEN) + chu((p, d) => net(p, d)),
    fill: trangTo(chu((p, d) => netDen(p, d))),
    "fill-duo": trangDuo() + chu((p, d) => net(p, d)),
  },
};
