import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc, khungKhop, KHOPD, nghi, vePheu } from "./filter-minus.mjs";
// Cùng khung khớp với filter-minus; hình gốc khác ở chỗ khuyết: thành phải đứt sớm hơn để chừa cánh trên của dấu cộng.
const GOC = {
  vien: "M10.75 14.75L7.25 16.25V9L2.75 2.75H15.25L12.547 6.5041",
  nen: "M15.25 2.75L10.9756 8.90618C10.9756 8.90618 10.9756 9.30535 10.9756 9.51656C9.8624 9.6519 9 10.6002 9 11.75C9 12.8661 9.81215 13.8329 10.878 14.0137C11.0936 14.0503 10.7853 14.678 10.75 14.75L7.25 16.25V9L2.75 2.75H15.25Z",
  khoi: "M2.75 2C2.46853 2 2.21075 2.15761 2.08245 2.40814C1.95414 2.65868 1.97693 2.95996 2.14144 3.18835L7 9.9334V16.0325C7 16.2894 7.13144 16.5284 7.34835 16.6659C7.56526 16.8035 7.83747 16.8205 8.0698 16.7109L10.5737 15.6387C10.8363 15.5149 11.0039 15.2507 11.0039 14.9603V13.9867C9.87702 13.8641 9 12.9095 9 11.75C9 10.5074 10.0074 9.5 11.25 9.5H11.3157L11.5 9.24394C11.5026 8.25553 12.1425 7.41696 13.0305 7.11748L15.8587 3.18813C16.0231 2.95972 16.0458 2.65849 15.9175 2.40802C15.7892 2.15755 15.5314 2 15.25 2H2.75Z",
  khoiD: "M2.74999 2H15.251C15.535 2 15.796 2.161 15.922 2.416C16.049 2.671 16.02 2.976 15.848 3.203L11.0731 9.50686C9.91313 9.59709 9 10.5669 9 11.75C9 12.9085 9.87553 13.8625 11.001 13.9864V14.875C11.001 15.148 10.852 15.4 10.612 15.532L8.11199 16.907C7.99999 16.969 7.87599 17 7.75099 17C7.61899 17 7.48699 16.966 7.36899 16.896C7.14099 16.761 7.00099 16.515 7.00099 16.25V9.602L2.15299 3.203C1.98099 2.976 1.95199 2.671 2.07899 2.416C2.20499 2.161 2.46499 2 2.74999 2Z",
};
const DUR = 880, CONG = "M13.75 9.25V14.25M16.25 11.75H11.25";
// filter-minus đung đưa vòi quanh miệng; ở đây ngược lại: đáy vòi đứng yên, dấu cộng hích cả phễu ngả ra sau, miệng há ra trễ hơn một chút.
const [NGA, MIENG] = ["325L 0, 465O -6.4, 490L -6.4, 660G 1.1, 800G 0", "345L 0, 495O .3, 520L .3, 680G -.1, 810G 0"].map((s) => doc(s, DUR)), CHAN = [8.6, 16.2];
const dat = (n, [x, y], t) => {
  const g = (NGA(t) * Math.PI) / 180, dx = x + (n === "M" ? MIENG(t) : n === "A" ? -MIENG(t) : 0) - CHAN[0], dy = y - CHAN[1];
  return [CHAN[0] + dx * Math.cos(g) - dy * Math.sin(g), CHAN[1] + dx * Math.sin(g) + dy * Math.cos(g)];
};
const khungPheu = (id, b, c, d, e, them) => khungKhop(DUR, id, {
  khop: { M: [15.25, 2.75], A: [2.75, 2.75], B: b, C: c, D: d, E: e },
  canh: [["M", "A"], ["A", "B"], ["B", "C"], ["C", "D"], ["M", "E"], ...them],
  ruot: [[["A", "M", "B"], `M2.75 2.75H15.25L${18 - b[0]} ${b[1]}V${b[1] + 1.2}H${b[0]}V${b[1]}Z`], [["B", "C", "D"], `M${b[0]} ${b[1] - 1.5}H${18 - b[0]}V${d[1]}L${c[0]} ${c[1]}Z`]],
}, dat);
const n = khungPheu("n", [7.25, 9], [7.25, 16.25], [10.75, 14.75], [12.547, 6.5041], []), f = khungPheu("f", [7.75, 9.68], [7.75, 16.03], [10.25, 14.96], [10.25, 9.68], [["E", "D"]]), fd = khungPheu("g", KHOPD.B, KHOPD.C, KHOPD.D, KHOPD.E, [["E", "D"]]);
// Riêng outline-duo vẽ thành phải dài tới cổ phễu.
const DAI = [10.905, 8.7847], nd = khungPheu("d", [7.25, 9], [7.25, 16.25], [10.75, 14.75], DAI, []);
const HO = netDen("ho", CONG, 4.5), dau = (c) => net("dau", CONG, c);
// Fill Duo gốc chỉ khuyết quanh cánh trái: chỗ khuyết đó đứng yên, khoảng hở xoay theo dấu hẹp hơn nên không ăn vào thành phễu lúc nghỉ.
const HOD = netDen("ho", CONG, 3.7) + netDen("", "M16.25 11.75H11.25", 4.5).replace('data-part="" ', "");
// Qua góc chéo lúc còn nhỏ và né sang phải, để đầu dấu không chạm đáy vòi; tới góc thẳng mới to hết cỡ.
const quay = { o: "13.75 11.75", deu: 90, r: "150O -28, 180L -28, 420S 96, 600G 88.5, 740G 90", tx: "150O .5, 325L .5, 430G .1, 475L .1, 620G 0", ty: "150O .1, 290L .1, 430G .15, 475L .15, 640G 0" };
export default {
  y: "Dấu cộng thu lại vặn ngược lấy đà rồi bật to xoay một phần tư vòng, hích cả phễu ngả ra sau quanh đáy vòi, miệng phễu há ra theo, rồi phễu ngả về đứng yên",
  spec: spec(DUR, {
    nghi: nghi(DUR), ...n.bp, ...f.bp, ...nd.bp, ...fd.bp,
    dau: { ...quay, s: "150O .82, 260L .82, 340S .92, 430O 1.16, 475L 1.16, 630G .96, 760G 1" },
    // Khoảng hở nở ít hơn dấu, để lúc dấu to nó không gặm vào phễu.
    ho: { ...quay, s: "150O .82, 280L .82, 390G 1.03, 475L 1.03, 630G .98, 760G 1" },
  }, { tron: true }),
  ve: { ...vePheu(GOC, n, f, HO, dau), "outline-duo": vePheu({ ...GOC, vien: "M10.905 8.7847L15.25 2.75H2.75L7.25 9V16.25L10.75 14.75" }, nd, f, HO, dau)["outline-duo"], "fill-duo": vePheu(GOC, n, f, HOD, dau, fd)["fill-duo"] },
};
