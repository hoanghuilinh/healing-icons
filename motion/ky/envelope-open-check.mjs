import { spec, net, mang, khoet } from "./_dung.mjs";
const NAP = "M2.3333 9c0-.9707.528-1.8147 1.3787-2.284L11.356 2.4987c.4013-.2213.8867-.2213 1.288 0l7.644 4.2173c.8507.4693 1.3787 1.312 1.3787 2.284", THAN = "M10.5013 20.3333H5a2.6667 2.6667 0 0 1-2.6667-2.6667v-8.6667L11.4893 12.7887a1.3333 1.3333 0 0 0 1.02 0L21.6653 9V10.8916";
// Nền nhạt dừng ở x 11,33 vì từ đó sang phải chỉ còn nét và khoảng hở quanh dấu.
const NEN = "M11.42 13.3867c.3667.1773.7933.1773 1.1587 0L15.1115 12.2532V20.3333H5a2.6667 2.6667 0 0 1-2.6667-2.6667v-8.6667z";
const THANT = "M2.7157 8.076A1 1 0 0 0 1.3333 9v8.6667A3.6667 3.6667 0 0 0 5 21.3333h14A3.6667 3.6667 0 0 0 22.6652 17.6667v-8.6667a1 1 0 0 0-1.3824-.924L12.1267 11.8647a.3333.3333 0 0 1-.2547 0z";
// Fill Duo: nền nhạt luồn thêm dưới nắp, để nắp chúi trễ mà không hở mép.
const THAND = "M21.6827 6.5407L20.2667 6.6667 12.142 9.3333a.3333.3333 0 0 1-.2872 0L3.7333 6.6667 2.316 6.5425A3.6667 3.6667 0 0 0 1.3333 8.998V17.6667A3.6667 3.6667 0 0 0 5 21.3333h14A3.6667 3.6667 0 0 0 22.6667 17.6667V8.992A3.6667 3.6667 0 0 0 21.6827 6.5407z", NAPD = "M10.8731 1.6231a2.3333 2.3333 0 0 1 2.2539 0l7.6441 4.2173a3.7333 3.7333 0 0 1 .9113.7003L12.1419 11.1537a.3333.3333 0 0 1-.2872 0L2.3159 6.5425a3.7333 3.7333 0 0 1 .9131-.7021z";
const DIA = "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667 5.3333 5.3333 0 0 0 0-10.6667", TICH = "M16.3333 18.6667l1.6667 1.6667 3-3.3333";
// Dấu giống envelope-check: khoảng hở 1,5 đi theo dấu, thêm một lỗ hẹp hơn đi theo thân để lúc dấu nhỏ mép thân không lòi ra; nét tích là rãnh khoét, chỉ rút một phần năm nên lúc nào cũng ra dấu tích.
const HO = '<path data-part="dau" fill="#000" d="M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667 7.3333 7.3333 0 0 0 0-14.6667"/><path data-part="than" fill="#000" d="M18.6667 11.7333a6.9333 6.9333 0 1 0 0 13.8667 6.9333 6.9333 0 0 0 0-13.8667"/>';
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
const dau = (c) => khoet(RANH, mang("dau", DIA, c), "t");
export default {
  y: "Dấu nhấc lên, nét tích vẽ ra một phát, dấu đóng xuống như đóng tem làm phong bì đang mở gật chúi, nắp mở chùng xuống trễ hơn rồi dựng lại",
  spec: spec(880, {
    // Dấu nằm sát mép 24: lúc động giữ lùi vào 0,12 để nét làm tròn của trình duyệt không lem ra ngoài khung.
    dau: { o: "18.6667 18.6667", r: "150O -20, 480G 5, 640G 0", s: "150O .86, 340O .92, 480F .95, 620G 1", tx: "150G 0, 340O 0, 480F -.16, 878.3L -.16, 879.1L 0", ty: "150G 0, 340O -.2667, 480F -.16, 878.3L -.16, 879.1L 0" },
    tich: { o: "18.6667 18.6667", up: "dau", d: "130G .22, 150L .22, 440O 0" },
    // Cạnh chữ V của miệng thư sát dấu, nên thân chúi quanh góc dưới phải, đúng chỗ dấu đè: khe không hẹp lại.
    than: { o: "21.3333 21.3333", r: "475L 0, 570O 4, 760G -.4, 860G 0" },
    // Nắp mở ở bản nét trượt dọc hai cạnh bên để nét không mỏng; ở Fill Duo thì sụp quanh nếp gấp.
    nap: { o: "12 9", up: "than", ty: "485L 0, 600O 1.0667, 755G -.1333, 865G 0" },
    napd: { o: "12 6.6667", up: "than", sy: "485L 1, 600O .82, 755G 1.02, 865G 1" },
  }, { tron: true }),
  ve: {
    outline: net("nap", NAP) + net("than", THAN) + dau(2),
    "outline-duo": khoet(HO.replace("11.7333a6.9333 6.9333 0 1 0 0 13.8667 6.9333 6.9333 0 0 0 0-13.8667", "11.4a7.2667 7.2667 0 1 0 0 14.5333 7.2667 7.2667 0 0 0 0-14.5333"), mang("than", NEN, 2, 'opacity=".3"')) + net("nap", NAP) + net("than", THAN) + dau(1),
    fill: net("nap", NAP) + khoet(HO, mang("than", THANT)) + dau(2),
    "fill-duo": khoet(HO, mang("than", THAND, 2, 'opacity=".4"')) + mang("napd", NAPD) + dau(1),
  },
};
