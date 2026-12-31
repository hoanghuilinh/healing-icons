import { spec, net, mang } from "./_dung.mjs";
const NET = "m12.2252 3.0028c-5.1184-.1257-9.2252 4.2625-9.2252 9.3824v6.6148c0 1.1045.8917 2 1.9964 2h5.9683c5.7707 0 10.1587-4.1073 10.0327-9.2259-.118-4.7915-3.9805-8.6536-8.772-8.7713Z";
const KHOI = "m12.25 2.0027c-2.6432-.0716-5.138.9368-7.0671 2.8191-2.0228 1.974-3.1829 4.7311-3.1829 7.5639v6.6145c0 1.6543 1.3437 3 2.9961 3h5.9688c3.2487 0 6.1901-1.1816 8.2839-3.3268 1.836-1.8815 2.8119-4.3405 2.7487-6.9239-.1321-5.334-4.4135-9.6152-9.7473-9.7468Z";
// Quay 45 độ quanh tâm thì góc nhọn chỉ thẳng xuống: giọt đứng trên mũi. Cả giọt cao 22,9 nên lúc đứng phải nhích lên 1,4 cho vừa khung.
export default {
  y: "Giọt chùng xuống lấy đà, bật dậy đứng chênh vênh trên góc nhọn như con quay, chao nghiêng qua bên này rồi bên kia, mất thăng bằng đổ về nằm đúng góc và nảy nhẹ",
  spec: spec(920, {
    root: { o: "12 12", r: "140S 7, 165L 7, 345S -58, 375L -58, 495S -35, 515L -35, 605F -7, 630L 3, 750G -1, 900G 0", tx: "165L 0, 345S -1.8, 375L -1.8, 495S 1.7, 515L 1.7, 630F .2, 750G 0", ty: "140S .2, 165L .2, 290O -1.3, 515L -1.3, 630F .2, 750G -.15, 900G 0", s: "140S .97, 165L .97, 290O 1" },
  }),
  ve: {
    outline: net("bong", NET),
    "outline-duo": mang("bong", NET, 2, 'opacity=".3"') + net("bong", NET),
    fill: mang("bong", KHOI),
    "fill-duo": mang("bong", KHOI, 2, 'opacity=".4"'),
  },
};
