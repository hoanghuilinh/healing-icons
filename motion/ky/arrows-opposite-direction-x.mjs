import { spec, track, net, mang, mo, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
// Gốc của họ mũi tên đợt 11 (arrows-*, caret, chevron, vòng tròn có mũi). Cách dùng:
//   const A = ten("a", [x, y] đỉnh mũi, [x, y] đuôi, [hai đầu ngạnh], { them, xoe });   vach("b", đầu, đuôi) là nét trơn không mũi.
//   ve: veBo([{ net, to, toduo, dong: A.net, phu }], nền)   net, to, toduo là path gốc trong icons/ (nét, Fill, Fill Duo), phu: lớp màu 2.
//   spec: spec(dur, { ...NGHI(dur), ...A.di(dur, { mui, duoi, xoe, up, ty }) }, { tron: true })
// `mui`, `duoi` là quãng đi dọc hướng chỉ (dương là đi tới) của đỉnh mũi và đuôi: hai số khác nhau thì thân dài ngắn thật, nét luôn dày 2, mũi luôn dính thân.
// Hai dãy cùng mốc giờ và cùng đường cong thì ghi thẳng, khác mốc thì lấy mẫu: nên viết cùng mốc cho file gọn.
// `xoe` phải trùng mốc với `mui` ở đoạn lao nhanh: máy chạy lấy mẫu tại đúng mốc của từng bộ phận, lệch mốc là thân lòi khỏi khớp ngạnh.
// Hàm tự cho thân và ngạnh chung một lưới mốc (qua kênh op) để khỏi lệch, nhưng vẫn nên viết trùng cho file gọn.
// Hình gốc hiện lúc nghỉ (bộ phận `yen`), nét động chỉ hiện lúc chạy. Bốn style dùng chung nét động vì bản tô trùng nét dày 2.
const so = (n) => +n.toFixed(4), P = ([x, y]) => `${so(x)} ${so(y)}`;
const tach = (moc) => `0L 0, ${moc}`.split(",").map((x) => { const [, t, v] = /^\s*([\d.]+[OGFPSL]?)\s+(\S+)/.exec(x); return [t, +v]; });
/** Nhân rồi cộng mọi giá trị của một dãy mốc (dãy bắt đầu từ 0). */
export const tuyen = (moc, k, c = 0) => tach(moc).map(([t, v]) => `${t} ${so(v * k + c)}`).join(", ");
/** Nét từ `dau` tới `duoi`, đầu nào cũng dài ngắn được. them: đuôi được vươn thêm tối đa bao nhiêu. */
export const vach = (k, dau, duoi, them = 3) => {
  const L = Math.hypot(dau[0] - duoi[0], dau[1] - duoi[1]), u = [0, 1].map((i) => (dau[i] - duoi[i]) / L), D = L + them;
  const doc = (moc) => Object.fromEntries(["tx", "ty"].flatMap((t, i) => (Math.abs(u[i]) > 1e-6 ? [[t, tuyen(moc, u[i])]] : [])));
  return {
    u, doc,
    net: (c) => net(`${k}t`, `M${P(dau)}L${P(duoi.map((v, i) => v - u[i] * them))}`, c, AN),
    /** Các bộ phận: mui, duoi (dãy mốc), up, và kênh khác như ty, r cho cả mũi tên. */
    di: (dur, { mui, duoi: sau = mui, up, luoi = [], ...khac }) => {
      const a = tach(mui), b = tach(sau), d = (f, r) => (them + f - r) / D / 1.01;
      const cung = a.length === b.length && a.every(([t], i) => t === b[i][0]);
      const A = track("t", mui, dur), B = track("t", sau, dur);
      const rut = cung ? a.map(([t, v], i) => `${t} ${so(d(b[i][1], v))}`).join(", ") : khung(dur, "", "", (t) => ({ d: d(tai(B, t), tai(A, t)) })).d;
      if (track("d", rut, dur).some((m) => m[1] < -1e-3 || m[1] > 0.99)) throw Error(`nét ${k}: thân dài quá (tăng them) hoặc đuôi vượt mũi`);
      return { [`${k}t`]: { o: "12 12", ...(up ? { up } : {}), ...doc(mui), ...khac, d: rut, ...CHAY(dur, [mui, sau, ...luoi]) } };
    },
  };
};
/** Mũi tên. xoe: true thì hai ngạnh là hai nét xoay quanh đỉnh (mốc `xoe` dương là ngạnh bạt ra trước, độ). */
export const ten = (k, mui, duoi, [n1, n2], { them = 3, xoe = false } = {}) => {
  const T = vach(k, mui, duoi, them), dau = xoe ? [["1", n1], ["2", n2]] : [["m"]];
  const phia = Math.sign(-T.u[0] * (n1[1] - mui[1]) + T.u[1] * (n1[0] - mui[0]));
  return {
    ...T,
    net: (c) => T.net(c) + dau.map(([m, n]) => net(k + m, n ? `M${P(n)}L${P(mui)}` : `M${P(n1)}L${P(mui)}L${P(n2)}`, c, AN)).join(""),
    di: (dur, { xoe: goc = "1L 0", ...v }) => {
      const { duoi: sau = v.mui, up, mui: m, ...khac } = v, luoi = xoe ? [goc] : [], chung = { ...(up ? { up } : {}), ...T.doc(m), ...khac, ...CHAY(dur, [m, sau, ...luoi]) };
      return { ...T.di(dur, { ...v, luoi }), ...Object.fromEntries(dau.map(([ten2], i) => [k + ten2, { o: P(mui), ...chung, ...(xoe ? { r: tuyen(goc, i ? -phia : phia) } : {}) }])) };
    },
  };
};
/** Nét động hiện suốt lượt, tắt ở hai đầu. luoi: các dãy mốc mà mọi mảnh của một mũi tên phải cùng lấy mẫu. */
export const CHAY = (dur, luoi = []) => {
  const T = [...new Set(luoi.flatMap((m) => tach(m).map(([t]) => parseFloat(t))))].filter((t) => t > 2 && t < dur - 3).sort((a, b) => a - b);
  return { op: ["0L 0", "1L 1", ...T.map((t) => `${t}L 1`), `${dur - 2}L 1`, `${dur - 1}L 0`].join(", ") };
};
/** Hình gốc: chỉ hiện lúc nghỉ. */
export const NGHI = (dur) => ({ yen: { o: "12 12", op: `0L 1, 1L 0, ${dur - 2}L 0, ${dur - 1}L 1` } });
/** Bốn style từ các mảnh. Outline và Fill: mảnh `phu` lên màu 2; Fill Duo: mảnh `phu` mờ .4 và nằm dưới. nen: khối mờ sau Outline Duo. */
export const veBo = (manh, nen = "") => {
  const ghep = (f) => manh.map(f).join(""), c = (m) => (m.phu ? 2 : 1), phu = manh.filter((m) => m.phu);
  const to = (m) => mang("yen", m.toduo ?? m.to, c(m)) + m.dong(c(m));
  return {
    outline: ghep((m) => net("yen", m.net, c(m)) + m.dong(c(m))),
    "outline-duo": nen + ghep((m) => net("yen", m.net) + m.dong(1)),
    fill: ghep((m) => mang("yen", m.to, c(m)) + m.dong(c(m))),
    "fill-duo": (phu.length ? mo(0.4, ...phu.map(to)) : "") + manh.filter((m) => !m.phu).map(to).join(""),
  };
};
const A = ten("a", [3, 8.3333], [13.6667, 8.3333], [[7.3333, 12.6667], [7.3333, 4]], { them: 8 });
const B = ten("b", [21, 15.6667], [10.3333, 15.6667], [[16.6667, 20], [16.6667, 11.3333]], { them: 8 });
/** Hai tên cùng dáng, đối xứng qua tâm. cao: quãng tách khỏi đường giữa. */
export const doi = (dur, { mui, duoi, cao }) => spec(dur, { ...NGHI(dur), ...A.di(dur, { mui, duoi, ty: tuyen(cao, -1) }), ...B.di(dur, { mui, duoi, ty: cao }) }, { tron: true });
export default {
  y: "Hai tên lách qua nhau vào giữa, ngạnh móc vào ngạnh, ghì căng cho thân giãn ra rồi tuột móc, mỗi tên văng vụt về phía mình",
  spec: doi(900, {
    mui: "35L 0, 245G -8.4, 285L -8.4, 385S -7.6, 425L -7.6, 565F 1.7, 610L 1.7, 780G -.35, 880G 0",
    duoi: "35L 0, 245G -8.4, 285L -8.4, 385S -9, 425L -9, 595F 1.2, 610L 1.2, 780G -.35, 880G 0",
    cao: "95S 2.2, 215L 2.2, 285G 0, 400L 0, 440O 2.2, 510L 2.2, 640G -.15, 780G 0",
  }),
  ve: veBo([
    { net: "M7.3333 12.6667 3 8.3333 7.3333 4M3 8.3333H13.6667", dong: A.net, to: "M5.4147 9.3333h8.252c.552 0 1-.448 1-1s-.448-1-1-1H5.4147l2.6267-2.6267c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0L2.2933 7.6267c-.3907.3907-.3907 1.024 0 1.4147l4.3333 4.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-2.6267-2.6267Z" },
    { phu: true, net: "M16.6667 20 21 15.6667 16.6667 11.3333M21 15.6667H10.3333", dong: B.net, to: "M17.3733 10.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.6267 2.6267H10.3333c-.552 0-1 .448-1 1s.448 1 1 1h8.252l-2.6267 2.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.3333-4.3333c.3907-.3907.3907-1.024 0-1.4147l-4.3333-4.3333Z" },
  ]),
};
