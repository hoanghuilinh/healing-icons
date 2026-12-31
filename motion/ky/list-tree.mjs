import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { cay } from "./file-tree.mjs";
const N1 = "M5 2.3333V5C5 6.104 5.896 7 7 7H12.6", N2 = "M5 2.3333V15.6667C5 16.7707 5.896 17.6667 7 17.6667H12.6", G1 = "M9 7H7C5.896 7 5 6.104 5 5V2.3333", G2 = "M9 17.6667H7C5.896 17.6667 5 16.7707 5 15.6667V4.6667";
const nhanh = (c) => net("goc", G1, c) + net("goc", G2, c) + net("n1", chia(N1), c, AN) + net("n2", chia(N2), c, AN);
// Mỗi ô là một dải đứng liền ("m") bị che bớt trên và dưới bằng hai khuôn góc bo ("a", "b") chỉ trượt, nên ô xẹp thành một dòng hay bật cao đều giữ nguyên góc bo, cạnh bên không có chỗ nối (cạnh dải cong 0,01 vì trình duyệt vẽ cạnh thẳng nghiêng ít bị răng cưa). Bản viền thêm lòng ô ("l").
const Y = { 1: 6.6667, 2: 17.3333 };
const khuon = (m, h) => { const g = m - 1.6667 * h, c = g - 1.2887 * h, t = g - 2.3333 * h; return `M7 ${g}H12C12 ${c} 13.0447 ${t} 14.3333 ${t}H17.6667C18.9553 ${t} 20 ${c} 20 ${g}H25V${m - 14 * h}H7Z`; };
/** Ô thứ i: xep là dãy mốc độ xẹp (dương: mỗi nắp thụt vào bấy nhiêu, tối đa 1,6; âm: ô bật cao thêm), o: cả ô { tx, ty, r }. */
export const oDong = (dur, i, { xep, o = {} }) => {
  const T = track("tx", xep, dur), g = `16 ${Y[i]}`, up = "o" + i;
  return { [up]: { o: g, ...o }, ["m" + i]: { ...o, o: g }, ["a" + i]: khung(dur, g, up, (t) => ({ ty: tai(T, t) })), ["b" + i]: khung(dur, g, up, (t) => ({ ty: -tai(T, t) })), ["l" + i]: khung(dur, g, up, (t) => ({ sy: (2 - tai(T, t)) / 2 })) };
};
const long = (m) => `M14.3333 ${m - 2}H17.6667a.3333.3333 0 0 1 .3333.3333V${m + 1.6667}a.3333.3333 0 0 1-.3333.3333H14.3333a.3333.3333 0 0 1-.3333-.3333V${m - 1.6667}a.3333.3333 0 0 1 .3333-.3333Z`;
const o = (i, vien) => { const m = Y[i]; return khoet(den("a" + i, khuon(m, 1)) + den("b" + i, khuon(m, -1)) + (vien ? den("l" + i, long(m)) : ""), mang("m" + i, `M12 ${m - 7}H20C20.01 ${m - 3} 20.01 ${m + 3} 20 ${m + 7}H12C11.99 ${m + 3} 11.99 ${m - 3} 12 ${m - 7}Z`), "o" + i); };
const nen = (i) => mang("l" + i, `M13.4 ${Y[i] - 2.5}H18.6V${Y[i] + 2.5}H13.4Z`, 2, 'opacity=".3"');
/** Cây không kèm hai tờ giấy của file-tree. */
export const than = (dur, k) => { const { to1, to2, ...c } = cay(dur, { to1: {}, to2: {}, ...k }); return c; };
const DUR = 900;
export default {
  y: "Hai nhánh rụt về thân cây, hai ô xẹp lại thành hai dòng mỏng, rồi nhánh trên mọc vụt ra chạm dòng thứ nhất làm nó bật mở cao thành ô, nhánh dưới chạy tới chạm dòng thứ hai làm nó bật mở theo",
  spec: spec(DUR, {
    ...than(DUR, { nhanh1: "170S -1.9, 210L -1.9, 320F 0, 365O 1.7, 415L 1.7, 580G -.2, 700G 0", nhanh2: "190S -2.5, 310L -2.5, 440F 0, 485O 1.7, 535L 1.7, 700G -.2, 820G 0" }),
    ...oDong(DUR, 1, { xep: "170S 1.5, 330L 1.5, 435G -1, 470L -1, 610G .25, 740G 0", o: { tx: "170S -1.6, 319L -1.6, 400O 1.3, 425L 1.3, 600G -.2, 730G 0", ty: "170S .8, 325L .8, 435G 0" } }),
    ...oDong(DUR, 2, { xep: "190S 1.5, 450L 1.5, 555G -1, 590L -1, 720G .25, 850G 0", o: { tx: "190S -1.6, 437L -1.6, 520O 1.3, 545L 1.3, 710G -.2, 840G 0", ty: "190S -.8, 445L -.8, 555G 0" } }),
  }, { tron: true }),
  ve: {
    outline: o(1, true) + o(2, true) + nhanh(2),
    "outline-duo": nen(1) + nen(2) + o(1, true) + o(2, true) + nhanh(1),
    fill: o(1) + o(2) + nhanh(2),
    "fill-duo": mo(0.4, nhanh(2)) + o(1) + o(2),
  },
};
