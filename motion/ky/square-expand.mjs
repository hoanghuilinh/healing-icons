import { spec, mo, khoet, AN } from "./_dung.mjs";
import { yenDong } from "./chats.mjs";
import { doi } from "./focus.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Lều tự bung: bốn góc trong là gọng lều gập được ở khuỷu, khung là vải =====
const DAU = [[-1, -1], [1, -1], [1, 1], [-1, 1]], so = (n) => +n.toFixed(4), s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1.");
/** Vải: w rộng thêm mỗi bên, v bốn vách phồng ra (âm là lõm vào); vách là một đường cong nối liền hướng với hai góc bo. no: nở ra (bản tô 1). */
const vai = (no) => ([w, v]) => {
  const W = 8.3333 + w, bo = 2.6667 + 0.7 * Math.max(0, v), R = bo + no, c = W - bo, g = Math.atan2(2 * v, c), a = R * Math.cos(g), b = R * Math.sin(g), l = 2 * (c + b), h = (v * l) / c, x = 12 - c - b, e = s(R);
  const V = [[l / 2, -h, l, 0], [h, l / 2, 0, l], [-l / 2, h, -l, 0], [-h, -l / 2, 0, -l]], u = a - b, G = [[u, u], [-u, u], [-u, -u], [u, -u]];
  return `M${s(x)} ${s(12 - c - a)}${V.map((q, i) => (v ? `q${q.map(s).join(" ")}` : i % 2 ? `v${s(q[3])}` : `h${s(q[2])}`) + `a${e} ${e} 0 0 1 ${G[i].map(s).join(" ")}`).join("").replace(/ -/g, "-")}Z`;
};
/** Bốn gọng; G: tâm tới khuỷu, L: dài mỗi nhánh. Lúc nghỉ mỗi gọng là một nét liền (g0y...), lúc động là hai nhánh (g0a, g0b). */
const veGong = (mau, G = 4.3333, L = 2.6667) => `<g data-lop="" style="fill:none;stroke:${mau === 2 ? "var(--hi-c2,currentColor)" : mau}" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${DAU.map(([a, b], i) => {
  const x = so(12 + a * 4.3333), y = so(12 + b * 4.3333), p = `H${so(x - a * L)}`, q = `V${so(y - b * L)}`, d = so(G - 4.3333), ve = (k, d, them = "") => `<path ${mau === 2 ? 'data-color="color-2" ' : ""}data-part="g${i}${k}" d="${d}" ${them}/>`, hinh = ve("y", `M${so(x - a * L)} ${y}H${x}${q}`) + ve("a", `M${x} ${y}${p}`, AN) + ve("b", `M${x} ${y}${q}`, AN);
  return d ? `<g data-lop="" transform="translate(${a * d} ${b * d})">${hinh}</g>` : hinh;
}).join("")}</g>`;
/** gap: mỗi nhánh gập về đường chéo bao nhiêu độ (âm là banh quá vuông); ra: khuỷu đi ra mỗi trục; to: khung rộng thêm mỗi bên; vach: bốn vách phồng; h: cả khối; nac: nấc đổi dáng của to, vach. */
export const bungLeu = (dur, { gap, ra, to, vach, h }, nac = [0.33, 0.35]) => {
  const [W, V] = [to, vach].map((m) => doc("tx", m, dur)), F = dangNe(dur, "o", giuNac(dur, (t) => [W(t), V(t)], nac), [0.05, 0.05], { tranh: h ? Object.values(h) : [] }), op = yenDong(dur), bp = {};
  DAU.forEach(([a, b], i) => { const o = `${so(12 + a * 4.3333)} ${so(12 + b * 4.3333)}`, di = (m, k) => doi(m, (v) => v * k), nhanh = (k) => ({ o, up: `k${i}`, r: di(gap, k * a * b), op: op.dong }); bp[`k${i}`] = { o, tx: di(ra, a), ty: di(ra, b) }; bp[`g${i}y`] = { o, op: op.yen }; bp[`g${i}a`] = nhanh(1); bp[`g${i}b`] = nhanh(-1); });
  const K = (no, kieu, c) => lopDang(F, vai(no), kieu, c);
  return {
    spec: spec(dur, { ...(h ? { root: { o: "12 12", ...h } } : {}), ...F.bp, ...bp }, { tron: true }),
    ve: { outline: K(0, "net") + veGong(2), "outline-duo": mo(0.3, K(0, "mang", 2)) + K(0, "net") + veGong("currentColor"), fill: khoet(veGong("#000", 5, 3), K(1, "mang")), "fill-duo": mo(0.4, K(1, "mang", 2)) + veGong("currentColor", 5, 3) },
  };
};
export default {
  y: "Lều tự bung: bốn gọng ở góc gập khuỷu chụm vào giữa, vải khung chùng lõm theo, rồi bốn gọng cùng bật mở, khuỷu thúc vào bốn góc khung, vải bị giật căng rộng ra quá cỡ, phồng nhẹ một cái rồi nằm yên",
  ...bungLeu(860, {
    gap: "150S 20, 182L 20, 290S -8, 420L -8, 590S 4, 720S 0", ra: "150S -.55, 182L -.55, 244F .7, 335O 2.5, 430L 2.5, 600S -.3, 750S 0",
    to: "150S -.6, 230L -.6, 320O 2.1, 430L 2.1, 620S 0", vach: "150S -.45, 230L -.45, 250L -.45, 335S .35, 430S .2, 600S 0",
  }),
};
