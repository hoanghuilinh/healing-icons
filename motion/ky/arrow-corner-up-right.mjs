import { net, track, AN } from "./_dung.mjs";
import { caGoc, gocTheo, nhan, veGoc } from "./arrow-corner-bottom-left.mjs";
// Xung là một khoảng hở chạy dọc đường: nét `truoc` vẽ từ mũi trên tới mép trước khoảng hở, nét `sau` từ mũi phải ngược về mép sau.
// Lúc hở còn nấp dưới khúc ngoài của mũi thì một trong hai nét đang liền trọn, nên đổi nét không thấy.
// `nhanha`, `nhanhb` là khúc ngoài đi cùng mũi, lồng lên hai đầu đường nên nhánh dài ngắn được.
export const HUONG = [1, -1];
const TRONG = [1.6, 4.2], DAI = 28.1888 - TRONG[0] - TRONG[1], HO = 3.3, so = (n) => +n.toFixed(4);
const DUONG = caGoc(HUONG, TRONG), NGUOC = `M${so(21.6667 - TRONG[0])} 17H9.6667A2.6667 2.6667 0 0 1 7 14.3333V${so(2.3333 + TRONG[1])}`;
/** Khoảng hở chạy hết đường từ lúc t0 tới t1 (ms), nhanh dần vào góc rồi đều. */
const xung = (t0, t1) => {
  const n = Math.round((t1 - t0) / 12), L = [];
  for (let i = 0; i <= n; i++) L.push([t0 + ((t1 - t0) * i) / n, -HO / 2 + ((DAI + HO) * i) / n]);
  const kep = (x) => (x >= 1 ? 1 : so(Math.max(0, x) / 1.01)), moc = (f) => L.map(([t, p]) => `${so(t)}L ${kep(f(p))}`).join(", ");
  return { truoc: `${t0 - 1}L 0, ${moc((p) => (p - HO / 2 <= 0.01 ? 1 : 1 - (p - HO / 2) / DAI))}`, sau: `${moc((p) => (p + HO / 2 >= DAI - 0.01 ? 1 : (p + HO / 2) / DAI))}, ${t1 + 1}L 0` };
};
/** Cả lượt: a, b, root như gocTheo; t0, t1 là lúc xung rời mũi trên và tới mũi phải. */
export const nhanNut = (dur, a, b, root, t0, t1) => {
  // Bốn nét của xung chỉ thay hai nhánh liền (`goca`, `gocb`) từ ngay trước tới ngay sau lúc xung chạy, nên lúc khác nhánh vẫn là một nét liền.
  const o = "12 12", A = t0 - 4, B = t1 + 4, chay = { o, op: `0L 0, ${A}L 0, ${A + 1}L 1, ${B}L 1, ${B + 1}L 0` }, d = xung(t0, t1), S = gocTheo(dur, HUONG, { a, b, root, them: {
    nhanha: { ...chay, tx: a }, nhanhb: { ...chay, ty: nhan(b, -1) }, truoc: { ...chay, d: d.truoc }, sau: { ...chay, d: d.sau },
  } });
  const nghi = track("op", `0L 0, 1L 1, ${A}L 1, ${A + 1}L 0, ${B}L 0, ${B + 1}L 1, ${dur - 2}L 1, ${dur - 1}L 0`, dur);
  for (const k of ["goca", "gocb"]) S.parts[k].op = nghi;
  // Mọi bộ phận lấy mẫu cùng lưới 4 ms quanh lúc xung chạy (kênh xiên luôn bằng 0), nếu không hai bộ nét nội suy lệch nhau một thoáng lúc đổi chỗ.
  const luoi = track("k", Array.from({ length: Math.ceil((B + 90 - A) / 4) }, (_, i) => `${A + 4 * i}L 0`).join(", "), dur);
  for (const x of Object.values(S.parts)) x.k = luoi;
  return S;
};
export default {
  y: "Mũi trên nhấn xuống như ấn nút, một xung chạy dọc nhánh, vòng qua góc rồi tới nơi hất mũi phải vọt ra",
  spec: nhanNut(880,
    "215L 0, 300O -.5, 415L -.5, 505O 2.3, 580L 2.3, 730G -.5, 860G 0",
    "110S .9, 230F -3.2, 330L -3.2, 540G .5, 720G 0",
    { ty: "110S -.1, 230F .9, 330L .9, 540G -.1, 720G 0", tx: "415L 0, 505O -1.1, 580L -1.1, 730G .2, 860G 0" },
    200, 445),
  ve: veGoc(HUONG, [
    "M17 22.6667c-.256 0-.512-.0973-.7067-.2933-.3907-.3907-.3907-1.024 0-1.4147l3.96-3.96-3.96-3.96c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l4.6667 4.6667c.3907.3907.3907 1.024 0 1.4147l-4.6667 4.6667c-.1947.1947-.4507.2933-.7067.2933Z",
    "M11.6667 8c-.256 0-.512-.0973-.7067-.2933l-3.96-3.96-3.96 3.96c-.3907.3907-1.024.3907-1.4147 0s-.3907-1.024 0-1.4147L6.2933 1.6267c.3907-.3907 1.024-.3907 1.4147 0l4.6667 4.6667c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933Z",
  ], { giua: (c, nhanh) => nhanh + net("truoc", DUONG, c, AN) + net("sau", NGUOC, c, AN) + net("nhanha", "M21.3333 17H16", c, AN) + net("nhanhb", "M7 2.6667V8.5", c, AN) }),
};
