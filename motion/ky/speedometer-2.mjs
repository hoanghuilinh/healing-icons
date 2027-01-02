import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { netDen } from "./file.mjs";
// ===== Đĩa chao như đồng xu sắp nằm yên: mặt đồng hồ là một cái đĩa nghiêng, chỗ trũng chạy quanh vành. Nhìn từ trên: đĩa bẹp theo hướng trũng và dạt về phía đó. =====
// Vành là hai đĩa (ngoài, lỗ) bẹp khác nhau nên nét luôn dày 2. Kim nằm trong mặt đĩa: chĩa về phía trũng thì ngắn lại theo phối cảnh (kênh d, nét không mảnh đi).
const KIM = "M12 12 8 8", R = 9.6667, RAD = Math.PI / 180, dia = (r) => `M${+(12 - r).toFixed(4)} 12a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const DIA = "m12 1.3333C6.1185 1.3333 1.3333 6.1185 1.3333 12s4.7852 10.6667 10.6667 10.6667 10.6667-4.7852 10.6667-10.6667S17.8815 1.3333 12 1.3333Z";
/** trung: hướng chỗ trũng, độ, tính từ bên trái theo chiều kim đồng hồ (hết lượt ở bội của 360); bep: đĩa bẹp đi bao nhiêu (0 là nằm phẳng, .2 là còn .8); lech: tâm dạt về phía trũng; kim: góc quay của kim; len: cả đĩa nhấc dọc; deu: 360 khi kim quay trọn vòng. Mốc đếm bằng khung 60 Hz. */
export const chaoDia = (dur, { trung, bep, lech, kim, len = "1L 0" }) => {
  const M = [trung, bep, lech, kim, len].map(k60), [h, b, c, g, l] = M.map((m) => doc("tx", m, dur)), nut = nutCua(...M);
  const q = (t) => 1 - b(t), co = (r) => gonMoc((t) => (R * q(t) + r - R) / r, dur, 0.004, nut, 1, 4);
  const nga = (f) => gonMoc((t) => -c(t) * f(h(t) * RAD), dur, 0.03, nut), dn = (t) => { const x = (45 + g(t) - h(t)) * RAD; return 1 - 1 / Math.hypot(Math.cos(x) / q(t), Math.sin(x)); };
  const op = hienDong(dur), dv = (r) => ({ o: "12 12", deu: 360, r: M[0], sx: co(r) });
  return spec(dur, {
    root: gon({ o: "12 12", tx: nga(Math.cos), ty: nga(Math.sin), ty2: M[4] }),
    yen: yenNghi(dur), vn: { ...dv(R + 1), op }, vt: dv(R + 1), vl: dv(R - 1), nen: dv(R), kim: gon({ o: "12 12", deu: 360, r: M[3], d: gonMoc(dn, dur, 0.008, nut) }),
  }, { tron: true });
};
const VANH = net("yen", dia(R)) + khoet(den("vl", dia(R - 1)), mang("vn", dia(R + 1), 1, AN));
export const VE = {
  outline: VANH + net("kim", KIM, 2), "outline-duo": mang("nen", dia(R), 2, 'opacity=".3"') + VANH + net("kim", KIM),
  fill: khoet(netDen("kim", KIM), mang("vt", DIA)), "fill-duo": mang("vt", DIA, 2, 'opacity=".4"') + net("kim", KIM),
};
export default {
  y: "La bàn chao như đồng xu sắp nằm yên: mặt đĩa bị ấn chúi một bên, chỗ trũng chạy trọn một vòng quanh vành, kim lăn đuổi theo chỗ trũng, chạy lố qua hướng cũ rồi đĩa nằm phẳng và kim chốt lại",
  spec: chaoDia(950, {
    trung: "5L 0, 36S 360", bep: "7S .22, 24L .22, 40S 0, 45S .05, 51S 0", lech: "7S 2.6, 24L 2.6, 40S 0, 45S -.5, 51S 0",
    kim: "8S -34, 41S 374, 49S 355, 56S 360",
  }),
  ve: VE,
};
