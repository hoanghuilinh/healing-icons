import { ghiGon, hamMoc } from "./caret-down.mjs";
import { capTrong, veTrong } from "./caret-reduce-x.mjs";
const P = {
  TREN: { net: "m12.552 9.9987 3.1307-4.624c.3-.4427-.0173-1.04-.552-1.04H8.8693c-.5347 0-.852.5973-.552 1.04l3.1307 4.624c.264.3907.84.3907 1.104 0Z", to: "M15.1307 3.3333H8.8693c-.6173 0-1.1827.3387-1.472.8853-.2893.5453-.2547 1.2027.092 1.716l3.1307 4.624c.3107.4587.8267.732 1.38.732s1.0693-.2747 1.38-.732l3.1307-4.624c.3467-.512.3813-1.1693.092-1.716-.2893-.5467-.8547-.8853-1.472-.8853Z" },
  DUOI: { net: "m12.552 14.0013 3.1307 4.624c.3.4427-.0173 1.04-.552 1.04H8.8693c-.5347 0-.852-.5973-.552-1.04l3.1307-4.624c.264-.3907.84-.3907 1.104 0Z", to: "M13.38 13.4413c-.6213-.9173-2.1387-.9173-2.76 0l-3.1307 4.624c-.3467.512-.3813 1.1693-.092 1.716.2893.5467.8547.8853 1.472.8853h6.2613c.6173 0 1.1827-.3387 1.472-.8853.2893-.5453.2547-1.2027-.092-1.716l-3.1307-4.624Z" },
};
/** Đồng hồ cát đứng trên bàn: lac là góc lắc của cả cặp (dương: tựa góc đáy phải, âm: tựa góc đáy trái, góc bo lăn không trượt). tren, duoi: [cung, bep, quang] của hai khối; khối trên xoay quanh eo. */
export const cat = (D, { lac, tren, duoi }) => {
  const f = hamMoc(lac, D), rad = (t) => (f(t) * Math.PI) / 180;
  return capTrong(D, [["b", 180, { o: "12 15", ...duoi[0] }, ...duoi.slice(1)], ["a", 0, { o: "12 11", ...tren[0] }, ...tren.slice(1)]], { root: {
    o: "12 19", r: lac, tx: ghiGon((t) => 1.6667 * rad(t) + Math.sign(f(t)) * 3.131 * (1 - Math.cos(rad(t))), 0, D), ty: ghiGon((t) => -3.131 * Math.sin(Math.abs(rad(t))), 0, D),
  } });
};
export default {
  y: "Như cái đồng hồ cát bị huých: nghiêng chới với trên góc đáy, khối trên ngả trễ ở eo, đổ về đập đáy xuống bàn, khối trên nẩy lên rồi đè ập xuống làm khối dưới lún bè ra",
  spec: cat(940, {
    lac: "110S -3, 180S 0, 345S 9, 385L 9, 490F 0, 555L 0, 690S -3.5, 840S 0",
    tren: [{ r: "90S 1.5, 250S -5, 385S 4, 500S -3, 620S 2, 800G 0", ty: "440L 0, 505S -1.5, 552F .25, 605O .9, 625L .9, 750S -.6, 890G 0" }, { sau: "548L 0, 605O .8, 720S -.3, 850G 0", xoe: "548L 0, 605O .35, 720S -.1, 850G 0" }, [547, 851]],
    duoi: [{}, { mui: "488L 0, 512O .25, 548L .25, 605O .9, 625L .9, 730S -.3, 850G 0", xoe: "488L 0, 512O .15, 548L .15, 605O .5, 625L .5, 730S -.15, 850G 0" }, [487, 851]],
  }),
  ve: veTrong([["b", 180, P.DUOI, 2], ["a", 0, P.TREN, 1]]),
};
