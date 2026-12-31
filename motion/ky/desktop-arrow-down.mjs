import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Dùng chung với desktop-arrow-up: chân màn hình và lòng màn hình. Cổ chân kéo dài lên trong lòng màn rồi bị màn che, nên màn nhích lên xuống, ngả nghiêng mà cổ không hở, không lòi.
export const LONG = "M19 3.6667H5C3.5267 3.6667 2.3333 4.86 2.3333 6.3333V14.3333C2.3333 15.8067 3.5267 17 5 17H19C20.4733 17 21.6667 15.8067 21.6667 14.3333V6.3333C21.6667 4.86 20.4733 3.6667 19 3.6667Z";
export const MAND = "M1.3333 6.3333C1.3333 4.3077 2.9744 2.6667 5 2.6667H19C21.0256 2.6667 22.6667 4.3077 22.6667 6.3333V14.3333C22.6667 16.3589 21.0256 18 19 18H5C2.9744 18 1.3333 16.3589 1.3333 14.3333V6.3333Z";
const DE = "M7.6667 21C8.6773 20.6813 10.1707 20.3333 12 20.3333 13.06 20.3333 14.588 20.4507 16.3333 21";
/** Chân: "de" là đế, "cot" là cổ, bị khuất sau "man". long: hình lòng màn che cổ. */
export const chan = (c, long = LONG) => net("de", DE, c) + khoet(den("man", long), net("cot", "M12 19.8V12", c), "c");
/** Bốn style. vien(màu): khung màn; ten(màu, style): mũi tên. */
export const veMan = (vien, ten) => ({
  outline: ten(2, "outline") + chan(2) + vien(1),
  "outline-duo": mang("man", LONG, 2, 'opacity=".3"') + ten(1, "outline-duo") + chan(1) + vien(1),
  fill: ten(2, "fill") + chan(1) + vien(1),
  "fill-duo": mang("man", MAND, 2, 'opacity=".4"') + ten(1, "fill-duo") + chan(1, MAND),
});
/** Mũi tên: "ten" là đầu, "cuong" là thân co giãn từ mũi (Fill Duo: "cuongd", mũi thấp hơn 1,33). */
export const tenMan = (ty, sy, y, them = {}) => ({ ten: { o: `12 ${y}`, ty, ...them }, cuong: { o: `12 ${y}`, ty, sy, ...them }, cuongd: { o: `12 ${y + (y > 9 ? 1.3333 : 2.6667)}`, ty, sy, ...them } });
export default {
  y: "Mũi tên co mình nhấc lên, màn hình rướn theo trên cổ chân, rồi mũi tên lao thẳng xuống làm màn gật sụp, đế chân bẹt ra, màn bật thẳng lại",
  spec: spec(900, {
    ...tenMan("165O -2.2, 200L -2.2, 335F .9, 425O 2, 455L 2, 625G -.7, 780G 0", "165O .9, 200L .9, 335F 1, 420O .84, 455L .84, 625G 1.03, 780G 1", 13),
    man: { o: "12 17", ty: "165O -1, 300L -1, 335F -.3, 430O .8, 455L .8, 625G -.7, 780G 0", sy: "165O 1.02, 325L 1.02, 430O .83, 455L .83, 625G 1.04, 780G 1", sx: "325L 1, 430O 1.03, 455L 1.03, 625G .99, 780G 1" },
    de: { o: "12 20.3333", sx: "165O .94, 330L .94, 430O 1.2, 455L 1.2, 625G .96, 780G 1", sy: "330L 1, 430O .8, 455L .8, 625G 1" },
    cot: { o: "12 20.3333" },
  }),
  ve: veMan((c) => net("man", "M16 3.6667H19C20.4733 3.6667 21.6667 4.86 21.6667 6.3333V14.3333C21.6667 15.8067 20.4733 17 19 17H5C3.5267 17 2.3333 15.8067 2.3333 14.3333V6.3333C2.3333 4.86 3.5267 3.6667 5 3.6667H8", c),
    (c, s) => s === "fill-duo" ? net("ten", "M15.6667 10.6667L12 14.3333L8.3333 10.6667", c) + net("cuongd", "M12 14.3333V6.3333", c) : net("ten", "M15.6667 9.3333L12 13L8.3333 9.3333", c) + net("cuong", "M12 13V3.6667", c)),
};
