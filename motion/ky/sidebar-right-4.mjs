import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { netDen } from "./file.mjs";
import { VO, KHOI, gon } from "./layout-move-to-bottom.mjs";
// Ba vạch cuộn đều nhau đúng một vòng: vạch nào lên tới đường giữa nóc thì khuất hẳn dưới viền, bản sao của nó chui ra từ viền đáy. Bản Fill Duo không có viền nên vạch đi qua hẳn mép hộp (vòng dài hơn) và được cắt theo mép.
const Y = [8.3333, 12, 15.6667], MEP = { m: [3.6667, 20.3333], d: [1.6667, 22.3333] }, n4 = (v) => +v.toFixed(4);
const PHAI = "M21.6667 17.6667C21.6667 19.1395 20.4728 20.3333 19 20.3333H13V3.6667H19C20.4728 3.6667 21.6667 4.8606 21.6667 6.3333Z";
const TRAID = "M5 21.3333H12V2.6667H5C2.978 2.6667 1.3333 4.3112 1.3333 6.3333V17.6667C1.3333 19.6888 2.978 21.3333 5 21.3333Z", PHAID = "M19 21.3333C21.0223 21.3333 22.6667 19.6888 22.6667 17.6667V6.3333C22.6667 4.3112 21.0223 2.6667 19 2.6667H12V21.3333Z";
const LONG = "M12 4.6667H5C4.0813 4.6667 3.3333 5.4147 3.3333 6.3333V17.6667C3.3333 18.5853 4.0813 19.3333 5 19.3333H12Z";
/** cuon: số vòng đã cuộn lên (0 tới 1, được lố); ca: cả hộp. */
export const cuonDanhSach = (dur, { cuon, ca: { o = "12 12", ...ca } }) => {
  const C = doc("tx", cuon, dur), bp = {};
  for (const [k, [tren, day]] of Object.entries(MEP)) Y.forEach((y, i) => {
    const P = day - tren, D = (t) => { const c = C(t); return c < 0 ? c * 16.6667 : c > 1 ? P + (c - 1) * 16.6667 : c * P; }, het = y - tren;
    let a = 0, b = dur * 0.6; for (let j = 0; j < 40; j++) { const g = (a + b) / 2; if (D(g) < het) a = g; else b = g; }
    const t = +a.toFixed(2), o = `17.3333 ${y}`;
    bp[k + i] = { o, ty: ghi((x) => -Math.min(D(x), het), dur), op: `0L 1, ${t}L 1, ${n4(t + 0.6)}L 0` };
    bp[k + i + "s"] = { o, ty: ghi((x) => Math.min(P - D(x), day - y), dur), op: `0L 0, ${t}L 0, ${n4(t + 0.6)}L 1` };
  });
  const dong = (k, f, a, b) => Y.map((y, i) => { const d = `M${a} ${y}H${b}`; return f(k + i, d, "") + f(k + i + "s", d, AN); }).join(""), nho = (c) => dong("m", (p, d, x) => net(p, d, c, x), 16.3333, 18.3333);
  return {
    spec: spec(dur, { root: { o, ...ca }, ...nhe(bp) }, { tron: true }),
    ve: {
      outline: net("hop", "M13 3.6667V20.3333", 2) + nho(2) + net("hop", VO), "outline-duo": mang("hop", PHAI, 2, 'opacity=".3"') + net("hop", "M13 3.6667V20.3333") + nho(1) + net("hop", VO),
      // Trong mặt nạ: vạch, rồi viền trắng che phần vạch lấn vào viền, rồi mới tới lòng khoang chính.
      fill: khoet(dong("m", (p, d, x) => netDen(p, d, 2, x), 16.3333, 18.3333) + netDen("hop", VO).replace("#000", "#fff") + den("hop", LONG), mang("hop", KHOI)),
      "fill-duo": mang("hop", TRAID) + mang("hop", PHAID, 2, 'opacity=".4"') + khoet(den("hop", "M0 -12H36V2.6667H0ZM0 21.3333H36V36H0Z"), dong("d", (p, d, x) => net(p, d, 1, x), 15.6667, 19)),
    },
  };
};
export default {
  y: "Quay trống danh bạ: ba vạch trong thanh bên nhích xuống lấy đà rồi cuộn vù lên trọn một vòng, vạch nào chui khuất vào nóc thì trồi lên lại từ đáy, hộp bị đạp lún xuống trong lúc cuộn, trống khựng lại đúng nấc thì hộp nẩy lên rồi yên",
  ...gon(cuonDanhSach(920, {
    cuon: "120S -.065, 135L -.065, 560S 1.05, 690S .985, 800S 1",
    ca: { ty: "120S -.5, 140L -.5, 330S 1.9, 450L 1.9, 640S -1.3, 770S .3, 880S 0" },
  })),
};
