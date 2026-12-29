import { spec, net, mang, khoet } from "./_dung.mjs";
const VACH = "M9.65201 15.25H5.25C4.145 15.25 3.25 14.355 3.25 13.25V6.25M14.75 6.25V8.25", NAP = "M15.25 2.75H2.75C2.198 2.75 1.75 3.1977 1.75 3.75V5.25C1.75 5.8023 2.198 6.25 2.75 6.25H15.25C15.802 6.25 16.25 5.8023 16.25 5.25V3.75C16.25 3.1977 15.802 2.75 15.25 2.75Z";
const NEN = "M12.5 11.5138V11.25C12.5 10.0074 13.5074 9 14.75 9V6.25H3.25V13.25C3.25 14.355 4.145 15.25 5.25 15.25H9.71549C9.9185 15.25 10.1332 15.2017 10.2574 15.0411C10.3024 14.9828 10.3285 14.9229 10.3018 14.8767C9.8033 14.016 9.92238 12.8957 10.659 12.159C11.162 11.656 11.844 11.4409 12.5 11.5138Z";
const THANT = "M2.5 6.25H15.5V13.25A2.75 2.75 0 0 1 12.75 16H5.25A2.75 2.75 0 0 1 2.5 13.25Z", NAPT = "M2.75 2H15.25A1.75 1.75 0 0 1 17 3.75V5.25A1.75 1.75 0 0 1 15.25 7H2.75A1.75 1.75 0 0 1 1 5.25V3.75A1.75 1.75 0 0 1 2.75 2Z";
const THAND = "M3.25 5.5H14.75A.75.75 0 0 1 15.5 6.25V13.25A2.75 2.75 0 0 1 12.75 16H5.25A2.75 2.75 0 0 1 2.5 13.25V6.25A.75.75 0 0 1 3.25 5.5Z";
const MUI = "M17.25 13.75L14.75 16.25L12.25 13.75", CAN = "M14.75 16V11.25", ten = (c) => net("mui", MUI, c) + net("can", CAN, c);
// Khoảng hở 1,5 quanh mũi tên đi theo mũi tên.
const h = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`, HO = h("mui", MUI) + h("can", CAN);
// Dấu sát mép phải 18: lúc động giữ lùi vào 0,12. Thân mũi tên ngắn lại từ đuôi, nên nét không mỏng đi và không chạm vách hộp phía trên.
const T = 350, roi = { o: "14.75 16.25", tx: "3L -.12, 897L -.12, 899L 0", ty: `175O -2.5, 220G -2.5, ${T}F .2, ${T + 80}O .85, ${T + 120}G .85, ${T + 290}G .35, ${T + 400}G -.15, ${T + 500}G 0` };
export default {
  y: "Mũi tên rụt mình nhấc lên rồi rơi phịch xuống cạnh hộp, thùng lún, nắp hộp nảy bổng lên nghiêng một bên rồi đậy sập lại",
  spec: spec(900, {
    mui: roi, can: { ...roi, d: `175O .44, 220G .44, ${T}F 0` },
    than: { o: "9 16", ty: `${T}L 0, ${T + 90}O .7, ${T + 130}G .7, 590G .4, 660O .5, 760G -.08, 850G 0`, sy: `${T}L 1, ${T + 90}O .93, ${T + 130}G .93, 590G .96, 660O .95, 760G 1.01, 850G 1` },
    // Nắp đáp xuống đúng mép thùng (thùng lúc đó còn lún), rồi hai thứ cùng bật về.
    nap: { o: "2.75 6.25", ty: `${T}L 0, ${T + 120}O -1, ${T + 145}G -1, 590F .79, 660O .9875, 760G -.1775, 850G 0`, r: `${T}L 0, ${T + 120}O -4, ${T + 145}G -4, 590F 0` },
  }, { tron: true }),
  ve: {
    outline: net("than", VACH) + net("nap", NAP) + ten(2),
    "outline-duo": khoet(HO, mang("than", NEN, 2, 'opacity=".3"')) + net("than", VACH) + net("nap", NAP) + ten(1),
    fill: khoet(HO, mang("than", THANT)) + net("nap", NAP) + ten(2),
    "fill-duo": khoet(HO, mang("than", THAND, 2, 'opacity=".4"')) + mang("nap", NAPT) + ten(1),
  },
};
