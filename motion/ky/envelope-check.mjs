import { spec, net, mang, mo, khoet } from "./_dung.mjs";
const NAP = "M2.3333 7.6667 11.356 12.644c.4013.2213.8867.2213 1.288 0L21.6667 7.6667", KHUNG = "M21.6667 10.892V7a2.6667 2.6667 0 0 0-2.6667-2.6667H5a2.6667 2.6667 0 0 0-2.6667 2.6667v10a2.6667 2.6667 0 0 0 2.6667 2.6667h5.3933";
// Lớp nhạt và mảng đặc của nắp chia hai: phần trên đứng yên, phần nhọn dưới động.
const TREN = "M19 4.3333H5A2.6667 2.6667 0 0 0 2.4533 6.2L11.356 10.7773c.4013.2213.8867.2213 1.288 0L21.5467 6.2A2.6667 2.6667 0 0 0 19 4.3333", DUOI = "M2.3333 7.6667 11.356 12.644c.4013.2213.8867.2213 1.288 0L21.6667 7.6667 20.9333 6.1333H3.0667z";
const KHUNGT = "M5 3.3333A3.6667 3.6667 0 0 0 1.3333 7v10a3.6667 3.6667 0 0 0 3.6667 3.6667h5.3947a1 1 0 0 0 0-2H5c-.9187 0-1.6667-.748-1.6667-1.6667V6.828L12 10.5333L20.6667 6.828v4.0627a1 1 0 0 0 2 0V7a3.6667 3.6667 0 0 0-3.6667-3.6667z", NAPT = "M2.4 8.18 10.872 12.8547c.3533.1947.7413.292 1.128.292s.7747-.0973 1.128-.292L21.6 8.18V5.6H2.4z";
const THAND = "M5 3.3333h14A3.6667 3.6667 0 0 1 22.6667 7v10a3.6667 3.6667 0 0 1-3.6667 3.6667H5A3.6667 3.6667 0 0 1 1.3333 17v-10A3.6667 3.6667 0 0 1 5 3.3333", TREND = "M1.4 6.2933A3.6667 3.6667 0 0 1 5 3.3333h14a3.6667 3.6667 0 0 1 3.6 2.96z", NAPD = "M1.3747 6.4467 10.8733 11.6867a2.3333 2.3333 0 0 0 2.2533 0l9.4987-5.24L21.2 5.2H2.8z";
const DIA = "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667 5.3333 5.3333 0 0 0 0-10.6667", TICH = "M16.3333 18.6667l1.6667 1.6667 3-3.3333";
// Khoảng hở 1,5 quanh dấu đi theo dấu; nét tích là rãnh khoét trong mặt dấu, rút ngắn nhưng luôn còn đủ khuỷu, lúc nào cũng ra dấu tích, rồi vẽ dài ra.
const HO = '<path data-part="dau" fill="#000" d="M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667 7.3333 7.3333 0 0 0 0-14.6667"/>';
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
const dau = (c) => khoet(RANH, mang("dau", DIA, c), "t");
export default {
  y: "Dấu nhấc lên, nét tích vẽ ra một phát, dấu đóng xuống như đóng tem làm phong bì gật chúi, nắp thư hé lên rồi khép",
  spec: spec(880, {
    // Dấu nằm sát mép 24: lúc động giữ lùi vào 0,12 để nét làm tròn của trình duyệt không lem ra ngoài khung.
    dau: { o: "18.6667 18.6667", r: "150O -20, 480G 5, 640G 0", s: "150O .86, 340O .95, 480F .95, 620G 1", tx: "150G 0, 340O 0, 480F -.16, 878.3L -.16, 879.1L 0", ty: "150G 0, 340O -.6, 480F -.16, 878.3L -.16, 879.1L 0" },
    tich: { o: "18.6667 18.6667", up: "dau", d: "130G .22, 150L .22, 440O 0" },
    than: { o: "2.3333 20.6667", r: "475L 0, 570O 4, 760G -.7, 860G 0" },
    // Nắp ở bản nét trượt theo hai cạnh bên để nét không mỏng; ở bản đặc thì gập quanh nếp gấp.
    nap: { o: "12 7.6667", up: "than", ty: "475L 0, 585O -1.6, 740G .1333, 860G 0", sx: "475L 1, 585O .98, 740G 1" },
    napd: { o: "12 6.2667", up: "than", sy: "475L 1, 585O .73, 740G 1.02, 860G 1" },
  }, { tron: true }),
  ve: {
    outline: net("nap", NAP) + net("than", KHUNG) + dau(2),
    "outline-duo": mo(0.3, mang("than", TREN, 2), mang("nap", DUOI, 2)) + net("nap", NAP) + net("than", KHUNG) + dau(1),
    fill: mang("than", KHUNGT) + mang("napd", NAPT) + dau(2),
    "fill-duo": khoet(HO, mang("than", THAND, 2, 'opacity=".4"')) + mang("than", TREND) + mang("napd", NAPD) + dau(1),
  },
};
