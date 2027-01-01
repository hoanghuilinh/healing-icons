import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { dac } from "./export.mjs";
import { nacHinh } from "./follow-obj-down.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung: tấm lớp hình thoi có mũi tên xuyên qua (layer-back, layer-front, layer-down, layer-up) =====
// Viền mỗi tấm là đường liền vẽ bằng toạ độ. Chỗ bị tấm phía trên che hay bị mũi tên đi qua thì được cắt ra theo khoảng cách thật, tính lại từng khung hình (`nacHinh`), nên khe luôn đều và hai đầu nét luôn tròn.
//   lopTen(DUR, H, { a, b, ten, doi, me }) trả { spec, ve }.
//   H    { a: y tâm tấm trên, b: y tâm tấm dưới (bỏ nếu chỉ một tấm), ten: hình mũi tên cho tenKeo }
//   a, b { ty, tx, r, cong }: mốc của từng tấm. r xoay quanh tâm tấm. cong: hai góc trái phải vểnh lên chừng ấy đơn vị, giữa tấm đứng yên; âm là rủ xuống.
//   ten  mốc của tenKeo; nga: { r, tx }: cả mũi tên ngả quanh điểm me ("x y").
//   doi  ms hai tấm đổi trên dưới (lúc đó phải rời nhau); từ đấy tấm b che tấm a. Cuối lượt a nằm đúng chỗ b và ngược lại thì hình trùng hình nghỉ, không cần trở về.
//   toi  [từ, đến] ms tấm a nhạt dần vì vào bóng (tấm b sáng lên quanh mốc doi; 0,2 chồng 0,25 ra 0,4), ms tấm a đổi từ tấm trọn thành dải lộ.
//   chuyen  số ms để vết cắt chuyển dần từ tấm này sang tấm kia quanh mốc doi.
const s = (n) => +n.toFixed(2), RAD = Math.PI / 180, KHE = 3.3;
/** Viền thoi quanh tâm (12, 0): [[điểm điều khiển...]...], bậc 1, 2 hoặc 3, bắt đầu từ đỉnh sau, theo chiều kim đồng hồ. */
const thoi = (c) => {
  const G = 8.98, w = (x) => -c * ((x - 12) / G) ** 2, M = ([x, y]) => [x, y + w(x)], goc = (p) => { const x0 = p[0][0], k = (-2 * c * (x0 - 12)) / G ** 2; return p.map(([x, y]) => [x, y + w(x0) + k * (x - x0)]); };
  const canh = (p, q) => (c ? [M(p), [(p[0] + q[0]) / 2, (M(p)[1] + M(q)[1]) / 2 + (c * ((q[0] - p[0]) / G) ** 2) / 2], M(q)] : [p, q]);
  const d = (h) => [[12 - h * 0.6214, h * -5.006], [12 - h * 0.232, h * -5.2113], [12 + h * 0.232, h * -5.2113], [12 + h * 0.6214, h * -5.006]].map(M), g = (h) => goc([[12 + h * 8.4493, h * -0.8847], [12 + h * 9.1613, h * -0.51], [12 + h * 9.1613, h * 0.51], [12 + h * 8.4493, h * 0.8847]]);
  return [d(1), canh([12.6214, -5.006], [20.4493, -0.8847]), g(1), canh([20.4493, 0.8847], [12.6214, 5.006]), d(-1), canh([11.3786, 5.006], [3.5507, 0.8847]), g(-1), canh([3.5507, -0.8847], [11.3786, -5.006])];
};
const che = (p, t) => { const A = [p]; while (A.at(-1).length > 1) A.push(A.at(-1).slice(1).map(([x, y], i) => { const [a, b] = A.at(-1)[i]; return [a + (x - a) * t, b + (y - b) * t]; })); return [A.map((m) => m[0]), A.map((m) => m.at(-1)).reverse()]; };
const diem = (p, t) => che(p, t)[1][0], khuc = (p, a, b) => che(che(p, b)[0], b ? a / b : 0)[1];
const ghi = (S, kin) => `M${S[0][0].map(s).join(" ")}` + S.map((p) => " LQC"[p.length - 1] + p.slice(1).map((q) => q.map(s).join(" ")).join(" ")).join("") + (kin ? "Z" : "");
const cachDoan = ([x, y], [[a, b], [e, f]]) => { const u = e - a, v = f - b, k = Math.min(1, Math.max(0, ((x - a) * u + (y - b) * v) / (u * u + v * v || 1))); return Math.hypot(x - a - k * u, y - b - k * v); };
const trong = ([x, y], D) => { let c = false; for (let i = 0, j = D.length - 1; i < D.length; j = i++) { const [a, b] = D[i], [e, f] = D[j]; if (b > y !== f > y && x < ((e - a) * (y - b)) / (f - b) + a) c = !c; } return c; };
const mau = (S) => S.flatMap((p) => { const n = p.length > 2 ? 8 : 1; return Array.from({ length: n }, (_, i) => diem(p, i / n)); });
/** Các khúc còn thấy của viền S; an(điểm) > 0 là bị che. Chỗ cắt làm tròn 0,15 đơn vị, khúc ngắn dưới 3,5 thì bỏ, khe hở ngắn dưới 2,5 thì nối kín nếu vật kia còn cách đủ, không thì nới ra 2,7 (hai đầu nét tròn sẽ chạm nhau). */
const conThay = (S, an) => {
  const N = 48, U = [], tai = (u) => diem(S[Math.min(7, Math.floor(u))], Math.min(u, 8) - Math.min(7, Math.floor(u)));
  let truoc = an(tai(0)) > 0; const dau = truoc;
  for (let i = 1; i <= 8 * N; i++) { const h = an(tai(i / N - 1e-9)) > 0; if (h !== truoc) { let a = (i - 1) / N, b = i / N; for (let k = 0; k < 12; k++) { const m = (a + b) / 2; if (an(tai(m)) > 0 === truoc) a = m; else b = m; } const k = Math.floor(a), n = S[k].length === 2 ? 60 : 8; U.push([Math.round((a - k) * n) / n + k, h]); } truoc = h; }
  const xa = (a, b) => { let d = 0, p = tai(a % 8); for (let i = 1; i <= 16; i++) { const q = tai((a + ((b - a) * i) / 16) % 8); d += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; } return d; };
  for (let i = 0; U.length && i < U.length; ) { const j = (i + 1) % U.length; const a = U[i][0], b = U[j][0] + (j ? 0 : 8); if (U[i][1] && xa(a, b) < 2.5) { if (Math.max(...Array.from({ length: 9 }, (_, n) => an(tai((a + ((b - a) * n) / 8) % 8)))) > 0.5) { let e = 0; while (xa(a - e + 8, b + e + 8) < 2.7) e += 0.02; U[i][0] = Math.max(0, a - e); U[j][0] = (b + e) % 8; i++; continue; } U.splice(Math.max(i, j), 1); U.splice(Math.min(i, j), 1); if (!U.length) return ghi(S, true); i = 0; } else i++; }
  if (!U.length) return dau ? "" : ghi(S, true);
  const ra = [];
  U.forEach(([a, h], i) => { if (h) return; let b = (U[i + 1] ?? [U[0][0] + 8])[0]; const Q = []; for (let k = Math.floor(a + 1e-9); k < b - 1e-9; k++) { const x = Math.max(a, k) - k, y = Math.min(b, k + 1) - k; if (y - x > 1e-6) Q.push(x < 1e-6 && y > 1 - 1e-6 ? S[k % 8] : khuc(S[k % 8], x, y)); } const d = Q.reduce((x, p) => x + Math.hypot(p.at(-1)[0] - p[0][0], p.at(-1)[1] - p[0][1]), 0); if (d > 3.5) ra.push(ghi(Q)); });
  return ra.join("");
};
/** Từ 4 nét liền nhau cùng kiểu trở lên: đưa thuộc tính chung lên một nhóm. */
const gom = (ve) => ve.replace(/(?:<path [^>]*\/>){4,}/g, (c) => {
  const L = [...c.matchAll(/<path [^>]*\/>/g)].map(([p]) => { const rieng = [], chung = []; for (const [a, k] of p.matchAll(/([\w-]+)="[^"]*"/g)) (["data-part", "d", "data-an", "opacity", "data-color"].includes(k) ? rieng : chung).push(a); return [chung.join(" "), rieng.join(" ")]; });
  let ra = ""; for (let i = 0, j; i < L.length; i = j) { j = i; while (j < L.length && L[j][0] === L[i][0]) j++; const P = L.slice(i, j); ra += j - i > 3 ? `<g data-lop="" ${L[i][0]}>${P.map((p) => `<path ${p[1]}/>`).join("")}</g>` : P.map((p) => `<path ${p[1]} ${p[0]}/>`).join(""); }
  return ra;
});
export const lopTen = (dur, H, moc) => {
  const lo = ["a", "b"].filter((k) => H[k]), D = (m) => Object.fromEntries(["ty", "tx", "r", "sy", "cong"].map((k) => [k, m?.[k] ? doc(k === "sy" ? k : "tx", m[k], dur) : () => +(k === "sy")])), F = Object.fromEntries(lo.map((k) => [k, D(moc[k])])), T = Object.fromEntries(["mui", "duoi", "cup"].map((k) => [k, moc.ten[k] ? doc("tx", moc.ten[k], dur) : () => 0]));
  const me = moc.me ?? "12 12", nga = moc.nga ? { r: doc("tx", moc.nga.r, dur), tx: moc.nga.tx ? doc("tx", moc.nga.tx, dur) : () => 0 } : { r: () => 0, tx: () => 0 };
  const xoay = ([x, y], [a, b], r) => { const c = Math.cos(r * RAD), i = Math.sin(r * RAD); return [a + (x - a) * c - (y - b) * i, b + (x - a) * i + (y - b) * c]; };
  const C = (k, t) => { const v = F[k].cong(t); return Math.abs(v) < 0.06 ? 0 : (Math.abs(v) < 1 ? Math.round(v * 8) / 8 : Math.round(v * 5) / 5); }, dat = (k, t) => ([x, y]) => { const [u, v] = xoay([x, y * F[k].sy(t)], [12, 0], F[k].r(t)); return [u + F[k].tx(t), v + H[k] + F[k].ty(t)]; };
  const chop = H.ten.chop, h = Math.sign(chop[1] - H.ten.duoi[1]), M = me.split(" ").map(Number);
  const tenLuc = (t) => { const o = [12, chop[1] + h * T.mui(t)], q = (p) => { const [x, y] = xoay(p, M, nga.r(t)); return [x + nga.tx(t), y]; }; return { than: [q(o), q([12, H.ten.duoi[1] + h * T.duoi(t)])], canh: H.ten.canh.map(([x, y], i) => [q(o), q(xoay([x, y + h * T.mui(t)], o, Math.sign((x - 12) * -h) * T.cup(t)))]) }; };
  // Mốc đổi hình không rơi vào khung nào của màn 60, 120, 144 Hz.
  const tranh = (t) => { while ([60, 120, 144].some((h) => { const q = 1000 / h; return Math.ceil((t - 0.6) / q) * q < t + 2.1; })) t++; return t; };
  const DOI = moc.doi ? tranh(moc.doi) : Infinity, CH = moc.chuyen ?? 1, chia = (t) => Math.min(1, Math.max(0, (t - DOI) / CH + 0.5));
  // Viền còn thấy của tấm k ở ms t.
  // Khe quanh thân mũi tên 3,97; riêng quanh đầu đuôi 3,3 để viền phía trước không hở oan.
  const cuoi = ([x, y], [[a, b], [e, f]]) => ((x - e) * (e - a) + (y - f) * (f - b) > 0 ? 3.3 : 3.97);
  const vien = (k, t) => {
    const S = thoi(C(k, t)), A = dat(k, t), te = tenLuc(t), kia = k === "a" ? "b" : "a", m = chia(t), nguong = H[kia] ? KHE * Math.sqrt(k === "a" ? m : 1 - m) : 0, O = nguong ? mau(thoi(C(kia, t))).map(dat(kia, t)) : null, den = O && (k === "a" ? m === 1 : m === 0);
    const LAN = H.b ? [-1, -0.67, -0.33, 0.33, 0.67, 1].map((e) => t + (e * 1000) / 60).filter((x) => x > 0 && x < dur && t > 0).map((x) => {
      const A2 = dat(k, x), t2 = tenLuc(x), n2 = chia(x), O2 = (k === "a" ? n2 : 1 - n2) > 0.5 ? mau(thoi(C(kia, x))).map(dat(kia, x)) : null;
      return (p) => { const q = A2(p); let d = Math.min(cachDoan(q, t2.than), ...t2.canh.map((e) => cachDoan(q, e))); if (O2) d = trong(q, O2) ? -9 : Math.min(d, ...O2.map((e, i) => cachDoan(q, [e, O2[(i + 1) % O2.length]]))); return 2.2 - d; };
    }) : [];
    return conThay(S, (p) => {
      const q = A(p); let v = Math.max(cuoi(q, te.than) - cachDoan(q, te.than), (H.b ? 3.05 : 2.9) - Math.min(...te.canh.map((e) => cachDoan(q, e))));
      if (O) v = Math.max(v, den && trong(q, O) ? 9 : nguong - Math.min(...O.map((e, i) => cachDoan(q, [e, O[(i + 1) % O.length]]))));
      // Dáng này còn hiện tới lúc đổi sang dáng sau, có thể gần một khung hình trước và sau t: ở khoảng đó nét vẫn không được chạm tấm kia hay mũi tên (tim tới tim ít nhất 2,2).
      return LAN.reduce((m, n) => Math.max(m, n(p)), v);
    });
  };
  // Tấm dưới ở bản Fill: dải lộ ra mỏng dưới 0,6 thì ẩn hẳn. tA: lúc sắp bị che kín, tB: lúc ló ra phía sau.
  const lech = (t) => (F.b ? H.b + F.b.ty(t) - H.a - F.a.ty(t) : 9), hep = (t) => Math.abs(lech(t)) - 0.527 * Math.abs(F.b.tx(t) - F.a.tx(t)), MONG = 2.75, tim = (f) => { for (let t = 1; t < dur; t++) if (f(t)) return t; return dur; }, tA = F.b && tranh(tim((t) => hep(t) < MONG)), tB = F.b && tranh(tim((t) => lech(t) < 0 && hep(t) > MONG)), tK = F.b && tranh(tim((t) => lech(t) < 0));
  const lucMoc = (k) => Object.values(moc[k] ?? {}).flatMap((m) => m.split(",").map(parseFloat));
  const cuon = (k, ten, f) => nacHinh(dur, (t) => { const d = f(k, t); return [d, d]; }, lucMoc(k)).map(([, d, op], i, L) => [ten + k + i, d, L.length > 1 ? { op } : {}]);
  const V = lo.map((k) => cuon(k, "v", vien)), K = lo.map((k) => cuon(k, "k", (q, t) => ghi(thoi(C(q, t)), true)));
  // Dáng hiện cùng lúc thì chung một nhãn: dữ liệu mốc không lặp.
  K.forEach((m, i) => m.forEach((p) => { const q = V[i].find((v) => JSON.stringify(v[2]) === JSON.stringify(p[2])); if (q) p[0] = q[0]; }));
  // Mảng nhạt của tấm b hiện đúng khung viền của nó hiện lại.
  const tN = F.b && Math.min(...V[1].flatMap(([, d, x]) => (d && x.op ? [...x.op.matchAll(/([\d.]+)L 0, [\d.]+L 1/g)].map((m) => +m[1]) : [])).filter((t) => t > tK - 17));
  const goc = Object.fromEntries(lo.map((k) => { const { cong, ...m } = moc[k] ?? {}; return ["p" + k, { o: `12 ${H[k]}`, ...m }]; }));
  const con = (L, ten = "") => Object.fromEntries(L.flatMap((m, i) => m.map(([p, , x]) => [p + ten, { o: "0 0", up: "p" + lo[i], ...x }])));
  const dich = (d, y) => d.replace(/([A-Z ])(-?[\d.]+) (-?[\d.]+)/g, (_, a, x, v) => `${a}${x} ${s(+v + y)}`);
  const veL = (m, i, ve) => m.map(([p, d], j) => (d ? ve(p, dich(d, H[lo[i]]), j ? AN : "") : "")).join("");
  const dt = (t) => `${t}L`, op = (x, y) => `0L ${x}, ${dt(DOI - 0.5)} ${x}, ${dt(DOI + 0.5)} ${y}`, hai = lo.length > 1, t3 = moc.toi ? [moc.toi[0], moc.toi[1], tranh(moc.toi[2])] : [0, 1], bat = (m, x, y) => `0L ${x}, ${dt(m)} ${x}, ${dt(m + 1)} ${y}`;
  const ten = nhe(tenKeo(dur, H.ten, moc.ten)); if (moc.nga) for (const p of Object.values(ten)) p.up = "nga";
  // Hai tấm: khối đặc không đổi dáng nên mặt nạ, mảng nhạt dùng chung bộ phận của tấm, chỉ thêm độ mờ.
  const them = hai ? { ma: { ...goc.pa, op: op(1, 0) }, mb: { ...goc.pb, op: op(0, 1) }, na: { ...goc.pa, op: `0L 1, ${dt(t3[0])} 1, ${dt(t3[1])} 0` }, nb: { ...goc.pb, op: `0L 0, ${dt(tN)} 0, ${dt(tN + 0.6)} 1` }, da: { ...goc.pa, op: `0L 1, ${dt(t3[0])} 1, ${dt(t3[1])} .5` }, db: { ...goc.pb, op: `0L 0, ${dt(DOI - 10)} 0, ${dt(DOI + 80)} 1` }, sa: { ...goc.pa, op: bat(t3[2], 1, 0) }, ca: { ...goc.pa, op: bat(t3[2], 0, 1) }, sb: { ...goc.pb, op: bat(tB, 0, 1) }, cb: { ...goc.pb, op: bat(tA, 1, 0) }, ma2: { ...goc.pa, op: `0L 0, ${dt(tA)} 0, ${dt(tA + 1)} 1, ${dt(DOI - 0.5)} 1, ${dt(DOI + 0.5)} 0` }, mb2: { ...goc.pb, op: `0L 0, ${dt(DOI - 0.5)} 0, ${dt(DOI + 0.5)} 1, ${dt(t3[2])} 1, ${dt(t3[2] + 1)} 0` } } : {};
  const V2 = (k) => dich(ghi([khuc(thoi(0)[2], 0.5, 1), ...thoi(0).slice(3, 6), khuc(thoi(0)[6], 0, 0.5)]), H[k]), TF = { ...H.ten, duoi: [12, H.duoiTo ?? H.ten.duoi[1]] }; // nửa viền phía trước: dải lộ ra của tấm nằm dưới ở bản Fill
  const KT = (k) => dich(ghi(thoi(0), true), H[k]), denT = (w) => (p, d, x = "") => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${w}" stroke-linejoin="round" d="${d}" ${x}/>`;
  const veVien = V.map((m, i) => veL(m, i, (p, d, x) => net(p, d, 1, x))).join(""), khe = veTen(TF, 1, (p, d, x) => netDen(p, d, /^canh/.test(p) ? 5 : 6, x));
  const gomHet = (ve) => Object.fromEntries(Object.entries(ve).map(([k, v]) => [k, gom(v)]));
  // Lúc đuôi rút lên gần hết tấm a, khe chỉ chừa một cầu mảnh ở đỉnh: khoét luôn cầu đó.
  const day = (t) => TF.duoi[1] + T.duoi(t) - 3 - (H.a + F.a.ty(t) - 6.16 * F.a.sy(t)), DAU = 300, tC = H.b && h > 0 && tim((t) => t > DAU && day(t) < 2.4);
  if (tC) them.cau = { o: "0 0", ty: moc.ten.duoi, op: `0L 0, ${dt(tranh(tC))} 0, ${dt(tranh(tC) + 1)} 1, ${dt(tranh(tim((t) => t > tC && day(t) < -1.5)))} 1, ${dt(tranh(tim((t) => t > tC && day(t) < -1.5)) + 1)} 0` };
  const cau = tC ? netDen("cau", `M12 ${s(TF.duoi[1])}V${s(TF.duoi[1] - 2.8)}`, 6, AN) : "";
  return {
    spec: spec(dur, { ...goc, ...con(V), ...(hai ? {} : con(K)), ...them, ...(moc.nga ? { nga: { o: me, ...moc.nga } } : {}), ...ten }, { tron: true }),
    ve: gomHet({
      outline: veVien + veTen(H.ten, 2),
      "outline-duo": mo(0.3, hai ? mang("na", KT("a"), 2) + mang("nb", KT("b"), 2, AN) : veL(K[0], 0, (p, d, x) => mang(p, d, 2, x))) + veVien + veTen(H.ten, 1),
      fill: (hai ? khoet(khe + cau + denT(4.6)("mb", KT("b"), AN) + denT(5.65)("mb2", KT("b"), AN), dac("sa", KT("a")) + net("ca", V2("a"), 1, AN), "f") + khoet(khe + denT(4.6)("ma", KT("a")) + denT(5.65)("ma2", KT("a"), AN), net("cb", V2("b")) + dac("sb", KT("b"), 1, AN), "g") : khoet(khe, veL(K[0], 0, (p, d, x) => dac(p, d, 1, x)), "f")) + veTen(TF, 2),
      "fill-duo": (hai ? mo(0.4, khoet(denT(2)("mb", KT("b"), AN), dac("da", KT("a"), 2), "d")) + khoet(denT(2)("ma", KT("a")), mo(0.2, dac("pb", KT("b"), 2)) + mo(0.25, dac("db", KT("b"), 2, AN)), "e") : mo(0.4, veL(K[0], 0, (p, d, x) => dac(p, d, 2, x)))) + veTen(H.ten, 1),
    }),
  };
};
// ===== layer-back =====
export const H = { a: 8.1662, b: 12.5, ten: { chop: [12, 23], canh: [[15, 20], [9, 20]], duoi: [12, 8] }, duoiTo: 8.3333 };
export default {
  y: "Mũi tên móc vào lớp trên, nhấc lên rồi giật tuột nó xuống trước mặt như rút lá bài, lớp dưới trồi lên thế chỗ, rồi lá bài bị rút luồn ngược vào nằm dưới cùng, chồng lớp dập khẽ một nhịp",
  ...lopTen(900, H, {
    a: { ty: "140S -1.3, 175L -1.3, 350S 9.1, 468L 9.1, 605S 3.7, 745S 4.334", tx: "292L 0, 400S 1.95, 464L 1.95, 590S 0", sy: "200L 1, 350S .9, 466L .9, 600S 1" },
    b: { ty: "140S -.4, 175L -.4, 350S -6.75, 468L -6.75, 610S -4.95, 755S -4.334", tx: "292L 0, 400S -1.95, 464L -1.95, 590S 0", sy: "200L 1, 350S .9, 466L .9, 600S 1" },
    ten: { mui: "140S -1.4, 175L -1.4, 330S 0", duoi: "140S -1.3, 175L -1.3, 348S 8.8, 364L 8.8, 462S -.8, 580S -.7, 735S 0" },
    doi: 462, chuyen: 1, toi: [462, 580, 575],
  }),
};
