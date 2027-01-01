import { spec, net, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tamGiac, veTamGiac } from "./arrow-triangle-line-down.mjs";
import { mui, dauGoc } from "./arrow-triangle-line-expand.mjs";
import { yenNghi, hienDong } from "./arrow-trend-down.mjs";
import { mocDoi } from "./arrow-bold-right-from-line.mjs";
// ===== Dùng chung cho arrow-triangle-line-expand-diagonal, -2, -3, -4: hai mũi tên tam giác quay lưng vào nhau trên một đường chéo =====
/** Hai mũi: [[p, h, v, màu thân, màu đầu], ...]; h, v: góc khung (1 là phải, xuống). noi: hai thân nối liền, gặp nhau ở tâm. to: [fill, duo] của từng mũi. */
export const hai = (ds, { noi = false, toi = 14 } = {}) => ds.map(([p, h, v, c1, c2, fill, duo]) => ({ p, dau: dauGoc(h, v), H: { ...mui(h, v, toi), ...(noi ? { dai: NOI } : {}) }, mau: [c1, c2], fill, duo }));
/** Nửa thân khi hai thân nối liền: từ đáy tam giác tới tâm. */
export const NOI = 7.3068;
/** Góc của thanh nằm đúng hướng 180 độ bị tamGiac ghi lúc 180 lúc -180: nối lại cho liền để thanh khỏi quay vòng giữa hai khung. */
const lienGoc = (o) => { for (const k in o) if (o[k].r) { let cu; o[k].r = o[k].r.replace(/([\d.]+[A-Z]) (-?[\d.]+)/g, (_, t, v) => { cu = cu === undefined ? +v : +v + 360 * Math.round((cu - v) / 360); return `${t} ${+cu.toFixed(2)}`; }); } return o; };
/** Bộ phận của cả hai mũi; moc: mốc của từng mũi (xem tamGiac). */
export const haiMui = (dur, H2, moc, them = {}) => lienGoc({ yen: yenNghi(dur), ...Object.assign({}, ...H2.map((m, i) => tamGiac(dur, m.H, moc[i], { p: m.p, yen: false, ...them }))) });
/**
 * Thân nối liền có lúc cong: vẽ sẵn từng nấc cong, mỗi khung hiện đúng một nấc; lúc thẳng thì là hai nửa thân của tamGiac.
 * nac: [[tên, dây cung (từ đáy tam giác này tới đáy tam giác kia), độ võng, "s" hay "c"], ...]; chon(t): tên nấc ở thời điểm t, hoặc "" khi thẳng.
 */
export const thanCong = (dur, H2, chon) => {
  const n = Math.round(dur * 0.06), D = [];
  for (let i = 0; i <= n; i++) { const m = i < 1 || i > n - 2 ? "" : chon((dur * i) / n); if (D.at(-1)?.m !== m) D.push({ m, t: i && mocDoi(i, dur) }); }
  const op = (m) => D.map((d, i) => (d.m !== m ? "" : `${i ? `${d.t}L 0, ${+(d.t + 0.6).toFixed(1)}L 1` : "1L 1"}, ${D[i + 1] ? `${+(D[i + 1].t - 1).toFixed(1)}L 1, ${+(D[i + 1].t - 0.4).toFixed(1)}L 0` : `${dur - 3}L 1, ${dur - 2}L 0`}`)).filter(Boolean).join(", ");
  const o = Object.fromEntries([...new Set(D.map((d) => d.m))].filter(Boolean).map((m) => [m, { o: "12 12", op: `0L 0, ${op(m)}` }]));
  return { o, thang: `0L 0, ${op("")}` };
};
/** Nét cong nối hai đáy tam giác, hai đầu lùi vào 0,2 để khuất hẳn trong nét đáy. s: chữ S, hai đầu luôn vuông góc với đáy; c: một vồng. Dương là về bên phải của người đi theo huong. */
export const netCong = ([dx, dy], day, vong, kieu) => {
  const P = Math.PI, [f, U] = kieu === "s" ? [(u) => (vong / 0.77) * Math.sin(2 * P * u) * Math.sin(P * u), [0, 0.304, 0.5, 0.696, 1]] : [(u) => vong * Math.sin(P * u), [0, 1]], g = (u) => (f(u + 1e-4) - f(u - 1e-4)) / 2e-4, D = day - 0.4;
  const q = (x, y) => `${+(12 + x * dx - y * dy).toFixed(2)} ${+(12 + x * dy + y * dx).toFixed(2)}`, e = (u, h) => q((u + h - 0.5) * D, f(u) + g(u) * h);
  return `M${e(0, 0)}` + U.slice(1).map((w, i) => { const u = U[i], h = (w - u) * (kieu === "s" ? 1 / 3 : 0.42); return `C${e(u, h)} ${e(w, -h)} ${e(w, 0)}`; }).join("");
};
/** Gắn các nấc cong vào spec của haiMui. */
export const ganCong = (dur, H2, parts, chon) => { const { o, thang } = thanCong(dur, H2, chon); for (const { p } of H2) parts[p + "t"].op = thang; return { ...parts, ...o }; };
/** Bốn style của hai mũi nối liền, thêm các nấc cong (màu lớp phụ, nằm dưới hai tam giác). */
export const veNoi = (H2, nac) => {
  const ve = veTamGiac(H2), cong = (c) => nac.map(([ten, day, vong, kieu]) => net(ten, netCong(H2[0].H.huong, day, vong, kieu), c, AN)).join("");
  return { outline: cong(2) + ve.outline, "outline-duo": cong(1) + ve["outline-duo"], fill: cong(2) + ve.fill, "fill-duo": ve["fill-duo"].replace(/(<g data-lop="" opacity="0.4">)/, (x) => x + cong(2)) };
};
export { doc, hienDong };
// ===== arrow-triangle-line-expand-diagonal =====
export const HAI = hai([
  ["d", -1, 1, 2, 2, [[2, "M10.3733 13.6267c-.3907-.3907-1.024-.3907-1.4147 0l-2.1267 2.1267-1.8893-1.8893c-.3813-.3827-.9547-.4987-1.4533-.2907-.5013.2067-.824.6907-.824 1.232v5.1947c0 .7347.5973 1.3333 1.3333 1.3333h5.1947c.54 0 1.024-.3227 1.232-.8227.2067-.5.0933-1.0693-.2893-1.4533l-1.8907-1.8907 2.1267-2.1267c.3907-.3907.3907-1.024 0-1.4147Z"]], [[2, "M10.3737 13.6263C9.9831 13.2356 9.3503 13.2356 8.9597 13.6263L6.8337 15.7523 4.9427 13.8613C4.56 13.4785 3.9893 13.3652 3.4893 13.572 2.9893 13.7788 2.6667 14.2628 2.6667 14.8041V20.0001C2.6667 20.7348 3.2653 21.3335 4 21.3335H9.1947C9.736 21.3335 10.22 21.0109 10.4267 20.5109 10.496 20.3443 10.5293 20.1708 10.5293 19.9989 10.5293 19.6523 10.3933 19.3133 10.1387 19.0575L8.2477 17.1665 10.3737 15.0405C10.7644 14.6499 10.7644 14.0168 10.3737 13.6263Z"]]],
  ["b", 1, -1, 1, 1, [[1, "M20 2.6667h-5.1947c-.54 0-1.024.3227-1.232.8227-.2067.5-.0933 1.0693.2893 1.4533l1.8907 1.8907-2.1267 2.1267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l2.1267-2.1267 1.8893 1.8893c.2547.256.5947.392.9427.392.172 0 .3453-.0333.5107-.1013.5013-.2067.824-.6907.824-1.232V4c0-.7347-.5973-1.3333-1.3333-1.3333Z"]], [[1, "M20 2.6667H14.8053C14.264 2.6667 13.78 2.9892 13.5733 3.4892 13.504 3.6559 13.4707 3.8293 13.4707 4.0012 13.4707 4.3479 13.6067 4.6868 13.8613 4.9427L15.7524 6.8336 13.6264 8.9596C13.2357 9.3503 13.2357 9.9831 13.6264 10.3736 13.8217 10.5689 14.0769 10.6665 14.3335 10.6665 14.59 10.6665 14.8452 10.5689 15.0405 10.3736L17.1665 8.2476 19.0575 10.1385C19.4401 10.5213 20.0108 10.6347 20.5108 10.4279 21.0108 10.2211 21.3335 9.7371 21.3335 9.1957V3.9997C21.3335 3.2651 20.7347 2.6667 20 2.6667Z"]]],
]).map((m) => ({ ...m, bep: true }));
/** Miếng góc ăn sâu vào trong thêm 0,4 để chỗ nối với hai thanh không lộ chấm nhạt ở cỡ 48 px (chỉ hợp tam giác CHEO_TG, góc bo nhỏ). */
const gocSau = (ve) => Object.fromEntries(Object.entries(ve).map(([k, s]) => [k, s.replaceAll("M11.6 12L", "M11.2 12L")]));
const DUR = 900;
// Lúc ép: hai đuôi còn cách nhau khoảng 0,9; lúc bung đuôi gần như ở lại chỗ nghỉ để khoảng giữa không toang ra.
const bat = (tre, run) => ({
  mui: `165S -3, 195S ${-3 + run}, 225S -3.1, ${300 + tre}F 2.5, ${360 + tre}O 3.2, ${390 + tre}L 3.1, ${560 + tre}S -.6, ${740 + tre}S 0`,
  duoi: `165S -1.8, 232L -1.8, ${325 + tre}F .5, ${380 + tre}O .7, ${580 + tre}S -.5, ${755 + tre}S 0`,
  bep: `165S .6, 225S .7, ${300 + tre}F -.7, ${360 + tre}O .3, ${560 + tre}S 0`, phinh: `165S .3, 225S .35, ${300 + tre}F -.4, ${360 + tre}O .2, ${560 + tre}S 0`,
});
export default {
  y: "Hai mũi tên quay lưng ép chặt vào nhau, thân bị dồn ngắn run lên, rồi bật tung ra hai góc, đầu lao trước kéo thân dài ra, xong cùng lùi về chỗ",
  spec: spec(DUR, haiMui(DUR, HAI, [bat(30, 0.35), bat(0, 0.35)]), { tron: true }),
  ve: gocSau(veTamGiac(HAI)),
};
