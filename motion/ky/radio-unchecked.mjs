import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang, veDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// Vòng là màng xà phòng: [meo, lech], meo âm là cao gầy, dương là bè ngang; lech: chỗ phình nhất dạt sang trái (âm) hay phải, thành hình trứng. Bốn cung nối liền hướng nên không có góc, nét luôn dày 2.
const R = 9.6667, K = 0.5523, VONG = "M12 22.6667c-5.8813 0-10.6667-4.7853-10.6667-10.6667S6.1187 1.3333 12 1.3333s10.6667 4.7853 10.6667 10.6667-4.7853 10.6667-10.6667 10.6667Zm0-19.3333c-4.7787 0-8.6667 3.888-8.6667 8.6667s3.888 8.6667 8.6667 8.6667 8.6667-3.888 8.6667-8.6667-3.888-8.6667-8.6667-8.6667Z";
const mang2 = ([e, g]) => {
  const n = e || g ? 1 : 4, s = (v) => `${+v.toFixed(n) + 0}`, a = R * (e < 0 ? 1 + e : 1 + e * 0.38), b = R * (e < 0 ? 1 - e * 0.38 : 1 - e), m = 12 + g, T = 12 - a, P = 12 + a, y = b * K, p = (...v) => v.map(s).join(" ");
  return `M${p(P, 12)}C${p(P, 12 + y, m + (P - m) * K, 12 + b, m, 12 + b)}C${p(m - (m - T) * K, 12 + b, T, 12 + y, T, 12)}C${p(T, 12 - y, m - (m - T) * K, 12 - b, m, 12 - b)}C${p(m + (P - m) * K, 12 - b, P, 12 - y, P, 12)}Z`;
};
/** meo, lech: mốc dáng; troi: mốc cả bong bóng (tx, ty, r). */
export const bongBong = (dur, { meo, lech, troi, nac = [0.035, 0.45] }) => {
  const e = doc("tx", meo, dur), g = doc("tx", lech, dur), P = dangNe(dur, "b", (t) => [e(t), g(t)], nac, { up: "troi", tranh: Object.values(troi) }), vien = lopDang(P, mang2, "net");
  return { spec: spec(dur, { troi: { o: "12 12", ...troi }, ...P.bp }, { tron: true }), ve: { outline: vien, "outline-duo": mo(0.3, lopDang(P, mang2, "mang", 2)) + vien, fill: veDang(P, (v, n, them) => (v.some(Boolean) ? net(n, mang2(v), 1, them) : mang(n, VONG, 1, them))), "fill-duo": mo(0.4, lopDang(P, mang2, "dac", 2)) } };
};
export default {
  y: "Bong bóng xà phòng: vòng hơi bè ra, rồi một luồng hơi từ bên trái thổi dẹp má trái, màng dựng cao gầy dạt sang phải, bật lại thành bè ngang bồng bềnh nổi lên trên, rung rinh một nhịp rồi tròn lại",
  ...bongBong(900, {
    meo: "115S .07, 285S -.25, 320L -.25, 480S .25, 515L .25, 660S -.09, 780S .03, 860S 0",
    lech: "115S .5, 255S -.9, 330L -.9, 480S .5, 640S 0",
    troi: { tx: "115S -.5, 285S 1.9, 320L 1.9, 465S 0, 660S 0", ty: "150L 0, 285S .3, 320L .3, 485S -1.95, 525L -1.95, 690S .25, 830S 0", r: "115S 0, 285S 7, 320L 7, 480S -6, 660S 0" },
  }),
};
