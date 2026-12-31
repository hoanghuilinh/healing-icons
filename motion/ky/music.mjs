import { spec, net, mang, mo } from "./_dung.mjs";
// Mỗi cuống và đầu nốt là một khối chỉ lên xuống theo nhịp của nó; thanh nối nghiêng xiên theo chiều dọc giữa hai cuống nên luôn dính cả hai.
// Mốc [ms, độ lệch dọc]. Đoạn gõ xuống (đích trên 0,5) rơi nhanh dần rồi khựng, các đoạn khác vào ra êm.
const TRAI = [[0, 0], [150, -2], [310, 1.3333], [470, -0.6667], [650, 0.2], [840, 0]];
const PHAI = [[0, 0], [110, 0], [280, -1.6], [450, 2.8], [610, -0.6667], [760, 0.1333], [860, 0]];
const luc = (m, t) => { const i = m.findIndex(([x]) => x > t); if (i < 0) return 0; const [a, p] = m[i - 1], [b, q] = m[i], u = (t - a) / (b - a); return p + (q - p) * (q > 0.5 ? u ** 1.9 : (1 - Math.cos(Math.PI * u)) / 2); };
const DUR = 900, MOC = Array.from({ length: 45 }, (_, i) => i * 20 + 20), ghi = (f) => MOC.map((t) => `${t}L ${+f(t).toFixed(3)}`).join();
const L = (t) => luc(TRAI, t), R = (t) => luc(PHAI, t), goc = (t) => Math.atan((R(t) - L(t)) / 12), do_ = (x) => (x * 180) / Math.PI;
const THANH = "M8.7813 4.4813L18.1147 2.9253C18.928 2.7893 19.6667 3.416 19.6667 4.24V7.6667L7.6667 9.6667V5.796C7.6667 5.144 8.1373 4.588 8.7813 4.4813Z", CT = "M7.6667 9.6667V18.3333", CP = "M19.6667 7.6667V16.3333";
const tron = (x, y, r) => `M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}Z`, DT = tron(5, 18.3333, 2.6667), DP = tron(17, 16.3333, 2.6667), DTF = tron(5, 18.3333, 3.6667), DPF = tron(17, 16.3333, 3.6667);
// Bản tô: thanh nối và hai cuống; đầu trên của cuống thu hẹp nằm gọn trong thanh.
const THANHF = "M17.9493 1.9387L8.616 3.4947C7.4867 3.6827 6.6667 4.6507 6.6667 5.796V10.18L20.6667 7.8467V4.2413C20.6667 2.8 19.3733 1.7013 17.9493 1.9387Z";
const cuongF = (x, y, chan) => `M${x + 0.5333} ${y - 2.1333}H${x + 1.4667}V${y}H${x + 2}V${chan}A1 1 0 0 1 ${x} ${chan}V${y}H${x + 0.5333}Z`;
const CTF = cuongF(6.6667, 9.3333, 18.3333), CPF = cuongF(18.6667, 7.3333, 16.3333);
export default {
  y: "Nốt nhạc nhún theo nhịp: đầu trái nhấc lên gõ xuống trước, đầu phải gõ theo sau, thanh nối nghiêng qua nghiêng lại giữa hai bên",
  spec: spec(DUR, {
    ct: { o: "7.6667 18.3333", ty: ghi(L) },
    cp: { o: "19.6667 16.3333", ty: ghi(R) },
    // Đầu nốt đu quanh chỗ dính cuống, trễ hơn cuống một chút.
    dt: { o: "7.6667 18.3333", up: "ct", r: "190S 9, 350S -13, 520S 6, 690S -2, 860S 0" },
    dp: { o: "19.6667 16.3333", up: "cp", r: "150S 0, 320S 9, 490S -14, 650S 6, 790S -1, 880S 0" },
    // Xiên dọc thuần = xoay g + xiên g + co (1/cos g, cos g).
    thanh: { o: "7.6667 9.3333", ty: ghi(L), r: ghi((t) => do_(goc(t))), k: ghi((t) => do_(goc(t))), sx: ghi((t) => 1 / Math.cos(goc(t))), sy: ghi((t) => Math.cos(goc(t))) },
  }, { tron: true }),
  ve: {
    outline: net("ct", CT, 2) + net("cp", CP, 2) + net("thanh", THANH) + net("dt", DT) + net("dp", DP),
    "outline-duo": mang("thanh", THANH, 2, 'opacity=".3"') + mang("dt", DT, 2, 'opacity=".3"') + mang("dp", DP, 2, 'opacity=".3"') + net("ct", CT) + net("cp", CP) + net("thanh", THANH) + net("dt", DT) + net("dp", DP),
    fill: mang("thanh", THANHF) + mang("ct", CTF) + mang("cp", CPF) + mang("dt", DTF) + mang("dp", DPF),
    "fill-duo": mo(0.4, mang("thanh", THANHF, 2), mang("ct", CTF, 2), mang("cp", CPF, 2)) + mang("dt", DTF) + mang("dp", DPF),
  },
};
