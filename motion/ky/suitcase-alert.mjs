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
  return { tx: p[0], ty: p[1], r: (Math.atan2(-dx, dy) * 180) / Math.PI, sy: Math.hypot(dx, dy) };
});
export const noiHo = (p) => den(p, "M0 0H1.4V1H0z");
/** Một điểm sau khi xoay r độ quanh o, nén dọc sy rồi dời. */
export const dat = ([x, y], [ox, oy], { r = 0, tx = 0, ty = 0, sy = 1 }) => { const a = (r * Math.PI) / 180, u = x - ox, v = (y - oy) * sy; return [ox + tx + u * Math.cos(a) - v * Math.sin(a), oy + ty + u * Math.sin(a) + v * Math.cos(a)]; };

// Bản Fill của web đã chuẩn hoá đường cong thành cung tròn: đổi quai và vai vali sang đúng các cung đó để lúc nghỉ trùng khít.
const VAI_CU = "6.75C17 5.232 15.768 4 14.25 4H3.75C2.232 4 1 5.232 1 6.75V13.25C1 14.768 2.232 16 3.75 16Z", VAI_MOI = "6.75A2.75 2.75 0 0 0 14.25 4H3.75A2.75 2.75 0 0 0 1 6.75v6.5A2.75 2.75 0 0 0 3.75 16z";
const QUAI_MOI = "M11.75 5.5a.75.75 0 0 1-.75-.75v-2.5a.25.25 0 0 0-.25-.25h-3.5a.25.25 0 0 0-.25.25v2.5a.75.75 0 0 1-1.5 0v-2.5C5.5 1.285 6.285.5 7.25.5h3.5c.965 0 1.75.785 1.75 1.75v2.5a.75.75 0 0 1-.75.75";
export const chuan = (ve) => ({ ...ve, fill: ve.fill.replace(VAI_CU, VAI_MOI).replace(/M11\.75 5\.5C[^"]*/, QUAI_MOI) });

const TAM = "M15.75 16.25H16.183C16.9711 16.25 17.4495 15.3808 17.0278 14.7149L14.0948 10.0839C13.7022 9.46404 12.7978 9.46404 12.4052 10.0839L9.4722 14.7149C9.0505 15.3807 9.5289 16.25 10.317 16.25H10.75", THAN = "M13.25 12.75V14.75", CHAM = "M13.25 17.5a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMT = "M17.6616 14.3137L14.7285 9.6828C14.4057 9.1735 13.853 8.8688 13.25 8.8688C12.647 8.8688 12.0942 9.1735 11.7715 9.6828L8.8384 14.3137C8.4971 14.8528 8.4761 15.5349 8.7837 16.094C9.0913 16.6531 9.6787 17.0002 10.3169 17.0002H16.1831C16.8213 17.0002 17.4087 16.653 17.7163 16.094C18.0239 15.535 18.0029 14.8528 17.6616 14.3137Z", THANT = "M13.25 11.2502V13.0002", CHAMT = "M13.25 16.0002a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const DUR = 900, T = 315;
// Biển đứng trên cạnh đáy nên lắc là đổi chân (CHAN là nửa bề rộng chân), cùng nhịp với file-alert. Mép phải chạm 18: lúc động giữ lùi vào 0,12.
const CHAN = 3.7, NGHIENG = track("r", `150O -5, 215L -5, ${T}F 0, 430O 11, 580S -4.5, 710S 1.6, 830S 0`, DUR), LUI = track("tx", `150G -.12, ${T}G -.2, 430O -.5, 580G -.2, 800G -.12, 897G -.1, 899L 0`, DUR);
const bien = (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: -CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; };
// Vali giật mình: bập bênh lên góc đáy trái, rồi đập đáy xuống; quai còn đà rơi nên sụp vào trễ rồi bật ra.
const THAN_VALI = { o: "3.6 16", r: `${T}L 0, ${T + 125}O -4.9, ${T + 160}L -4.9, ${T + 290}F .7, ${T + 400}G 0`, ty: `${T}L 0, ${T + 125}O .12, ${T + 160}L .12, ${T + 290}F 0` };
const nua = (w) => giua(DUR, [13.25, 13.5], THAN_VALI, { o: "13.25 17", f: bien }, w);
const NUA = [1, 2, 3, 4, 5, 6, 7, 8], HO = [["dau", 2.7], ...NUA.map((i) => [`ho${i}`, 2.65])].map(([p, w]) => den(p, TAMT, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`)).join("") + noiHo("bac");
// Góc đỉnh của chỗ khuyết trên vali nối với góc chân trái của biển.
const [RV, YV] = [THAN_VALI.r, THAN_VALI.ty].map((s) => doc(s, DUR)), bac = noi(DUR, (t) => { const b = bien(t); return [dat([13.25, 10.62], [3.6, 16], { r: RV(t), ty: YV(t) }), 3.25, dat([10.32, 15.25], [13.25, 17], b), 3.1, 0.3 * (1 - Math.min(1, Math.max(0, b.r / 4)))]; });
const go = (y) => ({ o: "13.25 17.1", up: "dau", ty: `150O ${y}, 215L ${y}, ${T}F 0`, s: `150O .84, 215L .84, ${T}F 1` });
export default {
  y: "Biển tam giác nghiêng lấy đà, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, vali giật mình bập bênh lên góc đáy trái rồi đập xuống, quai sụp vào rồi bật ra",
  spec: spec(DUR, {
    dau: khung(DUR, "13.25 17", undefined, bien, [897, 899]), ...Object.fromEntries(NUA.map((i) => [`ho${i}`, nua(i / 9)])),
    bac,
    than2: go(-0.75), cham2: go(-0.5),
    than: THAN_VALI,
    quai: { o: "9 4.75", up: "than", ty: `${T + 10}L 0, ${T + 90}O .45, ${T + 200}G 0, ${T + 285}L 0, ${T + 345}O .85, ${T + 450}G -.15, ${T + 540}G 0` },
  }, { tron: true }),
  ve: chuan(vali({
    mep: [7.98071, 6.3231], ho: HO,
    // Nền nhạt vẽ đủ lòng vali rồi khoét theo tam giác: lúc biển lắc nền vẫn ôm sát nét, lúc nghỉ trùng nền khuyết sẵn của hình gốc.
    nen: "M3.74988 4.74988H13.9999C15.1049 4.74988 15.9999 5.64488 15.9999 6.74988V14.9999H3.74988C2.64488 14.9999 1.74988 14.1049 1.74988 12.9999V6.74988C1.74988 5.64488 2.64488 4.74988 3.74988 4.74988Z", hoN: den("dau", TAM + "z"),
    // Fill: hình đã chuẩn hoá của web; Fill Duo: hình gốc.
    to: "M7.154 16a3.25 3.25 0 0 1 .417-2.488l2.933-4.631a3.24 3.24 0 0 1 2.746-1.511a3.24 3.24 0 0 1 2.746 1.51L17 10.466V",
    toD: "M7.15448 16C6.95536 15.1598 7.09654 14.2608 7.57121 13.5111L10.5044 8.87997C11.1017 7.93733 12.1322 7.3688 13.25 7.3688C14.3679 7.3688 15.3984 7.93783 15.9957 8.88019L17 10.4658V",
  }, (c, s) => (/fill/.test(s) ? khoet(netDen("than2", THANT) + den("cham2", CHAMT), mang("dau", TAMT, c), "t") : net("dau", TAM, c) + net("than2", THAN, c) + mang("cham2", CHAM, c)))),
};
