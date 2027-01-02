import { spec } from "./_td.mjs";
import goc from "../ky/moon.mjs";
// Lưng trăng tròn nên lăn như chiếc nôi: nghiêng bao nhiêu độ thì cả vầng trăng lăn ngang đúng bấy nhiêu cung (bán kính mép ngoài 10,6667).
// Mỗi lượt đu cùng dài khoảng 230 ms như con lắc, chỉ góc nhỏ dần.
const DUR = 1060, NGHIENG = "110S 7, 350S -28, 590S 24, 800S -9, 950S 3, 1045S 0", LAN = (10.6667 * Math.PI) / 180;
export default {
  y: "Trăng bập bênh như chiếc nôi: nhích nhẹ lấy đà rồi lăn ngả sâu ra ngoài mép trái, lăn ngược sang ngả quá mép phải, rồi lắc nhỏ dần và nằm yên",
  spec: spec(DUR, { root: { o: "12.3333 12", r: NGHIENG, tx: NGHIENG.replace(/(-?[\d.]+)(,|$)/g, (_, v, c) => +(v * LAN).toFixed(3) + c) } }),
  // Trăng giữ nguyên dáng nên chỉ cần hình nghỉ, bỏ các nét vẽ bóng trăng của bản trong khung.
  ve: Object.fromEntries(Object.entries(goc.ve).map(([s, h]) => [s, h.replace(/<mask[\s\S]*?<\/mask><g[^>]*>[\s\S]*?<\/g>/g, "").replace(/<path[^>]*data-an=""[^>]*\/>/g, "")])),
};
