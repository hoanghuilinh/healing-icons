import { spec, net, mang, mo } from "./_dung.mjs";
// Mỗi cuống và đầu nốt là một khối chỉ lên xuống theo nhịp của nó; thanh nối nghiêng xiên theo chiều dọc giữa hai cuống nên luôn dính cả hai.
// Mốc [ms, độ lệch dọc]. Đoạn gõ xuống (đích trên 0,5) rơi nhanh dần rồi khựng, các đoạn khác vào ra êm.
const TRAI = [[0, 0], [150, -1.5], [310, 1], [470, -0.5], [650, 0.15], [840, 0]];
const PHAI = [[0, 0], [110, 0], [280, -1.2], [450, 2.1], [610, -0.5], [760, 0.1], [860, 0]];
const luc = (m, t) => { const i = m.findIndex(([x]) => x > t); if (i < 0) return 0; const [a, p] = m[i - 1], [b, q] = m[i], u = (t - a) / (b - a); return p + (q - p) * (q > 0.5 ? u ** 1.9 : (1 - Math.cos(Math.PI * u)) / 2); };
const DUR = 900, MOC = Array.from({ length: 45 }, (_, i) => i * 20 + 20), ghi = (f) => MOC.map((t) => `${t}L ${+f(t).toFixed(3)}`).join();
const L = (t) => luc(TRAI, t), R = (t) => luc(PHAI, t), goc = (t) => Math.atan((R(t) - L(t)) / 9), do_ = (x) => (x * 180) / Math.PI;
const THANH = "M6.586 3.361L13.586 2.194C14.196 2.092 14.75 2.562 14.75 3.18V5.75L5.75 7.25V4.347C5.75 3.858 6.103 3.441 6.586 3.361Z", CT = "M5.75 7.25V13.75", CP = "M14.75 5.75V12.25";
const tron = (x, y, r) => `M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}Z`, DT = tron(3.75, 13.75, 2), DP = tron(12.75, 12.25, 2), DTF = tron(3.75, 13.75, 2.75), DPF = tron(12.75, 12.25, 2.75);
// Bản tô: thanh nối và hai cuống; đầu trên của cuống thu hẹp nằm gọn trong thanh.
const THANHF = "M13.462 1.454L6.462 2.621C5.615 2.762 5 3.488 5 4.347V7.635L15.5 5.885V3.181C15.5 2.1 14.53 1.276 13.462 1.454Z";
const cuongF = (x, y, chan) => `M${x + 0.4} ${y - 1.6}H${x + 1.1}V${y}H${x + 1.5}V${chan}A.75 .75 0 0 1 ${x} ${chan}V${y}H${x + 0.4}Z`;
const CTF = cuongF(5, 7, 13.75), CPF = cuongF(14, 5.5, 12.25);
export default {
  y: "Nốt nhạc nhún theo nhịp: đầu trái nhấc lên gõ xuống trước, đầu phải gõ theo sau, thanh nối nghiêng qua nghiêng lại giữa hai bên",
  spec: spec(DUR, {
    ct: { o: "5.75 13.75", ty: ghi(L) },
    cp: { o: "14.75 12.25", ty: ghi(R) },
    // Đầu nốt đu quanh chỗ dính cuống, trễ hơn cuống một chút.
    dt: { o: "5.75 13.75", up: "ct", r: "190S 9, 350S -13, 520S 6, 690S -2, 860S 0" },
    dp: { o: "14.75 12.25", up: "cp", r: "150S 0, 320S 9, 490S -14, 650S 6, 790S -1, 880S 0" },
    // Xiên dọc thuần = xoay g + xiên g + co (1/cos g, cos g).
    thanh: { o: "5.75 7", ty: ghi(L), r: ghi((t) => do_(goc(t))), k: ghi((t) => do_(goc(t))), sx: ghi((t) => 1 / Math.cos(goc(t))), sy: ghi((t) => Math.cos(goc(t))) },
  }, { tron: true }),
  ve: {
    outline: net("ct", CT, 2) + net("cp", CP, 2) + net("thanh", THANH) + net("dt", DT) + net("dp", DP),
    "outline-duo": mang("thanh", THANH, 2, 'opacity=".3"') + mang("dt", DT, 2, 'opacity=".3"') + mang("dp", DP, 2, 'opacity=".3"') + net("ct", CT) + net("cp", CP) + net("thanh", THANH) + net("dt", DT) + net("dp", DP),
    fill: mang("thanh", THANHF) + mang("ct", CTF) + mang("cp", CPF) + mang("dt", DTF) + mang("dp", DPF),
    "fill-duo": mo(0.4, mang("thanh", THANHF, 2), mang("ct", CTF, 2), mang("cp", CPF, 2)) + mang("dt", DTF) + mang("dp", DPF),
  },
};
