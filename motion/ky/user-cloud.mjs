import { spec, net, mang, den } from "./_dung.mjs";
import { nguoi } from "./user-alert.mjs";
const MAY = "M19.3333 15.6667C17.6396 15.6667 16.2281 16.8213 15.8071 18.3819C15.654 18.3503 15.4956 18.3333 15.3333 18.3333C14.0447 18.3333 13 19.378 13 20.6667C13 21.9553 14.0447 23 15.3333 23H19.3333C21.3584 23 23 21.3583 23 19.3333C23 17.3084 21.3584 15.6667 19.3333 15.6667Z", MAYT = "M15.1295 17.3395C15.8735 15.7661 17.4653 14.6667 19.3333 14.6667C21.9107 14.6667 24 16.7561 24 19.3333C24 21.9105 21.9107 24 19.3333 24H15.3333C13.4924 24 12 22.5076 12 20.6667C12 18.8941 13.3835 17.4448 15.1295 17.3395Z";
const DUR = 900, T = 262;
export default {
  y: "Mây bẹp xuống nghiêng một bên, phồng sang bên kia rồi nổi bổng lên trôi vào người, người đung đưa ngả ra như trên thuyền, đầu trôi theo sau, rồi cả hai đậu lại",
  spec: spec(DUR, {
    // Cùng động tác với mây ở file-cloud, nhưng bên phải người còn trống nên nổi cao hơn (1,5). Đáy và mép phải chạm 24: lúc động giữ lùi vào 0,12 trở lên.
    dau: {
      o: "18 24", k: "150O -4, 175L -4, 420G 5, 610G -3, 780G 0", sx: "150O 1.03, 175L 1.03, 420G .98, 610G 1.02, 780G 1", sy: "150O .87, 175L .87, 420G 1.05, 610G .96, 780G 1",
      tx: "2L -.2, 150O -.8533, 175L -.8533, 420G -.4667, 610G -.8, 780G -.2, 898.6L -.2, 899.3L 0", ty: "2L -.16, 150O -.2667, 175L -.2667, 420G -2, 610G -.3333, 780G -.2, 898.6L -.2, 899.3L 0",
    },
    // Mảng khoét phụ nấp trong khoảng hở, trồi ra lấp góc lõm của mây lúc mây chạm đỉnh vai, để vai không nhọn thành sừng.
    lap: { o: "16.6667 19.0667", up: "dau", tx: "215L 0, 330G -.8, 480L -.8, 620G 0", ty: "215L 0, 330G -1.2, 480L -1.2, 620G 0" },
    than: { o: "12 22.6667", r: `${T}L 0, 425O -7, 455L -7, 660S 1.6, 840S 0`, tx: `${T}L 0, 425O -.9333, 455L -.9333, 660S .1333, 840S 0` },
    vai: { o: "12 22.6667", up: "than" },
    mat: { o: "12 6", up: "than", tx: `${T}L 0, 330O .6667, 505S -1, 715S .3333, 870S 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M14.5043 13.3968C13.7145 13.1432 12.8753 13.0007 12 13.0007C8.5987 13.0007 5.6813 15.0407 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6872C6.6104 20.9896 7.7748 21.2579 9.0777 21.4359", ho: den("dau", MAYT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"') + den("lap", "M16.6667 15.0667a4 4 0 1 0 0 8a4 4 0 1 0 0-8") }, (c, s) => (/fill/.test(s) ? mang("dau", MAYT, c) : (s === "outline" ? "" : mang("dau", MAY, 2, 'opacity=".3"')) + net("dau", MAY, c))),
};
