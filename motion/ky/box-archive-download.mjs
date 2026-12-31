import { spec, net, mang, khoet } from "./_dung.mjs";
const VACH = "M12.8693 20.3333H7C5.5267 20.3333 4.3333 19.14 4.3333 17.6667V8.3333M19.6667 8.3333V11", NAP = "M20.3333 3.6667H3.6667C2.9307 3.6667 2.3333 4.2636 2.3333 5V7C2.3333 7.7364 2.9307 8.3333 3.6667 8.3333H20.3333C21.0693 8.3333 21.6667 7.7364 21.6667 7V5C21.6667 4.2636 21.0693 3.6667 20.3333 3.6667Z";
const NEN = "M16.6667 15.3517V15C16.6667 13.3432 18.0099 12 19.6667 12V8.3333H4.3333V17.6667C4.3333 19.14 5.5267 20.3333 7 20.3333H12.954C13.2247 20.3333 13.5109 20.2689 13.6765 20.0548C13.7365 19.9771 13.7713 19.8972 13.7357 19.8356C13.0711 18.688 13.2298 17.1943 14.212 16.212C14.8827 15.5413 15.792 15.2545 16.6667 15.3517Z";
const THANT = "M3.3333 8.3333H20.6667V17.6667A3.6667 3.6667 0 0 1 17 21.3333H7A3.6667 3.6667 0 0 1 3.3333 17.6667Z", NAPT = "M3.6667 2.6667H20.3333A2.3333 2.3333 0 0 1 22.6667 5V7A2.3333 2.3333 0 0 1 20.3333 9.3333H3.6667A2.3333 2.3333 0 0 1 1.3333 7V5A2.3333 2.3333 0 0 1 3.6667 2.6667Z";
const THAND = "M4.3333 7.3333H19.6667A1 1 0 0 1 20.6667 8.3333V17.6667A3.6667 3.6667 0 0 1 17 21.3333H7A3.6667 3.6667 0 0 1 3.3333 17.6667V8.3333A1 1 0 0 1 4.3333 7.3333Z";
const MUI = "M23 18.3333L19.6667 21.6667L16.3333 18.3333", CAN = "M19.6667 21.3333V15", ten = (c) => net("mui", MUI, c) + net("can", CAN, c);
// Khoảng hở 1,5 quanh mũi tên đi theo mũi tên.
const h = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`, HO = h("mui", MUI) + h("can", CAN);
// Dấu sát mép phải 18: lúc động giữ lùi vào 0,12. Thân mũi tên ngắn lại từ đuôi, nên nét không mỏng đi và không chạm vách hộp phía trên.
const T = 350, roi = { o: "19.6667 21.6667", tx: "3L -.16, 897L -.16, 899L 0", ty: `175O -3.3333, 220G -3.3333, ${T}F .2667, ${T + 80}O 1.1333, ${T + 120}G 1.1333, ${T + 290}G .4667, ${T + 400}G -.2, ${T + 500}G 0` };
export default {
  y: "Mũi tên rụt mình nhấc lên rồi rơi phịch xuống cạnh hộp, thùng lún, nắp hộp nảy bổng lên nghiêng một bên rồi đậy sập lại",
  spec: spec(900, {
    mui: roi, can: { ...roi, d: `175O .44, 220G .44, ${T}F 0` },
    than: { o: "12 21.3333", ty: `${T}L 0, ${T + 90}O .9333, ${T + 130}G .9333, 590G .5333, 660O .6667, 760G -.1067, 850G 0`, sy: `${T}L 1, ${T + 90}O .93, ${T + 130}G .93, 590G .96, 660O .95, 760G 1.01, 850G 1` },
    // Nắp đáp xuống đúng mép thùng (thùng lúc đó còn lún), rồi hai thứ cùng bật về.
    nap: { o: "3.6667 8.3333", ty: `${T}L 0, ${T + 120}O -1.3333, ${T + 145}G -1.3333, 590F 1.0533, 660O 1.3167, 760G -.2367, 850G 0`, r: `${T}L 0, ${T + 120}O -4, ${T + 145}G -4, 590F 0` },
  }, { tron: true }),
  ve: {
    outline: net("than", VACH) + net("nap", NAP) + ten(2),
    "outline-duo": khoet(HO, mang("than", NEN, 2, 'opacity=".3"')) + net("than", VACH) + net("nap", NAP) + ten(1),
    fill: khoet(HO, mang("than", THANT)) + net("nap", NAP) + ten(2),
    "fill-duo": khoet(HO, mang("than", THAND, 2, 'opacity=".4"')) + mang("nap", NAPT) + ten(1),
  },
};
