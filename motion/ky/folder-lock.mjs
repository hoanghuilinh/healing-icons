import { spec, net, mang, khoet } from "./_dung.mjs";
const LUNG = "M3 11.6667v-5.3333a2.6667 2.6667 0 0 1 2.6667-2.6667h2.6013a2.6667 2.6667 0 0 1 2.08.9973l.804 1.0027h7.1813a2.6667 2.6667 0 0 1 2.6667 2.6667v3.0493", TRUOC = "M20.972 11.3827a2.6667 2.6667 0 0 0-2.6387-2.3827h-12.6667a2.6667 2.6667 0 0 0-2.6667 2.6667v6a2.6667 2.6667 0 0 0 2.6667 2.6667h5.3333", CANG = "M17 18.3333v-2a2 2 0 0 1 4 0v2", KHOA = "M21.6667 18.3333h-5.3333a1.3333 1.3333 0 0 0-1.3333 1.3333v2a1.3333 1.3333 0 0 0 1.3333 1.3333h5.3333a1.3333 1.3333 0 0 0 1.3333-1.3333v-2a1.3333 1.3333 0 0 0-1.3333-1.3333";
// Nền outline-duo giữ góc khoét của hình gốc, để lúc dấu co hay nhấc lên không lòi góc xám ở chỗ không có nét.
const NEN = "M5.6667 9H18.3333C19.8067 9 21 10.1933 21 11.6667V11.7496C20.3875 11.4819 19.7111 11.3333 19 11.3333C16.3485 11.3333 14.1781 13.3987 14.0104 16.0079C12.8018 16.7768 12 18.1281 12 19.6667V20.3333H5.6667C4.1933 20.3333 3 19.14 3 17.6667V11.6667C3 10.1933 4.1933 9 5.6667 9Z";
const LUNGT = "M21 13.1253a1 1 0 0 1-1-1V8.3333C20 7.4147 19.252 6.6667 18.3333 6.6667H11.152a1 1 0 0 1-.78-.3747l-.804-1.0027a1.6533 1.6533 0 0 0-1.3-.6227H5.6667C4.748 4.6667 4 5.4147 4 6.3333v5.3333a1 1 0 0 1-2 0v-5.3333A3.6707 3.6707 0 0 1 5.6667 2.6667h2.6013c1.1173 0 2.16.5 2.86 1.372l.504.628h6.7013a3.6707 3.6707 0 0 1 3.6667 3.6667v3.792a1 1 0 0 1-1 1";
const TRUOCT = "M5.6667 8h12.6667a3.6667 3.6667 0 0 1 3.6667 3.6667v6A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667v-6A3.6667 3.6667 0 0 1 5.6667 8";
const LUNGD = "M5.6667 2.6667A3.6667 3.6667 0 0 0 2 6.3333V8.6667h.1067v4h19.7867v-4h.1067v-.3333a3.6667 3.6667 0 0 0-3.6667-3.6667H11.632l-.504-.6293A3.6667 3.6667 0 0 0 8.268 2.6667z", TRUOCD = "M2 8.6667h20v9A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667z";
const KHOAT = "M16.3333 17.3333h5.3333A2.3333 2.3333 0 0 1 24 19.6667v2A2.3333 2.3333 0 0 1 21.6667 24h-5.3333a2.3333 2.3333 0 0 1-2.3333-2.3333v-2A2.3333 2.3333 0 0 1 16.3333 17.3333";
// Khoảng hở 1,5 quanh ổ khoá đi theo càng và thân khoá, nên khoá không dính vào thư mục ở một màu.
const HO = [["cang", CANG], ["khoa", KHOA]].map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join("");
const CHE = `<path data-part="truoc" fill="#000" d="${TRUOCD}"/>`;
export default {
  y: "Càng khoá bật mở thả cho thư mục nhấc lên hé nắp, rồi càng sập xuống khoá lại, nắp đóng chặt và cả hai lún một nhịp",
  spec: spec(900, {
    // Dấu nằm sát mép 24: lúc động giữ lùi vào 0,1 (0,13 px ở cỡ 24) để nét làm tròn của trình duyệt không lem ra ngoài khung.
    khoa: { o: "19 24", tx: "2L -.1333, 897L -.1333, 899L 0", ty: "2L -.1333, 60G -.3333, 500L -.3333, 590O -.5333, 640L -.5333, 770G -.3333, 860G -.1333, 897L -.1333, 899L 0", sy: "130O .88, 290O 1, 515L 1, 590O .84, 630G .86, 790G 1" },
    cang: { o: "21 18.3333", up: "khoa", r: "130G 0, 340G 32, 420G 31, 520F 0" },
    than: { o: "12 21.3333", ty: "165G 0, 310O -1.6, 420G -1.5333, 525F 0, 590O .8, 710G -.1333, 810G 0", sy: "525L 1, 590O .95, 710G 1" },
    lung: { o: "12 12", up: "than", sy: "190G 1, 350O 1.07, 420G 1.07, 535F .97, 700G 1" },
    truoc: { o: "12 21.3333", up: "than", sy: "190G 1, 350O .98, 420G .98, 535F 1.02, 700G 1" },
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG) + net("truoc", TRUOC) + net("cang", CANG, 2) + net("khoa", KHOA, 2),
    "outline-duo": khoet(HO, mang("truoc", NEN, 2, 'opacity=".3"')) + mang("khoa", KHOA, 2, 'opacity=".3"') + net("lung", LUNG) + net("truoc", TRUOC) + net("cang", CANG) + net("khoa", KHOA),
    fill: khoet(HO, mang("lung", LUNGT) + mang("truoc", TRUOCT)) + net("cang", CANG, 2) + mang("khoa", KHOAT, 2),
    "fill-duo": khoet(HO, mang("truoc", TRUOCD, 2, 'opacity=".4"')) + khoet(HO + CHE, mang("lung", LUNGD), "b") + net("cang", CANG) + mang("khoa", KHOAT),
  },
};
