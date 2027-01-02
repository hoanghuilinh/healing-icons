import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { mauDuong, cach } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { phim, vePhim } from "./export.mjs";
import { tenNe } from "./open-external.mjs";
const T = { chop: [15, 9], canh: [[15, 14.3467], [9.6533, 9]], duoi: [2.3333, 21.6667] }, V2 = Math.SQRT2, s = (n) => +n.toFixed(3);
// Viền khung là hai sợi, cùng đi từ góc dưới trái (lúc nghỉ hở cho thân tên) tới góc trên phải: sợi trên vòng qua góc trên trái, sợi dưới vòng qua góc dưới phải. Mỗi sợi rút lại được ở cả hai đầu.
const R = 2.6667, CUNG = (Math.PI / 2) * R;
const SOI = {
  tren: [["L", 5.6667, 17.6667, 5.6667, 5], ["A", 5.6667, 5, 8.3333, 2.3333], ["L", 8.3333, 2.3333, 16.3333, 2.3333], ["A", 16.3333, 2.3333, 19, 5]],
  duoi: [["A", 5.6667, 17.6667, 8.3333, 20.3333], ["L", 8.3333, 20.3333, 16.3333, 20.3333], ["A", 16.3333, 20.3333, 19, 17.6667], ["L", 19, 17.6667, 19, 5]],
}, QUET = { tren: 1, duoi: 0 };
const dai = ([c, x, y, a, b]) => (c === "A" ? CUNG : Math.hypot(a - x, b - y)), DAI = { tren: SOI.tren.reduce((m, d) => m + dai(d), 0), duoi: SOI.duoi.reduce((m, d) => m + dai(d), 0) };
/** Điểm trên một đoạn, k từ 0 tới 1. Tâm cung là góc phía trong khung. */
const diem = ([c, x, y, a, b], k) => { if (c === "L") return [x + (a - x) * k, y + (b - y) * k]; const ox = Math.abs(x - 12) < Math.abs(a - 12) ? x : a, oy = Math.abs(y - 11.3333) < Math.abs(b - 11.3333) ? y : b, g0 = Math.atan2(y - oy, x - ox); let d = Math.atan2(b - oy, a - ox) - g0; d -= 2 * Math.PI * Math.round(d / (2 * Math.PI)); return [ox + R * Math.cos(g0 + d * k), oy + R * Math.sin(g0 + d * k)]; };
const tai = (m, l) => { for (const d of SOI[m]) { const n = dai(d); if (l <= n + 1e-9) return diem(d, l / n); l -= n; } return diem(SOI[m].at(-1), 1); };
/** Đường vẽ của một sợi từ quãng u tới quãng v. */
const khuc = (m, u, v, noi = false) => { let o = noi ? "" : `M${tai(m, u).map(s).join(" ")}`, q = 0; for (const d of SOI[m]) { const n = dai(d), a = Math.max(u, q), b = Math.min(v, q + n); if (b - a > 1e-6) o += (d[0] === "A" ? `A${R} ${R} 0 0 ${QUET[m]} ` : "L") + diem(d, (b - q) / n).map(s).join(" "); q += n; } return o; };
const NGHI = { tren: [5.3333, DAI.tren], duoi: [CUNG + 1.3333, DAI.duoi] }, YEN = "M5.6667 12.3333V5c0-1.4733 1.1933-2.6667 2.6667-2.6667h8c1.4733 0 2.6667 1.1933 2.6667 2.6667V17.6667c0 1.4733-1.1933 2.6667-2.6667 2.6667H9.6667";
/** so: [đầu dưới trái, đầu trên phải] của sợi trên, rồi của sợi dưới, tính bằng quãng đã rút so với lúc nghỉ (âm là mọc dài ra). */
const duong = ([a, b, c, d]) => {
  if (!a && !b && !c && !d) return YEN;
  const t = [NGHI.tren[0] + a, NGHI.tren[1] - b], e = [NGHI.duoi[0] + c, NGHI.duoi[1] - d], kin = t[0] < 0.2 && e[0] < 0.2;
  if (!kin) return khuc("tren", Math.max(0, t[0]), t[1]) + khuc("duoi", Math.max(0, e[0]), e[1]);
  // Góc dưới trái đã liền: vẽ một mạch cho khỏi có chỗ nối.
  const P = [...SOI.tren].reverse().map(([k, x, y, p, q]) => [k, p, q, x, y]); let o = `M${tai("tren", t[1]).map(s).join(" ")}`, q = DAI.tren; for (const g of P) { const n = dai(g); q -= n; if (q < t[1]) o += (g[0] === "A" ? `A${R} ${R} 0 0 0 ` : "L") + [g[3], g[4]].map(s).join(" "); } return o + khuc("duoi", 0, e[1], true);
};
/** Khoan qua góc. moc: day (cả khung dời theo hướng chỉ), ho1 (góc trên phải: viền tránh mũi tên bao xa, tim tới tim; 0 là chưa thủng), ho2 (góc dưới trái, nghỉ 4,24); ten: mốc mũi tên; tu, toi: khoảng thời gian viền đổi dáng. */
export const khoan = (dur, moc, ten, tu, toi) => {
  const f = Object.fromEntries(["day", "ho1", "ho2"].map((k) => [k, doc("tx", moc[k], dur)])), g = Object.fromEntries(["mui", "duoi", "cup"].map((k) => [k, doc("tx", ten[k], dur)])), n = Math.round(dur * 0.06);
  // Mũi tên lúc t, tính theo khung đã dời.
  const vat = (t) => { const d = f.day(t) / V2, m = g.mui(t) / V2 - d, q = g.duoi(t) / V2 - d, C = [15 + m, 9 - m], r = (g.cup(t) * Math.PI) / 180, quay = ([x, y], h) => { const u = x - 15, v = y - 9, c = Math.cos(h * r), z = Math.sin(h * r); return [C[0] + u * c - v * z, C[1] + u * z + v * c]; }; return [[quay(T.canh[0], 1), C, quay(T.canh[1], -1)], [C, [2.3333 + q, 21.6667 - q]]]; };
  const mot = (m, dau) => { // quãng đã rút của một đầu sợi, mỗi khung hình đổi tối đa 3 đơn vị
    const N = Math.round(DAI[m] / 0.1), P = Array.from({ length: N + 1 }, (_, i) => (DAI[m] * i) / N), nghi = NGHI[m][dau], ho = dau ? f.ho1 : f.ho2;
    const S = Array.from({ length: n + 1 }, (_, j) => { const t = (dur * j) / n, h = ho(t); if (t <= tu || t >= toi) return 0; if (h < 0.05) return 0; const W = vat(t), cham = (l) => Math.min(...W.map((w) => cach(tai(m, l), w))) < h; if (dau) { const l = P.find((x) => x > DAI[m] * 0.35 && cham(x)); return l === undefined ? 0 : nghi - l; } const l = P.findLast((x) => x < DAI[m] * 0.55 && cham(x)); return (l ?? 0) - nghi; });
    for (let j = 1; j <= n; j++) S[j] = Math.max(S[j], S[j - 1] - 3); for (let j = n - 1; j >= 0; j--) if (dau === 0) S[j] = Math.max(S[j], S[j + 1] - 3);
    return (t) => { const x = (t / dur) * n, i = Math.min(n - 1, Math.floor(x)); return S[i] + (S[i + 1] - S[i]) * (x - i); };
  };
  const D = [mot("tren", 0), mot("tren", 1), mot("duoi", 0), mot("duoi", 1)], P = phim(dur, "v", (t) => D.map((h) => h(t)), [0.25, 0.25, 0.25, 0.25], "khung");
  // Bản tô: góc trên phải bị bẩy mất theo đúng hai đầu viền của bản Outline.
  // Hai cạnh của góc mở khép cùng nhịp; gần khép kín thì hai mẩu bo rút ra ngoài mép, để mép cong của khung liền lại sạch.
  // Rộng hơn đầu viền 1,2 cho đầu tên nằm gọn trong góc; quãng mới bật và sắp sập, hẹp dưới 2,5 thì bỏ cho góc không còn vết cắn.
  const rut = (t) => 19 - tai("tren", DAI.tren - Math.max(0, D[1](t)))[0], MO = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).filter((t) => rut(t) > 2.5), no = (v, t) => (t < MO[0] - 1 || t > MO.at(-1) + 1 ? 0 : v + 1.2);
  const X0 = (t) => no(19 - tai("tren", DAI.tren - Math.max(0, D[1](t)))[0], t), Y0 = (t) => { const v = Math.max(0, D[3](t)); return no(v + 2.6667 * Math.min(1, v / 3), t); }, CAC = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n), XM = Math.max(...CAC.map(X0)), YM = Math.max(...CAC.map(Y0));
  const mo1 = (t) => Math.min(X0(t) / XM, Y0(t) / YM), X = (t) => -XM * mo1(t), Y = (t) => YM * mo1(t), lui = (v) => 1.4 * (1 - Math.min(1, Math.max(0, (v - 3.6667) / 1.2))), K = (h) => khung(dur, "12 12", "khung", h);
  const k = moc.day.split(",").map((m) => { const [t, v] = m.trim().split(" "); return [t, +v / V2]; }), dich = (h) => k.map(([t, v]) => `${t} ${(h * v).toFixed(3)}`).join(", ");
  // Viền đổi dáng theo khung hình 60 Hz còn mũi tên chạy liên tục: đầu tên đợi góc bật hẳn mới lọt qua (khe với cả dáng trước lẫn dáng sau), để màn 75 đến 144 Hz không thấy nó đâm vào góc còn đóng.
  // `track` để dáng sắp ẩn ở lại thêm 1 ms, nên tính khe cũng thêm chừng ấy.
  const lau = Object.fromEntries(Object.entries(P.bp).map(([k, b]) => [k, b.op ? { op: b.op.replace(/L 1, ([\d.]+)L 0/g, (_, t) => `L 1, ${+t + 1}L 0`) } : {}]));
  const K2 = tenNe(dur, T, ten, [{ P: { hinh: P.hinh, bp: lau }, ve: (q) => duong(q.some((v) => v) ? q : [0, 0, 0, 1e-6]), dich: (t) => [f.day(t) / V2, -f.day(t) / V2], moc: moc.day }], 0.15);
  return {
    spec: spec(dur, { ...P.bp, khung: { o: "12 12", tx: dich(1), ty: dich(-1) }, ...nhe({ goc: K((t) => ({ tx: X(t), ty: Y(t) })), gx: K((t) => ({ tx: X(t), ty: -lui(-X(t)) })), gy: K((t) => ({ tx: lui(Y(t)), ty: Y(t) })), ...K2.bp }) }, { tron: true }),
    ve: ve(P),
  };
};
const KHOI = "M16.3333 1.3333H8.3333C6.3083 1.3333 4.6667 2.975 4.6667 5V17.6667C4.6667 19.6917 6.3083 21.3333 8.3333 21.3333H16.3333C18.3584 21.3333 20 19.6917 20 17.6667V5C20 2.975 18.3584 1.3333 16.3333 1.3333Z";
const NEN = "M5.3333 5C5.3333 3.5272 6.5272 2.3333 8 2.3333H16.3333C17.8061 2.3333 19 3.5272 19 5V17.3333C19 18.8061 17.8061 20 16.3333 20H8C6.5272 20 5.3333 18.8061 5.3333 17.3333V5Z";
// Góc mở: vùng trống có lòng bo tròn, và hai mẩu bo ở chỗ nó gặp cạnh trên, cạnh phải.
const GOC = "M20-40H64V1.3333H21.6A1.6 1.6 0 0 1 20-.2667Z", BO = [["gx", "M19 1.3333A1 1 0 0 1 20 2.3333H20.3V1H19Z"], ["gy", "M19 1.3333A1 1 0 0 1 20 2.3333H20.3V1H19Z"]], mo_ = den("goc", GOC) + BO.map(([p, d]) => den(p, d)).join("");
const ve = (P) => {
  const vien = vePhim(P, (q, them, part) => net(part, duong(q), 1, them));
  return {
    outline: vien + veTen(T, 2),
    "outline-duo": khoet(den("goc", "M19-40H64V2.3333H20.6A1.6 1.6 0 0 1 19 .7333Z"), mang("khung", NEN, 2, 'opacity=".3"'), "n") + vien + veTen(T, 1),
    fill: khoet(veTen(T, 1, (p, d, a) => netDen(p, d, 2, a)) + mo_, mang("khung", KHOI), "f") + khoet(den("khung", KHOI) + mo_.replaceAll("#000", "#fff"), veTen(T, 2), "g"),
    "fill-duo": khoet(mo_, mang("khung", KHOI, 2, 'opacity=".4"'), "d") + veTen(T, 1),
  };
};
export default {
  y: "Mũi tên lùi lại, cụp cánh thành mũi khoan, húc vào góc khung ghì một nhịp rồi khoan thủng, góc trên bật toang hai mép, mũi tên lọt ra ngoài xoè cánh, góc dưới khép liền sau đuôi nó, rồi mũi tên chui về và góc trên sập kín",
  ...khoan(920, {
    day: "160S -.5, 200L -.5, 255L 0, 285O .7, 335L .7, 430O -.7, 530L -.5, 700S .2, 830S 0",
    ho1: "334L 0, 375O 3.6, 440S 3, 690L 3, 691L 0", ho2: "0L 4.2426, 340L 4.2426, 400S 3, 560L 3, 740S 4.2426",
  }, {
    mui: "160S -2, 200L -2, 268F 2.9, 335L 3.3, 420O 9.6, 540L 9.6, 720S -.6, 840G 0", duoi: "215L 0, 280S 1.2, 335L 1.6, 450S 9.4, 545L 9.2, 730S -.3, 850G 0",
    cup: "160S 6, 200L 6, 260S 31, 280S 22, 305S 31, 325S 24, 345S 31, 375L 30, 475S -5, 525L -3, 585S 28, 660L 22, 760S 0",
  }, 334, 760),
};
