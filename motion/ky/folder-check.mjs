import { spec, net, mang, khoet } from "./_dung.mjs";
const LUNG = "M3 11.6667v-5.3333a2.6667 2.6667 0 0 1 2.6667-2.6667h2.6013a2.6667 2.6667 0 0 1 2.08.9973l.804 1.0027h7.1813a2.6667 2.6667 0 0 1 2.6667 2.6667v3.2", TRUOC = "M21 11.6667a2.6667 2.6667 0 0 0-2.6667-2.6667h-12.6667a2.6667 2.6667 0 0 0-2.6667 2.6667v6a2.6667 2.6667 0 0 0 2.6667 2.6667h3.5027", LUNGO = LUNG.replace(/v3.2$/, "v3.0213"), TRUOCO = "M20.968 11.3547C20.812 10.0307 19.6987 9 18.3333 9h-12.6667a2.6667 2.6667 0 0 0-2.6667 2.6667v6a2.6667 2.6667 0 0 0 2.6667 2.6667h3.5027", DIA = "M17.3333 13.3333a5.3333 5.3333 0 1 0 0 10.6667 5.3333 5.3333 0 0 0 0-10.6667", TICH = "M15 18.6667l1.6667 1.6667 3-3.3333";
// Nền outline-duo giữ góc khoét của hình gốc, để lúc dấu co hay nhấc lên không lòi góc xám ở chỗ không có nét.
const NEN = "M18.3333 9C19.8067 9 21 10.1933 21 11.6667V12.3164C19.9212 11.6921 18.6693 11.3333 17.3333 11.3333C13.2833 11.3333 10 14.6164 10 18.6667C10 19.1703 10.0516 19.6619 10.1486 20.1369C10.1813 20.2976 9.9106 20.3333 9.7467 20.3333H5.6667C4.1933 20.3333 3 19.14 3 17.6667V11.6667C3 10.1933 4.1933 9 5.6667 9H18.3333Z";
const LUNGT = "M21 13.1253a1 1 0 0 1-1-1V8.3333C20 7.4147 19.252 6.6667 18.3333 6.6667H11.152a1 1 0 0 1-.78-.3747l-.804-1.0027a1.6533 1.6533 0 0 0-1.3-.6227H5.6667C4.748 4.6667 4 5.4147 4 6.3333v5.3333a1 1 0 0 1-2 0v-5.3333A3.6707 3.6707 0 0 1 5.6667 2.6667h2.6013c1.1173 0 2.16.5 2.86 1.372l.504.628h6.7013a3.6707 3.6707 0 0 1 3.6667 3.6667v3.792a1 1 0 0 1-1 1";
const TRUOCT = "M5.6667 8h12.6667a3.6667 3.6667 0 0 1 3.6667 3.6667v6A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667v-6A3.6667 3.6667 0 0 1 5.6667 8";
const LUNGD = "M5.6667 2.6667A3.6667 3.6667 0 0 0 2 6.3333V8.6667h.1067v4h19.7867v-4h.1067v-.3333a3.6667 3.6667 0 0 0-3.6667-3.6667H11.632l-.504-.6293A3.6667 3.6667 0 0 0 8.268 2.6667z", TRUOCD = "M2 8.6667h20v9A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667z";
// Khoảng hở 1,5 quanh dấu đi theo dấu; nét tích là rãnh khoét trong mặt dấu, vẽ ra từ ngắn tới dài.
const HO = '<path data-part="dau" fill="#000" d="M17.3333 11.3333a7.3333 7.3333 0 1 0 0 14.6667 7.3333 7.3333 0 0 0 0-14.6667"/>';
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
const CHE = `<path data-part="truoc" fill="#000" d="${TRUOCD}"/>`;
const dau = (c) => khoet(RANH, mang("dau", DIA, c), "t");
export default {
  y: "Dấu nhấc lên, nét tích hơi thụt lại, rồi dấu đóng mạnh xuống và nét tích vươn đủ đúng lúc chạm, thư mục chúi góc gật một cái rồi yên",
  spec: spec(880, {
    // Dấu nằm sát mép 24: lúc động giữ lùi vào 0,1 (0,13 px ở cỡ 24) để nét làm tròn của trình duyệt không lem ra ngoài khung.
    dau: { o: "17.3333 18.6667", r: "150O -20, 480G 5, 640G 0", s: "150O .86, 340O 1.02, 480F 1", tx: "150G 0, 340O -1.4667, 480F -.1333, 877L -.1333, 879L 0", ty: "150G 0, 340O -1.6, 480F -.1333, 877L -.1333, 879L 0" },
    tich: { o: "17.3333 18.6667", up: "dau", d: "150O .06, 200L .06, 480G 0" },
    than: { o: "3 21.3333", r: "475L 0, 570O 5, 760G -.8, 860G 0" },
    lung: { o: "12 12", up: "than", sy: "475L 1, 590O 1.1, 780G 1" },
    truoc: { o: "12 21.3333", up: "than" },
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG) + net("truoc", TRUOC) + dau(2),
    "outline-duo": khoet(HO, mang("truoc", NEN, 2, 'opacity=".3"')) + net("lung", LUNGO) + net("truoc", TRUOCO) + dau(1),
    fill: khoet(HO, mang("lung", LUNGT) + mang("truoc", TRUOCT)) + dau(2),
    "fill-duo": khoet(HO, mang("truoc", TRUOCD, 2, 'opacity=".4"')) + khoet(HO + CHE, mang("lung", LUNGD), "b") + dau(1),
  },
};
