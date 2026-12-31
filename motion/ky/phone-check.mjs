import { spec, net, mang } from "./_dung.mjs";
// ===== Ống nghe dùng chung cho họ phone-* có dấu ở góc trên phải (phone-dots, phone-plus nhập từ đây) =====
const NGHE = "M7.7757 16.2244C10.6499 19.0984 14.4351 21.0609 18.674 21.6544C19.3301 21.7463 19.9447 21.3047 20.1109 20.6633L20.9503 17.4276C21.114 16.7963 20.7969 16.1391 20.2008 15.8743L16.3753 14.1752C15.8136 13.9257 15.1541 14.0925 14.7787 14.5791L13.6067 16.0975C12.4285 15.4053 11.3488 14.5683 10.3904 13.6097C9.4317 12.6513 8.5947 11.5716 7.9027 10.3935L9.4211 9.2215C9.9076 8.8459 10.0744 8.1865 9.8249 7.6248L8.1259 3.7993C7.8611 3.2032 7.2039 2.8861 6.5725 3.0499L3.3368 3.8892C2.6956 4.0556 2.2539 4.67 2.3457 5.3261C2.9392 9.5649 4.9016 13.3503 7.7757 16.2244Z";
const KHOI = "m20.4613 15.672-3.9013-1.732a2.2933 2.2933 0 0 0-2.72.6587l-1.6467 1.5867a15.0667 15.0667 0 0 1-4.3693-4.3733l1.6053-1.64a2.2933 2.2933 0 0 0 .6627-2.72L8.36 3.5467a2.288 2.288 0 0 0-2.672-1.2893l-2.6333.6853a2.3 2.3 0 0 0-1.6973 2.5427c1.2453 8.8667 8.3067 15.9267 17.1733 17.1733q.16.02.3147.02a2.3067 2.3067 0 0 0 2.2267-1.72l.6787-2.6187a2.2867 2.2867 0 0 0-1.288-2.6693";
/** Bốn style: ống nghe cộng dấu. phu(c) là dấu, màu c. */
export const veNghe = (phu) => ({
  outline: net("nghe", NGHE) + phu(2),
  "outline-duo": mang("nghe", NGHE, 2, 'opacity=".3"') + net("nghe", NGHE) + phu(1),
  fill: mang("nghe", KHOI) + phu(2),
  "fill-duo": mang("nghe", KHOI, 2, 'opacity=".4"') + phu(1),
});
/** Ống nghe bị dấu hích: đầu nghe trên trái bật ra xa dấu, lắc một cái quanh đầu nói, quá một chút rồi yên. Gốc xoay ngay trên đầu nói nên đầu nghe vẫn cách mép trái.
 * t: lúc bắt đầu động (45 đến 60 ms sau khi dấu bung); goc: độ bật. */
export const hichNghe = (t, goc = 9) => ({ o: "17.3333 12.6667", r: `${t}L 0, ${t + 150}S ${-goc}, ${t + 185}G ${-goc}, ${t + 345}G 1.5, ${t + 465}G 0` });

// ===== Dấu tích =====
// Tách ở khuỷu như check.mjs: nét ngắn đi theo cả dấu, nét dài là đuôi vung.
const NGAN = "M14.6587 6.6667L16.804 8.6667", DAI = "M16.804 8.6667L21.3333 2.6667";
export default {
  y: "Dấu tích nhấc lên rút đuôi, ấn khuỷu xuống rồi quất đuôi vọt lên, hích đầu ống nghe bật ra lắc một cái quanh đầu nói rồi nằm yên",
  spec: spec(840, {
    dau: { o: "16.804 8.6667", tx: "140O .2667, 225F -.1333, 390O -.4667, 440L -.4667, 600G 0", ty: "140O -1.3333, 225F 1.1333, 390O .4, 440L .4, 600G -.1067, 740G 0", r: "140O -8, 225F 3, 390O 7, 440L 7, 600G -1.5, 740G 0", s: "140O .94, 225L .97, 390O 1.15, 440L 1.15, 600G .98, 740G 1" },
    dai: { o: "16.804 8.6667", up: "dau", d: "140O .24, 215L .24, 370O 0", r: "140O 6, 215L 8, 380O -7, 580G 1.5, 720G 0" },
    nghe: hichNghe(270),
  }, { tron: true }),
  ve: veNghe((c) => net("dau", NGAN, c) + net("dai", DAI, c)),
};
