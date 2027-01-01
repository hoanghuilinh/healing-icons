import { spec, track, net, mang, mo, khoet, AN } from "./_dung.mjs";
// Quay thật như icon globe: mỗi kinh tuyến là một nửa hình bầu dục đi từ mép trái qua giữa sang mép phải, quay đúng hai khoảng cách thì hình trùng lại.
// Nét dày đều: vẽ bằng hai mép (P mép phải, Q mép trái), mỗi mép tự co riêng, không co nét.
const so = (n) => +n.toFixed(4), R = 7, H = 1, X = 15.3333, Y = 8.6667;
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const tai = (T, t) => { if (t <= 0) return 0; const i = T.findIndex((m) => t <= m[0]), [a, u, e] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); };
// Chỗ đứng u: -.5 và .5 là hai kinh tuyến lúc nghỉ (cách tâm n), quá 1,4 là đã khuất sau mép.
const xa = (u, n) => { const T0 = (Math.asin(n / R) * 180) / Math.PI, C = (100 - 2.8 * T0) / 2.394, A = 2 * T0 - C / 4, g = Math.min(1.4, Math.abs(u)), d = A * g + C * g ** 3; return Math.sign(u) * (d < 90 ? R * Math.sin((d * Math.PI) / 180) : R + ((d - 90) / 10) * 3); };
// Mép ngoài luôn tới cực (bán kính dọc 8), mép trong dừng ở 6 như hình gốc; gần giữa thì mép ngoài thẳng dần để nét không thon đầu.
const cao = (a, ngoai) => ((ngoai ? 8 + 1.6 * Math.max(0, 1 - a / 2.9) ** 1.5 : 6) + 1.1 * Math.max(0, a - R)) / 8;
/** Giữ nhát cắt không xoay quá nhanh: trung bình của lượt bám xuôi và lượt bám ngược, mỗi ms tối đa m độ. */
const ham = (r, m) => { const bam = (v) => { let y = v[0]; return v.map((z) => (y += Math.max(-m, Math.min(m, z - y)))); }, xuoi = bam(r), nguoc = bam([...r].reverse()).reverse(); return r.map((_, i) => (xuoi[i] + nguoc[i]) / 2); };
/** Sát mép quả cầu thì kinh tuyến cất nét dần (1 là đủ dày, 0 là đã khuất), để không dồn với vành thành mảng đặc. */
const day = (a) => { const x = Math.max(0, Math.min(1, (6 - Math.abs(a)) / 1.7)); return x * x * (3 - 2 * x); };
const KT = [0.5, -0.5, -1.5, -2.5];
/** Bộ phận của địa cầu quay. quay: dãy mốc số nấc đã quay (0 tới 2); dau(t): tâm đầu người, tính theo quả cầu chưa nghiêng.
 * Hai cỡ kinh tuyến: "" cho ba style, "f" cho Fill Duo. Góc dưới trái quả cầu để trống cho người: kinh tuyến mới ló ra từ cung trên, dừng trước đầu người bằng đầu nét tròn rồi mới dài xuống tới cực (đã tới cực thì không rút lại nữa). */
export const quayCau = (dur, quay, dau, ke = () => 5.8) => {
  const T = track("q", quay, dur), LUC = Array.from({ length: 73 }, (_, i) => (dur * i) / 72), ghi = (f, L = LUC) => L.map((t) => [so(t), so(f(t))]).filter(([, v], i, m) => !i || i === m.length - 1 || v !== m[i - 1][1] || v !== m[i + 1][1]).map((x) => x.join("L ")).join(", "), O = `${X} ${Y}`;
  // Bật tắt thì lấy mẫu dày, để không khung nào còn mờ nửa chừng (hở sọc giữa kinh tuyến).
  const DAY = Array.from({ length: Math.round(dur / 3) + 1 }, (_, i) => (dur * i) / Math.round(dur / 3)), bat = (f) => ghi((t) => +f(t), DAY);
  const bp = { vo: { o: O }, yen: { o: O, op: `0L 0, ${dur - 1.2}L 0, ${dur - 0.6}L 1` } }, tron = [], dang = [];
  for (const [ten, n] of [["", 2.896], ["f", 3.3333]]) KT.forEach((k, i) => {
    // Fill Duo không có vành: kinh tuyến cong ngoài cùng chỉ mảnh dần ở sát mép đĩa, nên lúc nào cũng còn ít nhất một nét cong.
    const a = (t) => xa(k + tai(T, t), n), w = (t) => { if (!ten) return day(a(t)); const z = Math.max(0, Math.min(1, (1.38 - Math.abs(k + tai(T, t))) / 0.48)); return z * z * (3 - 2 * z); };
    // Thêm mốc đúng lúc một mép đi qua trục: hai mảng che đổi bên cho nhau ở đó, lệch vài ms là hở sọc.
    const L = [...LUC]; for (const v of [H, -H]) for (let t = 0; t < dur; t++) if (a(t) > v !== a(t + 1) > v) { let [p, q] = [t, t + 1]; const d = a(t) > v; for (let j = 0; j < 20; j++) { const m = (p + q) / 2; if (a(m) > v === d) p = m; else q = m; } L.push(p); }
    L.sort((x, y) => x - y); for (let j = L.length - 1; j > 0; j--) if (L[j] - L[j - 1] < 1) L.splice(LUC.includes(L[j]) && j < L.length - 1 ? j : j - 1, 1);
    const mep = (h, d) => ({ o: O, sx: ghi((t) => { const b = a(t) + h * w(t); return b * d > 0 ? b / 8 : 0; }, L), sy: ghi((t) => { const c = Math.abs(a(t)), n = cao(c, true); return Math.abs(a(t) + h) > c || c < H ? n : n + (cao(c, false) - n) * w(t) * Math.min(1, (c - H) / 1.8); }, L) });
    Object.assign(bp, { [ten + "pd" + i]: mep(H, 1), [ten + "pa" + i]: mep(H, -1), [ten + "qd" + i]: mep(-H, 1), [ten + "qa" + i]: mep(-H, -1), [ten + "g" + i]: { o: O, op: bat((t) => Math.abs(a(t)) < H - 0.02) } });
    // Chỉ hiện khi đã đủ dày, nhường hình nghỉ đúng lúc cuối lượt.
    const hien = (t) => +(ten ? w(t) > 0.03 : day(a(t)) > (a(t) < 0 ? 0.3 : 0.05)); bp[ten + "h" + i] = { o: O, op: `${ghi(hien, DAY.filter((t) => t < dur - 4))}, ${dur - 1.2}L ${hien(dur)}, ${dur - 0.6}L 0` };
    if (!ten && i < 2) tron.push((t) => (hien(t) ? a(t) : 9));
    if (ten || i < 2) return;
    const DO = Math.PI / 180, x = (t) => Math.max(-R, a(t)), diem = (t, g) => [X + x(t) * Math.cos(g * DO), Y + R * Math.sin(g * DO)];
    const toi = []; for (let t = 0; t <= dur; t++) { const [u, v] = dau(t); let g = -32; while (g < 90 && a(t) < 0) { const [px, py] = diem(t, g); if (Math.hypot(px - u, py - v) < ke(t)) break; g++; } if (a(t) >= 0) g = 90; if (a(t) <= -R) g = -32;
      // Nét còn mảnh thì chưa kéo dài xuống, để đuôi nét không thành sợi mảnh có chấm.
      if (a(t) < 0 && day(a(t)) < 0.97) g = Math.max(-32, Math.min(g, -60 + 150 * day(a(t)))); toi.push(toi[t - 1] >= 90 ? 90 : t ? Math.min(g, toi[t - 1] + (toi[t - 1] > 62 ? 3 : 1.6)) : g); }
    const g = (t) => toi[Math.min(dur, Math.round(t))], cat = { o: O, tx: ghi((t) => diem(t, g(t))[0] - X), ty: ghi((t) => diem(t, g(t))[1] - Y) };
    const xoay = ham(toi.map((v, t) => Math.atan2(R * Math.cos(v * DO), -x(t) * Math.sin(v * DO)) / DO - 90), 1);
    bp["cat" + i] = { ...cat, r: ghi((t) => xoay[Math.min(dur, Math.round(t))]), op: bat((t) => g(t) < 89) }; bp["mut" + i] = { ...cat, s: ghi((t) => Math.max(0.02, day(a(t)))), op: bat((t) => g(t) < 89 && hien(t)) }; tron.push((t) => (g(t) >= 89 ? a(t) : 9)); dang.push((t) => (g(t) < 89 && hien(t) ? [a(t), R * Math.sin(g(t) * DO)] : null));
  });
  // Mép trái của lớp nhạt phía người. Kinh tuyến trái nhất đã tới cực và còn ở bên trái: lớp nhạt dừng ở nó (ngoai).
  // Nó đã sang phải: nửa dưới bên trái nó để trống (che, lan), rồi lớp nhạt đầy dần xuống theo đầu nét của kinh tuyến mới (day).
  // Bật tắt bằng độ mờ (đổi gọn trong 1 ms), còn cỡ thì chỉnh sẵn từ lúc đang ẩn. Chỉ có lúc động.
  const cu = [], moi = []; for (let t = 0; t <= dur; t++) { cu.push(Math.min(...tron.map((f) => f(t)))); moi.push(dang.map((f) => f(t)).find(Boolean)); }
  const manh = (k, f) => {
    const v = cu.map((_, t) => f(t)), co = v.map((x) => x !== null), op = [];
    co.forEach((c, t) => { if (!t) op.push(`0L ${+c}`); else if (c !== co[t - 1]) op.push(`${t - 1}L ${+co[t - 1]}`, `${t}L ${+c}`); });
    const co2 = (t0) => { let t = Math.round(t0); if (!co[t]) { const truoc = co.lastIndexOf(true, t), sau = co.indexOf(true, t); t = sau >= 0 && (truoc < 0 || t - truoc > 20 || (truoc + sau) / 2 < t) ? sau : truoc; } return t < 0 ? 0 : v[t]; };
    return { o: O, op: op.concat(`${dur - 1.2}L ${+co[dur]}`, `${dur - 0.6}L 0`).join(", "), ...(k ? { [k]: ghi(co2) } : {}) };
  };
  bp.che = manh("", (t) => (cu[t] >= 0 ? 1 : null)); bp.lan = manh("sx", (t) => (cu[t] >= 0 ? Math.min(cu[t], 8) / 8 : null));
  bp.day = manh("sy", (t) => (cu[t] >= 0 && moi[t]?.[1] > 0 ? moi[t][1] / 9 : null));
  bp.ngoai = manh("sx", (t) => (cu[t] < 0 ? -cu[t] / 8 : moi[t] ? Math.min(-moi[t][0], 8) / 8 : null));
  // Mọi mảnh của quả cầu nghiêng theo bộ phận "cau".
  for (const p of Object.values(bp)) p.up = "cau";
  return bp;
};
const vong = (r) => `M${X} ${so(Y - r)}A${r} ${r} 0 0 1 ${X} ${so(Y + r)}A${r} ${r} 0 0 1 ${X} ${so(Y - r)}Z`;
const NUA = `M${X} ${so(Y - 8)}A8 8 0 0 1 ${X} ${so(Y + 8)}`;
const trang = (p, m) => `<path data-part="${p}" fill="${m}" d="${NUA}${m === "#fff" ? `H${X - 0.6}` : "H-80"}V${so(Y - 8)}Z"/>`;
const kinh = (c, ten = "", d = vong(8)) => KT.map((_, i) => `<mask id="IDk${i}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">${trang(ten + "pd" + i, "#fff")}${trang(ten + "qa" + i, "#fff")}<path data-part="${ten}g${i}" fill="#fff" d="M${X - 0.15} ${so(Y - 8)}H${X + 0.15}V${so(Y + 8)}H${X - 0.15}Z"/>${trang(ten + "qd" + i, "#000")}${trang(ten + "pa" + i, "#000")}${i > 1 && !ten ? `<path data-part="cat${i}" fill="#000" d="M${X - 25} ${Y}H${X + 25}V${Y + 40}H${X - 25}Z"/>` : ""}</mask><g data-lop="" mask="url(#IDk${i})">${mang(ten + "h" + i, d, c, AN)}</g>` + (i > 1 && !ten ? mang("mut" + i, `M${X} ${Y - 1}a1 1 0 1 0 0 2a1 1 0 1 0 0-2`, c, AN) : "")).join("");
const DAU = "M6.7347 15C8.2075 15 9.4013 13.8067 9.4013 12.3333 9.4013 10.86 8.2075 9.6667 6.7347 9.6667 5.2619 9.6667 4.068 10.86 4.068 12.3333 4.068 13.8067 5.262 15 6.7347 15Z", VAI = "M1.6667 22C2.3667 19.8707 4.3707 18.3333 6.7347 18.3333 9.0987 18.3333 11.1027 19.8707 11.8027 22";
const DAUT = "M6.7347 16C8.3916 16 9.7347 14.6575 9.7347 13 9.7347 11.3425 8.3916 10 6.7347 10 5.0778 10 3.7347 11.3425 3.7347 13 3.7347 14.6575 5.0779 16 6.7347 16Z", VAIT = "M.7167 21.6877C1.5476 19.1603 3.926 17.3333 6.7347 17.3333 9.5434 17.3333 11.9218 19.1603 12.7527 21.6877 12.8528 21.9924 12.8008 22.3265 12.6127 22.5864 12.4246 22.8461 12.1234 23 11.8027 23H1.6667C1.346 23 1.0447 22.8461.8566 22.5864.6686 22.3265.6165 21.9924.7167 21.6877Z";
const VO = "M15.3333 15.6667C19.1987 15.6667 22.3333 12.532 22.3333 8.6667 22.3333 4.8013 19.1987 1.6667 15.3333 1.6667 12.4079 1.6667 9.9279 3.4729 8.8849 6.0243", BD = "M15.3333 15.6667C16.9328 15.6667 18.2293 12.532 18.2293 8.6667 18.2293 4.8013 16.9328 1.6667 15.3333 1.6667 13.7339 1.6667 12.4373 4.8013 12.4373 8.6667 12.4373 12.532 13.7339 15.6667 15.3333 15.6667Z", XD = "M22.3133 9H12.4413";
const NEN = "M15.3333 15.6667C19.1987 15.6667 22.3333 12.532 22.3333 8.6667 22.3333 4.8013 19.1987 1.6667 15.3333 1.6667 12.056 1.6667 9.304 3.7508 8.5426 6.7922 10.7853 7.5468 12.4013 9.836 12.4013 12.3333 12.4013 13.196 12.6389 13.9444 13.5 14.6667 14.5227 15.252 14.0707 15.6667 15.3333 15.6667Z";
const NEND = "M7.3573 8.0384C9.8247 8.3447 11.7347 10.4486 11.7347 13 11.7347 13.8895 11.5025 14.7247 11.0955 15.4481 12.3243 16.2172 13.7769 16.6617 15.3333 16.6617 19.7517 16.6617 23.3333 13.0793 23.3333 8.6617 23.3333 4.2441 19.7517.6617 15.3333.6617 11.1248.6617 7.6753 3.912 7.3573 8.0384Z";
const XDD = "M10.7353 10C9.9406 8.9419 8.736 8.2096 7.3573 8.0384 7.3582 8.0256 7.3593 8.0128 7.3603 8H23.3064C23.3243 8.2182 23.3333 8.4389 23.3333 8.6617 23.3333 9.1177 23.2952 9.5648 23.2219 10H10.7353Z";
const MOM = "M11.419 11.2476 11.9999 10.6667 11.3333 9.3333 10.5243 9.7379C10.9055 10.1803 11.2105 10.6903 11.419 11.2476Z";
const BDD = "M15.3333.6667C14.5985.6667 13.9604 1.0241 13.4629 1.4788 12.9603 1.9385 12.5265 2.5617 12.1724 3.27 11.4627 4.6894 11 6.5949 11 8.6667 11 9.344 11.0495 10.0035 11.1408 10.6341 11.5197 11.3384 11.7347 12.144 11.7347 13 11.7347 13.0128 11.7346 13.0256 11.7345 13.0384 11.8665 13.4021 12.0132 13.7449 12.1724 14.0633 12.5265 14.7716 12.9603 15.3949 13.4629 15.8545 13.9604 16.3092 14.5985 16.6667 15.3333 16.6667 16.0681 16.6667 16.7064 16.3092 17.2037 15.8545 17.7064 15.3949 18.1401 14.7716 18.4943 14.0633 19.204 12.6439 19.6667 10.7384 19.6667 8.6667 19.6667 6.5949 19.204 4.6894 18.4943 3.27 18.1401 2.5617 17.7064 1.9385 17.2037 1.4788 16.7064 1.0241 16.0681.6667 15.3333.6667ZM13 8.6667C13 6.8731 13.4043 5.2786 13.9613 4.1644 14.2405 3.6058 14.5403 3.2038 14.8125 2.9549 15.0901 2.7011 15.2684 2.6667 15.3333 2.6667 15.3983 2.6667 15.5767 2.7011 15.8541 2.9549 16.1264 3.2038 16.4261 3.6058 16.7053 4.1644 17.2624 5.2786 17.6667 6.8731 17.6667 8.6667 17.6667 10.4602 17.2624 12.0547 16.7053 13.169 16.4261 13.7276 16.1264 14.1296 15.8541 14.3784 15.5767 14.6323 15.3983 14.6667 15.3333 14.6667 15.2684 14.6667 15.0901 14.6323 14.8125 14.3784 14.5403 14.1296 14.2405 13.7276 13.9613 13.169 13.4043 12.0547 13 10.4602 13 8.6667Z";
// Vành hở quanh đầu đi theo đầu: kinh tuyến khuất sau đầu người chứ không đè lên.
const lo = (y, r) => `<path data-part="dau" fill="#000" d="M6.7347 ${so(y - r)}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z"/>`;
const luoi = (c) => net("yen", BD, c) + kinh(c) + net("vo", VO, c) + net("vo", XD, c);
const DUR = 960, doc = (m) => { const T = track("tx", m, DUR); return (t) => tai(T, t); };
const TX = "150O -.3, 210L -.3, 440O -1.2, 600L -1.2, 800G .15, 900G 0", TY = "150O .5, 210L .5, 440O -1.6, 600L -1.6, 800G .2, 900G 0", [tx, ty] = [doc(TX), doc(TY)];
const CHE = `<path data-part="che" ${AN} fill="#000" d="M${X} ${Y}V${Y + 9}H${X - 10}V${Y}Z"/><path data-part="lan" ${AN} fill="#000" d="M${X - 2} ${Y}V${so(Y + 8.6)}H${X}A8 8.6 0 0 0 ${X + 8} ${Y}Z"/><path data-part="day" ${AN} fill="#fff" d="M${X - 12} ${Y}H${X + 12}V${Y + 9}H${X - 12}Z"/><path data-part="ngoai" ${AN} fill="#000" d="M${X - 8} ${Y}A8 8.6 0 0 0 ${X} ${so(Y + 8.6)}H${X - 600}V${Y}Z"/>`;
export const ve = {
  outline: luoi(2) + net("vai", VAI) + net("dau", DAU),
  "outline-duo": khoet(CHE + lo(12.3333, 4.65), mang("vo", NEN, 2, 'opacity=".3"')) + luoi(1) + net("vai", VAI) + net("dau", DAU),
  fill: luoi(2) + mang("vai", VAIT) + mang("dau", DAUT),
  "fill-duo": khoet(lo(13, 4.3), mang("vo", NEND, 2, 'opacity=".4"') + mang("yen", BDD) + mang("yen", MOM) + kinh(1, "f", NEND) + mang("vo", XDD)) + mang("vai", VAIT) + mang("dau", DAUT),
};
export default {
  y: "Quả địa cầu bị kéo ngược một chút rồi quay vụt đi, kinh tuyến trôi từ mép này sang mép kia, người đang cúi rướn cổ ngước nhìn theo, cầu dừng thì đầu hạ về",
  spec: spec(DUR, {
    ...quayCau(DUR, "160O -.14, 580S 2.1, 780G 1.97, 900G 2", (t) => [6.7347 + tx(t), 12.5 + ty(t)]),
    cau: { o: `${X} ${Y}`, r: "160O -4, 480S 7, 780G -1, 900G 0", s: "160O .95, 480S .97, 780G .995, 900G 1" },
    dau: { o: "6.7347 12.3333", tx: TX, ty: TY },
    vai: { o: "6.7347 22.5", sy: "150O .93, 210L .93, 440O 1.1, 600L 1.1, 800G .985, 900G 1", r: "210L 0, 440O -4, 600L -4, 800G 0" },
  }, { tron: true }),
  ve,
};
