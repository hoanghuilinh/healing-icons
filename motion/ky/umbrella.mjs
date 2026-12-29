import { spec, track, net, mang, mo, AN } from "./_dung.mjs";
// Ô thật cụp bằng cách mọi gọng xoay quanh chóp ô: vành ngoài xoay nguyên dáng (nét giữ độ dày), hai gọng giữa khép vào cán,
// ba múi viền dưới nối các đầu gọng. Mọi bộ phận tính từ một số duy nhất: độ cụp (0 mở, 1 cụp, âm là bung quá).
const DUR = 900, so = (n) => +n.toFixed(3), DO = 180 / Math.PI;
const VANH = ["M9 1.75C4.996 1.75 1.75 4.996 1.75 9", "M9 1.75C13.004 1.75 16.25 4.996 16.25 9"];
const GONG = ["M9 1.75C7.688 1.75 6.625 4.996 6.625 9", "M9 1.75C10.312 1.75 11.375 4.996 11.375 9"];
const MUI = ["M1.75 9C1.84 8.876 2.662 7.78 4.125 7.75C5.665 7.718 6.548 8.894 6.625 9", "M16.25 9C16.16 8.876 15.338 7.78 13.875 7.75C12.335 7.718 11.452 8.894 11.375 9"];
const GIUA = "M6.625 9C6.694 8.9 7.514 7.75 9 7.75C10.486 7.75 11.306 8.9 11.375 9", CHOP = "M9 0.75V1.75", CAN = "M5.75 14.625C5.75 15.522 6.478 16.25 7.375 16.25C8.272 16.25 9 15.522 9 14.625V10.75";
const CANF = "M5.75 14.625C5.75 15.522 6.478 16.25 7.375 16.25C8.272 16.25 9 15.522 9 14.625V10.5";
const TAM = ["M9 1.75C4.996 1.75 1.75 4.996 1.75 9C1.84 8.876 2.662 7.78 4.125 7.75C5.665 7.718 6.548 8.894 6.625 9C6.625 4.996 7.688 1.75 9 1.75Z", "M9 1.75C13.004 1.75 16.25 4.996 16.25 9C16.16 8.876 15.338 7.78 13.875 7.75C12.335 7.718 11.452 8.894 11.375 9C11.375 4.996 10.312 1.75 9 1.75Z"];
// Hình nghỉ là nét gốc liền mạch (yen); các bộ phận rời chỉ hiện lúc động nên mép lúc nghỉ không bị vẽ chồng.
const VIEN = "M9 7.75C10.486 7.75 11.306 8.9 11.375 9C11.452 8.894 12.335 7.718 13.875 7.75C15.338 7.78 16.16 8.876 16.25 9C16.25 4.996 13.004 1.75 9 1.75C4.996 1.75 1.75 4.996 1.75 9C1.84 8.876 2.662 7.78 4.125 7.75C5.665 7.718 6.548 8.894 6.625 9C6.694 8.9 7.514 7.75 9 7.75Z", GONG2 = "M6.625 9C6.625 4.996 7.688 1.75 9 1.75C10.312 1.75 11.375 4.996 11.375 9";
const NEN = "M6.625 9C6.625 4.996 7.688 1.75 9 1.75C10.312 1.75 11.375 4.996 11.375 9C11.452 8.894 12.335 7.718 13.875 7.75C15.338 7.78 16.16 8.876 16.25 9C16.25 4.996 13.004 1.75 9 1.75C4.996 1.75 1.75 4.996 1.75 9C1.84 8.876 2.662 7.78 4.125 7.75C5.665 7.718 6.548 8.894 6.625 9Z";
const KHOI = "M9.75,1.038v-.288c0-.414-.336-.75-.75-.75s-.75,.336-.75,.75v.288C4.19,1.418,1,4.842,1,9c0,.325,.21,.614,.52,.714,.309,.099,.648-.011,.839-.275,.067-.094,.692-.917,1.782-.939,.016,0,.03,0,.045,0,1.137,0,1.804,.902,1.832,.94,.144,.198,.353,.292,.618,.31,.244-.003,.471-.125,.608-.327,.026-.038,.644-.923,1.756-.923s1.729,.885,1.756,.923c.138,.202,.364,.324,.608,.327,.225-.018,.474-.112,.618-.31,.029-.039,.725-.961,1.877-.94,1.09,.022,1.715,.845,1.782,.939,.144,.199,.372,.311,.608,.311,.077,0,.154-.012,.23-.036,.31-.1,.52-.389,.52-.714,0-4.158-3.19-7.582-7.25-7.962ZM4.109,7c-.531,.011-.993,.132-1.385,.303,.566-2.09,2.152-3.762,4.188-4.454-.542,1.208-.865,2.876-.984,4.609-.481-.265-1.078-.476-1.819-.458Zm9.781,0c-.729-.007-1.332,.201-1.819,.464-.118-1.735-.441-3.406-.984-4.616,2.035,.693,3.622,2.364,4.188,4.454-.392-.171-.854-.292-1.385-.303Z", KHOI2 = "M9.75 0.75C9.75 0.335786 9.41421 0 9 0C8.58579 0 8.25 0.335786 8.25 0.75V1.0347C4.18346 1.41281 1 4.8347 1 9C1 9.32499 1.2093 9.613 1.51841 9.71335C1.82751 9.8137 2.16608 9.70356 2.35698 9.44055C2.42303 9.34954 3.05496 8.5221 4.14058 8.49984C5.28192 8.47612 5.96263 9.36429 6.0182 9.44079C6.1612 9.63764 6.3908 9.7529 6.63409 9.74994C6.87739 9.74699 7.10413 9.62621 7.24231 9.42594C7.2898 9.35712 7.91363 8.5 9 8.5C10.0864 8.5 10.7102 9.35712 10.7577 9.42594C10.8959 9.62621 11.1226 9.74699 11.3659 9.74994C11.6092 9.7529 11.8388 9.63764 11.9818 9.44079C12.0374 9.36429 12.7183 8.47613 13.8596 8.49984C14.9452 8.5221 15.577 9.34954 15.643 9.44055C15.8339 9.70356 16.1725 9.8137 16.4816 9.71335C16.7907 9.613 17 9.32499 17 9C17 4.8347 13.8165 1.41281 9.75 1.0347V0.75Z";
const KHE = "M9 1.75C7.688 1.75 6.625 4.996 6.625 9H11.375C11.375 4.996 10.312 1.75 9 1.75Z";
const TAMG = "M9 1.75C7.688 1.75 6.625 4.996 6.625 9C6.694 8.9 7.514 7.75 9 7.75C10.486 7.75 11.306 8.9 11.375 9C11.375 4.996 10.312 1.75 9 1.75Z";
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const CUP = track("cup", "230G 1, 260G 1, 460G -.2, 640G .05, 790G 0", DUR);
const cup = (t) => { if (t <= 0) return 0; const i = CUP.findIndex((m) => t <= m[0]), [a, u, e] = CUP[i - 1], [b, v] = CUP[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); };
// Toạ độ so với chóp ô (9 1.75), nửa trái; nửa phải là ảnh gương.
const tinh = (f) => {
  const xoay = -25 * f, g = 45 / DO + xoay / DO, R = Math.hypot(7.25, 7.25), O = [-R * Math.sin(g), R * Math.cos(g)];
  // Gọng giữa: khép ngang rồi xoay cho đầu gọng nằm sát cán.
  const s = 1 - 0.64 * f, x = -2.375 + 2.1 * f, L = Math.hypot(2.375, 7.25), P = [x, Math.sqrt(L * L - x * x)];
  const dai = Math.hypot(2.375 * s, 7.25), gx = (Math.atan2(2.375 * s, 7.25) - Math.atan2(-P[0], P[1])) * -DO;
  // Múi ngoài: nối đầu vành với đầu gọng.
  const v = [P[0] - O[0], P[1] - O[1]];
  // Tấm vải bên: phép biến đổi đưa hai đầu (vành, gọng) tới đúng chỗ mới.
  const [ax, ay, bx, by] = [-7.25, 7.25, -2.375, 7.25], D = ax * by - bx * ay;
  const m = [(O[0] * by - P[0] * ay) / D, (O[1] * by - P[1] * ay) / D, (P[0] * ax - O[0] * bx) / D, (P[1] * ax - O[1] * bx) / D];
  const sx = Math.hypot(m[0], m[1]), sy = (m[0] * m[3] - m[1] * m[2]) / sx;
  return {
    vanh: { r: xoay }, gong: { r: gx, sx: s, sy: L / dai },
    mui: { tx: O[0] + 7.25, ty: O[1] - 7.25, r: Math.atan2(v[1], v[0]) * DO, sx: Math.hypot(...v) / 4.875 },
    giua: { ty: P[1] - 7.25, sx: -P[0] / 2.375, sy: 1 - 0.9 * Math.max(0, f) }, tamg: { sx: Math.max(0.2, -P[0] / 2.375), sy: P[1] / 7.25 },
    tam: { r: Math.atan2(m[1], m[0]) * DO, k: Math.atan2(m[0] * m[2] + m[1] * m[3], sx * sy) * DO, sx, sy },
  };
};
const LUC = Array.from({ length: 55 }, (_, i) => (DUR * i) / 54), HINH = LUC.map((t) => tinh(cup(t)));
const HIEN = `0L 1, ${DUR - 12}L 1, ${DUR - 4}L 0`;
const bo = (ten, goc, guong = 1) => ({ o: goc, op: HIEN, ...Object.fromEntries(Object.keys(HINH[0][ten]).map((k) => [k, LUC.map((t, i) => `${so(t)}L ${so(HINH[i][ten][k] * (guong < 0 && /^(r|k|tx)$/.test(k) ? -1 : 1))}`).join(", ")])) });
const ghi = (f) => LUC.map((t, i) => `${so(t)}L ${so(f(t, HINH[i]))}`).join(", ");
const KHEP = Array.from({ length: 230 }, (_, t) => t).find((t) => cup(t) > 0.72), MO = Array.from({ length: 200 }, (_, t) => t + 262).find((t) => cup(t) < 0.72);
const DINH = "9 1.75";
const roi = (c = 1) => ["vanh", "gong", "mui"].map((p, i) => net(`${p}T`, [VANH, GONG, MUI][i][0], c, AN) + net(`${p}P`, [VANH, GONG, MUI][i][1], c, AN)).join("") + net("giua", GIUA, c, AN);
const tam = (f, c) => f("tamT", TAM[0], c, AN) + f("tamP", TAM[1], c, AN), tamg = (p, c) => mang(p, TAMG, c, AN) + net(p, TAMG, c, AN);
const khe = (c) => mang("khe", KHE, c, AN) + net("khe", KHE, c, AN);
const yen = () => net("yen", VIEN) + net("yen", GONG2), chop = (c) => net("chop", CHOP, c);
export default {
  y: "Ô cụp vào cán, tay đẩy cán lên, rồi bật bung căng quá một chút, cán bị giật xuống và về chỗ",
  spec: spec(DUR, {
    root: { o: "9 17", ty: "230G .7, 260G .7, 450G 0" },
    yen: { o: DINH, op: `0L 1, 17L 0, ${DUR - 28}L 0, ${DUR - 12}L 1` },
    vanhT: bo("vanh", DINH), vanhP: bo("vanh", DINH, -1), gongT: bo("gong", DINH), gongP: bo("gong", DINH, -1),
    muiT: bo("mui", "1.75 9"), muiP: bo("mui", "16.25 9", -1), giua: bo("giua", "9 9"),
    tamT: bo("tam", DINH), tamP: bo("tam", DINH, -1), tamg: bo("tamg", DINH), chopd: { o: DINH, op: HIEN },
    // Khi hai gọng gần khép, khe giữa mỏng hơn nét: lấp liền một nhịp thành gân giữa, lúc bung mở ra cũng liền một nhịp.
    khe: { ...bo("tamg", DINH), op: `0L 0, ${KHEP}L 0, ${KHEP + 1}L 1, ${MO}L 1, ${MO + 1}L 0` },
    can: { o: "9 13", ty: "80G 0, 230G -.8, 260G -.8, 330G .1, 480G .9, 660G -.2, 820G 0" },
  }, { tron: true }),
  ve: {
    outline: yen() + khe() + roi() + chop() + net("can", CAN, 2),
    "outline-duo": mo(0.3, mang("yen", NEN, 2), tam(mang, 2)) + yen() + khe() + roi() + chop() + net("can", CAN),
    fill: mang("yen", KHOI) + tamg("tamg") + khe() + roi() + net("chopd", CHOP, 1, AN) + net("can", CANF, 2),
    "fill-duo": mo(0.4, mang("yen", KHOI2, 2), tam(mang, 2), tam(net, 2), tamg("tamg", 2), khe(2), roi(2), net("chopd", CHOP, 2, AN)) + net("can", CAN),
  },
};
