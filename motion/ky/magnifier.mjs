import { spec, net, mang } from "./_dung.mjs";
const CAN = "m15.75 15.75-4.111-4.111", KINH = "M7.75 13.25a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11";
export default {
  y: "Kính lúp đảo một vòng nhỏ để tìm, dừng gấp, mặt kính phóng vào nhìn kỹ rồi lùi về",
  spec: spec(1080, {
    root: { o: "9 9", s: "150O .84, 620G .84, 800O 1", tx: "150G 0, 270S -1.7, 500S 1.7, 680S -.2, 800G 0", ty: "150G 0, 270S .4, 390S -1.6, 610S 1.3, 740S 0", r: "150G 0, 290S 7, 520S -8, 720S 1.5, 820G 0" },
    kinh: { o: "11.64 11.64", s: "620G .96, 800O 1.1, 890G 1.09, 1060G 1" },
  }),
  ve: {
    outline: net("can", CAN, 2) + net("kinh", KINH),
    "outline-duo": mang("kinh", KINH, 2, 'opacity=".3"') + net("can", CAN) + net("kinh", KINH),
    fill: mang("can", "M11.108 11.108a.75.75 0 0 1 1.06 0l4.112 4.112a.75.75 0 1 1-1.06 1.06l-4.112-4.111a.75.75 0 0 1 0-1.06", 2) + mang("kinh", "M1.5 7.75a6.25 6.25 0 1 1 12.5 0 6.25 6.25 0 0 1-12.5 0M7.75 3a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5", 1, 'fill-rule="evenodd"'),
    "fill-duo": mang("kinh", "M1.5 7.75a6.25 6.25 0 1 1 12.5 0 6.25 6.25 0 0 1-12.5 0", 2, 'opacity=".4"') + mang("can", "m11.607 12.668 3.613 3.612a.75.75 0 0 0 1.06-1.06l-3.612-3.613q-.467.594-1.06 1.061"),
  },
};
