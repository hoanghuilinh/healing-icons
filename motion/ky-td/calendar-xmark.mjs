import { spec } from "./_td.mjs";
import goc from "../ky/calendar-xmark.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuLich, hinhLich } from "./_lich.mjs";
const DUR = 1020, HAI = thieuLich(13.2297, 13.2298), TAM = "19.6667 19.6667";
// Hai nét đi cùng nhau, nét đang chém chỉ trượt hơn nét kia khoảng 1,1 mỗi trục nên dấu chéo không lúc nào thành chữ T hay dấu tích.
// Lúc tờ lịch treo lệch, góc nó lấn vào chỗ dấu chéo, nên dấu dạt sang phải nhường chỗ.
const x1 = { o: TAM, tx: "140O -1.6, 175L -1.6, 265F 1, 300O 1.2, 400G 3.8, 435L 3.8, 500F 3.7, 655L 3.7, 810G 0", ty: "140O -1.6, 175L -1.6, 265F 1, 300O 1.2, 400G .9, 435L .9, 500F .9, 655L .8, 810G 0" };
const x2 = { o: TAM, tx: "140O -.5, 175L -.5, 265F .3, 300L .3, 400G 4.3, 435L 4.3, 500F 2.7, 575O 2.5, 655L 2.5, 810G 0", ty: "140O -.5, 175L -.5, 265F .3, 300L .3, 400G -.4, 435L -.4, 500F 1.8, 575O 2, 655L 2, 810G 0" };
// Khoen trái đứng yên trên đinh, tờ lịch đu quanh gốc khoen đó.
const than = { o: "7.6667 4.3333", r: "262L 0, 430F 13, 492L 13, 580O 20.5, 765S -4, 890S 0" };
const A = dua(DUR, x1), B = dua(DUR, x2);
export default {
  y: "Nhát chém đầu làm khoen phải tuột khỏi đinh, tờ lịch rơi lệch treo lủng lẳng ở khoen trái, nhát sau đánh tờ lịch văng thêm, nó đu trở lại và khoen móc vào chỗ cũ",
  spec: spec(DUR, {
    than,
    v2: { o: "16.3333 4.3333", up: "than", r: "262L 0, 400O -30, 575S 22, 755S -14, 865S 5, 950S 0" },
    x1, x2,
    ...moc(DUR, HAI, than, null, (t) => [[A(t, [17, 17]), A(t, [22.3333, 22.3333])], [B(t, [22.3333, 17]), B(t, [17, 22.3333])]], { ho: 3.9, v: 1.8 }),
  }, { tron: true }),
  ve: hinhLich(goc.ve, HAI),
};
