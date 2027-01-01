import { spec, net, mang, mo } from "./_dung.mjs";
import { NGHI, ten, vach } from "./arrows-opposite-direction-x.mjs";
// Dòng danh sách: dong(tên, x trái, x phải, y), đầu phải là `mui` (âm là rút ngắn), đầu trái là `duoi` (dương là lùi sang phải), nét luôn dày 2.
export const dong = (k, x1, x2, y) => vach(k, [x2, y], [x1, y], 9);
export const netDong = (x1, x2, y) => `M${x1} ${y}H${x2}`;
/** Bốn style của họ sắp xếp: mũi tên màu 2, các dòng màu 1; riêng Fill Duo các dòng mờ .4. ten, dong: { net: path gốc, to: path Fill, dong: (màu) => nét động }. */
export const veXep = (t, d) => ({
  outline: net("yen", t.net, 2) + net("yen", d.net) + d.dong(1) + t.dong(2),
  "outline-duo": net("yen", t.net) + net("yen", d.net) + d.dong(1) + t.dong(1),
  fill: mang("yen", t.to, 2) + net("yen", d.net) + d.dong(1) + t.dong(2),
  "fill-duo": mo(0.4, net("yen", d.net, 2), d.dong(2)) + mang("yen", t.to) + t.dong(1),
});
const A = ten("a", [17, 8.3333], [17, 20.3333], [[13.6667, 11.6667], [20.3333, 11.6667]], { them: 8, xoe: true });
const D1 = dong("h", 3.6667, 17, 3.6667), D2 = dong("i", 3.6667, 10.3333, 8.3333), D3 = dong("k", 3.6667, 10.3333, 13);
/** Hình gốc hiện lại sớm SOM ms trước khi hết lượt, để khung cuối không còn nét động chồng lên. */
export const SOM = 3;
/** ten: { mui, duoi, xoe } dương là đi lên; d1, d2, d3: dãy mốc của dòng trên, giữa, dưới, mỗi dòng { mui, duoi, ty }. */
export const xep = (T, { ten: t, d1, d2, d3 }, dur = T - SOM) => spec(T, { ...NGHI(dur), ...A.di(dur, t), ...D1.di(dur, { duoi: "1L 0", ...d1 }), ...D2.di(dur, { duoi: "1L 0", ...d2 }), ...D3.di(dur, { duoi: "1L 0", ...d3 }) }, { tron: true });
export default {
  y: "Mũi tên thụp xuống đáy kéo các dòng co ngắn lại, rồi vọt thẳng lên, lướt qua dòng nào dòng đó phóng dài ra, dưới trước trên sau, tới nơi thì đội dòng dài nhất nảy lên",
  spec: xep(900, {
    ten: { mui: "190S -2.5, 225L -2.5, 415S 2.3, 480L 2.3, 695S -.4, 800G 0", duoi: "190S -2.3, 260L -2.3, 455S 2.6, 495L 2.6, 715S -.4, 820G 0", xoe: "190S 7, 225L 7, 415S -10, 480L -10, 695S 5, 800G 0" },
    d3: { mui: "190S -4, 270L -4, 390S 1.1, 430L 1.1, 625S -.3, 760G 0" },
    d2: { mui: "190S -4, 320L -4, 440S 1.1, 480L 1.1, 670S -.3, 800G 0" },
    d1: { mui: "190S -7.5, 325L -7.5, 515S 3.5, 550L 3.5, 735S -.5, 850G 0", ty: "190S .5, 370L .5, 475S -1.5, 540L -1.5, 725S .3, 850G 0" },
  }),
  ve: veXep(
    { net: "M20.3333 11.6667 17 8.3333 13.6667 11.6667M17 8.3333V20.3333", dong: A.net, to: "M17.7067 7.6267c-.3907-.3907-1.024-.3907-1.4147 0l-3.3333 3.3333c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0l1.6267-1.6267v9.5853c0 .552.448 1 1 1s1-.448 1-1v-9.5853l1.6267 1.6267c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-3.3333-3.3333Z" },
    { net: netDong(3.6667, 10.3333, 13) + netDong(3.6667, 10.3333, 8.3333) + netDong(3.6667, 17, 3.6667), dong: (c) => D1.net(c) + D2.net(c) + D3.net(c) },
  ),
};
