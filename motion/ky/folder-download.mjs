import { spec, net, mang, khoet } from "./_dung.mjs";
const LUNG = "M3 11.6667v-5.3333a2.6667 2.6667 0 0 1 2.6667-2.6667h2.6013a2.6667 2.6667 0 0 1 2.08.9973l.804 1.0027h7.1813a2.6667 2.6667 0 0 1 2.6667 2.6667v3.792", TRUOC = "M21 11.6667a2.6667 2.6667 0 0 0-2.6667-2.6667h-12.6667a2.6667 2.6667 0 0 0-2.6667 2.6667v6a2.6667 2.6667 0 0 0 2.6667 2.6667h6.7227", LUNGO = LUNG.replace(/v3.792$/, "v4.2147"), TEN = "M19.6667 23v-6.6667M23 19.6667l-3.3333 3.3333-3.3333-3.3333";
// Nền outline-duo giữ góc khoét của hình gốc, để lúc dấu co hay nhấc lên không lòi góc xám ở chỗ không có nét.
const NEN = "M5.6667 9H18.3333C19.8067 9 21 10.1933 21 11.6667V12.7843C21 12.9912 20.9607 13.2018 20.8376 13.3681C20.7792 13.4471 20.7165 13.5087 20.6707 13.4931C20.3568 13.3859 20.0188 13.3333 19.6667 13.3333C18.0099 13.3333 16.6667 14.6765 16.6667 16.3333V16.6851C15.792 16.5879 14.8827 16.8747 14.212 17.5453C13.4555 18.3019 13.1875 19.3617 13.408 20.3333H5.6667C4.1933 20.3333 3 19.14 3 17.6667V11.6667C3 10.1933 4.1933 9 5.6667 9Z";
const LUNGT = "M21 13.1253a1 1 0 0 1-1-1V8.3333C20 7.4147 19.252 6.6667 18.3333 6.6667H11.152a1 1 0 0 1-.78-.3747l-.804-1.0027a1.6533 1.6533 0 0 0-1.3-.6227H5.6667C4.748 4.6667 4 5.4147 4 6.3333v5.3333a1 1 0 0 1-2 0v-5.3333A3.6707 3.6707 0 0 1 5.6667 2.6667h2.6013c1.1173 0 2.16.5 2.86 1.372l.504.628h6.7013a3.6707 3.6707 0 0 1 3.6667 3.6667v3.792a1 1 0 0 1-1 1";
const TRUOCT = "M5.6667 8h12.6667a3.6667 3.6667 0 0 1 3.6667 3.6667v6A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667v-6A3.6667 3.6667 0 0 1 5.6667 8";
const LUNGD = "M5.6667 2.6667A3.6667 3.6667 0 0 0 2 6.3333V8.6667h.1067v4h19.7867v-4h.1067v-.3333a3.6667 3.6667 0 0 0-3.6667-3.6667H11.632l-.504-.6293A3.6667 3.6667 0 0 0 8.268 2.6667z", TRUOCD = "M2 8.6667h20v9A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667z";
// Khoảng hở 1,5 quanh mũi tên đi theo mũi tên, nên không bao giờ dính vào thư mục ở một màu.
const HO = `<path data-part="ten" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${TEN}"/>`;
const CHE = `<path data-part="truoc" fill="#000" d="${TRUOCD}"/>`;
export default {
  y: "Mũi tên co mình nhấc lên rồi rơi thẳng vào thư mục, thư mục lún nặng xuống rồi bật lại",
  spec: spec(900, {
    // Dấu nằm sát mép 24: lúc động giữ lùi vào 0,1 (0,13 px ở cỡ 24) để nét làm tròn của trình duyệt không lem ra ngoài khung.
    ten: { o: "19.6667 24", tx: "190O -.4, 230L -.4, 370F -.1333, 897L -.1333, 899L 0", ty: "190O -3.2, 230G -3.2, 370F -.16, 897L -.16, 899L 0", sy: "190O .82, 230G .82, 360F 1, 440O .8, 500G .82, 720G 1" },
    than: { o: "12 21.3333", ty: "365L 0, 480O 1.0667, 660G -.16, 800G 0", sy: "365L 1, 480O .94, 660G 1.01, 820G 1", sx: "365L 1, 480O 1.02, 660G 1" },
    lung: { o: "12 12", up: "than", sy: "365L 1, 490O 1.08, 680G 1" },
    truoc: { o: "12 21.3333", up: "than", sy: "365L 1, 490O .97, 680G 1" },
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG) + net("truoc", TRUOC) + net("ten", TEN, 2),
    "outline-duo": khoet(HO, mang("truoc", NEN, 2, 'opacity=".3"')) + net("lung", LUNGO) + net("truoc", TRUOC) + net("ten", TEN),
    fill: khoet(HO, mang("lung", LUNGT) + mang("truoc", TRUOCT)) + net("ten", TEN, 2),
    "fill-duo": khoet(HO, mang("truoc", TRUOCD, 2, 'opacity=".4"')) + khoet(HO + CHE, mang("lung", LUNGD), "b") + net("ten", TEN),
  },
};
