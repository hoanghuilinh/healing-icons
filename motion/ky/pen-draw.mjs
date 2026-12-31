import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { DU, daiDu, mauDuong, yenDong } from "./chats.mjs";
import { khung } from "./file.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
const BUT = "m9.6667 14.3333 4.2113-1.6317 4.7277-6.8221c.7053-1.0347.4387-2.4467-.596-3.152h0c-1.0347-.7053-2.4467-.4387-3.152.596l-4.7277 6.8221-.4633 4.1876Z";
const BUTT = "m19.8541 3.8177c-.1459-.7708-.5827-1.4381-1.2305-1.8796-1.336-.9115-3.1673-.5657-4.0703.7597l-5.2005 7.2949c-.0657.0924-.1075.2005-.1197.3132l-.4629 4.1875c-.0253.2317.0716.4603.2565.6023.1185.0912.2617.138.4063.138.0813 0 .1628-.0149.2409-.0449l4.2109-1.6315c.1211-.0469.2265-.1289.3021-.2351l5.2083-7.306c.4415-.6477.6041-1.4284.4589-2.1985Z";
// Hai nửa vòng trứng, cả hai vẽ từ miệng vòng (chỗ thân bút gác qua) xuống đáy; TRAIN là nửa trái vẽ ngược từ đáy lên, theo đúng chiều ngòi đi.
const TRAI = "M14.0861 4.4177C10.6197 3.0026 5.3886 2.4076 3.1666 6.6666C0.4593 11.8557 4.8333 17.9999 9.3333 19.9999", TRAIN = "M9.3333 19.9999C4.8333 17.9999 0.4593 11.8557 3.1666 6.6666C5.3886 2.4076 10.6197 3.0026 14.0861 4.4177", PHAI = "M17.9425 6.8575C20.3955 9.076 22.4748 12.4787 21.25 16C19.9341 19.7833 15.0556 18.4722 13.3333 17.3333";
const TRAIF = "m9.3327 21c-.1355 0-.2735-.0273-.4056-.086-3.1361-1.3939-5.8959-4.3945-7.03-7.6439-.8665-2.4824-.7337-4.9257.3828-7.0664C4.7207 1.5267 10.3672 1.8196 14.4641 3.4921c.5111.2089.7565.7923.5475 1.304-.2089.5111-.7923.7565-1.304.5475-1.2012-.4896-7.3105-2.7083-9.6543 1.7852-1.0801 2.0703-.7416 4.1244-.2676 5.4824.946 2.7103 3.3385 5.3125 5.9537 6.4747.5045.2247.7317.8157.5079 1.3203-.166.3724-.5312.5937-.9147.5937Z";
const PHAIF = "m17.4297 19.5137c-1.8672 0-3.7083-.7252-4.6477-1.3464-.4609-.3047-.5872-.9251-.2825-1.3855.3033-.4616.9232-.5885 1.3855-.2825 1.0305.6809 3.2767 1.3471 4.8171.8243.7845-.2649 1.3092-.8053 1.6035-1.6524 1.2721-3.6576-1.6979-6.8639-3.0332-8.0723-.4101-.3704-.4415-1.0027-.0709-1.4121.3697-.4121 1.0045-.4415 1.4121-.0709 3.3977 3.0736 4.7363 6.8913 3.5813 10.2129-.4968 1.4277-1.4831 2.4271-2.8523 2.89-.6165.2083-1.2663.2949-1.9128.2949Z";
const DO = 180 / Math.PI, NGOI = [9.6667, 14.3333], TUA = [16.1, 5.45], G0 = Math.atan2(TUA[1] - NGOI[1], TUA[0] - NGOI[0]);
const em = (k) => { const u = Math.min(1, Math.max(0, k)); return u * u * (3 - 2 * u); }, tron = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const LT = dodai(TRAI), LP = dodai(PHAI);
// Điểm cách đầu nét s đơn vị trên một đường vẽ.
const diem = (d) => { const P = mauDuong(d), D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return (s) => { const i = Math.max(1, D.findIndex((x) => x >= Math.min(s, D.at(-1)))); return tron(P[i - 1], P[i], (Math.min(s, D.at(-1)) - D[i - 1]) / (D[i] - D[i - 1])); }; };
const TREN_P = diem(PHAI), TREN_T = diem(TRAIN);
/** Ngòi vẽ khép vòng trứng theo chiều kim đồng hồ: con: phần nét còn lại mỗi bên lúc lấy đà [phải, trái], tính từ miệng vòng. T: [xoá xong, bắt đầu vẽ, vẽ xong, bắt đầu nhấc, về tới chỗ].
 * Thân bút luôn gác qua miệng vòng (TUA) như gác qua khe tay, nên ngòi đi khắp vòng mà không cắt ngang nét; ngòi ở bên phải thì chỗ gác nhích sang trái để thân bút không dính nửa vòng phải. giatVe: đường về vồng lên bao nhiêu; hat: lúc về bút bay rời miệng vòng, chỉ xoay dần về góc cũ. */
export const veTrung = (dur, { con: [cp, ct], T: [a, b, c, d, e], root, nhac = 1.2, lan = 1, giatVe = [0, 0], hat = false }) => {
  const op = yenDong(dur), l1 = LP - cp, l2 = LT - ct, HO = 4.8, tong = l1 + HO + l2, di = (t) => { const u = Math.min(1, Math.max(0, (t - b) / (c - b))); return tong * (0.45 * u + 0.55 * em(u)); };
  const dau = TREN_P(cp), het = TREN_T(l2);
  const ngoi = (t) => {
    if (t <= b) { const k = em(t / a), p = tron(NGOI, dau, k); return [p[0], p[1] + lan * Math.sin(Math.PI * k)]; }
    if (t <= d) { const s = di(t); if (s < l1) return TREN_P(cp + s); if (s < l1 + HO) { const k = (s - l1) / HO, p = tron(TREN_P(LP), TREN_T(0), k); return [p[0] - 0.35 * Math.sin(Math.PI * k), p[1] - nhac * Math.sin(Math.PI * k)]; } return TREN_T(s - l1 - HO); }
    const k = em((t - d) / (e - d)), q = t > e ? em(Math.min((t - e) / 60, (dur - 20 - t) / 100)) : 0, p = tron(het, NGOI, k); return [p[0] + giatVe[0] * Math.sin(Math.PI * k) + 0.3 * q, p[1] + giatVe[1] * Math.sin(Math.PI * k) - 0.35 * q];
  };
  const d0 = (l, den) => { const L = l + daiDu(den); return (v) => (1 - Math.max(0, v) / L) / 1.01; }, dp = d0(LP, [13.3333, 17.3333]), dt = d0(LT, [9.3333, 19.9999]), dn = d0(LT, [14.0861, 4.4177]);
  let cham = b; while (di(cham) < l1 + HO) cham++;
  return {
    ...(root ? { root } : {}),
    but: khung(dur, NGOI.join(" "), undefined, (t) => { const [x, y] = ngoi(t), gx = TUA[0] - 1.1 * em((x - 11) / 8), gy = TUA[1] + 1.3 * em((9.5 - x) / 6), g = (a, b) => (Math.atan2(gy - b, gx - a) - G0) * DO; return { tx: x - NGOI[0], ty: y - NGOI[1], r: hat && t > d ? g(...het) * (1 - em((t - d) / (e - d))) : g(x, y) }; }),
    yen: { o: "12 12", op: op.yen },
    phai: { ...khung(dur, "12 12", undefined, (t) => ({ d: dp(t < b ? LP - l1 * em((t + 10) / (a * 0.8)) : Math.min(LP, cp + di(t))) })), op: op.dong },
    trai: { ...khung(dur, "12 12", undefined, (t) => ({ d: dt(t < c ? LT - l2 * em(t / a) : LT) })), op: op.dong },
    nguoc: { ...khung(dur, "12 12", undefined, (t) => ({ d: dn(di(t) - l1 - HO) })), op: `0L 0, ${cham}L 0, ${cham + 1}L 1, ${dur - 3}L 1, ${dur - 2}L 0` },
  };
};
const vong = (c, yen = net("yen", TRAI, c) + net("yen", PHAI, c)) => yen + net("trai", chia(TRAI) + DU, c, AN) + net("nguoc", chia(TRAIN) + DU, c, AN) + net("phai", chia(PHAI) + DU, c, AN);
const VT = (c) => vong(c, mang("yen", TRAIF, c) + mang("yen", PHAIF, c));
const DUR = 940;
export default {
  y: "Bút đưa ngòi sang bên phải làm nửa dưới vòng trứng rút lên, rồi lia một nhát vòng qua đáy sang trái vẽ khép vòng lại, đuôi bút vung ngược chiều quanh miệng vòng, xong nhấc ngòi về giữa",
  spec: spec(DUR, veTrung(DUR, { con: [14.8, 18.3], T: [190, 205, 540, 560, 800], root: { o: "12 12", r: "190S -3, 400G 0, 550G 4, 730G -1, 880G 0" } }), { tron: true }),
  ve: {
    outline: khoet(den("but", BUT), vong(1)) + net("but", BUT, 2),
    "outline-duo": khoet(den("but", BUT), vong(1)) + mang("but", BUT, 2, 'opacity=".3"') + net("but", BUT),
    fill: vong(1, mang("yen", TRAIF) + mang("yen", PHAIF)) + mang("but", BUTT, 2),
    "fill-duo": mo(0.4, VT(2)) + mang("but", BUTT),
  },
};
