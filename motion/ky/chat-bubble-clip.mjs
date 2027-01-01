import { spec, net, mang, khoet } from "./_dung.mjs";
const KHUNG = "M21 10.2044V6.3333C21 4.8613 19.8067 3.6667 18.3333 3.6667H5.6667C4.1933 3.6667 3 4.8613 3 6.3333V21.6667L8 17.6667", DAY = "M8 17.6667H12.3333";
const NEN = "M5.6667 3.6667H18.3333C19.8067 3.6667 21 4.86 21 6.3333V10.4103C21 10.7493 20.7736 11.2317 20.4871 11.0508 19.7671 10.5963 18.9141 10.3333 18 10.3333 15.4232 10.3333 13.3333 12.4231 13.3333 15V17.6667H8L3 21.6667V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667Z";
const THAN = "M2 6.3333C2 4.3077 3.6411 2.6667 5.6667 2.6667H18.3333C20.3589 2.6667 22 4.3077 22 6.3333V12.5953C21.1833 11.24 19.6973 10.3333 18 10.3333 15.4232 10.3333 13.3333 12.4231 13.3333 15V18.3333C13.3333 18.4452 13.3363 18.5563 13.342 18.6667H8.3508L3.6247 22.4476C3.3245 22.6877 2.9133 22.7345 2.5668 22.568 2.2203 22.4015 2 22.0511 2 21.6667V6.3333Z";
const KEP = "M19.6667 17.6667V15C19.6667 14.08 18.92 13.3333 18 13.3333C17.08 13.3333 16.3333 14.08 16.3333 15V18.3333C16.3333 20.1747 17.8253 21.6667 19.6667 21.6667C21.508 21.6667 23 20.1747 23 18.3333V15.6667";
const khung = net("than", KHUNG) + net("day", DAY);
const HO = `<path data-part="kep" fill="#000" stroke="#000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="${KEP}"/><path data-part="kep" fill="#000" d="M18 15L20.95 12.05L22.2 13L34 8V17H18z"/>`;
const than = (d, c, them) => khoet(HO, mang("than", d, c, them));
export const DUR = 920;
/** Kẹp nhảy lên móc mép rồi trĩu xuống. rut: phần cạnh đáy rút lại nhường chỗ (0 đến 1). */
export const moc = ({ kep, rut, than: b }) => spec(DUR, { kep: { o: "18 13.3333", ...kep }, than: { o: "3 21.6667", ...b }, day: { o: "3 21.6667", up: "than", d: rut } }, { tron: true });
export default {
  y: "Kẹp giấy hụp xuống lấy đà, nhảy vọt lên móc vào mép bong bóng, sức nặng kéo bong bóng trĩu chúi theo, kẹp đu đưa như quả lắc rồi cả hai đứng yên",
  spec: moc({
    kep: { ty: "150O 1.1, 185L 1.1, 340O -3, 385L -3, 520F .9, 560L .9, 720G -.2, 850G 0", tx: "150O 0, 185L 0, 340O -1.6, 385L -1.6, 520G -.6, 720G -.2, 850G 0", r: "150O 0, 185L 0, 340O 9, 385L 9, 545G -2, 690G 5, 850G 0" },
    rut: "150L 0, 290O .7, 560L .7, 720G .3, 850G 0",
    than: { r: "340L 0, 395L 0, 530F 3.2, 570L 3.2, 730G -1, 860G 0" },
  }),
  ve: {
    outline: khung + net("kep", KEP, 2),
    "outline-duo": than(NEN, 2, 'opacity=".3"') + khung + net("kep", KEP),
    fill: than(THAN) + net("kep", KEP, 2),
    "fill-duo": than(THAN, 2, 'opacity=".4"') + net("kep", KEP),
  },
};
