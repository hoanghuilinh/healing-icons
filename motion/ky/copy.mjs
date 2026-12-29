import { spec, net, mang, mo, AN } from "./_dung.mjs";
const SAU = "M2.25 6.75V13.25C2.25 14.355 3.145 15.25 4.25 15.25H11.75", TRUOC = "M7.25 12.25H13.75C14.8546 12.25 15.75 11.355 15.75 10.25V4.75C15.75 3.645 14.8546 2.75 13.75 2.75H7.25C6.1454 2.75 5.25 3.645 5.25 4.75V10.25C5.25 11.355 6.1454 12.25 7.25 12.25Z", TRUOCT = "M13.75 2H7.25C5.73122 2 4.5 3.23122 4.5 4.75V10.25C4.5 11.7688 5.73122 13 7.25 13H13.75C15.2688 13 16.5 11.7688 16.5 10.25V4.75C16.5 3.23122 15.2688 2 13.75 2Z";
// Lúc tách ra, hai mép vốn khuất dưới tờ trước lộ dần, thành một tờ giấy đủ góc. Tờ sau khi ấy vẽ bằng hai nét cùng phủ trọn chữ L, mỗi nét dài thêm ở một đầu: chồng cả cạnh nên không có mối nối gồ lên.
const NUA1 = "M11.75 15.25H4.25a2 2 0 0 1-2-2V6.75a1.5 1.5 0 0 1 1.5-1.5h1.5", NUA2 = "M2.25 6.75V13.25a2 2 0 0 0 2 2H11.75a1.5 1.5 0 0 0 1.5-1.5v-2.7";
const L = 14 + Math.PI, D1 = [L, L + 0.75 * Math.PI + 1.5], D2 = [L, L + 0.75 * Math.PI + 2.7];
const nua = ([ngan, het]) => { const d = (1 - ngan / het).toFixed(4); return { o: "7 11", up: "sau", d: `0L ${d}, 145L ${d}, 340O 0, 385G 0, 550F ${d}`, op: "144L 0, 145L 1, 554L 1, 555L 0" }; };
const sau = (c) => net("goc", SAU, c) + net("nua1", NUA1, c, AN) + net("nua2", NUA2, c, AN);
export default {
  y: "Hai tờ giấy khép sát lấy đà, tờ sau trượt hẳn ra khỏi tờ trước để lộ đủ góc rồi khớp lại",
  spec: spec(820, {
    truoc: { o: "10.5 7.5", tx: "120O -.45, 340O 1.25, 385G 1.25, 550F -.35, 700G 0", ty: "120O .45, 340O -1.75, 385G -1.75, 550F .35, 700G 0" },
    sau: { o: "7 11", tx: "120O .45, 340O -1.25, 385G -1.25, 550F .35, 700G 0", ty: "120O -.45, 340O 1.6, 385G 1.6, 550F -.35, 700G 0" },
    goc: { o: "7 11", up: "sau", op: "0L 1, 145L 1, 146L 0, 553L 0, 554L 1" },
    nua1: nua(D1), nua2: nua(D2),
  }, { tron: true }),
  ve: {
    outline: sau(2) + net("truoc", TRUOC),
    "outline-duo": sau(1) + mang("truoc", TRUOC, 2, 'opacity=".3"') + net("truoc", TRUOC),
    fill: sau(2) + mang("truoc", TRUOCT),
    "fill-duo": mo(0.4, sau(2)) + mang("truoc", TRUOCT),
  },
};
