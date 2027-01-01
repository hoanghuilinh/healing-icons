import { spec } from "./_dung.mjs";
import { NGHI, ten, tuyen, vach, veBo } from "./arrows-opposite-direction-x.mjs";
// Mũi trên mang cả thân, đuôi thân bám đỉnh mũi dưới. Dùng: thang(dur, { tren, duoi }, { trai, phai }):
//   tren, duoi: { mui, xoe }, mui dương là mũi đi ra ngoài. trai, phai: { mui, duoi } của nửa vạch: mui là đầu trong, duoi là đầu ngoài, dương là đi vào thân.
const A = ten("a", [12, 2.3333], [12, 21.6667], [[8, 6.3333], [16, 6.3333]], { them: 9, xoe: true });
const B = ten("b", [12, 21.6667], [12, 2.3333], [[16, 17.6667], [8, 17.6667]], { them: 9, xoe: true });
const T = vach("t", [12, 12], [3, 12], 9), P = vach("p", [16, 12], [21, 12], 9);
export const thang = (dur, { tren, duoi }, { trai, phai }) => {
  const { bt: _, ...mui } = B.di(dur, { ...duoi, duoi: "0L 0" });
  return spec(dur, { ...NGHI(dur), ...A.di(dur, { ...tren, duoi: tuyen(duoi.mui, -1) }), ...mui, ...T.di(dur, trai), ...P.di(dur, phai) }, { tron: true });
};
// Đoạn giấu (9 đơn vị sau đuôi) bẻ dọc ở cuối, tổng dài không đổi: nới khung bao của nét ngang, thiếu nó thì nét xoay bị Chromium cắt mép thành răng cưa.
const nua = (V, d, to) => ({ phu: true, net: d, dong: (c) => V.net(c).replace(/L(-?[\d.]+) 12"/, (_, x) => `L${+x < 0 ? 1.5 : 22.5} 12V9.75V14.25V13.5"`), to });
export default {
  y: "Tên hai đầu thụp lại như cái kích bị ép, hai nửa vạch ôm sát lấy thân, rồi thân bật rướn dài hết cỡ hích hai nửa vạch bật ra hai bên như cửa thang máy, vạch khép sập lại",
  spec: thang(880, {
    tren: { mui: "170S -2.7, 205L -2.7, 375G 1.1, 440L 1.1, 600G -.5, 750G .1, 850G 0", xoe: "170S 7, 205L 7, 375G -8, 440L -8, 600G 4, 750G 0" },
    duoi: { mui: "180S -2.7, 240L -2.7, 410G 1.1, 460L 1.1, 615G -.5, 760G .1, 850G 0", xoe: "180S 7, 240L 7, 410G -8, 460L -8, 615G 4, 760G 0" },
  }, {
    trai: { mui: "180S -.3, 265L -.3, 420G -4.6, 475L -4.6, 630G -.3, 850G 0", duoi: "180S 1.3, 265L 1.3, 420G -1.3, 475L -1.3, 630G .6, 750G -.1, 850G 0" },
    phai: { mui: "180S 1.1, 265L 1.1, 420G -2.8, 475L -2.8, 630G .8, 750G -.15, 850G 0", duoi: "180S 1.3, 265L 1.3, 420G -1.3, 475L -1.3, 630G .6, 750G -.1, 850G 0" },
  }),
  ve: veBo([
    nua(T, "M3 12H12", "M12 13H3c-.552 0-1-.448-1-1s.448-1 1-1h9c.552 0 1 .448 1 1s-.448 1-1 1Z"),
    nua(P, "M16 12H21", "M21 13h-5c-.552 0-1-.448-1-1s.448-1 1-1h5c.552 0 1 .448 1 1s-.448 1-1 1Z"),
    { net: "M8 6.3333 12 2.3333 16 6.3333M8 17.6667 12 21.6667 16 17.6667M12 2.3333V21.6667", dong: (c) => A.net(c) + B.net(c).replace(/^<path[^>]*>/, ""), to: "M15.2933 7.04c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-4-4c-.3907-.3907-1.024-.3907-1.4147 0l-4 4c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0l2.2933-2.2933V19.252l-2.2933-2.2933c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l4 4c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4-4c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-2.2933 2.2933V4.748l2.2933 2.2933Z" },
  ]),
};
