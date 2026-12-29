import { spec, net, mang, mo, AN } from "./_dung.mjs";
const CAN = "m15.75 15.75-4.111-4.111", KINH = "M7.75 13.25a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11", SANG = "M4.95 7.95a2.8 2.8 0 0 1 2.6-3";
export default {
  y: "Kính lúp lia một bên rồi lia ngược lại tìm, dừng gấp, mặt kính phóng vào soi kỹ, vệt sáng lướt qua",
  spec: spec(1100, {
    root: { o: "16.4 16.4", r: "170G 10, 420S -14, 600G 2, 700S 0", s: "170G .84, 480G .86, 640O 1" },
    kinh: { o: "11.64 11.64", s: "520G 1, 600G .94, 740O 1.1, 860G 1.07, 1060S 1" },
    sang: { o: "11.64 11.64", s: "520G 1, 600G .94, 740O 1.1, 860G 1.07, 1060S 1", d: "0L 1, 640L 1, 780O 0, 860L 0, 1040F -1", op: "630L 0, 640L 1, 1040L 1, 1050L 0" },
  }),
  ve: {
    outline: net("can", CAN, 2) + net("kinh", KINH) + net("sang", SANG, 2, AN),
    "outline-duo": mang("kinh", KINH, 2, 'opacity=".3"') + net("can", CAN) + net("kinh", KINH) + net("sang", SANG, 1, AN),
    fill: mang("can", "M11.108 11.108a.75.75 0 0 1 1.06 0l4.112 4.112a.75.75 0 1 1-1.06 1.06l-4.112-4.111a.75.75 0 0 1 0-1.06", 2) + mang("kinh", "M1.5 7.75a6.25 6.25 0 1 1 12.5 0 6.25 6.25 0 0 1-12.5 0M7.75 3a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5", 1, 'fill-rule="evenodd"') + net("sang", SANG, 2, AN),
    "fill-duo": mang("kinh", "M1.5 7.75a6.25 6.25 0 1 1 12.5 0 6.25 6.25 0 0 1-12.5 0", 2, 'opacity=".4"') + mang("can", "m11.607 12.668 3.613 3.612a.75.75 0 0 0 1.06-1.06l-3.612-3.613q-.467.594-1.06 1.061") + net("sang", SANG, 1, AN),
  },
};
