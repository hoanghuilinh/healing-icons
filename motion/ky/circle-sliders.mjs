import { spec, net, AN } from "./_dung.mjs";
import { CHAY, tuyen, vach } from "./arrows-opposite-direction-x.mjs";
import { nhipVong, veVong } from "./circle-arrow-down.mjs";
import { k60 } from "./repeat-2.mjs";
// Mỗi cần gạt: nửa thanh dính núm dài ngắn theo núm, nửa thanh bên kia bị núm đẩy ngắn lại, khe giữa hai bên giữ nguyên.
const A1 = vach("a", [9.6667, 9], [7, 9], 4.2), A2 = vach("b", [13, 9], [17, 9], 1.5), B1 = vach("c", [14.3333, 15], [17, 15], 4.2), B2 = vach("e", [11, 15], [7, 15], 1.5);
const num = (k, x, y) => (c) => net(k, `M${x} ${y}V${+(y + 4.6667).toFixed(4)}`, c, AN), N1 = num("n", 9.6667, 6.6667), N2 = num("m", 14.3333, 12.6667);
/** tren, duoi: hai núm trượt ngang bao nhiêu (dương là sang phải); tach: hai hàng giãn lên xuống để hai núm lách qua nhau (cần .8 khi hai núm cách ngang dưới 3); vong như nhipVong; bay: kênh ty, r của cả hai cần gạt. Mốc theo số khung 60 Hz. */
export const gat = (dur, { tren, duoi, tach = "1L 0", vong, bay = {} }) => {
  const K = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k60(m)])), q = k60(tach), a = k60(tren), b = k60(duoi), yen = (m) => tuyen(m, 0), am = (m) => tuyen(m, -1), up = "bay";
  return spec(dur, {
    ...nhipVong(dur, { h: 90, ...K(vong) }), bay: { o: "12 12", ...K(bay) },
    ...A1.di(dur, { mui: a, duoi: yen(a), up, ty: am(q) }), ...A2.di(dur, { mui: am(a), duoi: yen(a), up, ty: am(q) }), ...B1.di(dur, { mui: am(b), duoi: yen(b), up, ty: q }), ...B2.di(dur, { mui: b, duoi: yen(b), up, ty: q }),
    n: { o: "12 12", up, tx: a, ty: am(q), ...CHAY(dur) }, m: { o: "12 12", up, tx: b, ty: q, ...CHAY(dur) },
  }, { tron: true });
};
export const VE = veVong({
  net: "M13 9H17M7 9H9.6667M9.6667 6.6667V11.3333M14.3333 15H17M7 15H11M14.3333 12.6667V17.3333", dong: (c) => [A1, A2, B1, B2].map((v) => v.net(c)).join("") + N1(c) + N2(c),
  to: "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Zm-5 6.6667h1.6667v-1.3333c0-.552.448-1 1-1s1 .448 1 1v4.6667c0 .552-.448 1-1 1s-1-.448-1-1v-1.3333h-1.6667c-.552 0-1-.448-1-1s.448-1 1-1Zm4 8h-4c-.552 0-1-.448-1-1s.448-1 1-1h4c.552 0 1 .448 1 1s-.448 1-1 1Zm6 0h-1.6667v1.3333c0 .552-.448 1-1 1s-1-.448-1-1v-4.6667c0-.552.448-1 1-1s1 .448 1 1v1.3333h1.6667c.552 0 1 .448 1 1s-.448 1-1 1Zm0-6h-4c-.552 0-1-.448-1-1s.448-1 1-1h4c.552 0 1 .448 1 1s-.448 1-1 1Z",
  toDuo: "M17.0001 10H13.0002C12.448 10 12.0002 9.5521 12.0002 9 12.0002 8.4479 12.448 8 13.0002 8H17.0001C17.5523 8 18.0001 8.4479 18.0001 9 18.0001 9.5521 17.5523 10 17.0001 10ZM9.6668 10H7.0002C6.448 10 6.0002 9.5521 6.0002 9 6.0002 8.4479 6.448 8 7.0002 8H9.6668C10.219 8 10.6668 8.4479 10.6668 9 10.6668 9.5521 10.219 10 9.6668 10ZM9.6668 12.3333C9.1147 12.3333 8.6668 11.8855 8.6668 11.3333V6.6667C8.6668 6.1145 9.1147 5.6667 9.6668 5.6667 10.219 5.6667 10.6668 6.1145 10.6668 6.6667V11.3333C10.6668 11.8855 10.219 12.3333 9.6668 12.3333ZM17.0001 16H14.3335C13.7813 16 13.3335 15.5521 13.3335 15 13.3335 14.4479 13.7813 14 14.3335 14H17.0001C17.5523 14 18.0001 14.4479 18.0001 15 18.0001 15.5521 17.5523 16 17.0001 16ZM11.0002 16H7.0002C6.448 16 6.0002 15.5521 6.0002 15 6.0002 14.4479 6.448 14 7.0002 14H11.0002C11.5523 14 12.0002 14.4479 12.0002 15 12.0002 15.5521 11.5523 16 11.0002 16ZM14.3335 18.3333C13.7813 18.3333 13.3335 17.8855 13.3335 17.3333V12.6667C13.3335 12.1145 13.7813 11.6667 14.3335 11.6667 14.8856 11.6667 15.3335 12.1145 15.3335 12.6667V17.3333C15.3335 17.8855 14.8856 18.3333 14.3335 18.3333Z",
});
export default {
  y: "Tăng âm lượng: núm trên lùi một chút rồi gạt sang phải ba nấc, mỗi nấc vòng phồng lên một cỡ như loa dập, tới nấc cuối thì căng hết cỡ, núm dưới gạt phắt sang trái xả hết, vòng xẹp hụt xuống rồi cả hai núm trượt về",
  spec: gat(1000, {
    tren: "5S -.9, 7L -.9, 11O .6, 14L .6, 18O 2.1, 21L 2.1, 25O 3.6, 33L 3.6, 42S -.4, 51S 0",
    duoi: "26L 0, 30S .6, 31L .6, 38O -3.6, 43L -3.6, 54S .25, 59S 0",
    tach: "12L 0, 17O .8, 42L .8, 50S 0",
    vong: Object.fromEntries(["doc", "ngang"].map((k) => [k, "5S -.03, 7L -.03, 11O .05, 14S .02, 18O .085, 21S .055, 25O .125, 33L .115, 47S -.04, 54S .01, 59S 0"])),
  }),
  ve: VE,
};
