import { spec } from "./_td.mjs";
import goc from "../ky/folder-check.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuBia, hinhBia, haMieng } from "./_bia.mjs";
const DUR = 960, HAI = thieuBia(11.6667, 9.1693), TAM = [17.3333, 18.6667];
// Bìa là tấm bập bênh kê gần góc dưới phải (17, 21.33): con dấu đóng xuống góc phải thì mé trái bổng lên, con dấu dính theo góc.
const than = { o: "17 21.3333", r: "268L 0, 420O 19, 470S 18.5, 625F 0, 700O -3, 800G 1, 890G 0", ty: "268L 0, 400O .7, 625G 0" };
// Bộ máy chỉ nhận một cấp "up", nên nét tích chạy đúng như mặt dấu thay vì đi theo nó.
const dau = { o: "17.3333 18.6667", up: "than", tx: "160S 1.9, 185L 1.9, 280F 0", ty: "160S .3, 185L .3, 280F 0", s: "160S 1.05, 185L 1.05, 280F .94, 400O 1", r: "160S 8, 185L 8, 280F 0" };
const M = dua(DUR, dau, than);
export default {
  y: "Con dấu nhấc ra ngoài góc phải rồi đóng phập xuống, góc phải bị dộng lún, mé trái thư mục bập bênh nhấc bổng khỏi mặt bàn, rồi rơi phịch về bằng phẳng",
  spec: spec(DUR, {
    than, dau, tich: dau, truoc: { o: "12 21.3333", up: "than" },
    ...haMieng(DUR, "300L 0, 440O 1.6, 480L 1.6, 630F 0, 700O -.3, 800G 0"),
    ...moc(DUR, HAI, than, null, (t) => { const c = M(t, TAM); return [[c, c]]; }, { ho: 7.9, v: 2 }),
  }, { tron: true }),
  ve: hinhBia(goc.ve, HAI, 11.5333),
};
