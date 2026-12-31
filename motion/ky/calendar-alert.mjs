import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { doc } from "./filter-minus.mjs";
// ---- Thân lịch dùng chung cho các calendar-* sau: tờ lịch ("trang") treo trên hai khoen ("v1", "v2"), khoen móc cố định ở đầu trên, đầu dưới luôn cài đúng vào mép tờ lịch. ----
const DAU = "M3 7a2.6667 2.6667 0 0 1 2.6667-2.6667h12.6667a2.6667 2.6667 0 0 1 2.6667 2.6667v2H3z", KHOEN = [7.6667, 16.3333];
const DAUD = "M5.6667 3.3333h12.6667a3.6667 3.6667 0 0 1 3.6667 3.6667V8.6667h-20V7A3.6667 3.6667 0 0 1 5.6667 3.3333";
// Mỗi khoen: lúc nghỉ là nét gốc (v), lúc động là một nét liền dài DAIK vẽ bằng d từ mép tờ lịch lên chỗ móc (n), dài ngắn mà vẫn đủ dày.
const DAIK = 4.5333, hai = KHOEN.map((x, i) => net(`v${i + 1}`, `M${x} 1.6667v2.6667`) + net(`n${i + 1}`, `M${x} 4.3333v-${DAIK}`, 1, AN)).join("");
/** Lịch và dấu ở bốn style.
 * canh: cạnh phải dừng ở y nào (6.75 là hết vạch tiêu đề); day: cạnh đáy dừng ở x nào; to: mảng tờ lịch của SVG gốc fill-duo (đã khuyết sẵn quanh dấu, đi theo tờ lịch); ho: khoảng hở đi theo dấu (chuỗi hình đen); dau(màu, style): hình dấu. */
export const lich = ({ canh = 9, day, to, ho = "" }, dau) => {
  const vien = net("trang", `M21 ${canh}V7a2.6667 2.6667 0 0 0-2.6667-2.6667h-12.6667a2.6667 2.6667 0 0 0-2.6667 2.6667v11.3333a2.6667 2.6667 0 0 0 2.6667 2.6667H${day}M3 9h18`), khoen = hai;
  const phai = canh > 10 ? `H20V${canh}a1 1 0 0 0 2 0V7` : "H21a1 1 0 0 0 1-1V7";
  return {
    outline: khoen + vien + dau(2, "outline"),
    "outline-duo": mang("trang", DAU, 2, 'opacity=".3"') + khoen + vien + dau(1, "outline-duo"),
    fill: khoen + mang("trang", `M18.3333 3.3333H5.6667A3.6667 3.6667 0 0 0 2 7v11.3333a3.6667 3.6667 0 0 0 3.6667 3.6667H${day}a1 1 0 0 0 0-2H5.6667A1.6667 1.6667 0 0 1 4 18.3333V10${phai}A3.6667 3.6667 0 0 0 18.3333 3.3333Z`) + dau(2, "fill"),
    "fill-duo": khoet(ho, mang("trang", to, 2, 'opacity=".4"'), "p") + mang("trang", DAUD) + khoen + dau(1, "fill-duo"),
  };
};
/** Cú đẩy của tờ lịch, viết bằng track chữ: goc xoay quanh giữa hai khoen (dương thì đáy sang trái, tối đa khoảng 6), ngang và xuong dời tờ lịch. Khoen tự nghiêng theo, và dài ra (tối đa 1,4) khi tờ lịch bị kéo xuống. */
export const treo = (dur, { goc = "0L 0", ngang = "0L 0", xuong = "0L 0" }) => {
  const [A, X, Y] = [goc, ngang, xuong].map((s) => doc(s, dur)), DO = 180 / Math.PI, op = (a, b) => `0L ${a}, 1L ${b}, ${dur - 2}L ${b}, ${dur - 1}L ${a}`;
  const bp = { trang: khung(dur, "12 4.3333", undefined, (t) => ({ r: A(t), tx: X(t), ty: Y(t) })) };
  KHOEN.forEach((x, i) => {
    const dx = x - 12;
    bp[`v${i + 1}`] = { o: `${x} 4.3333`, op: op(1, 0) };
    // vx, vy: từ chỗ móc xuống lỗ treo trên mép tờ lịch.
    bp[`n${i + 1}`] = { ...khung(dur, `${x} 4.3333`, undefined, (t) => { const a = A(t) / DO, vx = X(t) + dx * (Math.cos(a) - 1), vy = 2.6667 + Y(t) + dx * Math.sin(a); return { r: Math.atan2(-vx, vy) * DO, tx: vx, ty: vy - 2.6667, d: 1 - Math.max(2.6667, Math.hypot(vx, vy)) / DAIK }; }), op: op(0, 1) };
  });
  return bp;
};

// ---- calendar-alert ----
const TAM = "M21 22.3333H21.5773C22.6281 22.3333 23.266 21.1744 22.7037 20.2865L18.7931 14.1119C18.2696 13.2853 17.0637 13.2853 16.5403 14.1119L12.6296 20.2865C12.0673 21.1743 12.7052 22.3333 13.756 22.3333H14.3333", THAN = "M17.6667 17.6667V20.3333", CHAM = "M17.6667 24a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M23.5488 19.7516L19.638 13.5771C19.2076 12.898 18.4707 12.4917 17.6667 12.4917C16.8627 12.4917 16.1256 12.898 15.6953 13.5771L11.7845 19.7516C11.3295 20.4704 11.3015 21.3799 11.7116 22.1253C12.1217 22.8708 12.9049 23.3336 13.7559 23.3336H21.5775C22.4284 23.3336 23.2116 22.8707 23.6217 22.1253C24.0319 21.38 24.0039 20.4704 23.5488 19.7516Z", THANT = "M17.6667 15.6667V18", CHAMT = "M17.6667 22a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TO = "m10.0951,18.6809l3.9101-6.1745c.7981-1.2611,2.168-2.0149,3.6615-2.0149,1.4909,0,2.8593.7527,3.6601,2.0137l.6732 1.0628v-6.2347H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h3.8729c-.2656-1.1201-.0777-2.3193.5555-3.3191Z";
const DUR = 900, T = 320, CHAN = 4.9333;
// Cùng nhịp với biển ở file-alert: tam giác lắc là đổi chân (CHAN là nửa bề rộng chân), chân được lún 0,25 để đỉnh biển không chạm vạch tiêu đề. Đáy và mép phải chạm 24 nên lúc động giữ lùi vào 0,12.
const NGHIENG = track("r", `150O -5, 215L -5, ${T}F 0, 430O 12, 580S -5, 710S 2, 830S 0`, DUR), LUI = track("tx", `150G -.16, ${T}G -.3333, 430O -.6667, 580G -.2667, 800G -.16, 897G -.1333, 899L 0`, DUR), DAY = track("ty", "150G -.16, 800G -.16, 897G -.1333, 899L 0", DUR);
const DAY_LICH = { goc: `${T + 10}L 0, ${T + 135}O 4.6, ${T + 165}L 4.6, 620S -1.6, 740S .7, 850S 0`, ngang: `${T + 10}L 0, ${T + 135}O -.5333, ${T + 165}L -.5333, 620S .16, 760S 0`, xuong: `${T + 10}L 0, ${T + 135}O -.16, ${T + 165}L -.16, 620S 0` };
const bien = (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: tai(DAY, t) + Math.min(0, 0.3333 - CHAN * Math.abs(Math.sin((r * Math.PI) / 180))) }; };
// Hai khoảng hở nằm giữa dáng tờ lịch và dáng biển (một phần ba, hai phần ba đường), để góc khuyết nối vào khoảng hở của biển không gãy bậc ở đỉnh. Tính theo tâm đỉnh biển (13.25, 11.1).
const [LA, LX, LY] = ["goc", "ngang", "xuong"].map((k) => doc(DAY_LICH[k], DUR)), dichDinh = (r, ox, oy, tx, ty) => { const a = (r * Math.PI) / 180, x = 17.6667 - ox, y = 14.8 - oy; return [x * Math.cos(a) - y * Math.sin(a) - x + tx, x * Math.sin(a) + y * Math.cos(a) - y + ty]; };
const giua = (w) => khung(DUR, "17.6667 14.8", undefined, (t) => { const b = bien(t), p = dichDinh(LA(t), 12, 4.3333, LX(t), LY(t)), q = dichDinh(b.r, 17.6667, 23.3333, b.tx, b.ty); return { r: LA(t) + (b.r - LA(t)) * w, tx: p[0] + (q[0] - p[0]) * w, ty: p[1] + (q[1] - p[1]) * w }; });
const HO = [["dau", 4], ["ho1", 3.8667], ["ho2", 3.8667]].map(([p, w]) => den(p, TAMT, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`)).join("");
export default {
  y: "Biển tam giác nghiêng lấy đà, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, hất tờ lịch đu ra xa quanh hai khoen treo rồi đu về",
  spec: spec(DUR, {
    ...treo(DUR, DAY_LICH),
    dau: khung(DUR, "17.6667 23.3333", undefined, bien, [897, 899]), ho1: giua(1 / 3), ho2: giua(2 / 3),
    // Thân dấu than rút cao hơn chấm một chút, để khe giữa hai phần không hẹp lại lúc lấy đà.
    ...Object.fromEntries([["than2", -1.2], ["cham2", -0.8667]].map(([n, y]) => [n, { o: "17.6667 23.4667", up: "dau", ty: `150O ${y}, 215L ${y}, ${T}F 0`, s: `150O .88, 215L .88, ${T}F 1` }])),
  }, { tron: true }),
  ve: lich({ day: 8.4232, to: TO, ho: HO }, (c, s) =>
    s.startsWith("fill") ? khoet(netDen("than2", THANT) + den("cham2", CHAMT), mang("dau", TAMT, c), "t") : net("dau", TAM, c) + net("than2", THAN, c) + mang("cham2", CHAM, c)),
};
