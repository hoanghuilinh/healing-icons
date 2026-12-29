import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
// Mí trên và mí dưới tách ở hai khoé mắt (y = 9). NT, ND: nét; KT, KD: mảng tô (mí dưới có mép chồng 1 đơn vị); TT, TD: lòng mắt của bản tô.
const T = "C1.75 8.6165 1.8481 8.233 2.0443 7.88669C2.9913 6.21499 5.2056 3.5 9 3.5C12.7944 3.5 15.0088 6.21499 15.9557 7.88669C16.1519 8.233 16.25 8.6165 16.25 9", D = "C1.75 9.3835 1.8481 9.767 2.0443 10.1132C2.9912 11.7849 5.2056 14.4999 9 14.4999C12.7944 14.4999 15.0087 11.7849 15.9557 10.1132C16.1519 9.767 16.25 9.3835 16.25 9";
const NT = "M1.75 9" + T, ND = "M1.75 9" + D, CHONG = "L16.2 8.4H1.8Z";
const KT = "M.9973 9C.9974 8.4907 1.129 7.9814 1.3922 7.5171C2.4532 5.6436 4.8526 3 9 3C13.1476 3 15.547 5.6436 16.6085 7.5171C16.8715 7.9814 17.0026 8.4909 17.0027 9Z", KD = "M.9973 9C.9974 9.5093 1.1287 10.0186 1.3917 10.4829C2.4532 12.3564 4.8526 15 9 15C13.1476 15 15.547 12.3564 16.608 10.4829C16.8712 10.0188 17.0026 9.5093 17.0027 9C16.93 8.4 16.7 7.9 16.2 7.9H1.8C1.3 7.9 1.07 8.4 .9973 9Z";
const TT = "M2.5 9C2.5 8.6 2.6 8.22 2.82 7.86C3.68 6.42 5.63 4.4 9 4.4C12.37 4.4 14.32 6.42 15.18 7.86C15.4 8.22 15.5 8.6 15.5 9Z", TD = "M2.5 9C2.5 9.4 2.6 9.78 2.82 10.14C3.68 11.58 5.63 13.6 9 13.6C12.37 13.6 14.32 11.58 15.18 10.14C15.4 9.78 15.5 9.4 15.5 9L15.45 8.5L14.5 7.8H3.5L2.55 8.5Z";
const MAT = "M9 11.75C10.5188 11.75 11.75 10.5188 11.75 9C11.75 7.48122 10.5188 6.25 9 6.25C7.48122 6.25 6.25 7.48122 6.25 9C6.25 10.5188 7.48122 11.75 9 11.75Z", MATF = "M9 12C10.6568 12 12 10.657 12 9C12 7.343 10.6568 6 9 6C7.3432 6 6 7.343 6 9C6 10.657 7.3432 12 9 12Z";
const trang = (part, d) => `<path data-part="${part}" fill="#fff" d="${d}"/>`;
const mn = (id, trong) => `<mask id="ID${id}" maskUnits="userSpaceOnUse" x="-9" y="-9" width="36" height="36">${trong}</mask>`;
// Mí trên đã sụp qua khoé mắt (sy âm): phần phía trên nó là da, không còn là mắt.
const SUP = TT.slice(0, -1) + "V29H2.5V9Z", SAU = "M1 9C1 7 4 1.6 9 1.6S17 7 17 9V29H1Z", SAN = "M1.75 9C1.75 7.8 4.6 3 9 3S16.25 7.8 16.25 9V29H1.75Z";
// Fill Duo chỉ mờ 0,4 nên vệt mắt nhắm phải dày hơn mới thấy ở 16 px.
const SUPD = "M2.5 9C2.5 7.9 5.3 5.6 9 5.6S15.5 7.9 15.5 9V29H2.5Z";
// Đúng lúc mí nằm ngang nét bị co dẹt mất: thay bằng vạch thẳng cùng độ dày trong một, hai khung hình.
const phang = (c, them = "") => `<g data-part="phang" ${AN}>${net("", "M1.75 9H16.25", c, them)}</g>`;
const long = (t, d, sup) => trang("tren", t) + trang("duoi", d) + den("sup", sup, AN);
const trong = (id, hinh) => `<g data-lop="" mask="url(#ID${id})">${hinh}</g>`;
const MI = "120O 1.13, 225F 0, 285O -.49, 365G -.49, 415F 0, 530O 1.2, 770G 1";
export default {
  y: "Mắt mở to rồi mí trên sụp xuống gặp mí dưới thành một vệt cong mảnh, bật mở to, con ngươi nhìn theo mí rồi về giữa",
  spec: spec(840, {
    tren: { o: "9 9", sy: MI },
    sup: { o: "9 9", sy: MI, op: "0L 0, 225L 0, 226L 1, 414L 1, 415L 0, 840L 0" },
    phang: { o: "9 9", op: "0L 0, 223L 0, 224L 1, 229L 1, 230L 0, 412L 0, 413L 1, 418L 1, 419L 0, 840L 0" },
    duoi: { o: "9 9", sy: "120O 1.06, 260G .6, 365G .6, 540G 1.16, 770G 1" },
    mat: { o: "9 9", ty: "120O -.6, 285G 1.8, 365G 1.8, 560O -1, 780G 0", s: "120O .92, 365G .92, 540O 1.14, 760G 1" },
  }),
  ve: {
    outline: mn("a", long(NT + "Z", ND + CHONG, SAN)) + trong("a", net("mat", MAT, 2)) + net("tren", NT) + phang(1) + net("duoi", ND),
    "outline-duo": mn("a", long(NT + "Z", ND + CHONG, SAN)) + mn("b", trong("a", '<path fill="#fff" d="M0 0h18v18H0z"/>' + den("mat", MAT))) + mo(0.3, trong("b", mang("nen", "M0 0h18v18H0z", 2))) + trong("a", net("mat", MAT)) + net("tren", NT) + phang(1) + net("duoi", ND),
    fill: mn("a", long(TT, TD, SAU)) + khoet(trong("a", den("mat", MATF)) + den("sup", SUP, AN), mang("tren", KT) + mang("duoi", KD), "b") + phang(1),
    "fill-duo": mn("a", long(TT, TD, SAU)) + mo(0.4, khoet(den("sup", SUPD, AN), mang("tren", KT, 2) + mang("duoi", KD, 2), "b"), phang(2)) + trong("a", mang("mat", MATF)),
  },
};
