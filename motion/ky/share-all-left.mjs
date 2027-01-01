import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
// ===== Dùng chung với share-all-right (soi gương, h = -1): mũi lớn đầu cứng, đuôi cong vẽ sẵn theo nấc nên nét luôn dày 2 =====
const so = (n) => +n.toFixed(1);
/** Hình mũi lớn: đuôi dời [dx, dy] so với lúc nghỉ; dy khoảng -13,2 là đuôi vểnh ngược lên (soi gương qua trục ngang). dx viết theo hướng trái: dương là ra sau lưng. */
const than = ([dx, dy], h) => {
  const X = (x) => so(h > 0 ? x : 24 - x), T = [23 + dx, 17.9427 + dy], w = T[0] - 13.6667, q = Math.min(1.15, Math.max(-0.15, (T[1] - 4.724) / 13.2187)), a = 0.6466 + 0.3387 * q, b = 0.9853 - 0.3387 * q;
  const t = `${X(T[0])} ${so(T[1])}`, c = (k, y) => `${X(13.6667 + w * k)} ${y}`;
  return `M${X(13.6667)} 9V4.7L${X(6.3333)} 11.2 ${X(13.6667)} 17.9V13.6C${c(b, 13.6)} ${t} ${t}C${t} ${c(a, 9)} ${X(13.6667)} 9Z`;
};
/** Mốc viết cho hướng trái hay phải đúng như nhìn thấy. lon: { tx, ty, r } cả mũi lớn; duoi: { x, y } chóp đuôi dời so với mũi lớn; phu: { tx, ty, r } dấu phụ, xoay quanh cùng chỗ với mũi lớn; root. */
export const muiLon = (dur, { lon, duoi, phu, root }, h = 1, sai = 0.35, yen = 0.15) => {
  const f = [duoi.x, duoi.y].map((m, i) => { const g = m ? doc("tx", m, dur) : () => 0; return i ? g : (t) => h * g(t); });
  const Z = gomNac(dur, (t) => f.map((g) => g(t)), [0, 0], (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), "c", sai, yen);
  return { nac: Z.nac, spec: spec(dur, {
    ...(root ? { root } : {}), lon: gon({ o: `${h > 0 ? 13.6667 : 10.3333} 11.3333`, ...lon }), ...Object.fromEntries(Object.entries(Z.parts).map(([k, v]) => [k, { ...v, up: "lon" }])), phu: gon({ o: `${h > 0 ? 13.6667 : 10.3333} 11.3333`, ...phu }),
  }, { tron: true }) };
};
/** H: đường gốc { than, nen, phu, toThan, toPhu, duoThan, duoPhu }. */
export const veMuiLon = (nac, H, h = 1) => {
  const dong = netNac(nac, "c", (k) => than(k, h)), dac = dong.replace('fill="none"', 'fill="currentColor"');
  return {
    outline: net("cy", H.than) + dong + net("phu", H.phu, 2), "outline-duo": mo(0.3, mang("cy", H.nen, 2), ...nac.map((k, i) => mang("c" + i, than(k, h), 2, AN))) + net("cy", H.than) + dong + net("phu", H.phu),
    fill: mang("cy", H.toThan) + dac + mang("phu", H.toPhu, 2), "fill-duo": mang("phu", H.duoPhu, 2, 'opacity=".4"') + mang("cy", H.duoThan) + dac,
  };
};
// ===== share-all-left =====
export const HINH = {
  than: "M13.6667 9.0347V4.724l-7.3333 6.5133 7.3333 6.7053v-4.3107c6.0347 0 9.3333 4.3107 9.3333 4.3107 0 0-.1373-8.908-9.3333-8.908Z", nen: "M13.6667 9.0347V4.724L6.3333 11.2373 13.6667 17.9427V13.632C19.7013 13.632 23 17.9427 23 17.9427 23 17.9427 22.8627 9.0347 13.6667 9.0347Z",
  phu: "M8.3333 4.724 1 11.2373 8.3333 17.9427",
  toThan: "M14.6667 8.068V4.724c0-.3933-.2307-.7507-.5907-.912-.3587-.1613-.7787-.0973-1.0733.1653L5.6693 10.4907c-.212.188-.3333.4573-.336.74s.116.5547.3253.7453l7.3333 6.7053c.292.2693.716.3347 1.0773.1773.3627-.16.5973-.5187.5973-.916v-3.2667c4.8133.4293 7.512 3.84 7.5387 3.8733.1933.252.4893.392.7947.392.1107 0 .2213-.0187.328-.056.408-.1413.6787-.528.672-.96 0-.096-.2507-9.2333-9.3333-9.8587Z",
  toPhu: "M2.4933 11.2493 8.9973 5.472c.4133-.3667.4507-.9987.0827-1.412-.3667-.4133-1-.452-1.412-.0827L.336 10.4907c-.212.188-.3333.4573-.336.74s.116.5547.3253.7453l7.3333 6.7053c.192.1747.4333.2613.6747.2613.2707 0 .5413-.1093.7387-.3253.372-.408.344-1.04-.064-1.4133L2.4933 11.2493Z",
  duoPhu: "M9.3333 4.724C9.3333 4.3306 9.1027 3.9733 8.7427 3.812 8.384 3.6507 7.964 3.7147 7.6693 3.9774L.336 10.4907C.124 10.6787.0027 10.948 0 11.2306-.0027 11.5133.116 11.7854.3253 11.9761L7.6587 18.6813C7.9507 18.9507 8.3747 19.016 8.736 18.8587 9.0987 18.6987 9.3333 17.9427 9.3333 17.9427V4.724Z",
  duoThan: "M14.6667 8.068V4.724C14.6667 4.3306 14.436 3.9733 14.076 3.812 13.7173 3.6507 13.2973 3.7147 13.0027 3.9774L5.6693 10.4907C5.4573 10.6787 5.336 10.948 5.3333 11.2306 5.3307 11.5133 5.4493 11.7854 5.6587 11.9761L12.992 18.6813C13.284 18.9507 13.708 19.016 14.0693 18.8587 14.432 18.6987 14.6667 18.34 14.6667 17.9427V14.676C19.48 15.1053 22.1787 18.516 22.2053 18.5493 22.3987 18.8013 22.6947 18.9415 23 18.9415 23.1107 18.9415 23.2213 18.9225 23.328 18.8852 23.736 18.7439 24.0067 18.3573 24 17.9253 24 17.8293 23.7493 8.6934 14.6667 8.068Z",
};
const DUR = 900, B = muiLon(DUR, {
  lon: { tx: "33.333L 0, 200S 2.4, 433.333L 2.4, 616.667S 0", r: "50L 0, 200S -7, 250L -7, 383.333S 8, 433.333L 8, 600S -2, 750S 0" },
  duoi: { x: "150S -3.6, 433.333L -2.6, 633.333S -.4, 800S 0", y: "200S -12, 250L -12, 383.333S 2, 433.333L 2, 600S -1.5, 750S 0" },
  phu: { tx: "200S 3.45, 283.333L 3.45, 433.333O .05, 516.667L .05, 650S .8, 800S 0", r: "200S -7, 250L -7, 383.333S 6, 433.333L 6, 600S -2, 750S 0" },
});
export default {
  y: "Mũi lớn vặn mình vểnh cao đuôi lên rồi quất mạnh xuống, gió quất thổi dấu phụ đang nép sát đầu dạt phắt đi trước một quãng, mũi lớn lướt theo, hút dấu phụ về lại sát đầu",
  spec: B.spec, ve: veMuiLon(B.nac, HINH),
};
