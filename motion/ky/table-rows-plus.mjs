import { spec, net, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { keNgang, haiHang } from "./table-rows-minus.mjs";
const CONG = "M19.6667 15.6667V22.3333M23 19H16.3333", DUR = 880, X = 12.6667, Y = 12;
const KE = [[240, "L", 0], [425, "S", -3.0667], [465, "L", -3.0667], [640, "G", 0.2667], [780, "G", 0]];
const ke = keNgang(DUR, X, Y, KE);
// Ở bảng này cạnh phải dứt đúng chỗ đường kẻ, nên đầu cạnh phải đi theo đường kẻ trọn quãng (keNgang chỉ cho đi một nửa). 1,2 là phần khung dài thêm của haiHang.
const DAI = X - 4.75 + 11.3333 + 8.5 + Y - 4.75 + 1.2 + 4 * 3.137;
ke.vien.d = ghi([[0, "L", 0], ...KE], (v) => (1.6 - v) / DAI);
const TX = `2L -.16, 180L -.16, 420S -.4267, 460L -.4267, 640G -.16, ${DUR - 1.4}L -.16, ${DUR - 0.7}L 0`, TY = "150O .4, 180L .4, 420S -.5333, 460L -.5333, 610G .0667, 740G 0";
// Đầu phải của dấu chạm 24: lúc động giữ lùi vào 0,12.
// Chỗ khuyết quanh dấu: hình gốc đi theo bảng, cộng một đĩa tròn đi theo dấu nhưng không quay, chỉ nở lúc bùng, nên mép hàng dưới luôn trơn, không lởm chởm theo bốn đầu dấu.
const HO = netDen("than", CONG, 6) + den("than", "M19.6667 12.6667A3 3 0 0 1 22.6667 15.6667V26.6667H19.6667z") + den("quang", "M19.6667 14.8667a4.1333 4.1333 0 1 0 0 8.2667a4.1333 4.1333 0 1 0 0-8.2667");
const ve = haiHang({ x: X, y: Y, ho: HO }, (c) => net("dau", CONG, c));
// Fill: hình gốc không có mẩu mỏng nằm giữa đường kẻ và chỗ khuyết ở mép phải; miếng che lùi vào chỗ khuyết khi đường kẻ đi lên.
ve.fill = ve.fill.replace(HO, () => HO + den("goc", "M19.6667 12H26.6667V13.3333H19.6667z"));
export default {
  y: "Dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng, đội đường kẻ ngang lên chừa chỗ cho hàng mới, rồi đường kẻ hạ về",
  spec: spec(DUR, {
    dau: { o: "19.6667 19", deu: 90, r: "150O -28, 180L -28, 420S 96, 600G 88.5, 740G 90", s: "150O .84, 180L .84, 300F 1.13, 325O 1.17, 385G 1.04, 460L 1.04, 610G .97, 750G 1", tx: TX, ty: TY },
    quang: { o: "19.6667 19", s: "150L 1, 285S 1.53, 340L 1.53, 400S 1.4, 470L 1.4, 640G 1", tx: TX, ty: TY },
    goc: { o: "21.3333 12", up: "than", ty: "290L 0, 330S 1.3333, 500L 1.3333, 545G 0" },
    than: { o: "4 20.6667", ty: "255L 0, 435S -.6, 465L -.6, 640G .1333, 780G 0", r: "255L 0, 435S -1.2, 465L -1.2, 640G .25, 780G 0" },
    ...ke,
  }, { tron: true }),
  ve,
};
