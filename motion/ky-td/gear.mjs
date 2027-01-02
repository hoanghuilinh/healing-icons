import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/gear.mjs";
const DUR = 1060, RAD = Math.PI / 180;
// Lăn thật, không trượt: mỗi đầu răng là hai góc bo bán kính 2,333 (tính cả nét) cách tâm bánh 8,333, lệch 0,473. Từ góc quay tính ra quãng lăn và độ cao của trục;
// 22,5 độ là lúc bánh đứng trên hai răng nên trục thấp nhất, quá đó thì sang răng kế.
const goc8 = doc("r", "150S -9, 420S 27.5, 455S 27.5, 730S -12, 905S 3, 1030S 0", DUR);
const lan = (do_) => { const a = Math.abs(do_), q = a > 22.5 ? 45 - a : a, x = q * RAD, X = 0.4733 * (1 - Math.cos(x)) + 2.3333 * x + 8.3333 * Math.sin(x), H = 8.3333 * Math.cos(x) + 0.4733 * Math.sin(x) + 2.3333; return { tx: Math.sign(do_) * (a > 22.5 ? 2 * NUA - X : X), ty: Math.min(0.5, 10.6667 - H) }; };
const nuaX = 22.5 * RAD, NUA = 0.4733 * (1 - Math.cos(nuaX)) + 2.3333 * nuaX + 8.3333 * Math.sin(nuaX);
const banh = { o: "12 12", r: ghi(goc8, DUR), tx: ghi((t) => lan(goc8(t)).tx, DUR), ty: ghi((t) => lan(goc8(t)).ty, DUR) };
export default {
  y: "Bánh răng lùi lấy đà rồi lăn trên mặt đất sang phải như bánh xe, lộc cộc qua một răng, chững chênh vênh trên răng kế rồi lăn trả về, lố nhẹ một cái và đứng khớp chỗ cũ",
  spec: spec(DUR, { rang: banh, truc: banh }),
  ve: goc.ve,
};
