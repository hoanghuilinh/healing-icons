import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
const tron = (x, y, r) => `M${x} ${+(y - r).toFixed(4)}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const D1 = tron(7, 4.3333, 2.6667), D2 = tron(17, 4.3333, 2.6667), D1T = tron(7, 4.3333, 3), D2T = tron(17, 4.3333, 3), O = 18.3333;
const TRAI = "M4.2359 16.4044C3.6809 16.2983 3.1787 16.1689 2.7347 16.0347 2.0827 15.8373 1.644 15.188 1.7893 14.5213 2.3133 12.1253 4.4467 10.332 7 10.332 7.7999 10.332 8.5588 10.5084 9.24 10.8239", PHAI = "M19.7641 16.4044C20.3191 16.2983 20.8213 16.1689 21.2653 16.0347 21.9173 15.8373 22.356 15.188 22.2107 14.5213 21.6867 12.1253 19.5533 10.332 17 10.332 16.2001 10.332 15.4412 10.5084 14.76 10.8239";
const TRAIT = "M11.6161 11.372C11.1894 10.8987 10.8494 10.6427 10.5041 10.3907 9.4961 9.656 8.2534 9.3333 7.0001 9.3333 4.0454 9.3333 1.4441 11.4253.8121 14.3093.5614 15.4613 1.2787 16.64 2.4454 16.992 3.1841 17.2147 3.9454 17.3853 4.7707 17.5053 4.7894 17.5067 4.9014 17.516 5.0814 17.5267 5.4721 14.1773 8.2094 11.56 11.6161 11.3707V11.372Z", PHAIT = "M12.3841 11.372C12.8108 10.8987 13.1508 10.6427 13.4961 10.3907 14.5041 9.656 15.7468 9.3333 17.0001 9.3333 19.9548 9.3333 22.5561 11.4253 23.1881 14.3093 23.4388 15.4613 22.7215 16.64 21.5548 16.992 20.8161 17.2147 20.0548 17.3853 19.2295 17.5053 19.2108 17.5067 19.0988 17.516 18.9188 17.5267 18.5281 14.1773 15.7908 11.56 12.3841 11.3707V11.372Z";
const khep = (v, m) => (v < m ? 0 : v);
const lat = (m) => Object.fromEntries(Object.entries(m).map(([k, s]) => [k, k === "tx" || k === "r" ? s.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (v) => String(-v)) : s]));
/** Đồng xu quay quanh trục dọc: nửa bề rộng là 5cos + 1sin nên lúc quay cạnh vẫn là một thanh dày 2; lòng xu và vạch số hẹp dần rồi khép hẳn khi xu gần dựng cạnh, để không còn sợi hở mảnh. bay: độ cao; quay: góc (độ), dừng ở bội số 180; than, dau: người bên trái, người bên phải soi gương. */
export const tungXu = (dur, bay, quay, [than, dau]) => {
  const Y = doc("ty", bay, dur), R = doc("r", quay, dur);
  const xu = (f) => khung(dur, `12 ${O}`, undefined, (t) => { const a = (R(t) * Math.PI) / 180, c = Math.abs(Math.cos(a)), w = 5 * c + Math.abs(Math.sin(a)); return { ty: Y(t), sx: f(w, c) }; });
  return spec(dur, {
    xu: xu((w) => w / 5), ho: xu((w) => (w + 1.1) / 6.1), long: xu((w) => khep((w - 2.5) / 2.5, 0.14)), so: xu((w, c) => khep((c - 0.3) / 0.7, 0.28)),
    than1: { o: "5.2 17.4", ...than }, dau1: { o: "7 7", up: "than1", ...dau }, than2: { o: "18.8 17.4", ...lat(than) }, dau2: { o: "17 7", up: "than2", ...lat(dau) },
  }, { tron: true });
};
const SO = "M12 17.3333V19.3333", soDen = `<path data-part="so" d="${SO}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/>`;
const xuNet = (c) => khoet(den("long", tron(12, O, 3)), mang("xu", tron(12, O, 5), c)) + net("so", SO, c), nguoi = net("dau1", D1) + net("than1", TRAI) + net("than2", PHAI) + net("dau2", D2);
// Bản tô: vai hai người luôn chừa một vành 1,1 quanh đồng xu đang bay, hẹp hơn khe lúc nghỉ.
const HO = den("ho", tron(12, O, 6.1));
export default {
  y: "Đồng xu lún xuống rồi bật lên giữa hai người, lật một mặt trên đường bay và mở tròn mặt ở đỉnh, hai người ngả hẳn ra nhường chỗ, xu vừa rơi vừa lật nốt rồi nằm phẳng, hai người giật nảy, chúi vào xem",
  spec: tungXu(920, "100O .5, 145L .5, 345O -4.7, 400L -4.7, 530F .2, 570O -.4, 620F 0", "110L 0, 320S 180, 410L 180, 620S 360", [
    { r: "80L 0, 130G 1.5, 280O -24, 430L -24, 630G 2, 720L 2, 890G 0", tx: "80L 0, 130G -.2, 280O .3, 430L .3, 630G -.25, 720L -.25, 890G 0", sx: "80L 1, 280O .92, 430L .92, 630G 1", sy: "535L 1, 595O .95, 740G 1" },
    { tx: "130L 0, 280O 2.4, 430L 2.4, 640G .15, 730L .15, 890G 0", ty: "535L 0, 610O .3, 740G 0" }]),
  ve: {
    outline: nguoi + xuNet(2),
    "outline-duo": mang("xu", tron(12, O, 4), 2, 'opacity=".3"') + nguoi + xuNet(1),
    fill: mang("dau1", D1T) + khoet(HO, mang("than1", TRAIT) + mang("than2", PHAIT), "h") + mang("dau2", D2T) + khoet(soDen, mang("xu", tron(12, O, 5), 2)),
    "fill-duo": mo(0.4, mang("dau1", D1T, 2), khoet(HO, mang("than1", TRAIT, 2) + mang("than2", PHAIT, 2), "h"), mang("dau2", D2T, 2)) + khoet(soDen, mang("xu", tron(12, O, 5))),
  },
};
