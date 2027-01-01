import { mang, spec, AN } from "./_dung.mjs";
import { nhipVong, veVong } from "./circle-arrow-down.mjs";
import { CHAY } from "./arrows-opposite-direction-x.mjs";
import { hinhTam, huong, ghiGon } from "./caret-down.mjs";
import { doc } from "../ky-td/_td.mjs";
// Gốc của TAM GIÁC ĐẶC TRONG VÒNG (circle-caret-*). Cùng dáng với caret lớn nhưng chỉ là mảng tô, bo góc 1, nên không cần mảnh viền của caret-down.mjs: cả tam giác là một mảng xoay, dời, bẹp.
//   const T = tamTron(H)     H như caret-down.mjs: 0 xuống, 90 trái, 180 lên, 270 phải
//   spec: nhipTam(T, dur, { x, y, r, dai, rong, chan, lech, h, dat, doc, ngang }, { cach })
//     x, y       tam giác dời theo KHUNG (không theo hướng chỉ, không theo vòng). r: nghiêng quanh `chan`, tối đa 13 độ. Mỗi mục là dãy mốc hoặc hàm (ms) => số
//     dai, rong  dài thêm dọc hướng chỉ, rộng thêm bề ngang; 0 là nghỉ, giữ trong -.2 tới .2
//     chan       gốc xoay và gốc bẹp, viết cho hình chỉ XUỐNG: MUI (chót mũi, khi đứng trên mũi), DAY (giữa đáy), mặc định TAM (giữa khối)
//     h, dat, doc, ngang   vòng, như nhipVong ở circle-arrow-down.mjs. lech: vòng dạt thêm theo phương ngang của khung (dùng khi h là 90 hoặc 270)
//   ve: veTamTron(T, { net, to, toDuo })   ba path gốc của chính icon. Fill Duo gốc đặt tam giác lệch 0,6667 về phía mũi, hàm tự lo.
//   Hàm đo khe từ ba góc tam giác tới mép trong của vòng mỗi 4 ms, hẹp hơn `cach` (mặc định .8) là báo lỗi.
export const TAM = [12, 11.66], MUI = [12, 15.315], DAY = [12, 9.3333];
const DO = 180 / Math.PI, so = (v) => +v.toFixed(3);
export const tamTron = (H) => hinhTam(H, [[9.304, 10.3333], [14.696, 10.3333], [12, 14.315]], 0);
export const nhipTam = (T, dur, { x, y, r, dai, rong, chan = TAM, lech, h = 90, ...v }, { cach } = {}) => {
  const f = (m) => (m == null ? () => 0 : typeof m === "string" ? doc("x", m, dur) : m), [X, Y, G, D, N, L] = [x, y, r, dai, rong, lech].map(f), dung = T.H % 180 === 0;
  const o = huong(T.H, [chan[0] - 12, chan[1] - 12]).map((w) => w + 12), moc = (m, k, e) => (m == null ? {} : { [k]: typeof m === "string" ? m : ghiGon(m, 0, dur, dur, e) });
  const diem = T.bo.map((b) => (t) => {
    const a = (b[0] - o[0]) * (1 + (dung ? N : D)(t)), c = (b[1] - o[1]) * (1 + (dung ? D : N)(t)), g = G(t) / DO;
    return [o[0] + X(t) - L(t) + a * Math.cos(g) - c * Math.sin(g), o[1] + Y(t) + a * Math.sin(g) + c * Math.cos(g)];
  });
  const V = nhipVong(dur, { h, ...v, cach, diem }), co = (m) => (m == null ? null : typeof m === "string" ? (t) => 1 + f(m)(t) : (t) => 1 + m(t));
  if (lech) for (const k of ["vn", "vl", "vg"]) V[k].tx = lech;
  const t = { o: o.map(so).join(" "), ...moc(x, "tx", 0.015), ...moc(y, "ty", 0.015), ...moc(r, "r", 0.15), ...moc(co(dai), dung ? "sy" : "sx", 0.003), ...moc(co(rong), dung ? "sx" : "sy", 0.003), ...CHAY(dur) };
  return spec(dur, { ...V, t }, { tron: true });
};
export const veTamTron = (T, { net: n, to, toDuo }) => {
  const bo = (d) => veVong({ net: n, to, toDuo, netTo: true, dong: (c) => mang("t", d, c, AN) });
  return { ...bo(n), "fill-duo": bo(toDuo)["fill-duo"] };
};
export const T = tamTron(0);
export default {
  y: "Như que nhún pogo: tam giác được nhấc lên, rơi cắm mũi xuống đáy vòng, lún bẹp rồi nẩy bật lên ngả người giữa không trung, rơi nẩy thêm một cái nhỏ rồi mới đứng yên, mỗi cú chạm vòng lại nhún xuống",
  spec: nhipTam(T, 940, {
    chan: MUI,
    y: "160S -3.4, 175L -3.4, 202.5L -3.19, 230L -2.58, 257.5L -1.55, 285L -0.11, 312.5L 1.74, 340L 4, 385L 4, 510S .2, 530L .2, 546.7L 0.31, 563.3L 0.62, 580L 1.15, 596.7L 1.89, 613.3L 2.84, 630L 4, 660L 4, 830S -.35, 920G 0",
    r: "160S -5, 340S 0, 385L 0, 510S 8, 530L 8, 630S 0, 660L 0, 800S -4, 920G 0",
    dai: "175L 0, 310S .08, 340L .06, 385S -.19, 395L -.19, 480S .1, 530S 0, 630L 0, 665S -.11, 740S .03, 860G 0",
    rong: "175L 0, 310S -.05, 340L -.04, 385S .15, 395L .15, 480S -.07, 530S 0, 630L 0, 665S .09, 740S -.02, 860G 0",
    h: 90,
    dat: "335L 0, 400S 1.1, 410L 1.1, 520S -.15, 625L 0, 680S .6, 690L .6, 820S -.1, 920G 0",
  }),
  ve: veTamTron(T, { net: "m12.828 14.876 2.696-3.9827c.4493-.664-.0267-1.56-.828-1.56H9.304c-.8013 0-1.2773.896-.828 1.56l2.696 3.9827c.396.5853 1.26.5853 1.656 0Z", to: "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Zm3.524 9.56-2.696 3.9827c-.396.5853-1.26.5853-1.656 0l-2.696-3.9827c-.4493-.664.0267-1.56.828-1.56h5.392c.8013 0 1.2773.896.828 1.56Z", toDuo: "M15.524 11.56 12.828 15.5427C12.432 16.128 11.568 16.128 11.172 15.5427L8.476 11.56C8.0267 10.896 8.5027 10 9.304 10H14.696C15.4973 10 15.9733 10.896 15.524 11.56Z" }),
};
