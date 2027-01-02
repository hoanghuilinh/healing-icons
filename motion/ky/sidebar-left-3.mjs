import { spec, net, mang, mo } from "./_dung.mjs";
// Hai toa là hai mảnh rời, mỗi toa chỉ nhảy và nghiêng quanh bánh sau của nó nên không cần dáng nào.
const T = "M8.3333 20.3333H5C3.5267 20.3333 2.3333 19.14 2.3333 17.6667V6.3333C2.3333 4.86 3.5267 3.6667 5 3.6667H8.3333V20.3333Z";
const P = "M12 3.6667H19C20.4733 3.6667 21.6667 4.86 21.6667 6.3333V17.6667C21.6667 19.14 20.4733 20.3333 19 20.3333H12";
/** truoc: toa nhỏ bên trái; sau: toa lớn bên phải. Mỗi toa { tx, ty, r }. ca: cả đoàn. */
export const haiToa = (dur, { truoc, sau, ca }) => ({
  spec: spec(dur, { ...(ca ? { root: { o: "12 20.3333", ...ca } } : {}), truoc: { o: "8.3333 20.3333", ...truoc }, sau: { o: "19 20.3333", ...sau } }, { tron: true }),
  ve: {
    outline: net("sau", P) + net("truoc", T, 2), "outline-duo": mo(0.3, mang("truoc", T, 2)) + net("sau", P) + net("truoc", T),
    fill: net("sau", P, 2) + mang("truoc", T) + net("truoc", T), "fill-duo": mo(0.4, net("sau", P, 2)) + mang("truoc", T) + net("truoc", T),
  },
});
export default {
  y: "Hai toa tàu qua mối ray: toa nhỏ đi trước khuỵu xuống rồi xóc nẩy lên cao, rơi bịch xuống đúng lúc toa lớn theo sau tới mối ray cũng bị xóc nẩy lên, rơi xuống, toa nhỏ nhún thêm một cái nhẹ rồi cả đoàn đứng thẳng hàng",
  ...haiToa(900, {
    truoc: { ty: "120S .75, 145L .75, 285O -2.35, 320L -2.35, 430F .7, 520S -.5, 620S 0", r: "145L 0, 270O 3.5, 330S 2, 430F 0" },
    sau: { ty: "215L 0, 300S .75, 325L .75, 470O -2.35, 505L -2.35, 615F .7, 720S -.3, 830S 0", r: "325L 0, 455O 2.5, 515S 1.5, 615F 0" },
  }),
};
