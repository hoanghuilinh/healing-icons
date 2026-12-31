import { spec, net, mang, mo, khoet } from "./_dung.mjs";
// Như music.mjs: mỗi cuống và đầu nốt là một khối chỉ lên xuống theo nhịp của nó; thanh nối nghiêng xiên theo chiều dọc giữa hai cuống nên luôn dính cả hai.
// Dấu cộng ở trên trái hích cuống trái trước, cuống phải gõ theo sau. Mốc [ms, độ lệch dọc].
const TRAI = [[0, 0], [300, 0], [470, 1.4], [510, 1.4], [670, -0.16], [810, 0], [880, 0]];
const PHAI = [[0, 0], [300, 0], [420, -1.2], [570, 2.5333], [600, 2.5333], [740, -0.4], [850, 0], [880, 0]];
const S = (u) => (1 - Math.cos(Math.PI * u)) / 2, luc = (m, t) => { const i = m.findIndex((x, j) => j && t <= x[0]), [a, p] = m[i - 1], [b, q] = m[i]; return p + (q - p) * S((t - a) / (b - a)); };
const DUR = 880, ghi = (f) => Array.from({ length: 44 }, (_, i) => `${i * 20 + 20}L ${+f(i * 20 + 20).toFixed(3)}`).join();
const L = (t) => luc(TRAI, t), R = (t) => luc(PHAI, t), goc = (t) => Math.atan((R(t) - L(t)) / 12), do_ = (x) => (x * 180) / Math.PI;
const THANH = "M11.5199 4.0248L18.1147 2.9253C18.928 2.7893 19.6667 3.416 19.6667 4.24V7.6667L7.6667 9.6667", NEN = "M18.1147 2.9251L11.1745 4.0823C11.2689 4.3733 11.3333 4.6776 11.3333 4.9999C11.3333 6.6541 9.9869 7.9999 8.3333 7.9999H8V8.3332C8 8.814 7.8759 9.2623 7.6739 9.6652L19.6667 7.6665V4.2399C19.6667 3.416 18.928 2.7893 18.1147 2.9251Z";
const CT = "M7.6667 9.6667V18.3333", CP = "M19.6667 7.6667V16.3333", CONG = "M5 1.6667V8.3333M8.3333 5H1.6667";
const tron = (x, y, r) => `M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}Z`, DT = tron(5, 18.3333, 2.6667), DP = tron(17, 16.3333, 2.6667), DTF = tron(5, 18.3333, 3.6667), DPF = tron(17, 16.3333, 3.6667);
// Bản tô: thanh nối vẽ kín tới x 5 rồi khoét quanh dấu; đầu trên của cuống thu hẹp nằm gọn trong thanh.
const THANHF = "M17.9493 1.9387L6.6667 3.82V10.18L20.6667 7.8467V4.2413C20.6667 2.8 19.3733 1.7013 17.9493 1.9387Z";
const CPF = "M19.2 5.2H20.1333V7.3333H20.6667V16.3333A1 1 0 0 1 18.6667 16.3333V7.3333H19.2Z", CTF = "M6.6667 8V18.3333A1 1 0 0 0 8.6667 18.3333V8Z";
const lo = (p, w) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" d="${CONG}"/>`;
const khoi = (c) => khoet(lo("cong", 6) + lo("thanh", 5.6), mang("thanh", THANHF, c) + mang("ct", CTF, c)) + mang("cp", CPF, c) + mang("dt", DTF, c) + mang("dp", DPF, c);
export default {
  y: "Dấu cộng góc trên trái vặn ngược lấy đà rồi xoay bật một phần tư vòng, gõ cuống trái nhún xuống, cuống phải nẩy lên rồi gõ theo sau, thanh nối nghiêng qua nghiêng lại giữa hai đầu nốt",
  spec: spec(DUR, {
    cong: { o: "5 5", deu: 90, r: "140O -18, 170G -18, 390S 96, 440G 96, 590G 88.5, 720G 90", s: "140O .84, 310G .84, 425S 1.09, 490G 1.09, 620G .97, 750G 1", tx: "140O -.4667, 310G -.4667, 425S -.16, 510G -.16, 660G 0", ty: "140O -.4667, 310G -.4667, 425S 0" },
    ct: { o: "7.6667 18.3333", ty: ghi(L) },
    cp: { o: "19.6667 16.3333", ty: ghi(R) },
    dt: { o: "7.6667 18.3333", up: "ct", r: "320G 0, 490S -9, 530G -9, 690S 4, 830S 0" },
    dp: { o: "19.6667 16.3333", up: "cp", r: "280G 0, 430S 6, 600S -10, 640G -10, 770S 3, 860S 0" },
    // Xiên dọc thuần = xoay g + xiên g + co (1/cos g, cos g).
    thanh: { o: "7.6667 9.3333", ty: ghi(L), r: ghi((t) => do_(goc(t))), k: ghi((t) => do_(goc(t))), sx: ghi((t) => 1 / Math.cos(goc(t))), sy: ghi((t) => Math.cos(goc(t))) },
  }, { tron: true }),
  ve: {
    outline: net("ct", CT) + net("cp", CP) + net("thanh", THANH) + net("dt", DT) + net("dp", DP) + net("cong", CONG, 2),
    "outline-duo": mang("thanh", NEN, 2, 'opacity=".3"') + mang("dt", DT, 2, 'opacity=".3"') + mang("dp", DP, 2, 'opacity=".3"') + net("ct", CT) + net("cp", CP) + net("thanh", THANH) + net("dt", DT) + net("dp", DP) + net("cong", CONG),
    fill: khoi(1) + net("cong", CONG, 2),
    "fill-duo": mo(0.4, khoi(2)) + net("cong", CONG),
  },
};
