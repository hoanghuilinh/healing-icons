import { spec } from "./_dung.mjs";
import { veHaiTo } from "./files.mjs";
/** Một dòng chữ: rút êm tới co trong [0, rut], giữ, rồi văng ra hết trong [chay, chay + lau], quá đà to lần. */
export const dongVang = (x, y, { co, rut, chay, lau, to, day = 0 }) => ({ o: `${x} ${y}`, up: "truoc", d: `${rut}S ${co}, ${chay}L ${co}, ${chay + lau}O 0`, sx: `${chay}L 1, ${chay + lau}O ${to}, ${chay + lau + 30}L ${to}, ${chay + lau + 160}G 1`, tx: `${chay}L 0, ${chay + lau}O ${day}, ${chay + lau + 30}L ${day}, ${chay + lau + 160}G 0` });
export default {
  y: "Tờ trước nhấc bổng mép dưới lên quanh góc ghim trên trái làm lộ tờ sau, các dòng chữ thụt vào lề, rồi giấy sập xuống và quán tính văng từng dòng chữ chạy ra lần lượt từ trên xuống",
  spec: spec(900, {
    truoc: { o: "9 7.6667", r: "110O 2, 340O -11, 385L -11, 520F 1.5, 590O 3, 740G -.6, 850G 0", ty: "110O .3, 340O -.4, 385L -.4, 520F 0", tx: "110O -.2, 340O 0" },
    sau: { o: "9 17.6667", tx: "110L 0, 340O -.4, 505L -.4, 590O .5, 760G 0", ty: "505L 0, 590O .7, 760G 0", r: "110L 0, 340O 1.5, 505L 1.5, 590O -2, 760G 0" },
    d1: dongVang(10.6667, 11, { co: 0.5, rut: 180, chay: 400, lau: 140, to: 1.12, day: 0.1 }),
    d2: dongVang(10.6667, 14.3333, { co: 0.52, rut: 190, chay: 455, lau: 150, to: 1.1 }),
    d3: dongVang(10.6667, 17.6667, { co: 0.52, rut: 200, chay: 515, lau: 160, to: 1.1 }),
  }, { tron: true }),
  ve: veHaiTo([["d2", "M10.6667 14.3333H16.3333"], ["d3", "M10.6667 17.6667H16.3333"], ["d1", "M10.6667 11H12"]]),
};
