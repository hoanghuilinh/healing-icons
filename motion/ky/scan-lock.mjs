import { spec, net, mang, mo } from "./_dung.mjs";
const GOC = [["g1", "M3.6667 8.3333V6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667H9", -1, -1], ["g2", "M15 3.6667H17.6667a2.6667 2.6667 0 0 1 2.6667 2.6667V8.3333", 1, -1], ["g3", "M20.3333 15.6667V17.6667a2.6667 2.6667 0 0 1-2.6667 2.6667H15", 1, 1], ["g4", "M9 20.3333H6.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V15.6667", -1, 1]];
const THAN = "M14.6667 11H9.3333A1.6667 1.6667 0 0 0 7.6667 12.6667V14.6667A1.6667 1.6667 0 0 0 9.3333 16.3333H14.6667A1.6667 1.6667 0 0 0 16.3333 14.6667V12.6667A1.6667 1.6667 0 0 0 14.6667 11Z", THANT = "M9.3333 10H14.6667A2.6667 2.6667 0 0 1 17.3333 12.6667V14.6667A2.6667 2.6667 0 0 1 14.6667 17.3333H9.3333A2.6667 2.6667 0 0 1 6.6667 14.6667V12.6667A2.6667 2.6667 0 0 1 9.3333 10Z", CANG = "M9.6667 11V8.6667a2.3333 2.3333 0 0 1 4.6667 0V11";
const DUR = 900, T = 545;
// Khoảng cách bốn góc khung dời ra ngoài theo đường chéo; âm là khép vào.
const ra = (k) => [[130, "O", -0.4667], [155, "L", -0.4667], [325, "O", 2.1333], [450, "L", 2.2667], [T, "F", -0.3333], [T + 55, "L", -0.3333], [740, "G", 0]].map(([t, e, v]) => `${t}${e} ${v * k}`).join(", ");
const goc = (c) => GOC.map(([n, d]) => net(n, d, c)).join("");
export default {
  y: "Bốn góc khung ép vào lấy đà rồi bung rộng ra như đang dò, càng khoá bật mở theo, rồi cả bốn góc sập lại quanh ổ khoá đúng lúc càng khoá đóng xuống, ổ khoá lún một nhịp",
  spec: spec(DUR, {
    ...Object.fromEntries(GOC.map(([n, , x, y]) => [n, { o: "12 12", tx: ra(x), ty: ra(y) }])),
    khoa: { o: "12 17.3333", sy: `130O .88, 155L .88, 325O 1.05, 450L 1.05, ${T}F 1, ${T + 70}O .86, ${T + 95}L .86, 780P 1`, sx: `130O 1.04, 155L 1.04, 325O 1, ${T}L 1, ${T + 70}O 1.07, ${T + 95}L 1.07, 780P 1` },
    cang: { o: "14.3333 11", up: "khoa", r: `140L 0, 335P 39, 450G 38, ${T}F 0`, ty: `140L 0, 300O -.6667, 450L -.6667, ${T}F 0` },
  }, { tron: true }),
  ve: {
    outline: goc(1) + net("cang", CANG, 2) + net("khoa", THAN, 2),
    "outline-duo": mang("khoa", THAN, 2, 'opacity=".3"') + goc(1) + net("cang", CANG) + net("khoa", THAN),
    fill: goc(1) + net("cang", CANG, 2) + mang("khoa", THANT, 2),
    "fill-duo": mo(0.4, goc(2)) + net("cang", CANG) + mang("khoa", THANT),
  },
};
