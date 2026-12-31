import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { rai, nguoc, dangCua, veTim, boKhoa, hoKhoa, veKhoa, DAU_KHOA, CANG } from "./heart-2-lock.mjs";
// ---- Dùng chung cho star-* có dấu ở góc dưới phải (star-lock, -minus, -plus, -user): ngôi sao xoay, dời, co giãn quanh tâm; hai đầu nét viền dài ngắn theo dấu ở từng khung hình nên khe quanh dấu luôn bằng hình gốc.
//   const bp = saoTheo(DUR, { sao: { r, tx, ty, s... }, bp: { <bộ phận của dấu> }, dau: [["bộ phận", "đường vẽ"]...], nghi: [đầu nét phía trên, đầu nét phía dưới lúc nghỉ], khe });
//   spec: spec(DUR, bp, { tron: true }), ve: veSao({ yen: "nét viền gốc (hở)", ho: (style) => khoảng hở quanh dấu trong mặt nạ }, (màu, style) => dấu).
// khe: 4 khi dấu là nét 2, 3 khi dấu là mảng tô (đo từ đường giữa nét viền). Đường vẽ của dấu chỉ dùng M L H V C.
// Sao đều năm cánh: xoay xong đúng bội số của 72 độ là trùng hình cũ, cứ để r dừng ở 72 hay 144, không cần về 0. Xoay theo chiều dương tới 144 độ thì hai nửa viền vẫn đúng; muốn xoay ngược chiều nhiều hơn 45 độ (tới 144) thì đưa hinh: SAO_NGUOC vào cả saoTheo lẫn veSao.
// Tên bộ phận: sao là "tim" (dùng chung bộ máy veTim), dấu muốn đi liền với sao thì up: "tim".
/** Hình ngôi sao, tâm 12 12.497, đỉnh cách tâm 10.164. phai, trai: hai vòng viền cùng đi từ giữa cạnh ngoài của chân trái, một theo chiều kim đồng hồ, một ngược lại, đều gần trọn vòng. */
const DINH = [[7.1667, 14.068], [2.3333, 9.356], [9.0133, 8.3853], [12, 2.3333], [14.9867, 8.3853], [21.6667, 9.356], [16.8333, 14.068], [17.9747, 20.72], [12, 17.58], [6.0253, 20.72]], noi = (P) => P.map((p) => "L" + p.join(" ")).join("");
export const SAO = {
  tam: "12 12.497", phai: "M6.596 17.394" + noi(DINH), trai: "M6.596 17.394" + noi([...DINH].reverse()), nen: "M" + DINH.map((p) => p.join(" ")).join("L") + "Z",
  khoi: "M17.9752 21.72C17.8164 21.72 17.6561 21.6823 17.5104 21.6055L12 18.7096L6.4896 21.6055C6.1524 21.7819 5.7434 21.752 5.4362 21.5293C5.1289 21.3053 4.9753 20.9259 5.039 20.5508L6.0924 14.4167L1.6353 10.0723C1.3632 9.8067 1.2642 9.4088 1.3826 9.0469C1.4998 8.6849 1.8124 8.4213 2.19 8.3665L8.3488 7.4713L11.1026 1.8907C11.4412 1.2084 12.5584 1.2084 12.8969 1.8907L15.6508 7.4713L21.8096 8.3665C22.1872 8.4212 22.4997 8.6849 22.6169 9.0469C22.7355 9.4089 22.6364 9.8067 22.3643 10.0723L17.9072 14.4167L18.9605 20.5508C19.0244 20.9257 18.8707 21.3053 18.5633 21.5293C18.3888 21.6556 18.1823 21.72 17.9752 21.72Z",
};
/** Sao để xoay ngược chiều kim đồng hồ: hai vòng viền đi từ giữa cạnh phải của cánh trên, nên khi xoay ngược điểm chia vẫn ở xa dấu. */
export const SAO_NGUOC = { ...SAO, phai: "M13.4934 5.3593" + noi([...DINH.slice(4), ...DINH.slice(0, 4)]), trai: "M13.4934 5.3593" + noi([...DINH.slice(4), ...DINH.slice(0, 4)].reverse()) };
/** Bộ phận của sao và dấu, xem đầu file. nhanh: [đầu nét dài ra, ngắn lại] nhanh nhất bao nhiêu đơn vị mỗi ms (cánh sao quét qua dấu thì nét rụt sớm một chút thay vì mất phụt cả khúc). */
export const saoTheo = (dur, { sao, bp, dau, nghi, khe = 4, nhanh: [ra, rut] = [0.7, 0.35], hinh = SAO }) => {
  const T = { ...bp, tim: { o: SAO.tam, deu: 72, ...sao } }, dt = dangCua(T, "tim", dur), n = Math.round(dur * 0.06), LUC = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n);
  const D = dau.map(([p, d]) => { const P = rai(d, 0.2), f = dangCua(T, p, dur); return (t) => { if (!f.hien(t)) return []; const g = f(t), L = P.at(-1)[2] * (1 - f.d(t) * 1.01), c = 1 + (khe - 1) * f.co(t); return P.filter((q) => q[2] <= L + 1e-6).map((q) => [...g(q), c]); }; });
  const op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  const canh = (d, [x, y]) => {
    const P = rai(d), L = P.at(-1)[2], s0 = P.reduce((m, q) => (Math.hypot(q[0] - x, q[1] - y) < Math.hypot(m[0] - x, m[1] - y) ? q : m))[2];
    // Đầu nét dừng ở điểm đầu tiên cách dấu dưới khe.
    const toi = (t) => { const g = dt(t), Q = D.flatMap((f) => f(t)); let truoc = 9, s = 0; for (const p of P) { const [X, Y] = g(p); let m = 99; for (const q of Q) { const h = Math.hypot(q[0] - X, q[1] - Y) - q[2]; if (h < m) m = h; } if (m < 0) return p[2] - (p[2] - s) * (m / (m - truoc)); truoc = m; s = p[2]; } return L; };
    const bu = s0 - toi(0), tho = LUC.map((t) => Math.min(L, Math.max(0.5, toi(t) + bu))), em = LUC.map((t) => Math.min(...tho.map((v, i) => v + (LUC[i] < t ? ra * (t - LUC[i]) : rut * (LUC[i] - t)))));
    const dai = (t) => { const k = Math.min(n - 1, Math.max(0, Math.floor((t / dur) * n))), m = (t / dur) * n - k; return em[k] + (em[k + 1] - em[k]) * m; }, vao = (t) => 7 * Math.max(0, 1 - t / 90, 1 - (dur - t) / 110);
    // Outline Duo: quãng viền đang ẩn khoét luôn mép mảng nhạt nằm trên nó, để mảng nhạt không thò quá đầu nét.
    return [{ ...khung(dur, SAO.tam, "tim", (t) => ({ d: (1 - dai(t) / L) / 1.01 })), op }, { ...khung(dur, SAO.tam, "tim", (t) => { const con = L - dai(t) - 1.1 - vao(t); return { d: con <= 0 ? 1 : (1 - con / L) / 1.01 }; }), op }, { ...khung(dur, SAO.tam, "tim", (t) => ({ d: (1 - Math.min(L, dai(t) + 0.12 * vao(t)) / L) / 1.01 })), op }];
  };
  const [vienP, anP, giuP] = canh(hinh.phai, nghi[0]), [vienT, anT, giuT] = canh(hinh.trai, nghi[1]);
  return { ...T, vienP, anP, vienT, anT, giuP, giuT, yen: { o: SAO.tam, op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` } };
};
const trang = (part, d) => netDen(part, d, 2.1, AN).replace('stroke="#000"', 'stroke="#fff"');
/** Bốn style của sao và dấu, xem đầu file. */
export const veSao = ({ yen, ho, hinh = SAO }, dau) => ({
  ...veTim(hinh, { yen, ho }, dau),
  // Hai vòng viền gối lên nhau, nên khoét mép theo vòng này xong phải trả lại mép nằm dưới nét đang hiện của vòng kia.
  "outline-duo": khoet(netDen("anP", nguoc(hinh.phai), 1.4, AN) + netDen("anT", nguoc(hinh.trai), 1.4, AN) + trang("giuP", hinh.phai) + trang("giuT", hinh.trai) + ho("outline-duo"), mang("tim", hinh.nen, 2, 'opacity=".3"')) + net("yen", yen) + net("vienP", hinh.phai, 1, AN) + net("vienT", hinh.trai, 1, AN) + dau(1, "outline-duo"),
});

// ---- star-lock: sao vừa được thả thì quay tít, khoá sập là đứng khựng ----
const YEN = "M9.6667 18.8059L6.0253 20.72L7.1667 14.068L2.3333 9.356L9.0133 8.3853L12 2.3333L14.9867 8.3853L21.6667 9.356";
const KHOAF = "M15 16H20.3333C21.62 16 22.6667 17.0467 22.6667 18.3333V20.3333C22.6667 21.62 21.62 22.6667 20.3333 22.6667H15C13.7133 22.6667 12.6667 21.62 12.6667 20.3333V18.3333C12.6667 17.0467 13.7133 16 15 16Z";
// Mảng nhạt của Outline Duo gốc dừng ngay dưới cánh phải, không xuống tới khoảng hở quanh càng.
const DUOI_CANH = den("khoa", "M17.6 9.9L18.2 9.8504C19.15 9.8504 20.22 9.5676 20.9767 10.0277L22 11L20.5 13L17.6 11Z");
const ho = (s) => (/fill/.test(s) ? netDen("cang", CANG, 6) + den("khoa", KHOAF, 'stroke="#000" stroke-width="4" stroke-linejoin="round"') : hoKhoa(s) + (s === "outline-duo" ? DUOI_CANH : ""));
const ve = (c, s) => (/fill/.test(s) ? net("cang", CANG, c) + mang("khoa", KHOAF, c) : veKhoa(c, s));
/** Bộ phận của cả icon, bản trong khung và bản tự do dùng chung. */
export const khoaSao = (dur, sao, khoa, cang) => saoTheo(dur, { sao, bp: boKhoa(khoa, cang), dau: DAU_KHOA, nghi: [[21.6667, 9.356], [9.6667, 18.8059]] });
const DUR = 840, T = 475;
export default {
  y: "Khoá nhún xuống, càng bật mở thì ngôi sao được thả, vặn đà rồi quay mỗi lúc một nhanh, càng sập xuống thì sao bị chặn đứng khựng lại, giật nảy một cái theo đà rồi nằm im",
  spec: spec(DUR, khoaSao(DUR,
    { r: `130L 0, 205O -8, 228L -8, 325F 13, ${T}L 74, ${T + 45}O 79, ${T + 150}G 70, ${T + 250}G 72`, tx: `130L 0, 230O -.55, ${T - 60}L -.55, ${T}F 0, ${T + 45}O .5, ${T + 150}G -.15, ${T + 250}G 0`, ty: `130L 0, 230O -.3, ${T - 60}L -.3, ${T}F 0, ${T + 45}O .3, ${T + 150}G 0` },
    { tx: `2L 0, ${T - 40}L 0, ${T + 45}O .5, ${T + 190}G 0`, ty: `2L 0, ${T + 45}L 0`, sy: `115O .84, 250O 1, ${T}L 1, ${T + 60}O .82, ${T + 210}G 1`, r: `${T}L 0, ${T + 45}O 5, ${T + 160}G -1, ${T + 260}G 0` },
    { r: `105G 0, 300P 47, ${T - 95}G 46, ${T}F 0`, ty: `105G 0, 270O -.4, ${T - 95}L -.4, ${T}F 0` },
  ), { tron: true }),
  ve: veSao({ yen: YEN, ho }, ve),
};
