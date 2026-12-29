import { spec, net, mang, khoet } from "./_dung.mjs";
const LUNG = "M2.25 8.75v-4a2 2 0 0 1 2-2h1.951a2 2 0 0 1 1.56.748l.603.752h5.386a2 2 0 0 1 2 2v2.844", TRUOC = "M15.75 8.75a2 2 0 0 0-2-2h-9.5a2 2 0 0 0-2 2v4.5a2 2 0 0 0 2 2h5.042", LUNGO = LUNG.replace(/v2.844$/, "v3.161"), TEN = "M14.75 17.25v-5M17.25 14.75l-2.5 2.5-2.5-2.5";
// Nền outline-duo giữ góc khoét của hình gốc, để lúc dấu co hay nhấc lên không lòi góc xám ở chỗ không có nét.
const NEN = "M4.25 6.75H13.75C14.855 6.75 15.75 7.645 15.75 8.75V9.58824C15.75 9.74343 15.7205 9.90133 15.6282 10.0261C15.5844 10.0853 15.5374 10.1315 15.503 10.1198C15.2676 10.0394 15.0141 10 14.75 10C13.5074 10 12.5 11.0074 12.5 12.25V12.5138C11.844 12.4409 11.162 12.656 10.659 13.159C10.0916 13.7264 9.89063 14.5213 10.056 15.25H4.25C3.145 15.25 2.25 14.355 2.25 13.25V8.75C2.25 7.645 3.145 6.75 4.25 6.75Z";
const LUNGT = "M15.75 9.844a.75.75 0 0 1-.75-.75V6.25C15 5.561 14.439 5 13.75 5H8.364a.75.75 0 0 1-.585-.281l-.603-.752a1.24 1.24 0 0 0-.975-.467H4.25C3.561 3.5 3 4.061 3 4.75v4a.75.75 0 0 1-1.5 0v-4A2.753 2.753 0 0 1 4.25 2h1.951c.838 0 1.62.375 2.145 1.029l.378.471h5.026a2.753 2.753 0 0 1 2.75 2.75v2.844a.75.75 0 0 1-.75.75";
const TRUOCT = "M4.25 6h9.5a2.75 2.75 0 0 1 2.75 2.75v4.5A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75v-4.5A2.75 2.75 0 0 1 4.25 6";
const LUNGD = "M4.25 2A2.75 2.75 0 0 0 1.5 4.75V6.5h.08v3h14.84v-3h.08v-.25a2.75 2.75 0 0 0-2.75-2.75H8.724l-.378-.472A2.75 2.75 0 0 0 6.201 2z", TRUOCD = "M1.5 6.5h15v6.75A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75z";
// Khoảng hở 1,5 quanh mũi tên đi theo mũi tên, nên không bao giờ dính vào thư mục ở một màu.
const HO = `<path data-part="ten" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="${TEN}"/>`;
const CHE = `<path data-part="truoc" fill="#000" d="${TRUOCD}"/>`;
export default {
  y: "Mũi tên co mình nhấc lên rồi rơi thẳng vào thư mục, thư mục lún nặng xuống rồi bật lại",
  spec: spec(900, {
    // Dấu nằm sát mép 18: lúc động giữ lùi vào 0,1 (0,13 px ở cỡ 24) để nét làm tròn của trình duyệt không lem ra ngoài khung.
    ten: { o: "14.75 18", tx: "190O -.3, 230L -.3, 370F -.1, 897L -.1, 899L 0", ty: "190O -2.4, 230G -2.4, 370F -.12, 897L -.12, 899L 0", sy: "190O .82, 230G .82, 360F 1, 440O .8, 500G .82, 720G 1" },
    than: { o: "9 16", ty: "365L 0, 480O .8, 660G -.12, 800G 0", sy: "365L 1, 480O .94, 660G 1.01, 820G 1", sx: "365L 1, 480O 1.02, 660G 1" },
    lung: { o: "9 9", up: "than", sy: "365L 1, 490O 1.08, 680G 1" },
    truoc: { o: "9 16", up: "than", sy: "365L 1, 490O .97, 680G 1" },
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG) + net("truoc", TRUOC) + net("ten", TEN, 2),
    "outline-duo": khoet(HO, mang("truoc", NEN, 2, 'opacity=".3"')) + net("lung", LUNGO) + net("truoc", TRUOC) + net("ten", TEN),
    fill: khoet(HO, mang("lung", LUNGT) + mang("truoc", TRUOCT)) + net("ten", TEN, 2),
    "fill-duo": khoet(HO, mang("truoc", TRUOCD, 2, 'opacity=".4"')) + khoet(HO + CHE, mang("lung", LUNGD), "b") + net("ten", TEN),
  },
};
