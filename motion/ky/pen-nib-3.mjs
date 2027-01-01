import { spec, net, mang, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { DU, daiDu, mauDuong, yenDong } from "./chats.mjs";
import { doc } from "./pen-writing.mjs";
const NGOI = "M20.3213 10.7427L18.1987 16.7373C18.0427 17.1773 17.6693 17.504 17.212 17.5973L7.6694 19.572C6.9654 19.7173 6.3414 19.0947 6.488 18.3907L8.4627 8.848C8.5574 8.3907 8.884 8.0173 9.3227 7.8613L15.3173 5.7387", THANH = "M15.328 3.0613L14.9267 3.4626C14.4053 3.984 14.4053 4.828 14.9267 5.348L17.8187 8.24L20.7107 11.132C21.232 11.6533 22.076 11.6533 22.596 11.132L22.9973 10.7307", KHE = "M13.3333 12.7267L6.76 19.3", LO = "M13.3333 13.7267C13.8856 13.7267 14.3333 13.2787 14.3333 12.7267C14.3333 12.1747 13.8856 11.7267 13.3333 11.7267C12.7811 11.7267 12.3333 12.1747 12.3333 12.7267C12.3333 13.2787 12.7811 13.7267 13.3333 13.7267Z";
const CONG = "M2.4844 18.1775C1.4153 17.1185 1.1011 16.1835 1.036 15.472C.804 12.9067 3.6693 11.5373 3.6507 8.6747C3.6387 6.8387 2.4453 5.3533 1.472 4.4053";
const KHOI = "M14.3533 5.02L8.9893 6.9187C8.224 7.1893 7.6467 7.8507 7.4827 8.6453L5.508 18.188C5.444 18.4973 5.4613 18.8107 5.54 19.1053L11.408 13.2373C11.364 13.0733 11.3333 12.904 11.3333 12.7253C11.3333 11.6227 12.2307 10.7253 13.3333 10.7253C14.436 10.7253 15.3333 11.6227 15.3333 12.7253C15.3333 13.828 14.436 14.7253 13.3333 14.7253C13.156 14.7253 12.9867 14.6947 12.8213 14.6507L6.9547 20.5173C7.1213 20.5613 7.2907 20.592 7.464 20.592C7.6 20.592 7.736 20.5787 7.872 20.5507L17.4133 18.576C18.208 18.412 18.8707 17.8347 19.14 17.0707L21.0387 11.7067L14.3533 5.02Z";
const THANHF = "M21.6547 12.5227C21.0573 12.5227 20.46 12.296 20.0053 11.84L14.2213 6.056C13.78 5.6147 13.5373 5.0293 13.5373 4.4067C13.5373 3.784 13.78 3.1973 14.2213 2.756L14.6227 2.3547C15.0133 1.964 15.6467 1.964 16.0373 2.3547C16.428 2.7453 16.428 3.3787 16.0373 3.7693L15.636 4.1707C15.5507 4.256 15.5387 4.3547 15.5387 4.4067C15.5387 4.4587 15.552 4.5573 15.636 4.6427L21.42 10.4267C21.5507 10.5574 21.7627 10.556 21.892 10.4267L22.292 10.0253C22.6827 9.6333 23.316 9.6347 23.7067 10.0253C24.0973 10.4147 24.0973 11.0493 23.7067 11.44L23.3053 11.8413C22.8507 12.2973 22.252 12.5227 21.6547 12.5227Z";
const KHOID = "M14.9835 4.796C15.3469 4.6673 15.7519 4.759 16.0244 5.0315L21.0284 10.0356C21.3009 10.3081 21.3927 10.7131 21.264 11.0764L19.1413 17.0711C18.8692 17.8387 18.2163 18.4124 17.4133 18.5768L17.4119 18.5771L7.872 20.5512C7.4659 20.6351 7.3147 20.1595 7.6079 19.8663L12.5433 14.9309C12.7116 14.7627 12.9567 14.7056 13.1942 14.7219C13.2402 14.7251 13.2865 14.7267 13.3333 14.7267C14.438 14.7267 15.3333 13.8308 15.3333 12.7267C15.3333 11.6226 14.438 10.7267 13.3333 10.7267C12.2286 10.7267 11.3333 11.6226 11.3333 12.7267C11.3333 12.7734 11.3349 12.8198 11.3381 12.8658C11.3544 13.1033 11.2974 13.3484 11.129 13.5168L6.1955 18.4503C5.9002 18.7456 5.4223 18.5929 5.5095 18.1845L7.4834 8.6453C7.6492 7.8447 8.221 7.1917 8.9876 6.9191L14.9835 4.796Z";
const THANHD = "M14.6209 2.3542C15.0115 1.9637 15.6445 1.9637 16.0351 2.3542L23.7044 10.0236C24.0949 10.4141 24.0949 11.0473 23.7044 11.4378L23.304 11.8382C22.3927 12.7512 20.9147 12.7503 20.0036 11.8391L14.2204 6.056C13.3074 5.1447 13.3083 3.6667 14.2196 2.7555L14.6209 2.3542Z";
// Nét cong gần như lặp lại chính nó sau DAI đơn vị, nên nối nhiều bản liền nhau thành một dải mực dài; dải chạy lên đúng một bước thì trùng lại hình cũ.
const P0 = mauDuong(CONG, 0.05).reverse(), TREN = 4.4053, DUOI = 18.1775;
const x0 = (y) => { const i = Math.max(1, P0.findIndex((p) => p[1] >= y) >>> 0); const j = Math.min(i, P0.length - 1), [a, b] = [P0[j - 1], P0[j]]; return a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]); };
const DAI = DUOI - P0.find((p) => p[0] >= 2.4844)[1], LECH = x0(TREN + DAI) - x0(TREN);
const tho = (y) => { if (y < TREN) return x0(y + DAI) - LECH; if (y > DUOI) return y - DAI > DUOI ? x0(y - 2 * DAI) : x0(y - DAI); const u = Math.max(0, (y - TREN - DAI) / (DUOI - TREN - DAI)), k = u * u * (3 - 2 * u); return x0(y) * (1 - k) + (k ? x0(y - DAI) * k : 0); };
// Chỗ nối hai bản được vuốt cho trơn, lệch hình gốc dưới 0,1.
export const dai = (y) => { const m = (((y - 17.6) % DAI) + DAI * 1.5) % DAI - DAI / 2, k = Math.max(0, 1 - (m / 2.4) ** 2) ** 2; if (!k) return tho(y); let a = 0, b = 0; for (let i = -10; i <= 10; i++) { const w = Math.exp(-((i / 5) ** 2) / 2); a += w * tho(y + i * 0.16); b += w; } return tho(y) * (1 - k) + (a / b) * k; };
const MOC = 17.6, BUOC = 0.6;
const khucDai = (tu, den) => { const N = Math.ceil(Math.abs(den - tu) / BUOC), h = (den - tu) / N, f = (y) => (dai(y + 0.03) - dai(y - 0.03)) / 0.06, s = (...v) => v.map((n) => +n.toFixed(3)).join(" "); let o = `M${s(dai(tu), tu)}`; for (let i = 0; i < N; i++) { const a = tu + i * h, b = a + h; o += `C${s(dai(a) + (f(a) * h) / 3, a + h / 3)} ${s(dai(b) - (f(b) * h) / 3, b - h / 3)} ${s(dai(b), b)}`; } return o; };
const LEN = khucDai(MOC, 1), XUONG = khucDai(MOC, 36);
const thuoc = (d) => { const P = mauDuong(d), D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const T = D.at(-1) + daiDu(P.at(-1)), dau = Math.sign(P.at(-1)[1] - P[0][1]); return (y) => { const i = Math.max(1, P.findIndex((p) => (p[1] - y) * dau >= 0)), k = Math.min(1, Math.max(0, (y - P[i - 1][1]) / (P[i][1] - P[i - 1][1]))); return (1 - (D[i - 1] + (D[i] - D[i - 1]) * k) / T) / 1.01; }; };
const dl = thuoc(LEN), dx = thuoc(XUONG);
/** Dải mực chạy lên như băng ghi. chay: dãy mốc phần đã chạy (1 là đủ một bước, tối đa 2); bam: ngòi bám vào cuối nét (0 đến 1); keo: cuối nét bị ngòi kéo xuống thêm; nhac: ngòi nhấc thêm [tx, ty]; r: ngả, quanh mũi ngòi; lac: đuôi ngòi vẫy theo sóng; cach: mũi ngòi so với cuối nét; hep: ngòi sát vào nét hơn khi lượn sang phải (giữ thanh ngang trong khung); som: đuôi ngả trước mũi bao nhiêu ms, để má ngòi tránh kịp bụng sóng. */
export const bangGhi = (dur, { chay, bam, keo, nhac: [nx, ny], r, lac, cach = [1.4, 0.35], hep = 0, som = 0 }) => {
  const S0 = doc(dur, chay), moc = Array.from({ length: dur }, (_, t) => t).find((t) => S0(t) > 1), qua = moc ? [moc - 1, moc] : [], S = (t) => (S0(t) > 1 ? S0(t) - 1 : S0(t)), B = doc(dur, bam), K = doc(dur, keo), X = doc(dur, nx), V = doc(dur, ny), R = doc(dur, r), op = yenDong(dur), mui = (t) => dai(DUOI + K(t) + S(t) * DAI);
  return {
    ngoi: khung(dur, "6.49 19.57", undefined, (t) => ({ tx: X(t) + B(t) * (mui(t) + cach[0] - hep * (mui(t) - 1.04) - 6.49), ty: V(t) + B(t) * (DUOI + K(t) + cach[1] - 19.57), r: R(t) - B(t) * lac * (mui(t + som) - 2.35) })),
    yen: { o: "12 12", op: op.yen },
    len: { ...khung(dur, "12 12", undefined, (t) => ({ ty: -S(t) * DAI, d: dl(TREN + S(t) * DAI) }), qua), op: op.dong },
    xuong: { ...khung(dur, "12 12", undefined, (t) => ({ ty: -S(t) * DAI, d: dx(DUOI + K(t) + S(t) * DAI) }), qua), op: op.dong },
  };
};
const cong = (c) => net("yen", CONG, c) + net("len", LEN + DU, c, AN) + net("xuong", XUONG + DU, c, AN);
const DUR = 960;
export default {
  y: "Ngòi ghé sang chạm cuối nét cong, lượn trái phải như kim máy ghi, nét mực chạy ngược lên thành sóng theo đúng tay ngòi, rồi ngòi nhấc về chỗ",
  spec: spec(DUR, bangGhi(DUR, {
    chay: "160L 0, 560S 1", bam: "15L 0, 155S 1, 575L 1, 790G .04, 948L .04, 958L 0", keo: "1L 0", nhac: ["1L 0", "90S -1.2, 165S 0, 570L 0, 660S -1.2, 760S 0"], r: "55L 0, 185S 16, 560L 16, 715G -2, 870G 0", lac: 11, cach: [1.95, 0.35], hep: 0.27, som: 26,
  }), { tron: true }),
  ve: {
    outline: cong(2) + net("ngoi", KHE, 2) + net("ngoi", NGOI) + net("ngoi", THANH) + mang("ngoi", LO, 2) + net("ngoi", LO, 2),
    "outline-duo": mang("ngoi", NGOI, 2, 'opacity=".3"') + cong(1) + net("ngoi", KHE) + net("ngoi", NGOI) + net("ngoi", THANH) + mang("ngoi", LO) + net("ngoi", LO),
    fill: mang("ngoi", KHOI) + mang("ngoi", THANHF, 2) + cong(2),
    "fill-duo": mang("ngoi", KHOID, 2, 'opacity=".4"') + mang("ngoi", THANHD) + cong(1),
  },
};
