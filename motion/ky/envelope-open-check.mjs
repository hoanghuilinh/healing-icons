import { spec, net, mang, khoet } from "./_dung.mjs";
const NAP = "M1.75 6.75c0-.728.396-1.361 1.034-1.713L8.517 1.874c.301-.166.665-.166.966 0l5.733 3.163c.638.352 1.034.984 1.034 1.713", THAN = "M7.876 15.25H3.75a2 2 0 0 1-2-2v-6.5L8.617 9.5915a1 1 0 0 0 .765 0L16.249 6.75V8.1687";
// Nền nhạt dừng ở x 11,33 vì từ đó sang phải chỉ còn nét và khoảng hở quanh dấu.
const NEN = "M8.565 10.04c.275.133.595.133.869 0L11.3336 9.1899V15.25H3.75a2 2 0 0 1-2-2v-6.5z";
const THANT = "M2.0368 6.057A.75.75 0 0 0 1 6.75v6.5A2.75 2.75 0 0 0 3.75 16h10.5A2.75 2.75 0 0 0 16.9989 13.25v-6.5a.75.75 0 0 0-1.0368-.693L9.095 8.8985a.25.25 0 0 1-.191 0z";
// Fill Duo: nền nhạt luồn thêm dưới nắp, để nắp chúi trễ mà không hở mép.
const THAND = "M16.262 4.9055L15.2 5 9.1065 7a.25.25 0 0 1-.2154 0L2.8 5 1.737 4.9069A2.75 2.75 0 0 0 1 6.7485V13.25A2.75 2.75 0 0 0 3.75 16h10.5A2.75 2.75 0 0 0 17 13.25V6.744A2.75 2.75 0 0 0 16.262 4.9055z", NAPD = "M8.1548 1.2173a1.75 1.75 0 0 1 1.6904 0l5.7331 3.163a2.8 2.8 0 0 1 .6835.5252L9.1064 8.3653a.25.25 0 0 1-.2154 0L1.7369 4.9069a2.8 2.8 0 0 1 .6848-.5266z";
const DIA = "M14 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8", TICH = "M12.25 14l1.25 1.25 2.25-2.5";
// Dấu giống envelope-check: khoảng hở 1,5 đi theo dấu, thêm một lỗ hẹp hơn đi theo thân để lúc dấu nhỏ mép thân không lòi ra; nét tích là rãnh khoét, chỉ rút một phần năm nên lúc nào cũng ra dấu tích.
const HO = '<path data-part="dau" fill="#000" d="M14 8.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11"/><path data-part="than" fill="#000" d="M14 8.8a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4"/>';
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
const dau = (c) => khoet(RANH, mang("dau", DIA, c), "t");
export default {
  y: "Dấu nhấc lên, nét tích vẽ ra một phát, dấu đóng xuống như đóng tem làm phong bì đang mở gật chúi, nắp mở chùng xuống trễ hơn rồi dựng lại",
  spec: spec(880, {
    // Dấu nằm sát mép 18: lúc động giữ lùi vào 0,12 để nét làm tròn của trình duyệt không lem ra ngoài khung.
    dau: { o: "14 14", r: "150O -20, 480G 5, 640G 0", s: "150O .86, 340O .92, 480F .95, 620G 1", tx: "150G 0, 340O 0, 480F -.12, 878.3L -.12, 879.1L 0", ty: "150G 0, 340O -.2, 480F -.12, 878.3L -.12, 879.1L 0" },
    tich: { o: "14 14", up: "dau", d: "130G .22, 150L .22, 440O 0" },
    // Cạnh chữ V của miệng thư sát dấu, nên thân chúi quanh góc dưới phải, đúng chỗ dấu đè: khe không hẹp lại.
    than: { o: "16 16", r: "475L 0, 570O 4, 760G -.4, 860G 0" },
    // Nắp mở ở bản nét trượt dọc hai cạnh bên để nét không mỏng; ở Fill Duo thì sụp quanh nếp gấp.
    nap: { o: "9 6.75", up: "than", ty: "485L 0, 600O .8, 755G -.1, 865G 0" },
    napd: { o: "9 5", up: "than", sy: "485L 1, 600O .82, 755G 1.02, 865G 1" },
  }, { tron: true }),
  ve: {
    outline: net("nap", NAP) + net("than", THAN) + dau(2),
    "outline-duo": khoet(HO.replace("8.8a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4", "8.55a5.45 5.45 0 1 0 0 10.9 5.45 5.45 0 0 0 0-10.9"), mang("than", NEN, 2, 'opacity=".3"')) + net("nap", NAP) + net("than", THAN) + dau(1),
    fill: net("nap", NAP) + khoet(HO, mang("than", THANT)) + dau(2),
    "fill-duo": khoet(HO, mang("than", THAND, 2, 'opacity=".4"')) + mang("napd", NAPD) + dau(1),
  },
};
