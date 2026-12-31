import { spec, track, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
// ---- Quả đất dùng chung cho earth-* có dấu ở góc dưới phải (earth-check, -lock, -pin, -search, -shield nhập từ đây). ----
// Vỏ đứng yên, lục địa trôi ngang trong vỏ (cắt theo vỏ): trôi 24 đơn vị là trọn một vòng, khớp lại đúng hình nghỉ. Lục địa dài thêm ra ngoài vỏ
// (bờ tây phía trên, bờ đông phía dưới) nên trôi về phía nào cũng còn bờ. Nét bờ và vành vẽ bằng d, dừng cách dấu đúng như hình gốc bằng đầu nét tròn.
// Cách dùng (xem cuối file và earth-check.mjs):
//   const DAT = quayDat(DUR, { q: "mốc quãng trôi", tx, ty: "mốc vỏ nhích", vung: vungDau([đường giữa nét dấu], "tâm", (t) => dáng dấu), vanh: [góc đầu, góc cuối] });
//   spec: { ...DAT.bp, <dấu> }, ve: veDat(DAT, { nghi: { ...hình gốc từng style, bỏ dấu }, ho: khoảng hở theo dấu }) rồi cộng dấu vào từng style.
export const VONG = 24;
const BO_TAY = "M1.2 -1C1.6 2.5 2.6 5.4 3.4556 7.6609C4.0272 9.1596 5.2937 11.5844 7.3289 12.9109C7.8968 13.2237 9.2005 14.2415 9.1099 15.8525C8.9856 18.0583 9.9892 17.9825 11.0541 18.7752C11.8524 19.3692 11.6603 20.7593 11.6603 21.6201L11.6603 23";
const BO_DONG = "M7.6721 13.1299C9.2107 12.8055 11.1149 12.1963 13.3221 14.3567C15.6887 16.6731 16.5867 12.7715 19.0803 13.5764C21.6 14.4 21.8 16.4 20.4 18.6C19.2 20.4 18 21.4 17.6 23.5";
const BO_BAC = "M20.6 -1C20.2 2.2 18.6 4.03 17.3344 3.9743L15.3191 3.8792C13.9931 3.8167 12.9807 5.0481 13.2983 6.3369L13.6609 7.8083C13.7401 8.1297 13.6115 8.4665 13.3381 8.6532C13.1173 8.804 12.8355 8.8335 12.5883 8.7316L11.3521 8.2221C10.3856 7.8237 9.2821 7.9497 8.4303 8.5559C7.6759 9.0925 7.2071 9.9437 7.1567 10.8681L7.062 12.6043";
// Mảng Bắc Mỹ, Nam Mỹ (mép chạy giữa nét bờ), và cả lục địa của Fill Duo (không nét nên mép nằm ngoài nét bờ).
const BAC = `${BO_BAC}L7.3289 12.9109C5.2937 11.5844 4.0272 9.1596 3.4556 7.6609C2.6 5.4 1.6 2.5 1.2 -1Z`;
const NAM = "M7.6721 13.1299C9.2107 12.8055 11.1149 12.1963 13.3221 14.3567C15.6887 16.6731 16.5867 12.7715 19.0803 13.5764C21.6 14.4 21.8 16.4 20.4 18.6C19.2 20.4 18 21.4 17.6 23.5H11.6603V21.6201C11.6603 20.7593 11.8524 19.3692 11.0541 18.7752C9.9892 17.9825 8.9856 18.0583 9.1099 15.8525C9.2 14.2415 7.8968 13.2237 7.6721 13.1299Z";
const DATT = (day) => `M17.2733 4.9907C17.5453 5.0347 17.8253 4.9587 18.0427 4.7893L19.0308 3.9849C20.4 2.87 21.3 1.4 21.6 -1H0.3C0.7 2.6 1.6 5.4 2.3758 7.4029C2.4769 7.8518 2.6445 8.3181 2.8867 8.8013C3.796 10.8467 4.9694 12.444 6.4187 13.5027C6.4928 13.5553 6.5691 13.6064 6.6455 13.6577C6.8064 13.7657 6.9682 13.8743 7.1134 13.9987C7.5054 14.292 7.8454 14.6133 8.0174 15.0907C8.1427 15.44 8.128 15.7173 8.108 16.068C8.0714 16.7535 8.1348 17.3956 8.4974 17.9973C8.8236 18.5392 9.2995 18.8931 9.8494 19.1827${day}C18.9 22.4 20 21 21.2 19.1C22.8 16.6 22.4 14.2 20.1031 13.9933C19.6413 13.4565 19.1163 13.133 18.52 13.02C17.5496 12.8364 16.7276 13.3104 15.9627 13.844C15.408 14.2293 15.048 14.468 14.684 14.3947C14.4747 14.356 14.376 14.2587 14.044 13.86C13.6207 13.3528 13.1624 12.893 12.588 12.556C11.4134 11.868 9.9547 11.692 8.2427 12.0293C8.0734 11.5507 7.9467 10.8547 8.272 10.1947C8.3427 10.052 8.7294 9.328 9.4334 9.1333C9.9907 8.9787 10.5311 9.2429 11.0991 9.5215C11.7351 9.8335 12.6042 10.2599 13.444 9.7267C14.3853 9.1267 14.2827 8.0013 14.2 7.096C14.14 6.4427 14.072 5.7013 14.3653 5.336C14.7267 4.884 15.788 4.7573 17.2733 4.9907Z`;
const DAY = "C10.1507 19.3413 10.2894 19.42 10.4174 19.6133C10.7894 20.1707 10.6027 21.0267 10.5054 21.368L9.8 24.5H18.6", MUI = "C10.7 19.7 11.8 20.4 13.4 20.5L18.6 21";
const so = (n) => +n.toFixed(4), DO = Math.PI / 180, R = 9.6667;
/** Các điểm cách đều khoảng buoc trên đường vẽ (M, L, H, V, C viết hoa, một nét). */
export const diem = (d, buoc = 0.4) => {
  let x = 0, y = 0; const tho = [];
  for (const [, c, n] of d.matchAll(/([MLHVC])([^MLHVCZ]*)/g)) {
    const v = n.match(/-?[\d.]+/g).map(Number), q = c === "H" ? [v[0], y] : c === "V" ? [x, v[0]] : v;
    for (let i = 0; i < q.length; i += c === "C" ? 6 : 2) {
      const [a, b, e, f, X, Y] = c === "C" ? q.slice(i) : [x, y, q[i], q[i + 1], q[i], q[i + 1]], B = (k, p0, p1, p2, p3) => (1 - k) ** 3 * p0 + 3 * (1 - k) ** 2 * k * p1 + 3 * (1 - k) * k * k * p2 + k ** 3 * p3;
      if (c === "M") tho.push([X, Y]); else for (let j = 1; j <= 40; j++) tho.push([B(j / 40, x, a, e, X), B(j / 40, y, b, f, Y)]);
      x = X; y = Y;
    }
  }
  const ra = [tho[0]]; for (const p of tho) if (Math.hypot(p[0] - ra.at(-1)[0], p[1] - ra.at(-1)[1]) >= buoc) ra.push(p);
  return [...ra, tho.at(-1)];
};
/** Khoảng cách từ điểm tới đường giữa nét dấu lúc t. net_: các nét (chuỗi vẽ), o: "x y" tâm xoay và co, dang(t): { tx, ty, r, s } của dấu. */
export const vungDau = (net_, o, dang = () => ({})) => {
  const N = net_.map((d) => diem(d, 0.6)), [ox, oy] = o.split(" ").map(Number);
  return (t) => {
    const { tx = 0, ty = 0, r = 0, s = 1 } = dang(t), c = Math.cos(-r * DO), n = Math.sin(-r * DO);
    return (X, Y) => {
      const a = X - tx - ox, b = Y - ty - oy, x = (a * c - b * n) / s + ox, y = (a * n + b * c) / s + oy; let m = 1e9;
      for (const D of N) for (let i = 1; i < D.length; i++) { const [p, q] = D[i - 1], u = D[i][0] - p, v = D[i][1] - q, k = Math.max(0, Math.min(1, ((x - p) * u + (y - q) * v) / (u * u + v * v || 1))); m = Math.min(m, Math.hypot(x - p - u * k, y - q - v * k)); }
      return m * s;
    };
  };
};
/** Các bộ phận của quả đất. q: quãng lục địa trôi (phải là dương); tx, ty: vỏ nhích; vung: vungDau(...); khe: nét cầu dừng cách đường giữa nét dấu bấy nhiêu;
 * vanh: [đầu, cuối] góc độ xa nhất của hai đầu vành (0 là bên phải, 90 là đáy). nam: false khi hình gốc không tô Nam Mỹ và cắt bờ tây trước khi tới đáy (mũi đất dừng trên đáy). */
export const quayDat = (dur, { q, tx = "0L 0", ty = "0L 0", vung, khe = 4, vanh, nam = true }) => {
  const Q = track("tx", q, dur), X = track("tx", tx, dur), Y = track("ty", ty, dur), n = Math.round(dur * 0.06), bp = {}, ve = [];
  const cao = Math.max(...Q.map((m) => m[1])), thap = Math.min(...Q.map((m) => m[1])), lap = [0, ...(cao > 4.8 ? [-1] : []), ...(thap < -4.8 ? [1] : [])];
  const op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`, moc = [1, dur - 3, dur - 2], them = [...Q, ...X, ...Y].map((m) => m[0]);
  bp.nghi = { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` };
  bp.cau = { o: "12 12", tx, ty }; bp.bien = { ...bp.cau, op };
  // Nét chỉ dài tới ngay trước vùng của dấu, và từ trong cầu đi ra thì dừng ngay dưới vành; rút trước, mọc sau từ từ (tối đa ,35 đơn vị mỗi ms).
  const nVung = Array.from({ length: dur + 1 }, (_, t) => vung(t));
  const cat = (ten, D, doi) => {
    const dai = [0]; for (let i = 1; i < D.length; i++) dai.push(dai[i - 1] + Math.hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1]));
    const toi = nVung.map((v, t) => { const [dx, dy] = doi(t), x0 = 12 + tai(X, t), y0 = 12 + tai(Y, t); let truoc = 1e9, vao = false; for (let i = 0; i < D.length; i++) { const x = D[i][0] + dx, y = D[i][1] + dy, h = Math.hypot(x - x0, y - y0); vao ||= h < 9.5; const b = h > 13 ? 9 : Math.min(v(x, y) - khe, vao ? 9.65 - h : 9); if (b < 0) return i ? dai[i - 1] + ((dai[i] - dai[i - 1]) * truoc) / (truoc - b) : 0; truoc = b; } return dai.at(-1); });
    for (let t = 1; t <= dur; t++) toi[t] = Math.min(toi[t], toi[t - 1] + 0.35);
    for (let t = dur - 1; t >= 0; t--) toi[t] = Math.min(toi[t], toi[t + 1] + 0.35);
    const L = dai.at(-1), f = (t) => toi[Math.min(dur, Math.round(t))];
    bp[ten] = { ...khung(dur, "12 12", undefined, (t) => { const [a, b] = doi(t); return { tx: a, ty: b, d: (1 - f(t) / L) / 1.01 }; }, [...moc, ...them]), op };
    delete bp[ten].up;
    return "M" + D.map((p) => p.map((v) => +v.toFixed(3)).join(" ")).join("L");
  };
  const V = (a, b) => Array.from({ length: 61 }, (_, i) => { const g = (a + ((b - a) * i) / 60) * DO; return [12 + R * Math.cos(g), 12 + R * Math.sin(g)]; }), than = (t) => [tai(X, t), tai(Y, t)];
  const vien = [["vt", cat("vt", V(225, 360 + vanh[0]), than)], ["vd", cat("vd", V(225, vanh[1]), than)]];
  // Bờ bắc vẽ từ cả hai đầu: dấu chen vào giữa thì hai phía vẫn còn.
  const bac = diem(BO_BAC), BO = [["ta", diem(BO_TAY)], ["do", diem(BO_DONG)], ["ba", bac], ["bn", [...bac].reverse()]];
  // Bản sao nào nằm hẳn ngoài quả đất thì ẩn: nó chờ cách icon tới 24 đơn vị, ngoài cả vùng mặt nạ, trình duyệt để lọt một vệt mảnh sang icon bên cạnh.
  const hien = (k) => {
    const co = (t) => t > 0 && t < dur - 2 && BO.some(([, D]) => D.some(([x, y]) => Math.hypot(x - 12 + tai(Q, t) + VONG * k, y - 12) < 13)), m = ["0L 0"];
    for (let t = 1, a = false; t < dur; t++) { const b = co(t); if (b !== a) m.push(...(t > 1 ? [`${t - 1}L ${a ? 1 : 0}`] : []), `${t}L ${b ? 1 : 0}`); a = b; }
    return m.join(", ");
  };
  for (const k of lap) {
    const i = k + 1, doi = (t) => [tai(Q, t) + tai(X, t) + VONG * k, tai(Y, t)], opLap = hien(k);
    ve.push(...BO.map(([p, D]) => { const x = [p + i, cat(p + i, D, doi)]; bp[p + i].op = opLap; return x; }));
    bp["dat" + i] = { ...khung(dur, "12 12", undefined, (t) => { const [a, b] = doi(t); return { tx: a, ty: b }; }, [...moc, ...them]), op: opLap }; delete bp["dat" + i].up;
  }
  return { bp, vien, bo: ve, dat: lap.map((k) => "dat" + (k + 1)), nam };
};
const TRON = (r) => `M12 ${12 - r}a${r} ${r} 0 0 1 0 ${2 * r}a${r} ${r} 0 0 1 0-${2 * r}Z`;
/** Bốn style của quả đất, chưa có dấu. nghi: { net, duo, fill, "fill-duo": [biển, đất] } là hình gốc đã bỏ dấu; ho: khoảng hở (mặt nạ) đi theo dấu.
 * net: chuỗi các nét vỏ và bờ; duo: các mảng nhạt của outline-duo; fill: mảng đặc; hoNhat: khoảng hở riêng của mảng nhạt outline-duo (rộng hơn một chút cho mảng không lòi quá đầu nét bờ); ha: bản Fill nằm thấp hơn bao nhiêu. */
export const veDat = ({ vien, bo, dat, nam }, { nghi, ho, hoNhat = ho, ha = 0 }) => {
  const ngoai = (r) => den("cau", `M-54-54H78V78H-54Z${TRON(r)}`, 'fill-rule="evenodd"'), dong = (f) => f.map(([p, d]) => net(p, d, 1, AN)).join(""), nhom = (k) => `<g data-part="nghi">${k.replaceAll('data-part="x" ', "")}</g>`;
  const yen = nhom(nghi.net.map((d) => net("x", d)).join("")), nets = (id) => khoet(ngoai(10.6), dong(bo), id) + dong(vien), manh = (d, c) => dat.map((p) => mang(p, d, c, AN)).join("");
  return {
    outline: yen + nets("b"),
    "outline-duo": mo(0.3, nhom(nghi.duo.map((d) => mang("x", d, 2)).join("")), khoet(ngoai(R) + hoNhat, manh(BAC, 2) + (nam ? manh(NAM, 2) : ""), "m")) + yen + nets("b"),
    fill: mang("nghi", nghi.fill, 1, 'fill-rule="evenodd"') + `<g data-lop="" transform="translate(0 ${ha})">${khoet(ngoai(R) + ho, manh(BAC, 1), "m") + nets("b")}</g>`,
    "fill-duo": mo(0.4, mang("nghi", nghi["fill-duo"][0], 2), khoet(ho, mang("bien", TRON(10.6667), 2, AN), "n")) + mang("nghi", nghi["fill-duo"][1]) + khoet(ngoai(10.6667) + ho, manh(DATT(nam ? DAY : MUI), 1), "m"),
  };
};
export const BAC_NGHI = "M9.1395 2.7306C6.0783 3.4891 4.0714 6.2974 3.4506 7.6067C3.8005 8.95 5.1505 11.9479 7.7511 13.194C6.5998 11.6025 6.9159 9.6655 8.3607 8.5549C10.2823 7.0777 12.1942 9.52 13.0675 8.8258C13.4197 8.5007 13.0337 6.3877 13.3046 5.1348C13.5416 4.5027 14.6997 3.3875 17.4359 3.9835C16.1829 2.8999 12.9659 1.7824 9.1395 2.7306Z";
export const BAC_NET = "M17.3344 3.9743L15.3191 3.8792C13.9931 3.8167 12.9807 5.0481 13.2983 6.3369L13.6609 7.8083C13.7401 8.1297 13.6115 8.4665 13.3381 8.6532C13.1173 8.804 12.8355 8.8335 12.5883 8.7316L11.3521 8.2221C10.3856 7.8237 9.2821 7.9497 8.4303 8.5559C7.6759 9.0925 7.2071 9.9437 7.1567 10.8681L7.062 12.6043";

// ---- earth-alert ----
const NGHI = {
  net: [BAC_NET, "M3.4556 7.6609C4.0272 9.1596 5.2937 11.5844 7.3288 12.9109C7.8967 13.2237 9.2004 14.2415 9.1097 15.8525C9.0708 16.5428 9.1424 17.0096 9.2917 17.3496", "M7.6721 13.1299C8.8664 12.878 10.2812 12.4545 11.8869 13.2884", "M8.3963 20.9725C4.8424 19.5439 2.3333 16.0649 2.3333 12C2.3333 6.6612 6.6612 2.3333 12 2.3333C16.7905 2.3333 20.7672 5.818 21.5333 10.3908"],
  duo: [BAC_NGHI],
  fill: "M3.5338 10.8047C3.4025 11.4045 3.3333 12.0275 3.3333 12.6667C3.3333 16.3095 5.5812 19.4297 8.7693 20.7115C9.2817 20.9175 9.5301 21.4999 9.3241 22.0123C9.1181 22.5247 8.5357 22.7731 8.0233 22.5671C4.1035 20.9913 1.3333 17.1537 1.3333 12.6667C1.3333 6.7756 6.109 2 12 2C17.2871 2 21.674 5.8456 22.5196 10.8923C22.6108 11.437 22.2433 11.9525 21.6985 12.0438C21.1539 12.135 20.6384 11.7675 20.5471 11.2228C20.1623 8.9261 18.8735 6.9355 17.0591 5.6291L15.272 5.5448C14.614 5.5138 14.1117 6.1248 14.2693 6.7643L14.6319 8.2356C14.8109 8.9622 14.5201 9.7235 13.9021 10.1456C13.4032 10.4865 12.766 10.5531 12.2073 10.3228L10.9711 9.8133C10.3223 9.5459 9.5817 9.6305 9.01 10.0373C8.5037 10.3975 8.1891 10.9688 8.1552 11.5892L8.0958 12.6795C9.195 12.4437 10.7084 12.2162 12.3479 13.0675C12.8381 13.322 13.0291 13.9257 12.7746 14.4159C12.5201 14.906 11.9164 15.0969 11.4262 14.8425C10.7873 14.5107 10.2017 14.4323 9.6066 14.4713C9.9297 15.0399 10.1549 15.7465 10.1082 16.5755C10.0739 17.1848 10.1462 17.4749 10.2074 17.6141C10.4295 18.1197 10.1997 18.7097 9.694 18.9319C9.1884 19.154 8.5984 18.9241 8.3763 18.4184C8.1387 17.8777 8.0679 17.2343 8.1114 16.4629C8.1398 15.9587 7.9557 15.5332 7.6775 15.1761C7.4265 14.854 7.1204 14.6355 6.7829 14.4155C5.3499 13.4813 4.2807 12.0954 3.5338 10.8047Z",
  "fill-duo": ["M12 1.3333C6.1089 1.3333 1.3333 6.1089 1.3333 12C1.3333 17.204 5.0599 21.5375 9.99 22.4776C9.9797 22.4593 9.9694 22.4411 9.9593 22.4227C9.1978 21.0385 9.2498 19.3497 10.0947 18.0151L14.0057 11.8402C14.8021 10.5834 16.1763 9.8251 17.6667 9.8251C19.1572 9.8251 20.5309 10.5832 21.3273 11.8397L22.5265 13.7332C22.6188 13.1691 22.6667 12.5901 22.6667 12C22.6667 6.1089 17.8911 1.3333 12 1.3333Z",
    "M17.2733 4.9907C17.5453 5.0347 17.8253 4.9587 18.0427 4.7893L19.0308 3.9849C17.1521 2.335 14.6908 1.3333 12.0001 1.3333C7.7638 1.3333 4.0961 3.8161 2.3758 7.4029C2.4769 7.8518 2.6445 8.3181 2.8867 8.8013C3.796 10.8467 4.9694 12.444 6.4187 13.5027C6.4928 13.5553 6.5691 13.6064 6.6455 13.6577C6.8064 13.7657 6.9682 13.8743 7.1134 13.9987C7.5054 14.292 7.8454 14.6133 8.0174 15.0907C8.1427 15.44 8.128 15.7173 8.108 16.068C8.0714 16.7535 8.1348 17.3956 8.4974 17.9973C8.7764 18.4609 9.1652 18.7869 9.616 19.0528C9.7275 18.692 9.8872 18.3429 10.0947 18.0151L13.2495 13.0341C13.0452 12.8572 12.8266 12.696 12.588 12.556C11.4134 11.868 9.9547 11.692 8.2427 12.0293C8.0734 11.5507 7.9467 10.8547 8.272 10.1947C8.3427 10.052 8.7294 9.328 9.4334 9.1333C9.9907 8.9787 10.5311 9.2429 11.0991 9.5215C11.7351 9.8335 12.6042 10.2599 13.444 9.7267C14.3853 9.1267 14.2827 8.0013 14.2 7.096C14.14 6.4427 14.072 5.7013 14.3653 5.336C14.7267 4.884 15.788 4.7573 17.2733 4.9907Z"],
};
const TAM = "M21 21.6667H21.5773C22.6281 21.6667 23.266 20.5077 22.7037 19.6199L18.7931 13.4452C18.2696 12.6187 17.0637 12.6187 16.5403 13.4452L12.6296 19.6199C12.0673 20.5076 12.7052 21.6667 13.756 21.6667H14.3333", THAN = "M17.6667 17V19.6667", CHAM = "M17.6667 23.3333a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M23.5488 19.0849L19.638 12.9104C19.2076 12.2313 18.4707 11.8251 17.6667 11.8251C16.8627 11.8251 16.1256 12.2313 15.6953 12.9104L11.7845 19.0849C11.3295 19.8037 11.3015 20.7132 11.7116 21.4587C12.1217 22.2041 12.9049 22.6669 13.7559 22.6669H21.5775C22.4284 22.6669 23.2116 22.204 23.6217 21.4587C24.0319 20.7133 24.0039 19.8037 23.5488 19.0849Z", THANT = "M17.6667 15.0003V17.3336", CHAMT = "M17.6667 21.3336a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const DUR = 900, CHAN = 4.9333, TAMO = "17.6667 22.6667";
/** Quả đất và biển cùng chạy (bản trong khung và bản tự do dùng chung). nghieng, nhac, lui: góc, độ nhấc, dời ngang của biển (biển đứng trên cạnh đáy nên lắc là đổi chân,
 * CHAN là nửa bề rộng chân); q: lục địa xô ngang; tx, ty: cả quả đất nảy. */
export const dongDat = (dur, { nghieng, nhac, lui, q, tx, ty, moc = [] }) => {
  const N = track("r", nghieng, dur), C = track("ty", nhac, dur), L = track("tx", lui, dur), RX = track("tx", tx, dur), RY = track("ty", ty, dur);
  const dang = (t) => { const r = tai(N, t); return { r, tx: tai(L, t), ty: tai(C, t) - CHAN * Math.abs(Math.sin(r * DO)) }; }, VUNG = vungDau([TAM, "M14 21.6667H21.3333"], TAMO, dang);
  // Bờ tây (kết thúc lơ lửng như hình gốc) co lại khi trôi sát vành để không dính thành khối.
  const vung = (t) => { const v = VUNG(t), x0 = 12 + tai(RX, t), y0 = 12 + tai(RY, t); return (x, y) => { const h = Math.hypot(x - x0, y - y0); return Math.min(v(x, y), y > 13 && h < 9 ? 11.3 - h : 99); }; };
  const DAT = quayDat(dur, { q, tx, ty, vung, vanh: [-9.58, 111.88], nam: false }), dau = khung(dur, TAMO, undefined, dang, moc);
  return { DAT, bp: { ...DAT.bp, dau } };
};
const { DAT, bp } = dongDat(DUR, {
  nghieng: "150O -5, 215L -5, 320F 0, 430O 11.5, 580S -5.2, 710S 2.2, 830S 0", nhac: "150O -.6667, 215L -.6667, 320F 0",
  // Biển sát mép phải: lúc động giữ lùi vào ,16.
  lui: "150G -.16, 320G -.3333, 430O -.6667, 580G -.2667, 830G -.16, 897L -.16, 899L 0", moc: [897, 899],
  q: "320L 0, 425O -2.8, 585S 1.4, 725S -.6, 850S 0", tx: "320L 0, 400O -1.05, 520S .5, 640S -.2, 760S 0", ty: "320L 0, 400O -.6, 520S .3, 640S 0",
});
const HO = den("dau", TAMT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"');
const lac = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c), dac = (c) => khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t");
const cau = veDat(DAT, { nghi: NGHI, ho: HO, ha: 0.6667 });
export default {
  y: "Biển tam giác nhấc nghiêng lên, dấu than gõ mạnh xuống, quả đất giật nảy, lục địa xô dạt sang trái rồi lắc qua lại nhỏ dần như động đất, biển lắc từ chân này sang chân kia",
  spec: spec(DUR, {
    ...bp,
    than2: { o: "17.6667 22.8", up: "dau", ty: "150O -1.4667, 215L -1.4667, 320F 0", s: "150O .84, 215L .84, 320F 1.07, 400L 1.07, 560G 1" },
  }, { tron: true }),
  ve: {
    outline: cau.outline + lac(2),
    "outline-duo": cau["outline-duo"] + lac(1),
    fill: cau.fill + `<g data-lop="" transform="translate(0 .6667)">${dac(2)}</g>`,
    "fill-duo": cau["fill-duo"] + dac(1),
  },
};
