import { spec } from "./_dung.mjs";
import { nhipGoc, veGoc } from "./chevron-down.mjs";
export const HINH = { d: [7, 12], h: 180, L: 11.785, n: 5 };
const DUR = 860;
// Đuôi cá: cả hai cánh cùng vung lên rồi quất xuống, cánh trên (b) đi trước, cánh dưới (a) trễ 60 ms, ngọn luôn rê sau gốc.
// Cánh trên: mb dương là vung lên. Cánh dưới: ma âm là vung lên.
export default {
  y: "Như đuôi cá: cả hai cánh vung lên lấy đà, cánh trên quất xuống trước, cánh dưới quất theo sau, ngọn mềm rê trễ, cú quất đẩy dấu vọt sang trái rồi trôi về",
  spec: spec(DUR, nhipGoc("g", HINH, {
    tien: "175S -1.9, 390G 4.2, 440L 4.2, 660G -.4, 810G 0",
    y: "175S 1.1, 390S -1.1, 620S .3, 790G 0",
    mb: "175S 12, 340S -15, 400L -15, 590G 5, 780G 0",
    ma: "205S -13, 400S 16, 440L 16, 640G -5, 800G 0",
    cb: "90S -7, 175S 0, 255S 20, 370S -5, 500S 5, 660G 0",
    ca: "105S 7, 205S 0, 305S -18, 430S 5, 560S -5, 700G 0",
  }, DUR), { tron: true }),
  ve: veGoc([{ ten: "g", hinh: HINH, to: "M15.3333 21.3333c-.256 0-.512-.0973-.7067-.2933l-8.3333-8.3333c-.3907-.3907-.3907-1.024 0-1.4147L14.6267 2.96c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-7.6267 7.6267 7.6267 7.6267c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933Z" }]),
};
