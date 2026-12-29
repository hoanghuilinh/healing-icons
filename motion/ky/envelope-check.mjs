import { spec, net, mang, mo, khoet } from "./_dung.mjs";
const NAP = "M1.75 5.75 8.517 9.483c.301.166.665.166.966 0L16.25 5.75", KHUNG = "M16.25 8.169V5.25a2 2 0 0 0-2-2H3.75a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h4.045";
// Lớp nhạt và mảng đặc của nắp chia hai: phần trên đứng yên, phần nhọn dưới động.
const TREN = "M14.25 3.25H3.75A2 2 0 0 0 1.84 4.65L8.517 8.083c.301.166.665.166.966 0L16.16 4.65A2 2 0 0 0 14.25 3.25", DUOI = "M1.75 5.75 8.517 9.483c.301.166.665.166.966 0L16.25 5.75 15.7 4.6H2.3z";
const KHUNGT = "M3.75 2.5A2.75 2.75 0 0 0 1 5.25v7.5a2.75 2.75 0 0 0 2.75 2.75h4.046a.75.75 0 0 0 0-1.5H3.75c-.689 0-1.25-.561-1.25-1.25V5.121l5.654 3.12a1.76 1.76 0 0 0 1.692 0L15.5 5.121v3.047a.75.75 0 0 0 1.5 0V5.25a2.75 2.75 0 0 0-2.75-2.75z", NAPT = "M1.8 6.135 8.154 9.641c.265.146.556.219.846.219s.581-.073.846-.219L16.2 6.135V4.2H1.8z";
const THAND = "M3.75 2.5h10.5A2.75 2.75 0 0 1 17 5.25v7.5a2.75 2.75 0 0 1-2.75 2.75H3.75A2.75 2.75 0 0 1 1 12.75v-7.5A2.75 2.75 0 0 1 3.75 2.5", TREND = "M1.05 4.72A2.75 2.75 0 0 1 3.75 2.5h10.5a2.75 2.75 0 0 1 2.7 2.22z", NAPD = "M1.031 4.835 8.155 8.765a1.75 1.75 0 0 0 1.69 0l7.124-3.93L15.9 3.9H2.1z";
const DIA = "M14 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8", TICH = "M12.25 14l1.25 1.25 2.25-2.5";
// Khoảng hở 1,5 quanh dấu đi theo dấu; nét tích là rãnh khoét trong mặt dấu, rút ngắn nhưng luôn còn đủ khuỷu, lúc nào cũng ra dấu tích, rồi vẽ dài ra.
const HO = '<path data-part="dau" fill="#000" d="M14 8.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11"/>';
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
const dau = (c) => khoet(RANH, mang("dau", DIA, c), "t");
export default {
  y: "Dấu nhấc lên, nét tích vẽ ra một phát, dấu đóng xuống như đóng tem làm phong bì gật chúi, nắp thư hé lên rồi khép",
  spec: spec(880, {
    // Dấu nằm sát mép 18: lúc động giữ lùi vào 0,12 để nét làm tròn của trình duyệt không lem ra ngoài khung.
    dau: { o: "14 14", r: "150O -20, 480G 5, 640G 0", s: "150O .86, 340O .95, 480F .95, 620G 1", tx: "150G 0, 340O 0, 480F -.12, 878.3L -.12, 879.1L 0", ty: "150G 0, 340O -.45, 480F -.12, 878.3L -.12, 879.1L 0" },
    tich: { o: "14 14", up: "dau", d: "130G .22, 150L .22, 440O 0" },
    than: { o: "1.75 15.5", r: "475L 0, 570O 4, 760G -.7, 860G 0" },
    // Nắp ở bản nét trượt theo hai cạnh bên để nét không mỏng; ở bản đặc thì gập quanh nếp gấp.
    nap: { o: "9 5.75", up: "than", ty: "475L 0, 585O -1.2, 740G .1, 860G 0", sx: "475L 1, 585O .98, 740G 1" },
    napd: { o: "9 4.7", up: "than", sy: "475L 1, 585O .73, 740G 1.02, 860G 1" },
  }, { tron: true }),
  ve: {
    outline: net("nap", NAP) + net("than", KHUNG) + dau(2),
    "outline-duo": mo(0.3, mang("than", TREN, 2), mang("nap", DUOI, 2)) + net("nap", NAP) + net("than", KHUNG) + dau(1),
    fill: mang("than", KHUNGT) + mang("napd", NAPT) + dau(2),
    "fill-duo": khoet(HO, mang("than", THAND, 2, 'opacity=".4"')) + mang("than", TREND) + mang("napd", NAPD) + dau(1),
  },
};
