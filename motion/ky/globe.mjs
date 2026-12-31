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
  const a = (t) => xa(KT[i] + tai(QUAY, t)), mep = (h, dau) => ({ o: "12 12", sx: ghi((t) => { const b = a(t) + h; return b * dau > 0 ? b / 8 : 0; }), sy: ghi((t) => { const x = a(t); return cao(Math.abs(x), Math.sign(x || 1) * h) / 8; }) });
  return { ["pd" + i]: mep(H, 1), ["pa" + i]: mep(H, -1), ["qd" + i]: mep(-H, 1), ["qa" + i]: mep(-H, -1), ["g" + i]: { o: "12 12", sy: ghi((t) => 1), op: ghi((t) => (Math.abs(a(t)) < H - 0.1 ? 1 : 0)) } };
};
const TRONG = "M12 2.1333A9.8666 9.8666 0 0 1 12 21.8667A9.8666 9.8666 0 0 1 12 2.1333Z";
const NUA = "M12 1.3333A10.6666 10.6666 0 0 1 12 22.6667H11.2V1.3333Z", DIA = "M12 1.3333A10.6666 10.6666 0 0 1 12 22.6667A10.6666 10.6666 0 0 1 12 1.3333Z", VO = "M12 21.6667C17.3388 21.6667 21.6667 17.3388 21.6667 12C21.6667 6.6613 17.3388 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 17.3388 6.6613 21.6667 12 21.6667Z";
const NGANG = "M12 16C17.3388 16 21.6667 14.2092 21.6667 12C21.6667 9.7909 17.3388 8 12 8C6.6613 8 2.3333 9.7909 2.3333 12C2.3333 14.2092 6.6613 16 12 16Z", DOC = "M12 21.6667C14.2092 21.6667 16 17.3388 16 12C16 6.6613 14.2092 2.3333 12 2.3333C9.7909 2.3333 8 6.6613 8 12C8 17.3388 9.7909 21.6667 12 21.6667Z";
// Mảng trắng lấn qua trục một chút để hai nửa vòng nối liền ở cực. Mảng đen kéo dài hẳn qua phía không có nét, để không sót vệt mảnh ở trục giữa.
const trang = (p, m) => `<path data-part="${p}" fill="${m}" d="${m === "#fff" ? NUA : "M12 1.3333A10.6666 10.6666 0 0 1 12 22.6667H-80V1.3333Z"}"/>`;
const kinh = (c, d) => KT.map((_, i) => `<mask id="IDk${i}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">${trang("pd" + i, "#fff")}${trang("qa" + i, "#fff")}<path data-part="g${i}" fill="#fff" d="M11.8667 1.3333H12.1333V22.6667H11.8667Z"/>${trang("qd" + i, "#000")}${trang("pa" + i, "#000")}</mask><g data-lop="" mask="url(#IDk${i})">${mang("dia", d, c, AN)}</g>`).join("");
const hinh = (c, d = TRONG) => net("ngang", NGANG, c) + net("yen", DOC, c) + kinh(c, d);
export default {
  y: "Quả địa cầu bị kéo ngược một chút rồi quay vụt đi, kinh tuyến trôi từ mép này sang mép kia, quá đà nhẹ rồi dừng",
  spec: spec(DUR, {
    yen: { o: "12 12", op: `0L 0, ${DUR - 1.2}L 0, ${DUR - 0.6}L 1` },
    dia: { o: "12 12", op: `0L 1, ${DUR - 1.2}L 1, ${DUR - 0.6}L 0` },
    ...Object.assign({}, ...KT.map((_, i) => bo(i))),
  }, { tron: true }),
  ve: {
    outline: hinh(2) + net("vo", VO),
    "outline-duo": mang("vo", VO, 2, 'opacity=".3"') + hinh(1) + net("vo", VO),
    fill: hinh(2) + net("vo", VO),
    "fill-duo": mang("vo", DIA, 2, 'opacity=".4"') + hinh(1, DIA),
  },
};
