import { spec, net, mang, khoet } from "./_dung.mjs";
const LUNG = "M3 11.6667v-5.3333a2.6667 2.6667 0 0 1 2.6667-2.6667h2.6013a2.6667 2.6667 0 0 1 2.08.9973l.804 1.0027h7.1813a2.6667 2.6667 0 0 1 2.6667 2.6667v3.792", TRUOC = "M21 12.5627V11.6667a2.6667 2.6667 0 0 0-2.6667-2.6667h-12.6667a2.6667 2.6667 0 0 0-2.6667 2.6667v6a2.6667 2.6667 0 0 0 2.6667 2.6667h6.7227", CONG = "M19.6667 16.3333v6.6667M23 19.6667h-6.6667";
// Nền outline-duo giữ góc khoét của hình gốc, để lúc dấu co hay nhấc lên không lòi góc xám ở chỗ không có nét.
const NEN = "M5.6667 9H18.3333C19.8067 9 21 10.1933 21 11.6667V12.8227C21 13.1033 20.9316 13.5977 20.6671 13.5041C20.3541 13.3936 20.0175 13.3333 19.6667 13.3333C18.0099 13.3333 16.6667 14.6765 16.6667 16.3333V16.6667H16.3333C14.6765 16.6667 13.3333 18.0099 13.3333 19.6667C13.3333 19.8343 13.3471 19.9987 13.3736 20.1588C13.4044 20.3453 13.0563 20.3333 12.8672 20.3333H5.6667C4.1933 20.3333 3 19.14 3 17.6667V11.6667C3 10.1933 4.1933 9 5.6667 9Z";
const LUNGT = "M21 13.1253a1 1 0 0 1-1-1V8.3333C20 7.4147 19.252 6.6667 18.3333 6.6667H11.152a1 1 0 0 1-.78-.3747l-.804-1.0027a1.6533 1.6533 0 0 0-1.3-.6227H5.6667C4.748 4.6667 4 5.4147 4 6.3333v5.3333a1 1 0 0 1-2 0v-5.3333A3.6707 3.6707 0 0 1 5.6667 2.6667h2.6013c1.1173 0 2.16.5 2.86 1.372l.504.628h6.7013a3.6707 3.6707 0 0 1 3.6667 3.6667v3.792a1 1 0 0 1-1 1";
const TRUOCT = "M5.6667 8h12.6667a3.6667 3.6667 0 0 1 3.6667 3.6667v6A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667v-6A3.6667 3.6667 0 0 1 5.6667 8";
const LUNGD = "M5.6667 2.6667A3.6667 3.6667 0 0 0 2 6.3333V8.6667h.1067v4h19.7867v-4h.1067v-.3333a3.6667 3.6667 0 0 0-3.6667-3.6667H11.632l-.504-.6293A3.6667 3.6667 0 0 0 8.268 2.6667z", TRUOCD = "M2 8.6667h20v9A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667z";
// Khoảng hở 1,5 quanh dấu cộng đi theo dấu, nên dấu không bao giờ dính vào thư mục ở một màu.
const HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${CONG}"/>`;
const CHE = `<path data-part="truoc" fill="#000" d="${TRUOCD}"/>`;
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích nắp thư mục hé ra, rồi đáp xuống và nắp khép lại",
  spec: spec(860, {
    // Dấu nằm sát mép 24: lúc động giữ lùi vào 0,1 (0,13 px ở cỡ 24) để nét làm tròn của trình duyệt không lem ra ngoài khung.
    cong: { o: "19.6667 19.6667", deu: 90, r: "140O -32, 440G 97, 600G 90", s: "140O .86, 330O 1.06, 500F 1", tx: "140G 0, 330O -1.3333, 500F -.1333, 857L -.1333, 859L 0", ty: "140G 0, 330O -.9333, 500F -.1333, 857L -.1333, 859L 0" },
    than: { o: "12 21.3333", ty: "495L 0, 580O .6667, 780G 0" },
    lung: { o: "12 12", up: "than", sy: "190G 1, 370O 1.15, 430G 1.14, 550F .97, 740G 1" },
    truoc: { o: "12 21.3333", up: "than", sy: "190G 1, 370O .88, 430G .89, 550F 1.03, 740G 1" },
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG) + net("truoc", TRUOC) + net("cong", CONG, 2),
    "outline-duo": khoet(HO, mang("truoc", NEN, 2, 'opacity=".3"')) + net("lung", LUNG) + net("truoc", TRUOC) + net("cong", CONG),
    fill: khoet(HO, mang("lung", LUNGT) + mang("truoc", TRUOCT)) + net("cong", CONG, 2),
    "fill-duo": khoet(HO, mang("truoc", TRUOCD, 2, 'opacity=".4"')) + khoet(HO + CHE, mang("lung", LUNGD), "b") + net("cong", CONG),
  },
};
