import { spec, net, mang, khoet, den } from "./_dung.mjs";
export const THE = "M14.3333 5.6667H19C20.4733 5.6667 21.6667 6.86 21.6667 8.3333V17C21.6667 18.4733 20.4733 19.6667 19 19.6667H5C3.5267 19.6667 2.3333 18.4733 2.3333 17V8.3333C2.3333 6.86 3.5267 5.6667 5 5.6667H9.6667", KEP = "M14.3333 3.3333V7H9.6667V3.3333C9.6667 2.0447 10.7113 1 12 1C13.2887 1 14.3333 2.0447 14.3333 3.3333Z";
/** Nền mờ Outline Duo, mặt thẻ của bản tô (chưa khoét chữ), kẹp bản tô: dùng chung với id-badge-2. */
export const NEN = "M19 5.3333H14.3333V7H9.6667V5.3333H5C3.5267 5.3333 2.3333 6.5267 2.3333 8V16.3333C2.3333 17.8067 3.5267 19 5 19H19C20.4733 19 21.6667 17.8067 21.6667 16.3333V8C21.6667 6.5267 20.4733 5.3333 19 5.3333Z";
export const MAT = "M7.6667 4.6667H5C2.9773 4.6667 1.3333 6.3107 1.3333 8.3333V17C1.3333 19.0227 2.9773 20.6667 5 20.6667H19C21.0227 20.6667 22.6667 19.0227 22.6667 17V8.3333C22.6667 6.3107 21.0227 4.6667 19 4.6667H16.3333V4.8C16.3333 6.1991 15.1991 7.3333 13.8 7.3333H10.2C8.8009 7.3333 7.6667 6.1991 7.6667 4.8Z", MATD = "M5 4.6667C2.9744 4.6667 1.3333 6.3077 1.3333 8.3333V17C1.3333 19.0256 2.9744 20.6667 5 20.6667H19C21.0256 20.6667 22.6667 19.0256 22.6667 17V8.3333C22.6667 6.3077 21.0256 4.6667 19 4.6667H5Z";
export const KEPT = "M14.3333 2.3333V4.8C14.3333 5.0945 14.0945 5.3333 13.8 5.3333H10.2C9.9055 5.3333 9.6667 5.0945 9.6667 4.8V2.3333C9.6667 1.0447 10.7113 0 12 0C13.2887 0 14.3333 1.0447 14.3333 2.3333Z", KEPD = "M14.3333 3.3333V6.1333C14.3333 6.4279 14.0945 6.6667 13.8 6.6667H10.2C9.9055 6.6667 9.6667 6.4279 9.6667 6.1333V3.3333C9.6667 2.0447 10.7113 1 12 1C13.2887 1 14.3333 2.0447 14.3333 3.3333Z";
export const dong = (y) => `M14 ${y - 1}H17.6667a1 1 0 0 1 0 2H14a1 1 0 0 1 0-2Z`;
const ANH = "M10.3333 11H6.3333V15H10.3333V11Z", ANHT = "M5.3333 11C5.3333 10.4477 5.7811 10 6.3333 10H10.3333C10.8856 10 11.3333 10.4477 11.3333 11V15C11.3333 15.5523 10.8856 16 10.3333 16H6.3333C5.7811 16 5.3333 15.5523 5.3333 15V11Z";
const netAnh = (c) => `<path ${c === 2 ? 'data-color="color-2" ' : ""}data-part="anh" fill="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" style="${c === 2 ? "fill:var(--hi-c2,currentColor);stroke:var(--hi-c2,currentColor)" : "fill:currentColor;stroke:currentColor"}" d="${ANH}"/>`;
const chi = (c) => netAnh(c) + net("d1", "M14 11H17.6667", c) + net("d2", "M14 15H17.6667", c);
export default {
  y: "Thẻ treo đu đưa quanh kẹp như con lắc: kẹp ngả trước, thẻ nặng văng theo trễ và xa hơn, ảnh và hai dòng chữ xô trễ trong thẻ, rồi đu nhỏ dần và treo thẳng",
  // Thu nhẹ quanh kẹp như chuông (bell) để hai góc dưới có chỗ văng.
  spec: spec(1040, {
    root: { o: "12 .6", s: "150O .87, 620G .88, 1010S 1", r: "130G -2, 330G 5, 550G -4, 750G 1.7, 930G 0" },
    the: { o: "12 5.6667", r: "160G -4, 385G 8, 605G -6.5, 805G 2.6, 985G 0" },
    anh: { o: "8.3333 13", up: "the", tx: "170G .2, 300G .7, 460G -.8, 680G .6, 860G -.2, 1000G 0" },
    d1: { o: "15.8333 11", up: "the", tx: "185G .2, 320G .7, 480G -.9, 700G .6, 875G -.2, 1010G 0" },
    d2: { o: "15.8333 15", up: "the", tx: "200G .2, 345G .8, 505G -1.1, 725G .7, 890G -.2, 1020G 0" },
  }),
  ve: {
    outline: net("the", THE) + net("kep", KEP) + chi(2),
    "outline-duo": mang("the", NEN, 2, 'opacity=".3"') + net("the", THE) + net("kep", KEP) + chi(1),
    fill: mang("kep", KEPT, 2) + khoet(den("anh", ANHT) + den("d1", dong(11)) + den("d2", dong(15)), mang("the", MAT)),
    "fill-duo": mang("the", MATD, 2, 'opacity=".4"') + mang("kep", KEPD) + mang("anh", ANHT) + mang("d1", dong(11)) + mang("d2", dong(15)),
  },
};
