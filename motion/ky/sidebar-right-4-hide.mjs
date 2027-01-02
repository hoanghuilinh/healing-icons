import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { noi } from "./follow-obj-up.mjs";
import { VO, KHOI, gon } from "./layout-move-to-bottom.mjs";
// Tấm là hai má đứng nối bằng lõi co giãn ngang giữa tim hai má, nên nét đứng luôn dày 2; cao thêm thì cả ba cùng giãn dọc dưới 1,2 lần.
const T = { chop: [10.6667, 12], canh: [[8, 9.3333], [8, 14.6667]], duoi: [5.6667, 12] }, n4 = (v) => +v.toFixed(4);
const TAM = { m: [13.6667, 17.6667, 4.3333], d: [14.3333, 18.3333, 5] };
/** mui, duoi, cup: mũi tên (chóp luôn cách tấm ít nhất 0,55); trai, phai: mốc hai má tấm dời ngang; cao: nửa chiều cao tấm thêm bớt (dưới 1); ca: cả hộp. */
export const daTam = (dur, { mui, duoi, cup, trai, phai, cao, ca: { o = "12 12", ...ca } }) => {
  const [A, B, H] = [trai, phai, cao].map((m) => doc("tx", m, dur)), M = doc("tx", mui, dur), bp = {}, g = (f) => ghi(f, dur);
  const sy = g((t) => 1 + H(t) / 5.3333);
  bp.a = { o: "13.6667 12", tx: g(A), sy }; bp.b = { o: "17.6667 12", tx: g(B), sy };
  for (const [k, [x1]] of Object.entries(TAM)) bp[k] = { o: `${x1} 12`, tx: g(A), sy, sx: g((t) => (4 + B(t) - A(t)) / 4) };
  // Mũi của bản Fill Duo lệch phải 0,3333.
  const ve = (k, kieu, c = 1) => {
    const [x1, x2, n] = TAM[k], o = (a, b) => `M${x1} ${n4(12 + a)}H${x2}V${n4(12 + b)}H${x1}Z`, ma = (p, x) => net(p, `M${x} ${n4(12 - n)}V${n4(12 + n)}`, c);
    return kieu === "lo" ? den(k, o(-n, n)) : ma("a", x1) + ma("b", x2) + mang(k, kieu === "dac" ? o(-n - 1, n + 1) : o(-n - 1, 1 - n) + o(n - 1, n + 1), c);
  };
  return {
    do: { A, B, H },
    spec: spec(dur, { root: { o, ...ca }, ...nhe({ ...tenKeo(dur, T, { mui: g((t) => Math.min(M(t), A(t) + 0.45)), duoi, ...(cup ? { cup } : {}) }), ...bp }) }, { tron: true }),
    ve: noi({
      outline: ve("m", "net", 2) + veTen(T, 2) + net("hop", VO), "outline-duo": mo(0.3, khoet(ve("m", "lo"), mang("hop", VO, 2))) + ve("m", "net") + veTen(T) + net("hop", VO),
      fill: ve("m", "dac", 2) + veTen(T, 2) + net("hop", VO), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + khoet(den("hop", `M-40 -40H64V64H-40Z${KHOI}`, 'fill-rule="evenodd"'), ve("d", "dac")) + veTen(T, 1, (p, d, x) => net(p, p.startsWith("canh") ? d.replace("M10.6667 12L8 ", "M11 12L8.3333 ") : d, 1, x)),
    }, T),
  };
};
export default {
  y: "Sút tấm dính tường: mũi tên thu mình lấy đà rồi sút một cú vào tấm, mũi tên chậm lại giữa hộp còn tấm văng đi, đập bẹp dí vào mép phải, hẹp lại và cao lên, dính ở đó một nhịp, rồi mép trái tấm bong ra trước, mép phải bứt theo, tấm nhún về chỗ cũ đẩy mũi tên lùi lại",
  ...gon(daTam(900, {
    mui: "120S -.8, 140L -.8, 228F .4, 320O 2.3, 470L 2.3, 625S -.6, 745S .15, 840S 0", duoi: "120S -.3, 145L -.3, 240F .5, 335O 2, 470L 2, 640S -.5, 755S .1, 840S 0", cup: "140L 0, 220S 5, 262O -7, 400S 0",
    trai: "226L 0, 305S 5, 460L 5, 615G -.5, 710S .25, 800S 0", phai: "226L 0, 290L 4, 485L 4, 615G -1, 720S .3, 820S 0", cao: "285L 0, 335O .95, 450L .95, 560S -.5, 680S .15, 790S 0",
    ca: { tx: "120S -.3, 226S 0, 285L 0, 340O 1, 470L 1, 630S -.45, 780S 0" },
  })),
};
