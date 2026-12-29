import { spec, net, mang, den } from "./_dung.mjs";
import { nguoi } from "./user-alert.mjs";
const MAY = "M14.5 11.75C13.2297 11.75 12.1711 12.616 11.8553 13.7864C11.7405 13.7627 11.6217 13.75 11.5 13.75C10.5335 13.75 9.75 14.5335 9.75 15.5C9.75 16.4665 10.5335 17.25 11.5 17.25H14.5C16.0188 17.25 17.25 16.0187 17.25 14.5C17.25 12.9813 16.0188 11.75 14.5 11.75Z", MAYT = "M11.3471 13.0046C11.9051 11.8246 13.099 11 14.5 11C16.433 11 18 12.5671 18 14.5C18 16.4329 16.433 18 14.5 18H11.5C10.1193 18 9 16.8807 9 15.5C9 14.1706 10.0376 13.0836 11.3471 13.0046Z";
const DUR = 900, T = 262;
export default {
  y: "Mây bẹp xuống nghiêng một bên, phồng sang bên kia rồi nổi bổng lên trôi vào người, người đung đưa ngả ra như trên thuyền, đầu trôi theo sau, rồi cả hai đậu lại",
  spec: spec(DUR, {
    // Cùng động tác với mây ở file-cloud, nhưng bên phải người còn trống nên nổi cao hơn (1,5). Đáy và mép phải chạm 18: lúc động giữ lùi vào 0,12 trở lên.
    dau: {
      o: "13.5 18", k: "150O -4, 175L -4, 420G 5, 610G -3, 780G 0", sx: "150O 1.03, 175L 1.03, 420G .98, 610G 1.02, 780G 1", sy: "150O .87, 175L .87, 420G 1.05, 610G .96, 780G 1",
      tx: "2L -.15, 150O -.64, 175L -.64, 420G -.35, 610G -.6, 780G -.15, 898.6L -.15, 899.3L 0", ty: "2L -.12, 150O -.2, 175L -.2, 420G -1.5, 610G -.25, 780G -.15, 898.6L -.15, 899.3L 0",
    },
    // Mảng khoét phụ nấp trong khoảng hở, trồi ra lấp góc lõm của mây lúc mây chạm đỉnh vai, để vai không nhọn thành sừng.
    lap: { o: "12.5 14.3", up: "dau", tx: "215L 0, 330G -.6, 480L -.6, 620G 0", ty: "215L 0, 330G -.9, 480L -.9, 620G 0" },
    than: { o: "9 17", r: `${T}L 0, 425O -7, 455L -7, 660S 1.6, 840S 0`, tx: `${T}L 0, 425O -.7, 455L -.7, 660S .1, 840S 0` },
    vai: { o: "9 17", up: "than" },
    mat: { o: "9 4.5", up: "than", tx: `${T}L 0, 330O .5, 505S -.75, 715S .25, 870S 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M10.8782 10.0476C10.2859 9.8574 9.65649 9.7505 8.99999 9.7505C6.44899 9.7505 4.26099 11.2805 3.29099 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5154C4.95779 15.7422 5.83108 15.9434 6.80828 16.0769", ho: den("dau", MAYT, 'stroke="#000" stroke-width="3" stroke-linejoin="round"') + den("lap", "M12.5 11.3a3 3 0 1 0 0 6a3 3 0 1 0 0-6") }, (c, s) => (/fill/.test(s) ? mang("dau", MAYT, c) : (s === "outline" ? "" : mang("dau", MAY, 2, 'opacity=".3"')) + net("dau", MAY, c))),
};
