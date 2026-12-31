import { spec, net, mang, track, AN } from "./_dung.mjs";
import { netDen, tai } from "./file.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
import { tru, batTang } from "./database-check.mjs";
import { truNgang } from "./map-minus.mjs";
const xa = ([x, y], d) => Math.min(...d.map(([a, b], i) => { const [e, f] = d[Math.max(0, i - 1)], u = a - e, w = b - f, k = u || w ? Math.min(1, Math.max(0, ((x - e) * u + (y - f) * w) / (u * u + w * w))) : 0; return Math.hypot(x - e - k * u, y - f - k * w); }));
/** Chẻ một path (M, L, H, V, C tuyệt đối) thành chuỗi điểm. */
export const diem = (d) => {
  const P = []; let x = 0, y = 0;
  for (const [, l, s] of d.matchAll(/([MLHVC])([^MLHVCZ]*)/g)) {
    const q = (s.match(/-?[\d.]+/g) || []).map(Number);
    if (l === "C") for (let i = 0; i < q.length; i += 6) { const [a, b, c, e, f, g] = q.slice(i, i + 6), [u, v] = [x, y]; for (let j = 1; j <= 60; j++) { const k = j / 60, m = 1 - k; P.push([m ** 3 * u + 3 * m * m * k * a + 3 * m * k * k * c + k ** 3 * f, m ** 3 * v + 3 * m * m * k * b + 3 * m * k * k * e + k ** 3 * g]); } [x, y] = [f, g]; }
    else { const [u, v] = [x, y]; if (l === "H") x = q[0]; else if (l === "V") y = q[0]; else [x, y] = q; if (l === "M") P.push([x, y]); else for (let j = 1; j <= 60; j++) P.push([u + ((x - u) * j) / 60, v + ((y - v) * j) / 60]); }
  }
  return P;
};
/** Dãy mốc `d` cho một nét của thân: đầu hở của nét rút lại vừa đủ để dấu đi ngang vẫn cách mép ít nhất `khe`, dấu đi khỏi thì vươn về đúng chỗ cũ, không dài hơn lúc nghỉ.
 * d: hình nét, đầu hở ở cuối (dau: true nếu đầu hở ở đầu path); di(t, [x, y]): thân đưa điểm đi đâu; hinh(t): các mảnh của dấu { d: [[x, y], ...], r: nửa bề rộng }; v: đầu nét đi nhiều nhất mấy đơn vị mỗi khung hình. */
export const ne = (dur, { d, di, hinh, khe = 1.1, dau, v = 1.3 }) => {
  const P = diem(d), n = Math.round(dur * 0.06), L = dodai(d); if (dau) P.reverse();
  const D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  // Mỗi khung hình xét cả nửa khung trước và sau, để giữa hai khung cũng không lấn.
  const dai = (t) => { const H = hinh(t), i = P.findIndex((p) => { const q = di(t, p); return H.some((h) => xa(q, h.d) - h.r - 1 < khe); }); return i < 0 ? L : D[Math.max(0, i - 1)]; };
  const S = Array.from({ length: n + 1 }, (_, k) => (!k || k === n ? L : Math.min(...[-0.5, 0, 0.5].map((c) => dai((dur * (k + c)) / n)))));
  const E = S.map((_, i) => Math.min(...S.map((s, j) => s + v * Math.abs(i - j))));
  return E.map((e, i) => `${+((dur * i) / n).toFixed(2)}L ${(((dau ? -1 : 1) * Math.max(0, 1 - e / L)) / 1.01).toFixed(4)}`).join(", ");
};
/** Hàm dịch dọc theo một chuỗi mốc ty, dùng cho `di` của ne. */
export const doc = (ty, dur) => { const T = track("ty", ty, dur); return (t, [x, y]) => [x, y + tai(T, t)]; };
export const DAY = "M3.6667 18.3333C3.6667 19.9907 7.3973 21.3333 12 21.3333C12.2331 21.3333 12.4636 21.33 12.6915 21.3232";
// Vành có track `d`: chẻ cung bằng `chia` lúc vẽ, không thì Chromium vẽ hụt đầu nét.
/** Khối mờ dưới của Fill Duo cho dấu trừ và dấu cộng; phần sau lỗ khoét kéo tới x = 16,3. */
export const KHOI2 = "M15.7151 16.7304C14.5448 16.9071 13.2909 17 12 17C9.2697 17 6.7048 16.584 4.7465 15.8412C4.1722 15.6233 3.6112 15.3628 3.0978 15.0511C2.9128 14.9387 2.6667 15.0677 2.6667 15.2841V18.3333C2.6667 19.1528 3.1308 19.8009 3.6733 20.2628C4.2198 20.728 4.9516 21.1016 5.7686 21.3957C7.4112 21.9871 9.6144 22.3333 12 22.3333C12.9339 22.3333 13.8397 22.2803 14.6951 22.1803L16.3 21.9V16.7304Z";
const NGHI = "M23 19.6667H16.3333", DONG = "M23 19.6667H9.6667";
/** Trụ xẹp: ba chuỗi mốc ty của vành dưới, vành giữa, mặt đĩa; duoi: đuôi thành phải thòi dưới vành giữa; moc, them: các mốc và kênh thêm của dấu trừ (xem truNgang; them.ty: dấu nhường xuống). Thành phải dài ngắn theo mặt đĩa, đầu tròn giữ nguyên. */
export const xepTru = (dur, { day, giua, dia, duoi }, moc, them) => {
  const D = track("ty", dia, dur), Q = track("ty", duoi, dur), n = Math.round(dur / 12), T = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n);
  const X = [2, 3].map((k) => track("ty", moc.map((m) => `${m[0]}${m[1]} ${m[k]}`).join(", "), dur)), Y = track("ty", them?.ty ?? "0L 0", dur), hinh = (t) => [{ d: X.map((x) => [tai(x, t), 19.6667 + tai(Y, t)]), r: 1 }];
  return {
    ...batTang(dur, day, giua, dia, { day: { d: ne(dur, { d: DAY, di: doc(day, dur), hinh }) } }),
    vach: { o: "20.3333 15.6667", ty: T.map((t) => `${+t.toFixed(2)}L ${tai(Q, t).toFixed(4)}`).join(", "), sy: T.map((t) => `${+t.toFixed(2)}L ${((10 + tai(Q, t) - tai(D, t)) / 10).toFixed(4)}`).join(", ") },
    duoi: { o: "20.3333 15.6667", ty: duoi }, ...truNgang(dur, moc, them),
  };
};
const DUR = 900;
export default {
  y: "Dấu trừ co về giữa rồi kéo vụt dài ra và trĩu xuống, trụ bị rút bớt nên xẹp xuống: mặt đĩa sụp trước, dồn vành giữa sụp theo sát lại, rồi cả trụ bật cao về chỗ",
  spec: spec(DUR, xepTru(DUR, {
    dia: "280L 0, 385F 2.8, 450O 3.5, 500L 3.5, 655S -.6, 800G 0", giua: "365L 0, 450O 1.9, 515L 1.9, 670S -.35, 810G 0", day: "415L 0, 480O .5, 530L .5, 680S -.1, 800G 0", duoi: "365L 0, 450O 1, 515L 1, 670S -.2, 810G 0",
  }, [[0, "L", 16.3333, 23], [2, "L", 16.3333, 22.84], [160, "O", 18.4, 20.6], [205, "L", 18.4, 20.6], [325, "F", 14.3, 22.7], [410, "O", 13.2, 22.8], [500, "L", 13.2, 22.8], [665, "G", 16.9, 22.6], [800, "G", 16.3333, 22.84], [DUR - 2, "L", 16.3333, 22.84], [DUR - 1, "L", 16.3333, 23]], { ty: "365L 0, 450O 1, 515L 1, 670S -.25, 810G 0" }), { tron: true }),
  ve: tru({ giua: "M3.6667 12C3.6667 13.6573 7.3973 15 12 15C16.6027 15 20.3333 13.6573 20.3333 12", day: chia(DAY), khoi2: KHOI2, ho: netDen("day", NGHI, 6) + netDen("tru", DONG, 6, AN) }, (c, s) =>
    (s === "fill-duo" ? "" : `<path data-part="vach" fill="none" stroke="currentColor" stroke-width="2" d="M20.3333 15.6667V5.6667"/>` + mang("duoi", "M19.3333 15.4V15.6667A1 1 0 0 0 21.3333 15.6667V15.4Z")) + net("trun", NGHI, c) + net("tru", DONG, c, AN)),
};
