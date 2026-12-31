import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc, khungKhop, KHOPD, nghi, vePheu } from "./filter-minus.mjs";
// Cùng khung khớp với filter-minus; hình gốc khác ở chỗ khuyết: thành phải đứt sớm hơn để chừa cánh trên của dấu cộng.
const GOC = {
  vien: "M14.3333 19.6667L9.6667 21.6667V12L3.6667 3.6667H20.3333L16.7293 8.6721",
  nen: "M20.3333 3.6667L14.6341 11.8749C14.6341 11.8749 14.6341 12.4071 14.6341 12.6887C13.1499 12.8692 12 14.1336 12 15.6667C12 17.1548 13.0829 18.4439 14.504 18.6849C14.7915 18.7337 14.3804 19.5707 14.3333 19.6667L9.6667 21.6667V12L3.6667 3.6667H20.3333Z",
  khoi: "M3.6667 2.6667C3.2914 2.6667 2.9477 2.8768 2.7766 3.2109C2.6055 3.5449 2.6359 3.9466 2.8553 4.2511L9.3333 13.2445V21.3767C9.3333 21.7192 9.5086 22.0379 9.7978 22.2212C10.087 22.4047 10.45 22.4273 10.7597 22.2812L14.0983 20.8516C14.4484 20.6865 14.6719 20.3343 14.6719 19.9471V18.6489C13.1694 18.4855 12 17.2127 12 15.6667C12 14.0099 13.3432 12.6667 15 12.6667H15.0876L15.3333 12.3253C15.3368 11.0074 16.19 9.8893 17.374 9.49L21.1449 4.2508C21.3641 3.9463 21.3944 3.5447 21.2233 3.2107C21.0523 2.8767 20.7085 2.6667 20.3333 2.6667H3.6667Z",
  khoiD: "M3.6667 2.6667H20.3347C20.7133 2.6667 21.0613 2.8813 21.2293 3.2213C21.3987 3.5613 21.36 3.968 21.1307 4.2707L14.7641 12.6758C13.2175 12.7961 12 14.0892 12 15.6667C12 17.2113 13.1674 18.4833 14.668 18.6485V19.8333C14.668 20.1973 14.4693 20.5333 14.1493 20.7093L10.816 22.5427C10.6667 22.6253 10.5013 22.6667 10.3347 22.6667C10.1587 22.6667 9.9827 22.6213 9.8253 22.528C9.5213 22.348 9.3347 22.02 9.3347 21.6667V12.8027L2.8707 4.2707C2.6413 3.968 2.6027 3.5613 2.772 3.2213C2.94 2.8813 3.2867 2.6667 3.6667 2.6667Z",
};
const DUR = 880, CONG = "M18.3333 12.3333V19M21.6667 15.6667H15";
// filter-minus đung đưa vòi quanh miệng; ở đây ngược lại: đáy vòi đứng yên, dấu cộng hích cả phễu ngả ra sau, miệng há ra trễ hơn một chút.
const [NGA, MIENG] = ["325L 0, 465O -6.4, 490L -6.4, 660G 1.1, 800G 0", "345L 0, 495O .4, 520L .4, 680G -.1333, 810G 0"].map((s) => doc(s, DUR)), CHAN = [11.4667, 21.6];
const dat = (n, [x, y], t) => {
  const g = (NGA(t) * Math.PI) / 180, dx = x + (n === "M" ? MIENG(t) : n === "A" ? -MIENG(t) : 0) - CHAN[0], dy = y - CHAN[1];
  return [CHAN[0] + dx * Math.cos(g) - dy * Math.sin(g), CHAN[1] + dx * Math.sin(g) + dy * Math.cos(g)];
};
const khungPheu = (id, b, c, d, e, them) => khungKhop(DUR, id, {
  khop: { M: [20.3333, 3.6667], A: [3.6667, 3.6667], B: b, C: c, D: d, E: e },
  canh: [["M", "A"], ["A", "B"], ["B", "C"], ["C", "D"], ["M", "E"], ...them],
  ruot: [[["A", "M", "B"], `M3.6667 3.6667H20.3333L${24 - b[0]} ${b[1]}V${b[1] + 1.6}H${b[0]}V${b[1]}Z`], [["B", "C", "D"], `M${b[0]} ${b[1] - 2}H${24 - b[0]}V${d[1]}L${c[0]} ${c[1]}Z`]],
}, dat);
const n = khungPheu("n", [9.6667, 12], [9.6667, 21.6667], [14.3333, 19.6667], [16.7293, 8.6721], []), f = khungPheu("f", [10.3333, 12.9067], [10.3333, 21.3733], [13.6667, 19.9467], [13.6667, 12.9067], [["E", "D"]]), fd = khungPheu("g", KHOPD.B, KHOPD.C, KHOPD.D, KHOPD.E, [["E", "D"]]);
// Riêng outline-duo vẽ thành phải dài tới cổ phễu.
const DAI = [14.54, 11.7129], nd = khungPheu("d", [9.6667, 12], [9.6667, 21.6667], [14.3333, 19.6667], DAI, []);
const HO = netDen("ho", CONG, 6), dau = (c) => net("dau", CONG, c);
// Fill Duo gốc chỉ khuyết quanh cánh trái: chỗ khuyết đó đứng yên, khoảng hở xoay theo dấu hẹp hơn nên không ăn vào thành phễu lúc nghỉ.
const HOD = netDen("ho", CONG, 4.9333) + netDen("", "M21.6667 15.6667H15", 6).replace('data-part="" ', "");
// Qua góc chéo lúc còn nhỏ và né sang phải, để đầu dấu không chạm đáy vòi; tới góc thẳng mới to hết cỡ.
const quay = { o: "18.3333 15.6667", deu: 90, r: "150O -28, 180L -28, 420S 96, 600G 88.5, 740G 90", tx: "150O .6667, 325L .6667, 430G .1333, 475L .1333, 620G 0", ty: "150O .1333, 290L .1333, 430G .2, 475L .2, 640G 0" };
export default {
  y: "Dấu cộng thu lại vặn ngược lấy đà rồi bật to xoay một phần tư vòng, hích cả phễu ngả ra sau quanh đáy vòi, miệng phễu há ra theo, rồi phễu ngả về đứng yên",
  spec: spec(DUR, {
    nghi: nghi(DUR), ...n.bp, ...f.bp, ...nd.bp, ...fd.bp,
    dau: { ...quay, s: "150O .82, 260L .82, 340S .92, 430O 1.16, 475L 1.16, 630G .96, 760G 1" },
    // Khoảng hở nở ít hơn dấu, để lúc dấu to nó không gặm vào phễu.
    ho: { ...quay, s: "150O .82, 280L .82, 390G 1.03, 475L 1.03, 630G .98, 760G 1" },
  }, { tron: true }),
  ve: { ...vePheu(GOC, n, f, HO, dau), "outline-duo": vePheu({ ...GOC, vien: "M14.54 11.7129L20.3333 3.6667H3.6667L9.6667 12V21.6667L14.3333 19.6667" }, nd, f, HO, dau)["outline-duo"], "fill-duo": vePheu(GOC, n, f, HOD, dau, fd)["fill-duo"] },
};
