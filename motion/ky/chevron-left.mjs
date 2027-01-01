import { spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
export const HINH = { d: [7, 12], h: 180, L: 11.785, n: 5 };
const DUR = 860;
// Đuôi cá: cả hai cánh cùng vung lên rồi quất xuống, cánh trên (b) đi trước, cánh dưới (a) trễ 60 ms, ngọn luôn rê sau gốc.
// Cánh trên: mb dương là vung lên. Cánh dưới: ma âm là vung lên.
export default {
  y: "Như đuôi cá: cả hai cánh vung lên lấy đà, cánh trên quất xuống trước, cánh dưới quất theo sau, ngọn mềm rê trễ, cú quất đẩy dấu vọt sang trái rồi trôi về",
  spec: spec(DUR, nhipGoc("g", HINH, {
    tien: "185S -3.2, 405G 5.4, 450L 5.4, 670G -.5, 820G 0",
    y: "185S .6, 400S -.6, 620S .2, 790G 0",
    mb: "175S 7.5, 340S -6.5, 400L -6.5, 590G 3, 780G 0",
    ma: "205S -7.5, 400S 6.5, 440L 6.5, 640G -3, 800G 0",
    cb: "90S -7, 175S 0, 255S 11, 370S -3, 500S 3, 660G 0",
    ca: "105S 7, 205S 0, 305S -11, 430S 3, 560S -3, 700G 0",
  }, DUR), { tron: true }),
  ve: veGoc([{ ten: "g", hinh: HINH, to: "M15.3333 21.3333c-.256 0-.512-.0973-.7067-.2933l-8.3333-8.3333c-.3907-.3907-.3907-1.024 0-1.4147L14.6267 2.96c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-7.6267 7.6267 7.6267 7.6267c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933Z" }]),
};
