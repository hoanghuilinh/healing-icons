import { spec, net, mang } from "./_dung.mjs";
// ===== Ống nghe dùng chung cho họ phone-* có dấu ở góc trên phải (phone-dots, phone-plus nhập từ đây) =====
const NGHE = "M5.83181 12.1683C7.98741 14.3238 10.8263 15.7957 14.0055 16.2408C14.4976 16.3097 14.9585 15.9785 15.0832 15.4975L15.7127 13.0707C15.8355 12.5972 15.5977 12.1043 15.1506 11.9057L12.2815 10.6314C11.8602 10.4443 11.3656 10.5694 11.084 10.9343L10.205 12.0731C9.32141 11.554 8.51161 10.9262 7.79281 10.2073C7.07381 9.48851 6.44601 8.67871 5.92701 7.79511L7.06581 6.91611C7.43071 6.63441 7.55581 6.1399 7.36871 5.7186L6.09441 2.84951C5.89581 2.40241 5.4029 2.1646 4.9294 2.2874L2.50261 2.9169C2.02171 3.0417 1.69041 3.5025 1.75931 3.9946C2.20441 7.1737 3.67621 10.0127 5.83181 12.1683Z";
const KHOI = "m15.346 11.754-2.926-1.299a1.72 1.72 0 0 0-2.04.494l-1.235 1.19a11.3 11.3 0 0 1-3.277-3.28l1.204-1.23a1.72 1.72 0 0 0 .497-2.04L6.27 2.66a1.716 1.716 0 0 0-2.004-.967l-1.975.514a1.725 1.725 0 0 0-1.273 1.907c.934 6.65 6.23 11.945 12.88 12.88q.12.015.236.015a1.73 1.73 0 0 0 1.67-1.29l.509-1.964a1.715 1.715 0 0 0-.966-2.002";
/** Bốn style: ống nghe cộng dấu. phu(c) là dấu, màu c. */
export const veNghe = (phu) => ({
  outline: net("nghe", NGHE) + phu(2),
  "outline-duo": mang("nghe", NGHE, 2, 'opacity=".3"') + net("nghe", NGHE) + phu(1),
  fill: mang("nghe", KHOI) + phu(2),
  "fill-duo": mang("nghe", KHOI, 2, 'opacity=".4"') + phu(1),
});
/** Ống nghe bị dấu hích: đầu nghe trên trái bật ra xa dấu, lắc một cái quanh đầu nói, quá một chút rồi yên. Gốc xoay ngay trên đầu nói nên đầu nghe vẫn cách mép trái.
 * t: lúc bắt đầu động (45 đến 60 ms sau khi dấu bung); goc: độ bật. */
export const hichNghe = (t, goc = 9) => ({ o: "13 9.5", r: `${t}L 0, ${t + 150}S ${-goc}, ${t + 185}G ${-goc}, ${t + 345}G 1.5, ${t + 465}G 0` });

// ===== Dấu tích =====
// Tách ở khuỷu như check.mjs: nét ngắn đi theo cả dấu, nét dài là đuôi vung.
const NGAN = "M10.994 5L12.603 6.5", DAI = "M12.603 6.5L16 2";
export default {
  y: "Dấu tích nhấc lên rút đuôi, ấn khuỷu xuống rồi quất đuôi vọt lên, hích đầu ống nghe bật ra lắc một cái quanh đầu nói rồi nằm yên",
  spec: spec(840, {
    dau: { o: "12.603 6.5", tx: "140O .2, 225F -.1, 390O -.35, 440L -.35, 600G 0", ty: "140O -1, 225F .85, 390O .3, 440L .3, 600G -.08, 740G 0", r: "140O -8, 225F 3, 390O 7, 440L 7, 600G -1.5, 740G 0", s: "140O .94, 225L .97, 390O 1.15, 440L 1.15, 600G .98, 740G 1" },
    dai: { o: "12.603 6.5", up: "dau", d: "140O .24, 215L .24, 370O 0", r: "140O 6, 215L 8, 380O -7, 580G 1.5, 720G 0" },
    nghe: hichNghe(270),
  }, { tron: true }),
  ve: veNghe((c) => net("dau", NGAN, c) + net("dai", DAI, c)),
};
