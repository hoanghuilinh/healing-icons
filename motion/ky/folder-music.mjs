import { spec, net, mang, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { diemTheo, rai } from "./file-clip.mjs";
import { notLac } from "./file-music.mjs";
import { LUNG, biaHo, veBia } from "./folder-feather.mjs";
const DAU = "M17.6667 23C18.7712 23 19.6667 22.1045 19.6667 21 19.6667 19.8955 18.7712 19 17.6667 19 16.5621 19 15.6667 19.8955 15.6667 21 15.6667 22.1045 16.5621 23 17.6667 23Z", DAUT = "M17.6667 18a3 3 0 1 0 0 6a3 3 0 1 0 0-6Z";
const CUONG = "M19.6667 21V14.3333", CO1 = "M19.6667 14.3333C20.0893 14.764 20.64 15.256 21.3333 15.7293", CO2 = "M21.3333 15.7293C21.9333 16.1387 22.5053 16.4427 23 16.6667";
/** Nốt nhạc lắc (notLac của file-music) trên bìa hồ sơ: ba nét bìa né đầu nốt, cuống và cờ. */
export const notBia = (dur, o) => {
  const { not, co1, co2 } = notLac(dur, o), M = [not, co1, co2].map((p) => diemTheo(dur, p)), D = [CUONG, CO1, CO2].map((d) => rai(d, 0.4));
  const ho = (t) => { const m = M.map((f) => f(t)); return [{ d: [[17.6667, 21]].map(m[0]), r: 5 }, ...D.map((d, i) => ({ d: d.map(m[i]), r: 3 }))]; };
  return { not, co1, co2, ...biaHo(dur, { than: o.than, lung: [21, 11.2693], phai: [20.96, 11.2693], duoi: [11.7039, 20.3333], ho, khe: 0.3 }) };
};
// Khoảng hở quanh nốt; phía phải và phía dưới nốt mở hẳn ra ngoài bìa.
const HO = den("not", "M17.6667 16a5 5 0 1 0 0 10a5 5 0 1 0 0-10Z") + den("not", "M19.6667 14.3333H30V40H6L17.6667 21Z") + netDen("not", CUONG, 6) + netDen("co1", CO1, 6) + netDen("co2", CO2, 6) + den("co2", "M21.3333 15.7293L23 13.7H30V24H21.3333Z");
const co = (c) => net("not", CUONG, c) + net("co1", CO1, c) + net("co2", CO2, c), DUR = 960;
export default {
  y: "Nốt nhạc ngả về trái rồi lắc trả sang phải và gõ đầu nốt xuống, lắc thêm một nhịp nhỏ, cờ phất trễ như dải vải; tấm bìa đứng thẳng nhún theo nhịp, rướn lên theo nốt, dậm xuống ở phách mạnh rồi nhún nhẹ ở phách sau",
  spec: spec(DUR, notBia(DUR, {
    lac: "125O 4, 150L 4, 330S -18, 520S 4, 690S -5, 840S 0", go: `2L -.12, 150O -.2, 330S -1, 460F -.12, 570S -.5, 690S -.14, ${DUR - 3}L -.14, ${DUR - 1}L 0`, dx: `2L -.14, 125O -.9, 330S -1.3, 520S -1.1, 700S -.75, 850S -.18, ${DUR - 3}L -.14, ${DUR - 1}L 0`,
    co1: "150O -4, 260S 15, 400S -15, 575S 10, 740S -4, 890S 0", co2: "165O -2, 272S 6, 412S -6, 587S 4, 752S -2, 897S 0",
    than: { o: "12 21.3333", ty: "170L 0, 335S -1.5, 460F 0", sy: "60L 1, 150S .95, 190L .95, 330S 1.05, 460F 1, 535O .86, 650S 1.03, 740S .95, 860S 1", sx: "60L 1, 150S 1.01, 190L 1.01, 330S .985, 460F 1, 535O 1.045, 650S .995, 740S 1.012, 860S 1" },
  }), { tron: true }),
  ve: veBia({ goc: [LUNG + "V11.2693", "M20.96 11.2693C20.7667 9.9867 19.6707 9 18.3333 9H5.6667C4.1933 9 3 10.1947 3 11.6667V17.6667C3 19.1387 4.1933 20.3333 5.6667 20.3333H11.7039"], ho: HO }, (c, s) => (/fill/.test(s) ? co(c) + mang("not", DAUT, c) : (c === 1 ? mang("not", DAU, 2, 'opacity=".3"') : "") + co(c) + net("not", DAU, c))),
};
