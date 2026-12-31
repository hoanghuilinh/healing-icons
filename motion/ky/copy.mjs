import { spec, net, mang, mo, AN } from "./_dung.mjs";
const SAU = "M3 9V17.6667C3 19.14 4.1933 20.3333 5.6667 20.3333H15.6667", TRUOC = "M9.6667 16.3333H18.3333C19.8061 16.3333 21 15.14 21 13.6667V6.3333C21 4.86 19.8061 3.6667 18.3333 3.6667H9.6667C8.1939 3.6667 7 4.86 7 6.3333V13.6667C7 15.14 8.1939 16.3333 9.6667 16.3333Z", TRUOCT = "M18.3333 2.6667H9.6667C7.6416 2.6667 6 4.3083 6 6.3333V13.6667C6 15.6917 7.6416 17.3333 9.6667 17.3333H18.3333C20.3584 17.3333 22 15.6917 22 13.6667V6.3333C22 4.3083 20.3584 2.6667 18.3333 2.6667Z";
// Lúc tách ra, hai mép vốn khuất dưới tờ trước lộ dần, thành một tờ giấy đủ góc. Tờ sau khi ấy vẽ bằng hai nét cùng phủ trọn chữ L, mỗi nét dài thêm ở một đầu: chồng cả cạnh nên không có mối nối gồ lên.
const NUA1 = "M15.6667 20.3333H5.6667a2.6667 2.6667 0 0 1-2.6667-2.6667V9a2 2 0 0 1 2-2h2", NUA2 = "M3 9V17.6667a2.6667 2.6667 0 0 0 2.6667 2.6667H15.6667a2 2 0 0 0 2-2v-3.6";
const L = 14 + Math.PI, D1 = [L, L + 0.75 * Math.PI + 1.5], D2 = [L, L + 0.75 * Math.PI + 2.7];
const nua = ([ngan, het]) => { const d = (1 - ngan / het).toFixed(4); return { o: "9.3333 14.6667", up: "sau", d: `0L ${d}, 145L ${d}, 340O 0, 385G 0, 550F ${d}`, op: "144L 0, 145L 1, 554L 1, 555L 0" }; };
const sau = (c) => net("goc", SAU, c) + net("nua1", NUA1, c, AN) + net("nua2", NUA2, c, AN);
export default {
  y: "Hai tờ giấy khép sát lấy đà, tờ sau trượt hẳn ra khỏi tờ trước để lộ đủ góc rồi khớp lại",
  spec: spec(820, {
    truoc: { o: "14 10", tx: "120O -.2667, 340O 1.6667, 385G 1.6667, 550F -.2, 700G 0", ty: "120O .2667, 340O -2.3333, 385G -2.3333, 550F .2, 700G 0" },
    sau: { o: "9.3333 14.6667", tx: "120O .2667, 340O -1.6667, 385G -1.6667, 550F .2, 700G 0", ty: "120O -.2667, 340O 2.1333, 385G 2.1333, 550F -.2, 700G 0" },
    goc: { o: "9.3333 14.6667", up: "sau", op: "0L 1, 145L 1, 146L 0, 553L 0, 554L 1" },
    nua1: nua(D1), nua2: nua(D2),
  }, { tron: true }),
  ve: {
    outline: sau(2) + net("truoc", TRUOC),
    "outline-duo": sau(1) + mang("truoc", TRUOC, 2, 'opacity=".3"') + net("truoc", TRUOC),
    fill: sau(2) + mang("truoc", TRUOCT),
    "fill-duo": mo(0.4, sau(2)) + mang("truoc", TRUOCT),
  },
};
