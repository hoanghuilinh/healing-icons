import { spec, net, mang } from "./_dung.mjs";
const DAU = (x) => `M${x} 9C${+(x + 1.288).toFixed(4)} 9 ${+(x + 2.3334).toFixed(4)} 7.9547 ${+(x + 2.3334).toFixed(4)} 6.6667C${+(x + 2.3334).toFixed(4)} 5.3787 ${+(x + 1.288).toFixed(4)} 4.3333 ${x} 4.3333C${+(x - 1.288).toFixed(4)} 4.3333 ${+(x - 2.3333).toFixed(4)} 5.3787 ${+(x - 2.3333).toFixed(4)} 6.6667C${+(x - 2.3333).toFixed(4)} 7.9547 ${+(x - 1.288).toFixed(4)} 9 ${x} 9Z`;
const D1 = DAU(5.3333), D2 = DAU(18.6667);
const T1 = "M5.3333 12.3333C6.9907 12.3333 8.3333 13.676 8.3333 15.3333V18.3333C8.3333 19.0693 7.736 19.6667 7 19.6667H3.6667C2.9307 19.6667 2.3333 19.0693 2.3333 18.3333V15.3333C2.3333 13.676 3.676 12.3333 5.3333 12.3333Z", T2 = "M18.6667 12.3333C17.0093 12.3333 15.6667 13.676 15.6667 15.3333V18.3333C15.6667 19.0693 16.264 19.6667 17 19.6667H20.3333C21.0693 19.6667 21.6667 19.0693 21.6667 18.3333V15.3333C21.6667 13.676 20.324 12.3333 18.6667 12.3333Z";
const F1 = "M5.3333 10C6.9902 10 8.3333 8.6569 8.3333 7C8.3333 5.3431 6.9902 4 5.3333 4C3.6765 4 2.3333 5.3431 2.3333 7C2.3333 8.6569 3.6765 10 5.3333 10Z", F2 = "M18.6667 10C20.3235 10 21.6667 8.6569 21.6667 7C21.6667 5.3431 20.3235 4 18.6667 4C17.0099 4 15.6667 5.3431 15.6667 7C15.6667 8.6569 17.0099 10 18.6667 10Z";
const G1 = "M5.3333 11.3333C3.128 11.3333 1.3333 13.128 1.3333 15.3333V18.3333C1.3333 19.62 2.38 20.6667 3.6667 20.6667H7C8.2867 20.6667 9.3333 19.62 9.3333 18.3333V15.3333C9.3333 13.128 7.5387 11.3333 5.3333 11.3333Z", G2 = "M18.6667 11.3333C16.4613 11.3333 14.6667 13.128 14.6667 15.3333V18.3333C14.6667 19.62 15.7133 20.6667 17 20.6667H20.3333C21.62 20.6667 22.6667 19.62 22.6667 18.3333V15.3333C22.6667 13.128 20.872 11.3333 18.6667 11.3333Z";
const VACH = "M12 2.6667V21.3333";
export const DUR = 920;
const am = (s) => s.replace(/([OGFPSL]) (-?)([\d.]+)/g, (_, c, d, v) => `${c} ${+v && !d ? "-" : ""}${v}`);
const guong = (b, o) => ({ ...b, o, ...Object.fromEntries(["r", "tx", "k"].filter((k) => b[k]).map((k) => [k, am(b[k])])) });
/** Vách ngăn cuộn lên rồi sập xuống giữa hai người. rut: phần vách đã cuộn; roi: cả vách dời dọc; nguoi, dau: người bên trái, người bên phải soi gương. */
export const vachNgan = ({ rut, roi, nen, nguoi, dau }) => spec(DUR, {
  vach: { o: "12 21.3333", d: rut, ty: roi, ...(nen ? { sy: nen } : {}) },
  than1: { o: "5.3333 20.6667", ...nguoi }, than2: guong(nguoi, "18.6667 20.6667"),
  dau1: { o: "5.3333 7", up: "than1", ...dau }, dau2: { ...guong(dau, "18.6667 7"), up: "than2" },
});
export default {
  y: "Vách ngăn cuộn lên, hai người nghiêng đầu ghé qua nhìn nhau, vách sập phập xuống giữa, hai người giật bắn ngả ra hai bên rồi đứng thẳng lại",
  spec: vachNgan({
    rut: "230S .84, 335L .84, 455F 0", roi: "440L 0, 480O .75, 560G -.3, 660G 0",
    nguoi: { r: "50G 0, 270S 6.3, 490L 6.3, 610O -5.5, 660L -5.5, 790G 1.4, 890G 0", ty: "490L 0, 590O -1.7, 710F .1, 860G 0", sy: "50G 1, 270S .97, 490L .97, 590O 1.04, 710F .95, 860G 1" },
    dau: { tx: "490L 0, 625O -.15, 790G .2, 890G 0", ty: "490L 0, 610O -.5, 740G .4, 880G 0" },
  }),
  ve: {
    outline: net("vach", VACH, 2) + net("dau1", D1) + net("than1", T1) + net("dau2", D2) + net("than2", T2),
    "outline-duo": mang("dau1", D1, 2, 'opacity=".3"') + mang("dau2", D2, 2, 'opacity=".3"') + net("vach", VACH) + net("dau1", D1) + net("than1", T1) + net("dau2", D2) + net("than2", T2),
    fill: net("vach", VACH, 2) + mang("dau1", F1) + mang("than1", G1) + mang("dau2", F2) + mang("than2", G2),
    "fill-duo": net("vach", VACH) + mang("dau1", F1, 2, 'opacity=".4"') + mang("than1", G1, 2, 'opacity=".4"') + mang("dau2", F2, 2, 'opacity=".4"') + mang("than2", G2, 2, 'opacity=".4"'),
  },
};
