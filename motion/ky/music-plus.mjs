import { spec, net, mang, mo, khoet } from "./_dung.mjs";
// Như music.mjs: mỗi cuống và đầu nốt là một khối chỉ lên xuống theo nhịp của nó; thanh nối nghiêng xiên theo chiều dọc giữa hai cuống nên luôn dính cả hai.
// Dấu cộng ở trên trái hích cuống trái trước, cuống phải gõ theo sau. Mốc [ms, độ lệch dọc].
const TRAI = [[0, 0], [300, 0], [470, 1.05], [510, 1.05], [670, -0.12], [810, 0], [880, 0]];
const PHAI = [[0, 0], [300, 0], [420, -0.9], [570, 1.9], [600, 1.9], [740, -0.3], [850, 0], [880, 0]];
const S = (u) => (1 - Math.cos(Math.PI * u)) / 2, luc = (m, t) => { const i = m.findIndex((x, j) => j && t <= x[0]), [a, p] = m[i - 1], [b, q] = m[i]; return p + (q - p) * S((t - a) / (b - a)); };
const DUR = 880, ghi = (f) => Array.from({ length: 44 }, (_, i) => `${i * 20 + 20}L ${+f(i * 20 + 20).toFixed(3)}`).join();
const L = (t) => luc(TRAI, t), R = (t) => luc(PHAI, t), goc = (t) => Math.atan((R(t) - L(t)) / 9), do_ = (x) => (x * 180) / Math.PI;
const THANH = "M8.6399 3.0186L13.586 2.194C14.196 2.092 14.75 2.562 14.75 3.18V5.75L5.75 7.25", NEN = "M13.586 2.1938L8.3809 3.0617C8.4517 3.28 8.5 3.5082 8.5 3.7499C8.5 4.9906 7.4902 5.9999 6.25 5.9999H6V6.2499C6 6.6105 5.9069 6.9467 5.7554 7.2489L14.75 5.7499V3.1799C14.75 2.562 14.196 2.092 13.586 2.1938Z";
const CT = "M5.75 7.25V13.75", CP = "M14.75 5.75V12.25", CONG = "M3.75 1.25V6.25M6.25 3.75H1.25";
const tron = (x, y, r) => `M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}Z`, DT = tron(3.75, 13.75, 2), DP = tron(12.75, 12.25, 2), DTF = tron(3.75, 13.75, 2.75), DPF = tron(12.75, 12.25, 2.75);
// Bản tô: thanh nối vẽ kín tới x 5 rồi khoét quanh dấu; đầu trên của cuống thu hẹp nằm gọn trong thanh.
const THANHF = "M13.462 1.454L5 2.865V7.635L15.5 5.885V3.181C15.5 2.1 14.53 1.276 13.462 1.454Z";
const CPF = "M14.4 3.9H15.1V5.5H15.5V12.25A.75 .75 0 0 1 14 12.25V5.5H14.4Z", CTF = "M5 6V13.75A.75 .75 0 0 0 6.5 13.75V6Z";
const lo = (p, w) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" d="${CONG}"/>`;
const khoi = (c) => khoet(lo("cong", 4.5) + lo("thanh", 4.2), mang("thanh", THANHF, c) + mang("ct", CTF, c)) + mang("cp", CPF, c) + mang("dt", DTF, c) + mang("dp", DPF, c);
export default {
  y: "Dấu cộng góc trên trái vặn ngược lấy đà rồi xoay bật một phần tư vòng, gõ cuống trái nhún xuống, cuống phải nẩy lên rồi gõ theo sau, thanh nối nghiêng qua nghiêng lại giữa hai đầu nốt",
  spec: spec(DUR, {
    cong: { o: "3.75 3.75", deu: 90, r: "140O -18, 170G -18, 390S 96, 440G 96, 590G 88.5, 720G 90", s: "140O .84, 310G .84, 425S 1.09, 490G 1.09, 620G .97, 750G 1", tx: "140O -.35, 310G -.35, 425S -.12, 510G -.12, 660G 0", ty: "140O -.35, 310G -.35, 425S 0" },
    ct: { o: "5.75 13.75", ty: ghi(L) },
    cp: { o: "14.75 12.25", ty: ghi(R) },
    dt: { o: "5.75 13.75", up: "ct", r: "320G 0, 490S -9, 530G -9, 690S 4, 830S 0" },
    dp: { o: "14.75 12.25", up: "cp", r: "280G 0, 430S 6, 600S -10, 640G -10, 770S 3, 860S 0" },
    // Xiên dọc thuần = xoay g + xiên g + co (1/cos g, cos g).
    thanh: { o: "5.75 7", ty: ghi(L), r: ghi((t) => do_(goc(t))), k: ghi((t) => do_(goc(t))), sx: ghi((t) => 1 / Math.cos(goc(t))), sy: ghi((t) => Math.cos(goc(t))) },
  }, { tron: true }),
  ve: {
    outline: net("ct", CT) + net("cp", CP) + net("thanh", THANH) + net("dt", DT) + net("dp", DP) + net("cong", CONG, 2),
    "outline-duo": mang("thanh", NEN, 2, 'opacity=".3"') + mang("dt", DT, 2, 'opacity=".3"') + mang("dp", DP, 2, 'opacity=".3"') + net("ct", CT) + net("cp", CP) + net("thanh", THANH) + net("dt", DT) + net("dp", DP) + net("cong", CONG),
    fill: khoi(1) + net("cong", CONG, 2),
    "fill-duo": mo(0.4, khoi(2)) + net("cong", CONG),
  },
};
