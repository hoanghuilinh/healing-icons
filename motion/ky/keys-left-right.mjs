import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
// ===== Dùng chung: cụm bốn phím như một miếng bập bênh (keys-left-right; dành cho keys-up-down với dung = true) =====
// Viền phím là khối ngoài trừ lỗ trong, hai hình co giãn riêng sao cho viền luôn dày đúng 2 dù phím to hay nhỏ (không co nét). Dấu mũi trong phím ngắn cánh lại theo phím; lúc nghỉ là một nét liền ("ya", "yb").
// phimBam(DUR, moc, dung): moc = { a, b (phím thứ nhất, thứ hai lún vào mỗi cạnh mấy đơn vị, âm là nhô to ra), da, db (phím dời ra ngoài, dương), nga (hai phím mờ nghiêng, độ, dương là về phía phím thứ nhất), vao (hai phím mờ lùi vào trong) }.
// Trả { spec, ve }. dung = true: đổi x với y thành phím trên, dưới.
const s = (n) => +n.toFixed(4);
export const phimBam = (dur, moc, dung = false) => {
  const f = Object.fromEntries(["a", "b", "da", "db", "nga", "vao"].map((k) => [k, moc[k] ? doc("tx", moc[k], dur) : () => 0])), P2 = (x, y) => (dung ? `${s(y)} ${s(x)}` : `${s(x)} ${s(y)}`), q = dung ? 0 : 1, [ng, xg] = dung ? "vh" : "hv";
  const doi = (x, y, sx, sy) => ({ ...(dung ? { tx: y, ty: x } : { tx: x, ty: y }), ...(sx ? (dung ? { sx: sy, sy: sx } : { sx, sy }) : {}) });
  // Hình chữ nhật bo góc nở n quanh đường giữa nét của phím tâm x.
  const o = (x, n) => { const r = 2 + n, w = s(5.3333), c = 6, g = (u, v) => `a${r} ${r} 0 0 ${q} ${P2(u, v)}`; return `M${P2(x - w / 2, 7 - n)}${ng}${w}${g(r, r)}${xg}${c}${g(-r, r)}${ng}${-w}${g(-r, -r)}${xg}${-c}${g(r, -r)}z`; };
  const PHIM = [["a", 5.6667, -1, f.a, f.da], ["b", 18.3333, 1, f.b, f.db]], bp = {}, op = yenDong(dur);
  for (const [k, x, h, e, d] of PHIM) {
    const ten = [["o", 1], ["l", -1], ["n", 0]];
    for (const [t0, n] of ten) bp[t0 + k] = khung(dur, P2(x, 12), undefined, (t) => doi(h * d(t), 0, 1 - e(t) / (4.6667 + n), 1 - e(t) / (5 + n)));
    bp["m" + k] = khung(dur, P2(x + h * 1.3333, 12), undefined, (t) => { const v = Math.max(0, e(t)); return { ...doi(h * (d(t) - v * 0.42), 0), d: (v * 0.24) / 1.01 }; });
    bp["y" + k] = { o: "12 12", op: op.yen }; bp["m" + k].op = op.dong;
  }
  const hai = (t0, n, ve) => PHIM.map(([k, x]) => ve(t0 + k, o(x, n))).join(""), mui = (ve) => PHIM.map(([k, x, h]) => { const c = P2(x + h * 1.3333, 12), [u, v] = [-1, 1].map((i) => P2(x - h * 0.3333, 12 + i * 1.6667)); return ve("y" + k, `M${u}L${c}L${v}`) + ve("m" + k, `M${c}L${u}`, AN) + ve("m" + k, `M${c}L${v}`, AN); }).join("");
  const ria = (ve, kin = "") => ve("ta", `M${P2(17, 1.6667)}C${P2(17, 2.7707)} ${P2(16.104, 3.6667)} ${P2(15, 3.6667)}L${P2(9, 3.6667)}C${P2(7.896, 3.6667)} ${P2(7, 2.7707)} ${P2(7, 1.6667)}${kin}`) + ve("tb", `M${P2(17, 22.3333)}C${P2(17, 21.2293)} ${P2(16.104, 20.3333)} ${P2(15, 20.3333)}L${P2(9, 20.3333)}C${P2(7.896, 20.3333)} ${P2(7, 21.2293)} ${P2(7, 22.3333)}${kin}`);
  const gh = dung ? -1 : 1, bo = (y, g, v) => khung(dur, P2(12, y), undefined, (t) => ({ ...doi(0, v * f.vao(t)), r: gh * g * f.nga(t) }));
  const n = (c) => (p, d, t) => net(p, d, c, t), vien = khoet(hai("l", -1, den), hai("o", 1, mang), "v"), khoi = khoet(mui((p, d, t) => netDen(p, d, 2, t)), hai("o", 1, mang), "f");
  return {
    spec: spec(dur, nhe({ ...bp, ta: bo(2.6667, -1, 1), tb: bo(21.3333, 1, -1) }), { tron: true }),
    ve: {
      outline: vien + ria(n(1)) + mui(n(2)), "outline-duo": mo(0.3, hai("n", 0, (p, d) => mang(p, d, 2))) + vien + ria(n(1)) + mui(n(1)),
      fill: ria(n(2)) + khoi, "fill-duo": mo(0.4, ria((p, d) => mang(p, d, 2, 'stroke="var(--hi-c2,currentColor)" stroke-width="2" stroke-linejoin="round"'), "Z")) + khoi,
    },
  };
};
export default {
  y: "Cụm phím như miếng bập bênh: bấm phím trái thì nó lún nhỏ lại, phím phải nhô lên, hai phím mờ nghiêng về bên trái; rồi bấm mạnh phím phải thì tất cả lật ngược sang phải, sau cùng bập bênh về thăng bằng",
  ...phimBam(900, {
    a: "60G -.15, 185S 1.2, 250L 1.2, 400S -.5, 500L -.5, 660S .3, 800G 0", b: "105L 0, 200S -.5, 250L -.5, 385S 1.3, 490L 1.3, 660S -.2, 800G 0",
    da: "30O -.27, 130L -.27, 195S 0, 250L 0, 385S -.85, 515L -.85, 650S -.16, 884L -.16, 900L 0", db: "40O -.15, 100S -.25, 175S -.85, 265L -.85, 400S 0, 500L 0, 650S -.5, 710L -.5, 860G -.16, 884L -.16, 900L 0",
    nga: "60G -2, 190S 8, 250L 8, 395S -11, 500L -11, 660S 3, 800G 0", vao: "50G .35, 190S .4, 250L .4, 310S .25, 400S .6, 500L .6, 660S .2, 800G 0",
  }),
};
