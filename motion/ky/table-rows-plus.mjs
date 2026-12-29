import { spec, net, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { keNgang, haiHang } from "./table-rows-minus.mjs";
const CONG = "M14.75 11.75V16.75M17.25 14.25H12.25", DUR = 880, X = 9.5, Y = 9;
const KE = [[240, "L", 0], [425, "S", -2.3], [465, "L", -2.3], [640, "G", 0.2], [780, "G", 0]];
const ke = keNgang(DUR, X, Y, KE);
// Ở bảng này cạnh phải dứt đúng chỗ đường kẻ, nên đầu cạnh phải đi theo đường kẻ trọn quãng (keNgang chỉ cho đi một nửa). 1,2 là phần khung dài thêm của haiHang.
const DAI = X - 4.75 + 8.5 + 8.5 + Y - 4.75 + 1.2 + 3 * 3.137;
ke.vien.d = ghi([[0, "L", 0], ...KE], (v) => (1.2 - v) / DAI);
const TX = `2L -.12, 180L -.12, 420S -.32, 460L -.32, 640G -.12, ${DUR - 1.4}L -.12, ${DUR - 0.7}L 0`, TY = "150O .3, 180L .3, 420S -.4, 460L -.4, 610G .05, 740G 0";
// Đầu phải của dấu chạm 18: lúc động giữ lùi vào 0,12.
// Chỗ khuyết quanh dấu: hình gốc đi theo bảng, cộng một đĩa tròn đi theo dấu nhưng không quay, chỉ nở lúc bùng, nên mép hàng dưới luôn trơn, không lởm chởm theo bốn đầu dấu.
const HO = netDen("than", CONG, 4.5) + den("than", "M14.75 9.5A2.25 2.25 0 0 1 17 11.75V20H14.75z") + den("quang", "M14.75 11.15a3.1 3.1 0 1 0 0 6.2a3.1 3.1 0 1 0 0-6.2");
const ve = haiHang({ x: X, y: Y, ho: HO }, (c) => net("dau", CONG, c));
// Fill: hình gốc không có mẩu mỏng nằm giữa đường kẻ và chỗ khuyết ở mép phải; miếng che lùi vào chỗ khuyết khi đường kẻ đi lên.
ve.fill = ve.fill.replace(HO, () => HO + den("goc", "M14.75 9H20V10H14.75z"));
export default {
  y: "Dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng, đội đường kẻ ngang lên chừa chỗ cho hàng mới, rồi đường kẻ hạ về",
  spec: spec(DUR, {
    dau: { o: "14.75 14.25", deu: 90, r: "150O -28, 180L -28, 420S 96, 600G 88.5, 740G 90", s: "150O .84, 180L .84, 300F 1.13, 325O 1.17, 385G 1.04, 460L 1.04, 610G .97, 750G 1", tx: TX, ty: TY },
    quang: { o: "14.75 14.25", s: "150L 1, 285S 1.53, 340L 1.53, 400S 1.4, 470L 1.4, 640G 1", tx: TX, ty: TY },
    goc: { o: "16 9", up: "than", ty: "290L 0, 330S 1, 500L 1, 545G 0" },
    than: { o: "3 15.5", ty: "255L 0, 435S -.45, 465L -.45, 640G .1, 780G 0", r: "255L 0, 435S -1.2, 465L -1.2, 640G .25, 780G 0" },
    ...ke,
  }, { tron: true }),
  ve,
};
