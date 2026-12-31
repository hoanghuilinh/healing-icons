import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
import { vali } from "./suitcase-refresh.mjs";
/** Khoảng hở nằm giữa dáng vali và dáng dấu (w là phần đường đi từ vali tới dấu), để góc khuyết của vali nối vào khoảng hở của dấu không gãy bậc.
 * c: tâm dấu; vali, dau: bộ phận viết bằng track chữ { o, r, tx, ty }, hoặc hàm (t) => ({ r, tx, ty }) tính sẵn quanh gốc o. */
export const giua = (dur, c, vali_, dau, w) => {
  const doi = ({ o, f, r = "0L 0", tx = "0L 0", ty = "0L 0" }) => {
    const [ox, oy] = o.split(" ").map(Number), [R, X, Y] = [r, tx, ty].map((s) => doc(s, dur)), g = f ?? ((t) => ({ r: R(t), tx: X(t), ty: Y(t) }));
    return (t) => { const q = g(t), a = (q.r * Math.PI) / 180, x = c[0] - ox, y = c[1] - oy; return [q.r, x * Math.cos(a) - y * Math.sin(a) - x + q.tx, x * Math.sin(a) + y * Math.cos(a) - y + q.ty]; };
  };
  const A = doi(vali_), B = doi(dau);
  return khung(dur, c.join(" "), undefined, (t) => { const [r, tx, ty] = A(t).map((a, i) => a + (B(t)[i] - a) * w); return { r, tx, ty }; });
};

/** Mép phẳng nối hai góc của khoảng hở: tiếp tuyến chung bên trái của hai vòng tròn, lấp chỗ lõm giữa góc vali và góc dấu. Vẽ bằng noiHo(tên), lúc nghỉ nằm ở góc trống của khung.
 * f(t) trả về [tâm 1, bán kính 1, tâm 2, bán kính 2, lùi vào trong bao nhiêu], tâm 1 ở trên. */
export const noi = (dur, f) => khung(dur, "0 0", undefined, (t) => {
  const [[x, y], r, [u, v], q, lui] = f(t), L = Math.hypot(u - x, v - y), a = (u - x) / L, b = (v - y) / L, s = (r - q) / L, c = Math.sqrt(1 - s * s), nx = a * s - b * c, ny = b * s + a * c;
  const p = [x + nx * (r - lui), y + ny * (r - lui)], k = [u + nx * (q - lui), v + ny * (q - lui)], dx = k[0] - p[0], dy = k[1] - p[1];
  return { tx: p[0], ty: p[1], r: (Math.atan2(-dx, dy) * 180) / Math.PI, sy: (Math.hypot(dx, dy) * 3) / 4 };
});
export const noiHo = (p) => den(p, "M0 0H1.8667V1.3333H0z");
/** Một điểm sau khi xoay r độ quanh o, nén dọc sy rồi dời. */
export const dat = ([x, y], [ox, oy], { r = 0, tx = 0, ty = 0, sy = 1 }) => { const a = (r * Math.PI) / 180, u = x - ox, v = (y - oy) * sy; return [ox + tx + u * Math.cos(a) - v * Math.sin(a), oy + ty + u * Math.sin(a) + v * Math.cos(a)]; };

// Bản Fill của web đã chuẩn hoá đường cong thành cung tròn: đổi quai và vai vali sang đúng các cung đó để lúc nghỉ trùng khít.
const VAI_CU = "9C22.6667 6.976 21.024 5.3333 19 5.3333H5C2.976 5.3333 1.3333 6.976 1.3333 9V17.6667C1.3333 19.6907 2.976 21.3333 5 21.3333Z", VAI_MOI = "9A3.6667 3.6667 0 0 0 19 5.3333H5A3.6667 3.6667 0 0 0 1.3333 9v8.6667A3.6667 3.6667 0 0 0 5 21.3333z";
const QUAI_MOI = "M15.6667 7.3333a1 1 0 0 1-1-1v-3.3333a.3333.3333 0 0 0-.3333-.3333h-4.6667a.3333.3333 0 0 0-.3333.3333v3.3333a1 1 0 0 1-2 0v-3.3333C7.3333 1.7133 8.38.6667 9.6667.6667h4.6667c1.2867 0 2.3333 1.0467 2.3333 2.3333v3.3333a1 1 0 0 1-1 1";
export const chuan = (ve) => ({ ...ve, fill: ve.fill.replace(VAI_CU, VAI_MOI).replace(/M15\.6667 7\.3333C[^"]*/, QUAI_MOI) });

const TAM = "M21 21.6667H21.5773C22.6281 21.6667 23.266 20.5077 22.7037 19.6199L18.7931 13.4452C18.2696 12.6187 17.0637 12.6187 16.5403 13.4452L12.6296 19.6199C12.0673 20.5076 12.7052 21.6667 13.756 21.6667H14.3333", THAN = "M17.6667 17V19.6667", CHAM = "M17.6667 23.3333a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M23.5488 19.0849L19.638 12.9104C19.2076 12.2313 18.4707 11.8251 17.6667 11.8251C16.8627 11.8251 16.1256 12.2313 15.6953 12.9104L11.7845 19.0849C11.3295 19.8037 11.3015 20.7132 11.7116 21.4587C12.1217 22.2041 12.9049 22.6669 13.7559 22.6669H21.5775C22.4284 22.6669 23.2116 22.204 23.6217 21.4587C24.0319 20.7133 24.0039 19.8037 23.5488 19.0849Z", THANT = "M17.6667 15.0003V17.3336", CHAMT = "M17.6667 21.3336a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const DUR = 900, T = 315;
// Biển đứng trên cạnh đáy nên lắc là đổi chân (CHAN là nửa bề rộng chân), cùng nhịp với file-alert. Mép phải chạm 24: lúc động giữ lùi vào 0,12.
const CHAN = 4.9333, NGHIENG = track("r", `150O -5, 215L -5, ${T}F 0, 430O 11, 580S -4.5, 710S 1.6, 830S 0`, DUR), LUI = track("tx", `150G -.16, ${T}G -.2667, 430O -.6667, 580G -.2667, 800G -.16, 897G -.1333, 899L 0`, DUR);
const bien = (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: -CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; };
// Vali giật mình: bập bênh lên góc đáy trái, rồi đập đáy xuống; quai còn đà rơi nên sụp vào trễ rồi bật ra.
const THAN_VALI = { o: "4.8 21.3333", r: `${T}L 0, ${T + 125}O -4.9, ${T + 160}L -4.9, ${T + 290}F .7, ${T + 400}G 0`, ty: `${T}L 0, ${T + 125}O .16, ${T + 160}L .16, ${T + 290}F 0` };
const nua = (w) => giua(DUR, [17.6667, 18], THAN_VALI, { o: "17.6667 22.6667", f: bien }, w);
const NUA = [1, 2, 3, 4, 5, 6, 7, 8], HO = [["dau", 3.6], ...NUA.map((i) => [`ho${i}`, 3.5333])].map(([p, w]) => den(p, TAMT, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`)).join("") + noiHo("bac");
// Góc đỉnh của chỗ khuyết trên vali nối với góc chân trái của biển.
const [RV, YV] = [THAN_VALI.r, THAN_VALI.ty].map((s) => doc(s, DUR)), bac = noi(DUR, (t) => { const b = bien(t); return [dat([17.6667, 14.16], [4.8, 21.3333], { r: RV(t), ty: YV(t) }), 4.3333, dat([13.76, 20.3333], [17.6667, 22.6667], b), 4.1333, 0.4 * (1 - Math.min(1, Math.max(0, b.r / 4)))]; });
const go = (y) => ({ o: "17.6667 22.8", up: "dau", ty: `150O ${y}, 215L ${y}, ${T}F 0`, s: `150O .84, 215L .84, ${T}F 1` });
export default {
  y: "Biển tam giác nghiêng lấy đà, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, vali giật mình bập bênh lên góc đáy trái rồi đập xuống, quai sụp vào rồi bật ra",
  spec: spec(DUR, {
    dau: khung(DUR, "17.6667 22.6667", undefined, bien, [897, 899]), ...Object.fromEntries(NUA.map((i) => [`ho${i}`, nua(i / 9)])),
    bac,
    than2: go(-1), cham2: go(-0.6667),
    than: THAN_VALI,
    quai: { o: "12 6.3333", up: "than", ty: `${T + 10}L 0, ${T + 90}O .6, ${T + 200}G 0, ${T + 285}L 0, ${T + 345}O 1.1333, ${T + 450}G -.2, ${T + 540}G 0` },
  }, { tron: true }),
  ve: chuan(vali({
    mep: [10.6409, 8.4308], ho: HO,
    // Nền nhạt vẽ đủ lòng vali rồi khoét theo tam giác: lúc biển lắc nền vẫn ôm sát nét, lúc nghỉ trùng nền khuyết sẵn của hình gốc.
    nen: "M4.9998 6.3332H18.6665C20.1399 6.3332 21.3332 7.5265 21.3332 8.9998V19.9999H4.9998C3.5265 19.9999 2.3332 18.8065 2.3332 17.3332V8.9998C2.3332 7.5265 3.5265 6.3332 4.9998 6.3332Z", hoN: den("dau", TAM + "z"),
    // Fill: hình đã chuẩn hoá của web; Fill Duo: hình gốc.
    to: "M9.5387 21.3333a4.3333 4.3333 0 0 1 .556-3.3173l3.9107-6.1747a4.32 4.32 0 0 1 3.6613-2.0147a4.32 4.32 0 0 1 3.6613 2.0133L22.6667 13.9547V",
    toD: "M9.5393 21.3333C9.2738 20.2131 9.4621 19.0144 10.0949 18.0148L14.0059 11.84C14.8023 10.5831 16.1763 9.8251 17.6667 9.8251C19.1572 9.8251 20.5312 10.5838 21.3276 11.8403L22.6667 13.9544V",
  }, (c, s) => (/fill/.test(s) ? khoet(netDen("than2", THANT) + den("cham2", CHAMT), mang("dau", TAMT, c), "t") : net("dau", TAM, c) + net("than2", THAN, c) + mang("cham2", CHAM, c)))),
};
