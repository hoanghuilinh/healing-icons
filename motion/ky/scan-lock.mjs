import { spec, net, mang, mo } from "./_dung.mjs";
const GOC = [["g1", "M2.75 6.25V4.75a2 2 0 0 1 2-2H6.75", -1, -1], ["g2", "M11.25 2.75H13.25a2 2 0 0 1 2 2V6.25", 1, -1], ["g3", "M15.25 11.75V13.25a2 2 0 0 1-2 2H11.25", 1, 1], ["g4", "M6.75 15.25H4.75a2 2 0 0 1-2-2V11.75", -1, 1]];
const THAN = "M11 8.25H7A1.25 1.25 0 0 0 5.75 9.5V11A1.25 1.25 0 0 0 7 12.25H11A1.25 1.25 0 0 0 12.25 11V9.5A1.25 1.25 0 0 0 11 8.25Z", THANT = "M7 7.5H11A2 2 0 0 1 13 9.5V11A2 2 0 0 1 11 13H7A2 2 0 0 1 5 11V9.5A2 2 0 0 1 7 7.5Z", CANG = "M7.25 8.25V6.5a1.75 1.75 0 0 1 3.5 0V8.25";
const DUR = 900, T = 545;
// Khoảng cách bốn góc khung dời ra ngoài theo đường chéo; âm là khép vào.
const ra = (k) => [[130, "O", -0.35], [155, "L", -0.35], [325, "O", 1.6], [450, "L", 1.7], [T, "F", -0.25], [T + 55, "L", -0.25], [740, "G", 0]].map(([t, e, v]) => `${t}${e} ${v * k}`).join(", ");
const goc = (c) => GOC.map(([n, d]) => net(n, d, c)).join("");
export default {
  y: "Bốn góc khung ép vào lấy đà rồi bung rộng ra như đang dò, càng khoá bật mở theo, rồi cả bốn góc sập lại quanh ổ khoá đúng lúc càng khoá đóng xuống, ổ khoá lún một nhịp",
  spec: spec(DUR, {
    ...Object.fromEntries(GOC.map(([n, , x, y]) => [n, { o: "9 9", tx: ra(x), ty: ra(y) }])),
    khoa: { o: "9 13", sy: `130O .88, 155L .88, 325O 1.05, 450L 1.05, ${T}F 1, ${T + 70}O .86, ${T + 95}L .86, 780P 1`, sx: `130O 1.04, 155L 1.04, 325O 1, ${T}L 1, ${T + 70}O 1.07, ${T + 95}L 1.07, 780P 1` },
    cang: { o: "10.75 8.25", up: "khoa", r: `140L 0, 335P 39, 450G 38, ${T}F 0`, ty: `140L 0, 300O -.5, 450L -.5, ${T}F 0` },
  }, { tron: true }),
  ve: {
    outline: goc(1) + net("cang", CANG, 2) + net("khoa", THAN, 2),
    "outline-duo": mang("khoa", THAN, 2, 'opacity=".3"') + goc(1) + net("cang", CANG) + net("khoa", THAN),
    fill: goc(1) + net("cang", CANG, 2) + mang("khoa", THANT, 2),
    "fill-duo": mo(0.4, goc(2)) + net("cang", CANG) + mang("khoa", THANT),
  },
};
