import { spec, net, mang, khoet } from "./_dung.mjs";
const LUNG = "M2.25 8.75v-4a2 2 0 0 1 2-2h1.951a2 2 0 0 1 1.56.748l.603.752h5.386a2 2 0 0 1 2 2v2.4", TRUOC = "M15.75 8.75a2 2 0 0 0-2-2h-9.5a2 2 0 0 0-2 2v4.5a2 2 0 0 0 2 2h2.627", LUNGO = LUNG.replace(/v2.4$/, "v2.266"), TRUOCO = "M15.726 8.516C15.609 7.523 14.774 6.75 13.75 6.75h-9.5a2 2 0 0 0-2 2v4.5a2 2 0 0 0 2 2h2.627", DIA = "M13 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8", TICH = "M11.25 14l1.25 1.25 2.25-2.5";
// Nền outline-duo giữ góc khoét của hình gốc, để lúc dấu co hay nhấc lên không lòi góc xám ở chỗ không có nét.
const NEN = "M13.75 6.75C14.855 6.75 15.75 7.645 15.75 8.75V9.2373C14.9409 8.7691 14.002 8.5 13 8.5C9.96251 8.5 7.5 10.9623 7.5 14C7.5 14.3777 7.53873 14.7464 7.61142 15.1027C7.63599 15.2232 7.43297 15.25 7.31005 15.25H4.25C3.145 15.25 2.25 14.355 2.25 13.25V8.75C2.25 7.645 3.145 6.75 4.25 6.75H13.75Z";
const LUNGT = "M15.75 9.844a.75.75 0 0 1-.75-.75V6.25C15 5.561 14.439 5 13.75 5H8.364a.75.75 0 0 1-.585-.281l-.603-.752a1.24 1.24 0 0 0-.975-.467H4.25C3.561 3.5 3 4.061 3 4.75v4a.75.75 0 0 1-1.5 0v-4A2.753 2.753 0 0 1 4.25 2h1.951c.838 0 1.62.375 2.145 1.029l.378.471h5.026a2.753 2.753 0 0 1 2.75 2.75v2.844a.75.75 0 0 1-.75.75";
const TRUOCT = "M4.25 6h9.5a2.75 2.75 0 0 1 2.75 2.75v4.5A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75v-4.5A2.75 2.75 0 0 1 4.25 6";
const LUNGD = "M4.25 2A2.75 2.75 0 0 0 1.5 4.75V6.5h.08v3h14.84v-3h.08v-.25a2.75 2.75 0 0 0-2.75-2.75H8.724l-.378-.472A2.75 2.75 0 0 0 6.201 2z", TRUOCD = "M1.5 6.5h15v6.75A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75z";
// Khoảng hở 1,5 quanh dấu đi theo dấu; nét tích là rãnh khoét trong mặt dấu, vẽ ra từ ngắn tới dài.
const HO = '<path data-part="dau" fill="#000" d="M13 8.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11"/>';
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
const CHE = `<path data-part="truoc" fill="#000" d="${TRUOCD}"/>`;
const dau = (c) => khoet(RANH, mang("dau", DIA, c), "t");
export default {
  y: "Dấu nhấc lên, nét tích rút ngắn, rồi dấu đóng mạnh xuống và nét tích vẽ trọn đúng lúc chạm, thư mục chúi góc gật một cái rồi yên",
  spec: spec(880, {
    // Dấu nằm sát mép 18: lúc động giữ lùi vào 0,1 (0,13 px ở cỡ 24) để nét làm tròn của trình duyệt không lem ra ngoài khung.
    dau: { o: "13 14", r: "150O -20, 480G 5, 640G 0", s: "150O .86, 340O 1.02, 480F 1", tx: "150G 0, 340O -1.1, 480F -.1, 877L -.1, 879L 0", ty: "150G 0, 340O -1.2, 480F -.1, 877L -.1, 879L 0" },
    tich: { o: "13 14", up: "dau", d: "150O .63, 330L .63, 480G 0" },
    than: { o: "2.25 16", r: "475L 0, 570O 3.6, 760G -.6, 860G 0" },
    lung: { o: "9 9", up: "than", sy: "475L 1, 590O 1.1, 780G 1" },
    truoc: { o: "9 16", up: "than" },
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG) + net("truoc", TRUOC) + dau(2),
    "outline-duo": khoet(HO, mang("truoc", NEN, 2, 'opacity=".3"')) + net("lung", LUNGO) + net("truoc", TRUOCO) + dau(1),
    fill: khoet(HO, mang("lung", LUNGT) + mang("truoc", TRUOCT)) + dau(2),
    "fill-duo": khoet(HO, mang("truoc", TRUOCD, 2, 'opacity=".4"')) + khoet(HO + CHE, mang("lung", LUNGD), "b") + dau(1),
  },
};
