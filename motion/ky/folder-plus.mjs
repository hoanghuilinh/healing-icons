import { spec, net, mang, khoet } from "./_dung.mjs";
const LUNG = "M2.25 8.75v-4a2 2 0 0 1 2-2h1.951a2 2 0 0 1 1.56.748l.603.752h5.386a2 2 0 0 1 2 2v2.844", TRUOC = "M15.75 9.422V8.75a2 2 0 0 0-2-2h-9.5a2 2 0 0 0-2 2v4.5a2 2 0 0 0 2 2h5.042", CONG = "M14.75 12.25v5M17.25 14.75h-5";
// Nền outline-duo giữ góc khoét của hình gốc, để lúc dấu co hay nhấc lên không lòi góc xám ở chỗ không có nét.
const NEN = "M4.25 6.75H13.75C14.855 6.75 15.75 7.645 15.75 8.75V9.61699C15.75 9.82751 15.6987 10.1983 15.5003 10.1281C15.2656 10.0452 15.0131 10 14.75 10C13.5074 10 12.5 11.0074 12.5 12.25V12.5H12.25C11.0074 12.5 10 13.5074 10 14.75C10 14.8757 10.0103 14.999 10.0302 15.1191C10.0533 15.259 9.79222 15.25 9.65038 15.25H4.25C3.145 15.25 2.25 14.355 2.25 13.25V8.75C2.25 7.645 3.145 6.75 4.25 6.75Z";
const LUNGT = "M15.75 9.844a.75.75 0 0 1-.75-.75V6.25C15 5.561 14.439 5 13.75 5H8.364a.75.75 0 0 1-.585-.281l-.603-.752a1.24 1.24 0 0 0-.975-.467H4.25C3.561 3.5 3 4.061 3 4.75v4a.75.75 0 0 1-1.5 0v-4A2.753 2.753 0 0 1 4.25 2h1.951c.838 0 1.62.375 2.145 1.029l.378.471h5.026a2.753 2.753 0 0 1 2.75 2.75v2.844a.75.75 0 0 1-.75.75";
const TRUOCT = "M4.25 6h9.5a2.75 2.75 0 0 1 2.75 2.75v4.5A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75v-4.5A2.75 2.75 0 0 1 4.25 6";
const LUNGD = "M4.25 2A2.75 2.75 0 0 0 1.5 4.75V6.5h.08v3h14.84v-3h.08v-.25a2.75 2.75 0 0 0-2.75-2.75H8.724l-.378-.472A2.75 2.75 0 0 0 6.201 2z", TRUOCD = "M1.5 6.5h15v6.75A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75z";
// Khoảng hở 1,5 quanh dấu cộng đi theo dấu, nên dấu không bao giờ dính vào thư mục ở một màu.
const HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="${CONG}"/>`;
const CHE = `<path data-part="truoc" fill="#000" d="${TRUOCD}"/>`;
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích nắp thư mục hé ra, rồi đáp xuống và nắp khép lại",
  spec: spec(860, {
    // Dấu nằm sát mép 18: lúc động giữ lùi vào 0,1 (0,13 px ở cỡ 24) để nét làm tròn của trình duyệt không lem ra ngoài khung.
    cong: { o: "14.75 14.75", deu: 90, r: "140O -32, 440G 97, 600G 90", s: "140O .86, 330O 1.06, 500F 1", tx: "140G 0, 330O -1, 500F -.1, 857L -.1, 859L 0", ty: "140G 0, 330O -.7, 500F -.1, 857L -.1, 859L 0" },
    than: { o: "9 16", ty: "495L 0, 580O .5, 780G 0" },
    lung: { o: "9 9", up: "than", sy: "190G 1, 370O 1.15, 430G 1.14, 550F .97, 740G 1" },
    truoc: { o: "9 16", up: "than", sy: "190G 1, 370O .88, 430G .89, 550F 1.03, 740G 1" },
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG) + net("truoc", TRUOC) + net("cong", CONG, 2),
    "outline-duo": khoet(HO, mang("truoc", NEN, 2, 'opacity=".3"')) + net("lung", LUNG) + net("truoc", TRUOC) + net("cong", CONG),
    fill: khoet(HO, mang("lung", LUNGT) + mang("truoc", TRUOCT)) + net("cong", CONG, 2),
    "fill-duo": khoet(HO, mang("truoc", TRUOCD, 2, 'opacity=".4"')) + khoet(HO + CHE, mang("lung", LUNGD), "b") + net("cong", CONG),
  },
};
