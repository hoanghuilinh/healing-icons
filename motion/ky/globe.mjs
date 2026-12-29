import { spec, track, net, mang, mo, khoet, AN } from "./_dung.mjs";
// Địa cầu quay thật: mỗi kinh tuyến là một nửa hình bầu dục đi từ mép trái qua giữa sang mép phải. Quay đúng hai khoảng cách
// kinh tuyến thì hình trùng lại lúc nghỉ. Nét dày đều: vẽ bằng hai mép (P mép phải, Q mép trái), mỗi mép tự co riêng, không co nét.
const DUR = 960, so = (n) => +n.toFixed(4), R = 7.25, H = 0.75;
const QUAY = track("q", "170O -.3, 590S 2.12, 800G 1.97, 920G 2", DUR);
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const tai = (T, t) => { if (t <= 0) return 0; const i = T.findIndex((m) => t <= m[0]), [a, u, e] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); };
// Chỗ đứng u: -.5 và .5 là hai kinh tuyến lúc nghỉ (cách tâm 3), quá 1,4 là đã khuất sau mép.
const T0 = (Math.asin(3 / R) * 180) / Math.PI, C = (100 - 2.8 * T0) / 2.394, A = 2 * T0 - C / 4;
const xa = (u) => { const g = Math.min(1.4, Math.abs(u)), d = A * g + C * g ** 3; return Math.sign(u) * (d < 90 ? R * Math.sin((d * Math.PI) / 180) : R + ((d - 90) / 10) * 2.3); };
// Mép cách đường giữa đúng nửa nét theo phương vuông góc; tìm chiều cao bầu dục khớp nhất cho mép đó.
const khop = new Map();
const cao = (a, h) => {
  const k = `${a.toFixed(3)},${h}`; if (khop.has(k)) return khop.get(k);
  const b = a + h; let ry = Math.abs(b);
  if (a < R) {
    const diem = []; for (let i = 0; i <= 60; i++) { const f = (i / 60) * 1.35, n = Math.hypot(R * Math.cos(f), a * Math.sin(f)), x = a * Math.cos(f) + (h * R * Math.cos(f)) / n, y = R * Math.sin(f) + (h * a * Math.sin(f)) / n; if (y < 6.6) diem.push([x, y]); }
    let tot = 1e9; for (let r = 6.5; r < 11; r *= 1.006) { let s = 0; for (const [x, y] of diem) s += (b * Math.sqrt(Math.max(0, 1 - (y / r) ** 2)) - x) ** 2; if (s < tot) { tot = s; ry = r; } }
  }
  khop.set(k, ry); return ry;
};
const LUC = Array.from({ length: 73 }, (_, i) => (DUR * i) / 72);
const ghi = (f) => LUC.map((t) => `${so(t)}L ${so(f(t))}`).join(", ");
const KT = [0.5, -0.5, -1.5, -2.5];
const bo = (i) => {
  const a = (t) => xa(KT[i] + tai(QUAY, t)), mep = (h, dau) => ({ o: "9 9", sx: ghi((t) => { const b = a(t) + h; return b * dau > 0 ? b / 8 : 0; }), sy: ghi((t) => { const x = a(t); return cao(Math.abs(x), Math.sign(x || 1) * h) / 8; }) });
  return { ["pd" + i]: mep(H, 1), ["pa" + i]: mep(H, -1), ["qd" + i]: mep(-H, 1), ["qa" + i]: mep(-H, -1), ["g" + i]: { o: "9 9", sy: ghi((t) => 1), op: ghi((t) => (Math.abs(a(t)) < H - 0.1 ? 1 : 0)) } };
};
const TRONG = "M9 1.6A7.4 7.4 0 0 1 9 16.4A7.4 7.4 0 0 1 9 1.6Z";
const NUA = "M9 1A8 8 0 0 1 9 17H8.4V1Z", DIA = "M9 1A8 8 0 0 1 9 17A8 8 0 0 1 9 1Z", VO = "M9 16.25C13.0041 16.25 16.25 13.0041 16.25 9C16.25 4.99594 13.0041 1.75 9 1.75C4.99594 1.75 1.75 4.99594 1.75 9C1.75 13.0041 4.99594 16.25 9 16.25Z";
const NGANG = "M9 12C13.0041 12 16.25 10.6569 16.25 9C16.25 7.34315 13.0041 6 9 6C4.99594 6 1.75 7.34315 1.75 9C1.75 10.6569 4.99594 12 9 12Z", DOC = "M9 16.25C10.6569 16.25 12 13.0041 12 9C12 4.99594 10.6569 1.75 9 1.75C7.34315 1.75 6 4.99594 6 9C6 13.0041 7.34315 16.25 9 16.25Z";
// Mảng trắng lấn qua trục một chút để hai nửa vòng nối liền ở cực. Mảng đen kéo dài hẳn qua phía không có nét, để không sót vệt mảnh ở trục giữa.
const trang = (p, m) => `<path data-part="${p}" fill="${m}" d="${m === "#fff" ? NUA : "M9 1A8 8 0 0 1 9 17H-60V1Z"}"/>`;
const kinh = (c, d) => KT.map((_, i) => `<mask id="IDk${i}" maskUnits="userSpaceOnUse" x="-9" y="-9" width="36" height="36">${trang("pd" + i, "#fff")}${trang("qa" + i, "#fff")}<path data-part="g${i}" fill="#fff" d="M8.9 1H9.1V17H8.9Z"/>${trang("qd" + i, "#000")}${trang("pa" + i, "#000")}</mask><g data-lop="" mask="url(#IDk${i})">${mang("dia", d, c, AN)}</g>`).join("");
const hinh = (c, d = TRONG) => net("ngang", NGANG, c) + net("yen", DOC, c) + kinh(c, d);
export default {
  y: "Quả địa cầu bị kéo ngược một chút rồi quay vụt đi, kinh tuyến trôi từ mép này sang mép kia, quá đà nhẹ rồi dừng",
  spec: spec(DUR, {
    yen: { o: "9 9", op: `0L 0, ${DUR - 1.2}L 0, ${DUR - 0.6}L 1` },
    dia: { o: "9 9", op: `0L 1, ${DUR - 1.2}L 1, ${DUR - 0.6}L 0` },
    ...Object.assign({}, ...KT.map((_, i) => bo(i))),
  }, { tron: true }),
  ve: {
    outline: hinh(2) + net("vo", VO),
    "outline-duo": mang("vo", VO, 2, 'opacity=".3"') + hinh(1) + net("vo", VO),
    fill: hinh(2) + net("vo", VO),
    "fill-duo": mang("vo", DIA, 2, 'opacity=".4"') + hinh(1, DIA),
  },
};
