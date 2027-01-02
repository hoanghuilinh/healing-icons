import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/link.mjs";
const DUR = 900;
// Quãng mỗi mắt rời chỗ theo chiều ngang, dương là ra xa nhau. Chậm lại ở đoạn đầu vì lúc ấy hai mắt còn đang vặn để lách qua nhau.
const xa = doc("t", "140S -.45, 245S 1.7, 365O 4.6, 420L 4.72, 555F 1.6, 625S -.45, 730S .4, 860S 0", DUR);
// Đường lách đo bằng khoảng cách nhỏ nhất giữa hai nét: [quãng ngang, quãng dọc, góc vặn]. Đi và về cùng một đường nên không lúc nào hai mắt cắt nhau.
const LACH = [[-0.45, -0.45, 6], [0, 0, 0], [0.5, 0.25, -6], [1, 0.75, -15], [1.5, 1.25, -26], [2, 1.7, -29], [2.75, 2.5, -30], [4.75, 5.35, -30]];
const theo = (i) => (t) => { const s = xa(t), j = Math.max(1, LACH.findIndex((m) => s <= m[0])), a = LACH[j - 1], b = LACH[j]; return a[i] + ((b[i] - a[i]) * (s - a[0])) / (b[0] - a[0]); };
const mat = (o, d) => ({ o, tx: ghi((t) => d * xa(t), DUR), ty: ghi((t) => d * theo(1)(t), DUR), r: ghi(theo(2), DUR) });
export default {
  y: "Hai mắt xích dồn lại cho chùng, vặn mình tuột khỏi nhau rồi văng hẳn ra hai góc ngoài khung, lao ngược về vặn lại móc cạch vào nhau, nẩy nhẹ rồi nằm yên",
  // tron: rê chuột lại giữa chừng thì chạy nốt lượt; nối thẳng về chỗ nghỉ sẽ kéo hai mắt xuyên qua nhau.
  spec: spec(DUR, { a: mat("9.19 9.19", -1), b: mat("14.81 14.81", 1) }, { tron: true }),
  ve: goc.ve,
};
