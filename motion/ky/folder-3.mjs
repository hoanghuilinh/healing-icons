import { spec, net, mang, mo, track, AN } from "./_dung.mjs";
import { tai, khung } from "./file.mjs";
// Lưng (có tai) và mặt trước là hai tấm trượt ngược nhau; gáy trái là đoạn thẳng dài ngắn theo quãng trượt.
const LUNG = "M19.6667 7.6667C19.6667 6.9307 19.0693 6.3333 18.3333 6.3333H10.3333L9.0587 4.2933C8.8147 3.904 8.388 3.6667 7.928 3.6667H4.3333C3.5973 3.6667 3 4.264 3 5V6", GAY = "M3 6V17", DAY = "M3 17V18C3 19.288 4.0453 20.3333 5.3333 20.3333", PHAI = "M19.6667 7.6667v12";
const TRUOC = "M5.3333 20.3333C6.6213 20.3333 7.6667 19.288 7.6667 18V12.3333C7.6667 11.5973 8.264 11 9 11H19.6667C20.4027 11 21 11.5973 21 12.3333V17.6667C21 19.14 19.8067 20.3333 18.3333 20.3333H5.3333Z";
const TRUOCD = "M2 18.0081C2.0044 19.8447 3.4957 21.3333 5.3333 21.3333H18.3333C18.5865 21.3333 18.8337 21.3077 19.0724 21.2588 20.7436 20.9171 22 19.4391 22 17.6667V12.3333C22 11.4029 21.4548 10.5993 20.6667 10.2247 20.3636 10.0807 20.0245 10 19.6667 10H7.6667C6.3784 10 5.3333 11.0451 5.3333 12.3333V14.4432C5.3333 14.5183 5.3311 14.5928 5.3264 14.6667H5.3333V18C5.3333 18.9205 4.5872 19.6667 3.6667 19.6667 2.7489 19.6667 2.1491 19.1164 2 18.0081Z";
/** len: lưng nhô lên bao nhiêu; xuong: mặt trước tụt xuống bao nhiêu. */
export const truot = (dur, { len, xuong }) => {
  const U = track("ty", len, dur), V = track("ty", xuong, dur), f = (g) => (t) => g(tai(U, t), tai(V, t));
  const gian = (o, dai) => khung(dur, o, undefined, f((u, v) => ({ ty: -u, sy: (dai + u + v) / dai })));
  return {
    lung: khung(dur, "12 6", undefined, f((u) => ({ ty: -u }))), truoc: khung(dur, "12 16", undefined, f((u, v) => ({ ty: v }))),
    gay: gian("3 6", 11), gayd: gian("3 8", 7),
    // Cạnh phải của lưng lộ dần ra khi mặt trước tụt xuống, luôn cách mép mặt trước đúng khe lúc nghỉ.
    phai: { ...khung(dur, "19.6667 7.6667", undefined, f((u, v) => ({ ty: -u, d: (1 - Math.max(0.02, u + v) / 12) / 1.01 }))), op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` },
  };
};
const lung = (c) => net("lung", LUNG, c) + net("gay", GAY, c).replace('linecap="round"', 'linecap="butt"') + net("truoc", DAY, c) + net("phai", PHAI, c, AN);
const DUR = 920;
export default {
  y: "Bìa thụp xuống lấy đà, rồi trượt dài ra như điện thoại nắp trượt: mặt trước tụt xuống, lưng nhô lên, giữ một nhịp rồi trượt sập lại làm bìa bẹp nhẹ",
  spec: spec(DUR, {
    root: { o: "12 21.3333", sy: "150O .9, 185L .9, 300O 1, 545L 1, 610O .92, 740G 1.02, 850G 1", sx: "150O 1.04, 185L 1.04, 300O 1, 545L 1, 610O 1.04, 740G .99, 850G 1" },
    ...truot(DUR, { len: "150O -.25, 185L -.25, 370G 2.4, 445L 2.4, 545F 0, 610O -.25, 740G 0", xuong: "150O -.25, 185L -.25, 360G 2.4, 445L 2.4, 545F 0, 610O -.25, 740G 0" }),
  }, { tron: true }),
  ve: {
    outline: lung(2) + net("truoc", TRUOC),
    "outline-duo": mang("truoc", TRUOC, 2, 'opacity=".3"') + lung(1) + net("truoc", TRUOC),
    fill: lung(1) + mang("truoc", TRUOC) + net("truoc", TRUOC),
    "fill-duo": mo(0.4, mang("lung", "M2 5C2 3.7117 3.0451 2.6667 4.3333 2.6667H7.928C8.7339 2.6667 9.48 3.0825 9.906 3.7623L10.8876 5.3333H18.3333C19.6216 5.3333 20.6667 6.3784 20.6667 7.6667V13H2Z", 2), mang("gayd", "M2 8H20.6667V15H2Z", 2), mang("truoc", "M2 14H20.6667V19.3333C20.6667 19.8856 20.2189 20.3333 19.6667 20.3333H3.1371L2.1795 18.8332 2.0417 18.3907C2.014 18.244 2.0001 18.0951 2.0001 17.9459Z", 2)) + mang("truoc", TRUOCD),
  },
};
