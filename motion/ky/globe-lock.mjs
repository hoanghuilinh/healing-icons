import { spec, track, net, mang, khoet, den, AN } from "./_dung.mjs";
import { tai, netDen } from "./file.mjs";
// ---- Quả địa cầu dùng chung cho globe-* có dấu ở góc dưới phải. Kinh tuyến quay thật trong cầu như globe.mjs (vẽ bằng hai mép nên nét luôn dày 1,5), dừng ở vùng trống quanh dấu bằng đầu nét tròn. ----
// Hình học tính với tâm 9, 9; quả cầu lệch tâm thì bọc trong nhóm dời ngang (dx).
const R = 9.6667, H = 1, so = (n) => +n.toFixed(4);
const T0 = (Math.asin(4 / R) * 180) / Math.PI, C = (100 - 2.8 * T0) / 2.394, A = 2 * T0 - C / 4;
// Chỗ đứng u: -.5 và .5 là hai kinh tuyến lúc nghỉ (cách tâm 3), quá 1,4 là đã khuất sau mép.
const xa = (u) => { const g = Math.min(1.4, Math.abs(u)), d = A * g + C * g ** 3; return Math.sign(u) * (d < 90 ? R * Math.sin((d * Math.PI) / 180) : R + ((d - 90) / 10) * 3.0667); };
// Mép cách đường giữa đúng nửa nét theo phương vuông góc; tìm chiều cao bầu dục khớp nhất cho mép đó.
const khop = new Map();
const cao = (a, h) => {
  const k = `${a.toFixed(3)},${h}`; if (khop.has(k)) return khop.get(k);
  const b = a + h; let ry = Math.abs(b);
  if (a < R) {
    const diem = []; for (let i = 0; i <= 60; i++) { const f = (i / 60) * 1.35, n = Math.hypot(R * Math.cos(f), a * Math.sin(f)), x = a * Math.cos(f) + (h * R * Math.cos(f)) / n, y = R * Math.sin(f) + (h * a * Math.sin(f)) / n; if (y < 8.8) diem.push([x, y]); }
    let tot = 1e9; for (let r = 8.6667; r < 14.6667; r *= 1.006) { let s = 0; for (const [x, y] of diem) s += (b * Math.sqrt(Math.max(0, 1 - (y / r) ** 2)) - x) ** 2; if (s < tot) { tot = s; ry = r; } }
  }
  khop.set(k, ry); return ry;
};
/** Góc (độ, -90 là cực trên, 90 là cực dưới) nơi đường giữa kinh tuyến a chạm vùng trống lần đầu khi đi từ trên xuống; 90 nếu không chạm. */
const cham = (a, vung) => { const v = (g) => vung(12 + a * Math.cos((g * Math.PI) / 180), 12 + R * Math.sin((g * Math.PI) / 180)); for (let g = -89; g <= 90; g++) if (v(g) < 0) { let lo = g - 1, hi = g; for (let j = 0; j < 20; j++) { const m = (lo + hi) / 2; if (v(m) < 0) hi = m; else lo = m; } return lo; } return 90; };
/** Giữ góc quay không đổi quá nhanh: trung bình của lượt bám xuôi và lượt bám ngược, mỗi ms tối đa m độ. */
const ham = (r, m) => { const bam = (x) => { let y = x[0]; return x.map((v) => (y += Math.max(-m, Math.min(m, v - y)))); }, xuoi = bam(r), nguoc = bam([...r].reverse()).reverse(); return r.map((_, i) => (xuoi[i] + nguoc[i]) / 2); };
/** Các bộ phận của cầu quay. q: track số nấc đã quay, đi từ 0 tới 2 (trái sang phải) hoặc tới -2; up: bộ phận mang cả quả cầu;
 * vung(t)(x, y): khoảng cách từ điểm tới mép vùng mà ĐƯỜNG GIỮA nét phải dừng (âm là trong vùng). Trả thêm "nghi": hình lúc nghỉ, tắt trong lúc chạy. */
export const quayCau = (dur, q, up, vung) => {
  const n = Math.round(dur * 0.06), DEU = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n), huong = Math.sign(tai(q, dur)), chay = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  const bp = { nghi: { o: "12 12", up, op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, dia: { o: "12 12", up, op: chay } };
  // Màn che cả ba kinh tuyến lúc nghỉ: mở ngay trong ms đầu, đóng trong ms áp chót, nên chúng hiện trước khi hình nghỉ tắt và tắt sau khi hình nghỉ hiện. Các mảnh trong mặt nạ không mờ dần ở hai đầu.
  bp.kin = { o: "12 12", op: `0L 1, 1.1L 0, ${dur - 2}L 0, ${dur - 0.9}L 1` };
  // Bật tắt theo f, mỗi lần 1,1 ms, không kèm mốc nào khác.
  const tat = (f) => { const m = [`0L ${+f(0)}`]; let cuoi = 0; for (let t = 0; t < dur - 4; t++) if (f(t) !== f(t + 1) && t > cuoi) { m.push(`${t}L ${+f(t)}`, `${t + 1.1}L ${+f(t + 1)}`); cuoi = t + 1.1; } return m.join(", "); };
  [0.5, -0.5, -1.5].forEach((u0, i) => {
    // Ba kinh tuyến cách nhau một nấc nối vòng: khuất hẳn sau mép này (quá 1,38) thì tắt và hiện lại từ mép kia.
    const u = (t) => { const x = u0 + tai(q, t); const b = huong * 0.1; return x - 3 * Math.round((x - b) / 3); }, a = (t) => xa(u(t));
    // Lúc một mép nét đi qua trục thì mảng che đổi bên: phải có mốc đúng lúc đó, nếu không nét rách đôi giữa hai khung.
    const LUC = [...DEU], tim = (f) => { for (let t = 0; t < dur; t++) { if (f(t) !== f(t + 1)) { let lo = t, hi = t + 1; for (let j = 0; j < 20; j++) { const m = (lo + hi) / 2; if (f(lo) !== f(m)) hi = m; else lo = m; } LUC.push(lo, hi + 0.61); } } };
    for (const x of [H, -H]) tim((t) => a(t) > x); tim((t) => Math.abs(u(t)) > 1.38); tim((t) => Math.abs(u(t)) > 1.4); tim((t) => Math.abs(a(t)) < H - 0.3333); tim((t) => u(t) > 1.2); tim((t) => u(t) < -1.2);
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
    const cat = (t) => { const g = Math.min(90, giuaMs(dung, t)); return [12 + chan(t) * Math.cos((g * Math.PI) / 180), 12 + R * Math.sin((g * Math.PI) / 180), giuaMs(xoay, t)]; }, coCat = (t) => thay(t) && giuaMs(dung, t) < 89.9;
    if (vung) {
      tim(coCat);
      // Đầu nét đang chạy thì chia nhỏ mốc để chấm tròn và nhát cắt bám đúng đường cong.
      for (let i = 0; i < n; i++) { const [x, y] = [cat(DEU[i]), cat(DEU[i + 1])]; if (thay(DEU[i]) && Math.hypot(x[0] - y[0], x[1] - y[1]) > 0.6667) for (let k = 1; k < 4; k++) LUC.push(DEU[i] + ((DEU[i + 1] - DEU[i]) * k) / 4); }
    }
    LUC.sort((x, y) => x - y); for (let k = LUC.length - 1; k > 0; k--) if (LUC[k] - LUC[k - 1] < 0.6) LUC.splice(k, 1);
    const ghi = (f) => LUC.map((t) => `${so(t)}L ${so(f(t))}`).join(", "), c = (h) => ghi((t) => cao(Math.min(R + 4, Math.abs(a(t))), h) / 10.6667);
    // Tắt bật bằng mặt nạ, không động vào hình: ít lớp hoạt cảnh hơn. Lúc khuất cũng tắt nên đổi mép không ai thấy.
    if (up) bp.d = { o: "12 12", up, tx: "0L 0" };
    const op = tat((t) => Math.abs(u(t)) < 1.38);
    bp["p" + i] = { o: "12 12", up, sx: ghi((t) => Math.max(0, a(t) + H) / 10.6667), sy: c(H), op };
    bp["q" + i] = { o: "12 12", up, sx: ghi((t) => Math.min(0, a(t) - H) / 10.6667), sy: c(H), op };
    // Mảng đen che lòng phải tắt sau và bật trước mảng trắng, nếu không lòng cầu loé xám một khung.
    bp["l" + i] = { o: "12 12", up, sx: ghi((t) => { const x = a(t); return (Math.sign(x) * Math.max(0, Math.abs(x) - H)) / 10.6667; }), sy: c(-H), op: tat((t) => Math.abs(u(t)) < 1.4) };
    bp["g" + i] = { o: "12 12", up, op: tat((t) => Math.abs(a(t)) < H - 0.3333) };
    if (vung) {
      const v = (k, g) => ghi((t) => cat(t)[k] - g);
const nua = { o: "12 12", up, tx: v(0, 12), ty: v(1, 12), r: v(2, 0) }, bat = tat(coCat);
      bp["cat" + i] = { ...nua, op: bat };
      bp["dau" + i] = { ...nua, op: (coCat(0) ? `0L 0, 1.1L 1${bat.slice(4)}` : bat) + (coCat(dur) ? `, ${dur - 2}L 1, ${dur - 0.9}L 0` : "") };
    }
  });
  return bp;
};
const NUA = "M12 1.3333A10.6666 10.6666 0 0 1 12 22.6667H11.2V1.3333Z", TRONG = "M12 2.1333A9.8666 9.8666 0 0 1 12 21.8667A9.8666 9.8666 0 0 1 12 2.1333Z";
export const DIA = "M12 1.3333A10.6666 10.6666 0 0 1 12 22.6667A10.6666 10.6666 0 0 1 12 1.3333Z";
const trang = (p, m) => `<path data-part="${p}" fill="${m}" d="${m === "#fff" ? NUA : "M12 1.3333A10.6666 10.6666 0 0 1 12 22.6667H-1200V1.3333Z"}"/>`;
/** Các kinh tuyến lúc quay. d: vùng nằm trong vành (mặc định) hoặc cả đĩa (DIA) khi không có vành; dau: dừng ở vùng trống bằng đầu nét tròn (cắt vuông góc với nét rồi thêm một chấm). */
export const veKinh = (c, { d = TRONG, dau = false } = {}) => [0, 1, 2].map((i) => `<mask id="IDk${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">${trang("p" + i, "#fff")}${trang("q" + i, "#fff")}<path data-part="g${i}" fill="#fff" d="M11.8667 1.3333H12.1333V22.6667H11.8667Z"/>${trang("l" + i, "#000")}${dau ? den("cat" + i, "M-8 12H32V45.3333H-8Z") : ""}<path data-part="d" fill="#000" fill-rule="evenodd" d="M-12-12H36V36H-12Z${d}"/>${den("kin", "M-12-12H36V36H-12Z")}</mask><g data-lop="" mask="url(#IDk${i})">${mang("x", "M0 0H24V24H0Z", c)}</g>` + (dau ? mang("dau" + i, "M12 11a1 1 0 1 0 0 2a1 1 0 1 0 0-2", c, AN) : "")).join("");
/** Nét đi theo các điểm diem, dừng ngay trước vùng trống lúc t (vẽ bằng d nên đầu nét luôn tròn): trả về { d: đường vẽ, bp: bộ phận }. Chỉ hiện lúc chạy. */
export const netCat = (dur, diem, vung, up) => {
  const dai = [0]; for (let i = 1; i < diem.length; i++) dai.push(dai[i - 1] + Math.hypot(diem[i][0] - diem[i - 1][0], diem[i][1] - diem[i - 1][1]));
  const n = Math.round(dur * 0.06), toi = (t) => { const v = vung(t); for (let i = 1; i < diem.length; i++) { const b = v(...diem[i]); if (b < 0) { const a = Math.max(0, v(...diem[i - 1])); return dai[i - 1] + ((dai[i] - dai[i - 1]) * a) / (a - b); } } return dai.at(-1); };
  return { d: "M" + diem.map((p) => p.map(so).join(" ")).join("L"), bp: { o: "12 12", up, d: Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${so(t)}L ${so((1 - toi(t) / dai.at(-1)) / 1.01)}`).join(", "), op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` } };
};
/** Dời ngang cả nhóm (quả cầu có tâm lệch 9). */
export const doi = (dx, k) => `<g data-lop="" transform="translate(${dx} 0)">${k}</g>`;
export const NGANG = "M12 16C17.3388 16 21.6667 14.2092 21.6667 12C21.6667 9.7909 17.3388 8 12 8C6.6613 8 2.3333 9.7909 2.3333 12C2.3333 14.2092 6.6613 16 12 16Z", DOC = "M12 21.6667C14.2092 21.6667 16 17.3388 16 12C16 6.6613 14.2092 2.3333 12 2.3333C9.7909 2.3333 8 6.6613 8 12C8 17.3388 9.7909 21.6667 12 21.6667Z";

// ---- globe-lock ----
const CANG = "M17 18.3333V16.3333C17 15.2293 17.896 14.3333 19 14.3333C20.104 14.3333 21 15.2293 21 16.3333V18.3333", KHOA = "M21.6667 18.3333H16.3333C15.5973 18.3333 15 18.9307 15 19.6667V21.6667C15 22.4027 15.5973 23 16.3333 23H21.6667C22.4027 23 23 22.4027 23 21.6667V19.6667C23 18.9307 22.4027 18.3333 21.6667 18.3333Z";
const KHOAT = "M16.3333 17.3333H21.6667A2.3333 2.3333 0 0 1 24 19.6667V21.6667A2.3333 2.3333 0 0 1 21.6667 24H16.3333A2.3333 2.3333 0 0 1 14 21.6667V19.6667A2.3333 2.3333 0 0 1 16.3333 17.3333Z";
const VO = "M11.0013 21.66C5.816 21.4853 1.6667 17.2267 1.6667 12C1.6667 6.6613 5.9947 2.3333 11.3333 2.3333C16.212 2.3333 20.2467 5.9467 20.9053 10.6453", XICH = "M20.9053 10.6453C19.452 9.196 15.36 8 11.3333 8C5.9947 8 1.6667 9.7907 1.6667 12C1.6667 14.2093 5.9947 16 11.3333 16C11.7227 16 12.108 15.9893 12.4853 15.9707", KINH = "M15.3293 11.6013C15.2427 6.4467 13.4867 2.3333 11.3333 2.3333C9.124 2.3333 7.3333 6.6613 7.3333 12C7.3333 17.0667 8.9467 21.2507 11 21.66";
const NEN = "M12 21.644C11.78 21.6587 11.5573 21.6667 11.3333 21.6667C5.9947 21.6667 1.6667 17.3387 1.6667 12C1.6667 6.6613 5.9947 2.3333 11.3333 2.3333C16.588 2.3333 20.8653 6.2587 21 11.4813C20.9053 11.5653 20.7467 11.644 20.6173 11.6C20.1093 11.4267 19.5653 11.3333 19 11.3333C16.348 11.3333 14.1787 13.3987 14.0107 16.008C12.8013 16.7773 12 18.128 12 19.6667Z";
// Bản Fill lúc nghỉ: nguyên mảng của hình gốc.
const TO = "M7.928 4.028C5.88 4.904 4.2373 6.5467 3.3613 8.5947C3.6027 8.4707 3.8547 8.356 4.116 8.248C4.9027 7.9227 5.8013 7.652 6.7813 7.448C6.9853 6.468 7.256 5.5693 7.5813 4.7827C7.6893 4.5213 7.804 4.2693 7.928 4.028ZM0.6667 12C0.6667 6.1093 5.4427 1.3333 11.3333 1.3333C16.7147 1.3333 21.1627 5.316 21.8947 10.4947C21.9187 10.6507 21.9053 10.812 21.8547 10.9627C21.772 11.212 21.592 11.4213 21.3533 11.54C21.1147 11.66 20.84 11.6773 20.5893 11.5947C20.44 11.544 20.304 11.4587 20.1933 11.3467C19.648 10.8093 18.468 10.208 16.8147 9.7427C16.6187 9.6867 16.4173 9.6347 16.2133 9.584C16.2787 10.232 16.3187 10.9013 16.3293 11.5853C16.3387 12.1373 15.8987 12.5933 15.3467 12.6027C14.7947 12.612 14.34 12.1707 14.3307 11.6187C14.316 10.772 14.2547 9.9587 14.1547 9.196C13.2373 9.0693 12.2827 9 11.3333 9C10.3427 9 9.396 9.064 8.5147 9.1813C8.3973 10.0627 8.3333 11.0093 8.3333 12C8.3333 12.988 8.3973 13.936 8.5133 14.8187C9.396 14.936 10.3427 15 11.3333 15C11.7067 15 12.0747 14.9907 12.4373 14.9733C12.988 14.9453 13.4573 15.3707 13.4853 15.9227C13.512 16.4733 13.0867 16.9427 12.5347 16.9707C12.1413 16.9893 11.74 17 11.3333 17C10.5013 17 9.6893 16.9587 8.908 16.8787C9.032 17.3613 9.1747 17.8107 9.3307 18.2213C9.636 19.0187 9.9813 19.6333 10.3293 20.052C10.672 20.4627 10.9653 20.628 11.176 20.676C11.6587 20.7613 12.0187 21.1907 12.0013 21.6947C11.984 22.2067 11.5853 22.6147 11.088 22.6573C11.0413 22.6613 10.9933 22.6627 10.9453 22.66C5.2333 22.456 0.6667 17.7613 0.6667 12ZM7.916 19.9667C5.8733 19.0893 4.236 17.4493 3.3613 15.4053C3.6027 15.5293 3.8547 15.644 4.116 15.752C4.9013 16.0773 5.8 16.348 6.78 16.552C6.9587 17.416 7.1893 18.2173 7.4627 18.9333C7.6 19.296 7.752 19.6413 7.916 19.9667ZM19.2533 8.4733C18.6627 8.224 18.0213 8.004 17.356 7.8173C16.8867 7.6853 16.396 7.5667 15.8893 7.4627C15.672 6.4187 15.38 5.464 15.0253 4.64C14.936 4.4293 14.84 4.2253 14.7387 4.028C16.7467 4.8867 18.364 6.4813 19.2533 8.4733ZM11.3333 3.3333C11.5307 3.3333 11.804 3.4227 12.1493 3.7653C12.4987 4.1133 12.86 4.6653 13.188 5.4293C13.404 5.9307 13.596 6.5027 13.7587 7.132C12.9613 7.0467 12.1467 7 11.3333 7C10.5027 7 9.6907 7.0413 8.9107 7.1213C9.06 6.544 9.2347 6.016 9.4293 5.5467C9.7613 4.744 10.1307 4.16 10.4907 3.792C10.848 3.428 11.132 3.3333 11.3333 3.3333ZM4.88 10.096C5.3493 9.9013 5.8773 9.7267 6.4547 9.5773C6.3747 10.3573 6.3333 11.1693 6.3333 12C6.3333 12.8307 6.3747 13.6427 6.4547 14.4227C5.8773 14.2733 5.3493 14.0987 4.88 13.904C4.0773 13.572 3.4933 13.2027 3.1253 12.8427C2.7613 12.4853 2.6667 12.2013 2.6667 12C2.6667 11.7987 2.7613 11.5147 3.1253 11.1573C3.4933 10.7973 4.0773 10.428 4.88 10.096Z";
const day = (p, d, w) => netDen(p, d, w).replace('fill="none"', 'fill="#000"');
// Vùng trống của đường giữa nét: cách đường giữa ổ khoá đúng 3 (nửa nét khoá, khe 1,5, nửa nét cầu). Tính theo càng và hộp bo của khoá.
const hop = (x, y) => { const a = Math.abs(x - 19) - 2.6667, b = Math.abs(y - 20.6667) - 1; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - 1.3333; };
const quai = (x, y) => (y < 16.3333 ? Math.abs(Math.hypot(x - 19, y - 16.3333)) - 2 : Math.max(Math.abs(x - 19) - 2, 0));
const vung = () => (x, y) => Math.min(hop(x + DX, y), quai(x + DX, y)) - 4, DX = -0.6667;
const DUR = 900, T = 522;
// Càng mở thì cầu được thả: lùi một chút, nhanh dần rồi quay đều; khoá sập (T) thì khựng ngay, giật ngược lại một cái rồi đứng.
const QUAY = track("q", `165O -.24, 330F .55, ${T}L 1.98, ${T + 45}O 2.1, ${T + 170}G 1.95, ${T + 290}G 2`, DUR);
const khoa = (c, to) => net("cang", CANG, c) + (to ? mang("khoa", KHOAT, c) : net("khoa", KHOA, c));
const quay = doi(DX, veKinh(1, { dau: true })), chung = (p, them = "") => `<g data-part="${p}" ${them}>${(net("", XICH) + net("", VO)).replaceAll('data-part="" ', "")}</g>`, cau = chung("cau") + net("nghi", KINH) + quay;
const HO = day("cang", CANG, 5.3333) + day("khoa", KHOA, 5.3333), HOC = day("cau", CANG, 6) + day("cau", KHOA, 6);
export default {
  y: "Càng khoá bật mở thả cho quả địa cầu nhích lên và quay vụt đi, rồi khoá sập mạnh xuống chốt lại, quả cầu khựng ngay giữa đà, bị giật xuống phía khoá rồi đứng yên",
  spec: spec(DUR, {
    // Khoá chạm mép phải và đáy nên lúc động giữ lùi vào 0,12 đến 0,4.
    khoa: { o: "19 24", tx: `2L -.16, 60G -.2933, 760G -.2933, 850G -.2, ${DUR - 2}L -.1867, ${DUR - 1}L 0`, ty: `2L -.16, 60G -.3733, 140L -.3733, 310O -.4667, 420L -.4667, ${T}F -.5333, ${T + 210}L -.5333, 850G -.2, ${DUR - 2}L -.1867, ${DUR - 1}L 0`, sy: `135O .86, 295O 1, ${T}L 1, ${T + 70}O .84, ${T + 215}G 1` },
    cang: { o: "21 18.3333", up: "khoa", r: `130G 0, 315S 38, 430G 37, ${T}F 0`, ty: `130G 0, 300S -.6, 430L -.6, ${T}F 0` },
    // Càng mở thì cầu được nhả, nhích lên chéo góc chừa chỗ cho càng; khoá sập thì kéo giật cầu xuống phía khoá.
    cau: { o: "11.3333 12", tx: `140L 0, 290O -.4667, 440L -.4667, ${T}F 0, ${T + 75}O .4, ${T + 95}L .4, ${T + 240}G -.0667, ${T + 335}G 0`, ty: `140L 0, 290O -1.0667, 440L -1.0667, ${T}F 0, ${T + 75}O .6, ${T + 95}L .6, ${T + 240}G -.1333, ${T + 335}G 0` },
    ...quayCau(DUR, QUAY, "cau", vung),
  }, { tron: true }),
  ve: {
    outline: cau + khoa(2),
    "outline-duo": khoet(HO, mang("cau", NEN, 2, 'opacity=".3"')) + mang("khoa", KHOA, 2, 'opacity=".3"') + cau + khoa(1),
    fill: mang("nghi", TO, 1, 'fill-rule="evenodd"') + chung("dia", AN) + quay + khoa(2, 1),
    "fill-duo": khoet(HO + HOC, mang("cau", DIA, 2, 'opacity=".4"') + net("cau", NGANG) + net("nghi", DOC) + veKinh(1, { d: DIA })) + khoa(1, 1),
  },
};
