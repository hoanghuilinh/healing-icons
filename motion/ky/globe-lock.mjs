import { spec, track, net, mang, khoet, den, AN } from "./_dung.mjs";
import { tai, netDen } from "./file.mjs";
// ---- Quả địa cầu dùng chung cho globe-* có dấu ở góc dưới phải. Kinh tuyến quay thật trong cầu như globe.mjs (vẽ bằng hai mép nên nét luôn dày 1,5), dừng ở vùng trống quanh dấu bằng đầu nét tròn. ----
// Hình học tính với tâm 9, 9; quả cầu lệch tâm thì bọc trong nhóm dời ngang (dx).
const R = 7.25, H = 0.75, so = (n) => +n.toFixed(4);
const T0 = (Math.asin(3 / R) * 180) / Math.PI, C = (100 - 2.8 * T0) / 2.394, A = 2 * T0 - C / 4;
// Chỗ đứng u: -.5 và .5 là hai kinh tuyến lúc nghỉ (cách tâm 3), quá 1,4 là đã khuất sau mép.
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
/** Góc (độ, -90 là cực trên, 90 là cực dưới) nơi đường giữa kinh tuyến a chạm vùng trống lần đầu khi đi từ trên xuống; 90 nếu không chạm. */
const cham = (a, vung) => { const v = (g) => vung(9 + a * Math.cos((g * Math.PI) / 180), 9 + R * Math.sin((g * Math.PI) / 180)); for (let g = -89; g <= 90; g++) if (v(g) < 0) { let lo = g - 1, hi = g; for (let j = 0; j < 20; j++) { const m = (lo + hi) / 2; if (v(m) < 0) hi = m; else lo = m; } return lo; } return 90; };
/** Giữ góc quay không đổi quá nhanh: trung bình của lượt bám xuôi và lượt bám ngược, mỗi ms tối đa m độ. */
const ham = (r, m) => { const bam = (x) => { let y = x[0]; return x.map((v) => (y += Math.max(-m, Math.min(m, v - y)))); }, xuoi = bam(r), nguoc = bam([...r].reverse()).reverse(); return r.map((_, i) => (xuoi[i] + nguoc[i]) / 2); };
/** Các bộ phận của cầu quay. q: track số nấc đã quay, đi từ 0 tới 2 (trái sang phải) hoặc tới -2; up: bộ phận mang cả quả cầu;
 * vung(t)(x, y): khoảng cách từ điểm tới mép vùng mà ĐƯỜNG GIỮA nét phải dừng (âm là trong vùng). Trả thêm "nghi": hình lúc nghỉ, tắt trong lúc chạy. */
export const quayCau = (dur, q, up, vung) => {
  const n = Math.round(dur * 0.06), DEU = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n), huong = Math.sign(tai(q, dur)), chay = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  const bp = { nghi: { o: "9 9", up, op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, dia: { o: "9 9", up, op: chay } };
  // Màn che cả ba kinh tuyến lúc nghỉ: mở ngay trong ms đầu, đóng trong ms áp chót, nên chúng hiện trước khi hình nghỉ tắt và tắt sau khi hình nghỉ hiện. Các mảnh trong mặt nạ không mờ dần ở hai đầu.
  bp.kin = { o: "9 9", op: `0L 1, 1.1L 0, ${dur - 2}L 0, ${dur - 0.9}L 1` };
  // Bật tắt theo f, mỗi lần 1,1 ms, không kèm mốc nào khác.
  const tat = (f) => { const m = [`0L ${+f(0)}`]; let cuoi = 0; for (let t = 0; t < dur - 4; t++) if (f(t) !== f(t + 1) && t > cuoi) { m.push(`${t}L ${+f(t)}`, `${t + 1.1}L ${+f(t + 1)}`); cuoi = t + 1.1; } return m.join(", "); };
  [0.5, -0.5, -1.5].forEach((u0, i) => {
    // Ba kinh tuyến cách nhau một nấc nối vòng: khuất hẳn sau mép này (quá 1,38) thì tắt và hiện lại từ mép kia.
    const u = (t) => { const x = u0 + tai(q, t); const b = huong * 0.1; return x - 3 * Math.round((x - b) / 3); }, a = (t) => xa(u(t));
    // Lúc một mép nét đi qua trục thì mảng che đổi bên: phải có mốc đúng lúc đó, nếu không nét rách đôi giữa hai khung.
    const LUC = [...DEU], tim = (f) => { for (let t = 0; t < dur; t++) { if (f(t) !== f(t + 1)) { let lo = t, hi = t + 1; for (let j = 0; j < 20; j++) { const m = (lo + hi) / 2; if (f(lo) !== f(m)) hi = m; else lo = m; } LUC.push(lo, hi + 0.61); } } };
    for (const x of [H, -H]) tim((t) => a(t) > x); tim((t) => Math.abs(u(t)) > 1.38); tim((t) => Math.abs(u(t)) > 1.4); tim((t) => Math.abs(a(t)) < H - 0.25); tim((t) => u(t) > 1.2); tim((t) => u(t) < -1.2);
    // Chỗ nét dừng (độ) theo từng ms. Vùng trống lướt qua thì chỗ dừng đổi hẳn sang nơi khác, nên rút trước và mọc sau từ từ, tối đa 1 độ mỗi ms, không bao giờ lấn vào vùng trống.
    const thay = (t) => Math.abs(u(t)) < 1.38, chan = (t) => Math.max(-R, Math.min(R, a(t))), dung = [], xoay = [];
    if (vung) {
      for (let t = 0; t <= dur; t++) dung.push(thay(t) ? cham(chan(t), vung(t)) : 999);
      for (let t = 1; t <= dur; t++) dung[t] = Math.min(dung[t], dung[t - 1] + 1);
      for (let t = dur - 1; t >= 0; t--) dung[t] = Math.min(dung[t], dung[t + 1] + 1);
      // Nhát cắt vuông góc với nét.
      for (let t = 0; t <= dur; t++) { const g = (Math.min(90, dung[t]) * Math.PI) / 180, x = chan(t); xoay.push((Math.atan2(R * Math.cos(g), -x * Math.sin(g)) * 180) / Math.PI - 90); }
      xoay.splice(0, dur + 1, ...ham(xoay, 1.1));
    }
    const giuaMs = (m, t) => { const i = Math.min(dur - 1, Math.floor(t)); return m[i] + (m[i + 1] - m[i]) * (t - i); };
    const cat = (t) => { const g = Math.min(90, giuaMs(dung, t)); return [9 + chan(t) * Math.cos((g * Math.PI) / 180), 9 + R * Math.sin((g * Math.PI) / 180), giuaMs(xoay, t)]; }, coCat = (t) => thay(t) && giuaMs(dung, t) < 89.9;
    if (vung) {
      tim(coCat);
      // Đầu nét đang chạy thì chia nhỏ mốc để chấm tròn và nhát cắt bám đúng đường cong.
      for (let i = 0; i < n; i++) { const [x, y] = [cat(DEU[i]), cat(DEU[i + 1])]; if (thay(DEU[i]) && Math.hypot(x[0] - y[0], x[1] - y[1]) > 0.5) for (let k = 1; k < 4; k++) LUC.push(DEU[i] + ((DEU[i + 1] - DEU[i]) * k) / 4); }
    }
    LUC.sort((x, y) => x - y); for (let k = LUC.length - 1; k > 0; k--) if (LUC[k] - LUC[k - 1] < 0.6) LUC.splice(k, 1);
    const ghi = (f) => LUC.map((t) => `${so(t)}L ${so(f(t))}`).join(", "), c = (h) => ghi((t) => cao(Math.min(R + 3, Math.abs(a(t))), h) / 8);
    // Tắt bật bằng mặt nạ, không động vào hình: ít lớp hoạt cảnh hơn. Lúc khuất cũng tắt nên đổi mép không ai thấy.
    if (up) bp.d = { o: "9 9", up, tx: "0L 0" };
    const op = tat((t) => Math.abs(u(t)) < 1.38);
    bp["p" + i] = { o: "9 9", up, sx: ghi((t) => Math.max(0, a(t) + H) / 8), sy: c(H), op };
    bp["q" + i] = { o: "9 9", up, sx: ghi((t) => Math.min(0, a(t) - H) / 8), sy: c(H), op };
    // Mảng đen che lòng phải tắt sau và bật trước mảng trắng, nếu không lòng cầu loé xám một khung.
    bp["l" + i] = { o: "9 9", up, sx: ghi((t) => { const x = a(t); return (Math.sign(x) * Math.max(0, Math.abs(x) - H)) / 8; }), sy: c(-H), op: tat((t) => Math.abs(u(t)) < 1.4) };
    bp["g" + i] = { o: "9 9", up, op: tat((t) => Math.abs(a(t)) < H - 0.25) };
    if (vung) {
      const v = (k, g) => ghi((t) => cat(t)[k] - g);
const nua = { o: "9 9", up, tx: v(0, 9), ty: v(1, 9), r: v(2, 0) }, bat = tat(coCat);
      bp["cat" + i] = { ...nua, op: bat };
      bp["dau" + i] = { ...nua, op: (coCat(0) ? `0L 0, 1.1L 1${bat.slice(4)}` : bat) + (coCat(dur) ? `, ${dur - 2}L 1, ${dur - 0.9}L 0` : "") };
    }
  });
  return bp;
};
const NUA = "M9 1A8 8 0 0 1 9 17H8.4V1Z", TRONG = "M9 1.6A7.4 7.4 0 0 1 9 16.4A7.4 7.4 0 0 1 9 1.6Z";
export const DIA = "M9 1A8 8 0 0 1 9 17A8 8 0 0 1 9 1Z";
const trang = (p, m) => `<path data-part="${p}" fill="${m}" d="${m === "#fff" ? NUA : "M9 1A8 8 0 0 1 9 17H-900V1Z"}"/>`;
/** Các kinh tuyến lúc quay. d: vùng nằm trong vành (mặc định) hoặc cả đĩa (DIA) khi không có vành; dau: dừng ở vùng trống bằng đầu nét tròn (cắt vuông góc với nét rồi thêm một chấm). */
export const veKinh = (c, { d = TRONG, dau = false } = {}) => [0, 1, 2].map((i) => `<mask id="IDk${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="18" height="18">${trang("p" + i, "#fff")}${trang("q" + i, "#fff")}<path data-part="g${i}" fill="#fff" d="M8.9 1H9.1V17H8.9Z"/>${trang("l" + i, "#000")}${dau ? den("cat" + i, "M-6 9H24V34H-6Z") : ""}<path data-part="d" fill="#000" fill-rule="evenodd" d="M-9-9H27V27H-9Z${d}"/>${den("kin", "M-9-9H27V27H-9Z")}</mask><g data-lop="" mask="url(#IDk${i})">${mang("x", "M0 0H18V18H0Z", c)}</g>` + (dau ? mang("dau" + i, "M9 8.25a.75.75 0 1 0 0 1.5a.75.75 0 1 0 0-1.5", c, AN) : "")).join("");
/** Nét đi theo các điểm diem, dừng ngay trước vùng trống lúc t (vẽ bằng d nên đầu nét luôn tròn): trả về { d: đường vẽ, bp: bộ phận }. Chỉ hiện lúc chạy. */
export const netCat = (dur, diem, vung, up) => {
  const dai = [0]; for (let i = 1; i < diem.length; i++) dai.push(dai[i - 1] + Math.hypot(diem[i][0] - diem[i - 1][0], diem[i][1] - diem[i - 1][1]));
  const n = Math.round(dur * 0.06), toi = (t) => { const v = vung(t); for (let i = 1; i < diem.length; i++) { const b = v(...diem[i]); if (b < 0) { const a = Math.max(0, v(...diem[i - 1])); return dai[i - 1] + ((dai[i] - dai[i - 1]) * a) / (a - b); } } return dai.at(-1); };
  return { d: "M" + diem.map((p) => p.map(so).join(" ")).join("L"), bp: { o: "9 9", up, d: Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${so(t)}L ${so((1 - toi(t) / dai.at(-1)) / 1.01)}`).join(", "), op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` } };
};
/** Dời ngang cả nhóm (quả cầu có tâm lệch 9). */
export const doi = (dx, k) => `<g data-lop="" transform="translate(${dx} 0)">${k}</g>`;
export const NGANG = "M9 12C13.0041 12 16.25 10.6569 16.25 9C16.25 7.34315 13.0041 6 9 6C4.99594 6 1.75 7.34315 1.75 9C1.75 10.6569 4.99594 12 9 12Z", DOC = "M9 16.25C10.6569 16.25 12 13.0041 12 9C12 4.99594 10.6569 1.75 9 1.75C7.34315 1.75 6 4.99594 6 9C6 13.0041 7.34315 16.25 9 16.25Z";

// ---- globe-lock ----
const CANG = "M12.75 13.75V12.25C12.75 11.422 13.422 10.75 14.25 10.75C15.078 10.75 15.75 11.422 15.75 12.25V13.75", KHOA = "M16.25 13.75H12.25C11.698 13.75 11.25 14.198 11.25 14.75V16.25C11.25 16.802 11.698 17.25 12.25 17.25H16.25C16.802 17.25 17.25 16.802 17.25 16.25V14.75C17.25 14.198 16.802 13.75 16.25 13.75Z";
const KHOAT = "M12.25 13H16.25A1.75 1.75 0 0 1 18 14.75V16.25A1.75 1.75 0 0 1 16.25 18H12.25A1.75 1.75 0 0 1 10.5 16.25V14.75A1.75 1.75 0 0 1 12.25 13Z";
const VO = "M8.251 16.245C4.362 16.114 1.25 12.92 1.25 9C1.25 4.996 4.496 1.75 8.5 1.75C12.159 1.75 15.185 4.46 15.679 7.984", XICH = "M15.679 7.984C14.589 6.897 11.52 6 8.5 6C4.496 6 1.25 7.343 1.25 9C1.25 10.657 4.496 12 8.5 12C8.792 12 9.081 11.992 9.364 11.978", KINH = "M11.497 8.701C11.432 4.835 10.115 1.75 8.5 1.75C6.843 1.75 5.5 4.996 5.5 9C5.5 12.8 6.71 15.938 8.25 16.245";
const NEN = "M9 16.233C8.835 16.244 8.668 16.25 8.5 16.25C4.496 16.25 1.25 13.004 1.25 9C1.25 4.996 4.496 1.75 8.5 1.75C12.441 1.75 15.649 4.694 15.75 8.611C15.679 8.674 15.56 8.733 15.463 8.7C15.082 8.57 14.674 8.5 14.25 8.5C12.261 8.5 10.634 10.049 10.508 12.006C9.601 12.583 9 13.596 9 14.75Z";
// Bản Fill lúc nghỉ: nguyên mảng của hình gốc.
const TO = "M5.946 3.021C4.41 3.678 3.178 4.91 2.521 6.446C2.702 6.353 2.891 6.267 3.087 6.186C3.677 5.942 4.351 5.739 5.086 5.586C5.239 4.851 5.442 4.177 5.686 3.587C5.767 3.391 5.853 3.202 5.946 3.021ZM0.5 9C0.5 4.582 4.082 1 8.5 1C12.536 1 15.872 3.987 16.421 7.871C16.439 7.988 16.429 8.109 16.391 8.222C16.329 8.409 16.194 8.566 16.015 8.655C15.836 8.745 15.63 8.758 15.442 8.696C15.33 8.658 15.228 8.594 15.145 8.51C14.736 8.107 13.851 7.656 12.611 7.307C12.464 7.265 12.313 7.226 12.16 7.188C12.209 7.674 12.239 8.176 12.247 8.689C12.254 9.103 11.924 9.445 11.51 9.452C11.096 9.459 10.755 9.128 10.748 8.714C10.737 8.079 10.691 7.469 10.616 6.897C9.928 6.802 9.212 6.75 8.5 6.75C7.757 6.75 7.047 6.798 6.386 6.886C6.298 7.547 6.25 8.257 6.25 9C6.25 9.741 6.298 10.452 6.385 11.114C7.047 11.202 7.757 11.25 8.5 11.25C8.78 11.25 9.056 11.243 9.328 11.23C9.741 11.209 10.093 11.528 10.114 11.942C10.134 12.355 9.815 12.707 9.401 12.728C9.106 12.742 8.805 12.75 8.5 12.75C7.876 12.75 7.267 12.719 6.681 12.659C6.774 13.021 6.881 13.358 6.998 13.666C7.227 14.264 7.486 14.725 7.747 15.039C8.004 15.347 8.224 15.471 8.382 15.507C8.744 15.571 9.014 15.893 9.001 16.271C8.988 16.655 8.689 16.961 8.316 16.993C8.281 16.996 8.245 16.997 8.209 16.995C3.925 16.842 0.5 13.321 0.5 9ZM5.937 14.975C4.405 14.317 3.177 13.087 2.521 11.554C2.702 11.647 2.891 11.733 3.087 11.814C3.676 12.058 4.35 12.261 5.085 12.414C5.219 13.062 5.392 13.663 5.597 14.2C5.7 14.472 5.814 14.731 5.937 14.975ZM14.44 6.355C13.997 6.168 13.516 6.003 13.017 5.863C12.665 5.764 12.297 5.675 11.917 5.597C11.754 4.814 11.535 4.098 11.269 3.48C11.202 3.322 11.13 3.169 11.054 3.021C12.56 3.665 13.773 4.861 14.44 6.355ZM8.5 2.5C8.648 2.5 8.853 2.567 9.112 2.824C9.374 3.085 9.645 3.499 9.891 4.072C10.053 4.448 10.197 4.877 10.319 5.349C9.721 5.285 9.11 5.25 8.5 5.25C7.877 5.25 7.268 5.281 6.683 5.341C6.795 4.908 6.926 4.512 7.072 4.16C7.321 3.558 7.598 3.12 7.868 2.844C8.136 2.571 8.349 2.5 8.5 2.5ZM3.66 7.572C4.012 7.426 4.408 7.295 4.841 7.183C4.781 7.768 4.75 8.377 4.75 9C4.75 9.623 4.781 10.232 4.841 10.817C4.408 10.705 4.012 10.574 3.66 10.428C3.058 10.179 2.62 9.902 2.344 9.632C2.071 9.364 2 9.151 2 9C2 8.849 2.071 8.636 2.344 8.368C2.62 8.098 3.058 7.821 3.66 7.572Z";
const day = (p, d, w) => netDen(p, d, w).replace('fill="none"', 'fill="#000"');
// Vùng trống của đường giữa nét: cách đường giữa ổ khoá đúng 3 (nửa nét khoá, khe 1,5, nửa nét cầu). Tính theo càng và hộp bo của khoá.
const hop = (x, y) => { const a = Math.abs(x - 14.25) - 2, b = Math.abs(y - 15.5) - 0.75; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - 1; };
const quai = (x, y) => (y < 12.25 ? Math.abs(Math.hypot(x - 14.25, y - 12.25)) - 1.5 : Math.max(Math.abs(x - 14.25) - 1.5, 0));
const vung = () => (x, y) => Math.min(hop(x + DX, y), quai(x + DX, y)) - 3, DX = -0.5;
const DUR = 900, T = 522;
// Càng mở thì cầu được thả: lùi một chút, nhanh dần rồi quay đều; khoá sập (T) thì khựng ngay, giật ngược lại một cái rồi đứng.
const QUAY = track("q", `165O -.24, 330F .55, ${T}L 1.98, ${T + 45}O 2.1, ${T + 170}G 1.95, ${T + 290}G 2`, DUR);
const khoa = (c, to) => net("cang", CANG, c) + (to ? mang("khoa", KHOAT, c) : net("khoa", KHOA, c));
const quay = doi(DX, veKinh(1, { dau: true })), chung = (p, them = "") => `<g data-part="${p}" ${them}>${(net("", XICH) + net("", VO)).replaceAll('data-part="" ', "")}</g>`, cau = chung("cau") + net("nghi", KINH) + quay;
const HO = day("cang", CANG, 4) + day("khoa", KHOA, 4), HOC = day("cau", CANG, 4.5) + day("cau", KHOA, 4.5);
export default {
  y: "Càng khoá bật mở thả cho quả địa cầu nhích lên và quay vụt đi, rồi khoá sập mạnh xuống chốt lại, quả cầu khựng ngay giữa đà, bị giật xuống phía khoá rồi đứng yên",
  spec: spec(DUR, {
    // Khoá chạm mép phải và đáy nên lúc động giữ lùi vào 0,12 đến 0,4.
    khoa: { o: "14.25 18", tx: `2L -.12, 60G -.22, 760G -.22, 850G -.15, ${DUR - 2}L -.14, ${DUR - 1}L 0`, ty: `2L -.12, 60G -.28, 140L -.28, 310O -.35, 420L -.35, ${T}F -.4, ${T + 210}L -.4, 850G -.15, ${DUR - 2}L -.14, ${DUR - 1}L 0`, sy: `135O .86, 295O 1, ${T}L 1, ${T + 70}O .84, ${T + 215}G 1` },
    cang: { o: "15.75 13.75", up: "khoa", r: `130G 0, 315S 38, 430G 37, ${T}F 0`, ty: `130G 0, 300S -.45, 430L -.45, ${T}F 0` },
    // Càng mở thì cầu được nhả, nhích lên chéo góc chừa chỗ cho càng; khoá sập thì kéo giật cầu xuống phía khoá.
    cau: { o: "8.5 9", tx: `140L 0, 290O -.35, 440L -.35, ${T}F 0, ${T + 75}O .3, ${T + 95}L .3, ${T + 240}G -.05, ${T + 335}G 0`, ty: `140L 0, 290O -.8, 440L -.8, ${T}F 0, ${T + 75}O .45, ${T + 95}L .45, ${T + 240}G -.1, ${T + 335}G 0` },
    ...quayCau(DUR, QUAY, "cau", vung),
  }, { tron: true }),
  ve: {
    outline: cau + khoa(2),
    "outline-duo": khoet(HO, mang("cau", NEN, 2, 'opacity=".3"')) + mang("khoa", KHOA, 2, 'opacity=".3"') + cau + khoa(1),
    fill: mang("nghi", TO, 1, 'fill-rule="evenodd"') + chung("dia", AN) + quay + khoa(2, 1),
    "fill-duo": khoet(HO + HOC, mang("cau", DIA, 2, 'opacity=".4"') + net("cau", NGANG) + net("nghi", DOC) + veKinh(1, { d: DIA })) + khoa(1, 1),
  },
};
