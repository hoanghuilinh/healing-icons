import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/gear.mjs";
const DUR = 1060, RAD = Math.PI / 180;
// Lùi 9 độ rồi quay trượt tại chỗ; quay tới 171 độ thì răng bám đất, từ đó lăn thật không trượt: vọt sang phải rồi lăn về. Dừng ở 180 độ, hình trùng vì răng đối xứng.
// Mỗi đầu răng là hai góc bo bán kính 2,333 (tính cả nét) cách tâm bánh 8,333, lệch 0,473: từ góc quay tính ra quãng lăn và độ cao của trục; 22,5 độ là lúc đứng trên hai răng nên trục thấp nhất.
const quay = doc("r", "150S -9, 505S 207.5, 530L 207.5, 760S 173, 905S 182, 1030S 180", DUR);
const dai = (x) => 0.4733 * (1 - Math.cos(x)) + 2.3333 * x + 8.3333 * Math.sin(x), NUA = 22.5 * RAD;
const lan = (t) => {
  const r = quay(t), do_ = t < 150 ? r : Math.max(-9, r - 180), a = Math.abs(do_) * RAD, q = a > NUA ? 2 * NUA - a : a;
  return { tx: Math.sign(do_) * (a > NUA ? 2 * dai(NUA) - dai(q) : dai(q)), ty: Math.max(0, 8.3333 - 8.3333 * Math.cos(q) - 0.4733 * Math.sin(q)) };
};
const banh = { o: "12 12", deu: 90, r: ghi(quay, DUR), tx: ghi((t) => lan(t).tx, DUR), ty: ghi((t) => lan(t).ty, DUR) };
export default {
  y: "Bánh răng lùi lấy đà, trục siết lại, quay vù trượt tại chỗ nửa vòng rồi răng bám đất phóng vọt sang phải, chững một nhịp, lăn trả về và đứng khớp chỗ cũ",
  spec: spec(DUR, { rang: banh, truc: { ...banh, s: "150O .84, 380G .84, 505O 1.12, 620G .97, 760G 1" } }),
  ve: goc.ve,
};
