import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Dùng chung cho rect-layout-grid, -2: khung có một vách dọc và hai đợt ngang tì vào vách =====
// Mỗi dáng [tren, duoi, cong, ngoai1, trong1, ngoai2, trong2]: đầu trên, đầu dưới của vách dời xa cột, bụng vách cong thêm; độ cao hai đợt ở đầu vách khung (ngoai) và đầu tì vách dọc (trong). Đầu trong luôn tính từ chính vách dọc, đầu ngoài nằm trên viền nên không hở.
// Toạ độ viết cho cột bên trái; cột bên phải thì soi gương.
const A = 2.6667, B = 21.3333, KHUNG = "M5.6667 20.3333H18.3333C19.8061 20.3333 21 19.1395 21 17.6667V6.3333C21 4.8606 19.8061 3.6667 18.3333 3.6667H5.6667C4.1939 3.6667 3 4.8606 3 6.3333V17.6667C3 19.1395 4.1939 20.3333 5.6667 20.3333Z", KHUNGT = "M18.3333 2.6667H5.6667C3.6416 2.6667 2 4.3083 2 6.3333V17.6667C2 19.6917 3.6416 21.3333 5.6667 21.3333H18.3333C20.3584 21.3333 22 19.6917 22 17.6667V6.3333C22 4.3083 20.3584 2.6667 18.3333 2.6667Z";
const hinhLuoi = (phai) => {
  const p = (n) => (...a) => a.map((v, i) => `${+(i % 2 || !phai ? v : 24 - v).toFixed(n) + 0}`.replace(/^(-?)0\./, "$1.")).join(" "), so = (v) => (v.some(Boolean) ? 1 : 4);
  const cot = ([t, b, c], x0) => { const f = (y) => { const u = (y - A) / (B - A); return x0 + t + (b - t) * u + 4 * c * u * (1 - u); }; return { f, doc: (y1, y2, dx, P) => (c ? `Q${P(2 * f((y1 + y2) / 2) - (f(y1) + f(y2)) / 2 + dx, (y1 + y2) / 2)} ${P(f(y2) + dx, y2)}` : `L${P(f(y2) + dx, y2)}`) }; };
  const dot = (v, g = 0) => [[9 - g + v[3], 9 - g + v[4]], [15 + g + v[5], 15 + g + v[6]]]; // ở Fill, Fill Duo hai đợt cách nhau rộng hơn 2/3 mỗi bên
  return {
    /** Ba nét trong lòng khung (Outline); dai: vẽ dài ra khỏi khung để làm khe khoét (Fill). */
    net: (v, dai = 0, g = 0) => { const P = p(so(v)), c = cot(v, 10.3333), a = 3.6667 - dai, b = 20.3333 + dai; return `M${P(c.f(a), a)}${c.doc(a, b, 0, P)}${dot(v, g).map(([o, i]) => `M${P(c.f(i), i)}L${P(21 + dai, o + ((o - i) * dai) / (21 - c.f(i)))}`).join("")}`; },
    /** Phần của khoang cột đổi theo vách, chồng hơn 2 đơn vị lên `goc` (phần đứng yên có hai góc bo) để không hở sọc. no 0: nền trong viền, 1: tới mép ngoài. */
    cot: (v, no) => { const P = p(so(v)), c = cot(v, 10.3333), a = 3.6667 - no, b = 20.3333 + no; return `M${P(c.f(a), a)}${c.doc(a, b, 0, P)}L${P(5.7, b)}L${P(3.7, b - 1.6)}L${P(3.7, a + 1.6)}L${P(5.7, a)}Z`; },
    /** Phần cột đứng yên, và tấm nền bên kia nằm dưới khoang cột. */
    goc: (no) => { const P = p(4), a = 3.6667 - no, b = 20.3333 + no, r = 2.6667 + no, k = r * 0.4477, x = 3 - no; return `M${P(6.3, a)}L${P(6.3, b)}L${P(x + r, b)}C${P(x + k, b, x, b - k, x, b - r)}L${P(x, a + r)}C${P(x, a + k, x + k, a, x + r, a)}Z`; },
    kia: (() => { const P = p(4), r = 3.6667, k = r * 0.4477; return `M${P(6, A)}L${P(6, B)}L${P(22 - r, B)}C${P(22 - k, B, 22, B - k, 22, B - r)}L${P(22, A + r)}C${P(22, A + k, 22 - k, A, 22 - r, A)}Z`; })(),
    /** Ba thanh đặc của Fill Duo, hai đầu cắt phẳng theo mép khung. */
    thanh: (v) => { const P = p(so(v)), c = cot(v, 9.0002), n = (x, d) => Math.hypot(x, d) / Math.abs(x), w = n(B - A, v[1] - v[0]); return `M${P(c.f(A) - w, A)}${c.doc(A, B, -w, P)}L${P(c.f(B) + w, B)}${c.doc(B, A, w, P)}Z${dot(v, 0.6667).map(([o, i]) => { const x = c.f(i), e = n(22 - x, o - i); return `M${P(x, i - e)}L${P(x, i + e)}L${P(22, o + e)}L${P(22, o - e)}Z`; }).join("")}`; },
  };
};
/** moc: các dãy mốc số; dang(các số): ra dáng [tren, duoi, cong, ngoai1, trong1, ngoai2, trong2]; nac: nấc làm tròn của từng số (ít nấc thì nhẹ); khung: mốc của cả khung (o, tx, ty, r); phai: cột nằm bên phải. */
export const luoi = (dur, { moc, dang, nac, khung: { o = "12 12", ...khung }, phai = false }) => {
  const f = moc.map((m) => doc("tx", m, dur)), P = dangNe(dur, "v", (t) => f.map((g) => g(t)), nac, { o, up: "khung", tranh: Object.values(khung) }), H = hinhLuoi(phai), lop = (g, k, c) => lopDang(P, (v) => g(dang(v)), k, c);
  const vien = net("khung", KHUNG), trong = (c) => lop((v) => H.net(v), "net", c), cot = (no) => mang("khung", H.goc(no), 2) + lop((v) => H.cot(v, no), "mang", 2);
  return {
    spec: spec(dur, { khung: { o, ...khung }, ...P.bp }, { tron: true }),
    ve: {
      outline: trong(2) + vien, "outline-duo": mo(0.3, cot(0)) + trong(1) + vien,
      fill: khoet(lop((v) => H.net(v, 1.5, 0.6667), "net", "#000"), mang("khung", H.kia) + cot(1)),
      "fill-duo": mo(0.4, mang("khung", KHUNGT, 2)) + lop(H.thanh, "mang", 1),
    },
  };
};
/** Vách đổ nghiêng, hai đợt chúi theo: k 1 là đổ hết cỡ, âm là ngả ra sau. */
export const doVach = (k) => [4.8 * k, -1.6 * k, 0, 1.6 * k, -0.6 * k, 2.1 * k, -0.3 * k];
export default {
  y: "Tủ sách ọp ẹp: vách dọc chới với ra sau rồi đổ ập sang phải, kéo hai đợt ván chúi xuống theo, sức nặng xô cả tủ nghiêng sang phải, tủ sập chân về thì vách bật dựng lại, ván kênh lên một chút rồi nằm phẳng",
  ...luoi(900, {
    moc: ["120S -.25, 330G 1, 430L 1, 590S -.17, 740S 0"], dang: ([k]) => doVach(k), nac: [0.083],
    khung: { o: "12 20.3333", r: "200L 0, 385S 4.2, 440L 4.2, 575F -1, 700S 0" },
  }),
};
