import { spec, net, mang, mo, track, AN } from "./_dung.mjs";
import { DU, daiDu, yenDong } from "./chats.mjs";
import { khung, tai } from "./file.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
// Sợi dây cắt ở giữa hai vòng uốn, mỗi vòng ba khớp: khúc sau choãi ra quanh ba khớp ấy, mỗi khớp một phần ba góc, nên chỉ thấy vòng uốn chưa bẻ đủ chứ không thấy gãy góc.
const DAU = "M14.6467 7.2293L8.2827 13.5933C7.5013 14.3747 7.5013 15.6413 8.2827 16.4213C9.064 17.2027 10.3307 17.2027 11.1107 16.4213L17.7107 9.8213", CUOI = [20.3027, 12.8853];
const TREN = [[17.7107, 9.8213], [19.2733, 8.2587], [19.2733, 5.7267], [17.7107, 4.164], [16.148, 2.6013], [13.616, 2.6013], [12.0533, 4.164]], DUOI = [[5.4533, 10.764], [3.1107, 13.1067], [3.1107, 16.9067], [5.4533, 19.2493], [7.796, 21.592], [11.596, 21.592], [13.9387, 19.2493]];
const DAY = `${DAU}C${TREN.slice(1).join(" ")}L${DUOI[0].join(" ")}C${DUOI.slice(1).join(" ")}L${CUOI.join(" ")}`;
/** Cắt đôi một đường cong bậc ba. */
const doi = (p) => { const g = (a, b) => a.map((v, i) => +((v + b[i]) / 2).toFixed(5)), a = g(p[0], p[1]), b = g(p[1], p[2]), c = g(p[2], p[3]), d = g(a, b), e = g(b, c), f = g(d, e); return [[p[0], a, d, f], [f, e, c, p[3]]]; };
const C = ([, ...p]) => `C${p.map((q) => q.join(" ")).join(" ")}`, [T1, T2] = doi(TREN.slice(0, 4)), [T3, T4] = doi(TREN.slice(3)), [D1, D2] = doi(DUOI.slice(0, 4)), [D3, D4] = doi(DUOI.slice(3));
// Bảy khúc: khúc 0 là móc trong, khúc sau bắt đầu ở khớp sau.
const KHOP = [T1[3], T2[3], T3[3], D1[3], D2[3], D3[3]], M = (p, d) => `M${p.join(" ")}${d}`;
const KHUC = [DAU + C(T1), M(KHOP[0], C(T2)), M(KHOP[1], C(T3)), M(KHOP[2], `${C(T4)}L${DUOI[0].join(" ")}${C(D1)}`), M(KHOP[3], C(D2)), M(KHOP[4], C(D3)), M(KHOP[5], `${C(D4)}L${CUOI.join(" ")}`)], HET = [...KHOP, CUOI];
const KHOI = "M21.0107 12.1787c-.3907-.3907-1.024-.3907-1.4147 0l-6.364 6.364c-1.888 1.888-5.1827 1.888-7.0707 0-.944-.944-1.4653-2.2-1.4653-3.536s.5213-2.5907 1.4653-3.5347L12.76 4.872c1.168-1.168 3.0733-1.1693 4.244 0 1.1693 1.1693 1.1693 3.0733 0 4.2427l-6.6 6.6c-.3907.3893-1.024.3893-1.4147 0-.3893-.3893-.3893-1.0253 0-1.4147l6.3627-6.364c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-6.3627 6.364c-.5667.5667-.8787 1.32-.8787 2.1213s.312 1.556.8787 2.1213c1.1707 1.1693 3.0747 1.1693 4.2427 0l6.6-6.6c1.948-1.9493 1.948-5.1213 0-7.0707-1.8893-1.8907-5.1853-1.888-7.072 0L4.748 10.0573c-1.3227 1.3213-2.0507 3.08-2.0507 4.9493s.728 3.628 2.0507 4.9493c1.3213 1.3227 3.08 2.0507 4.9493 2.0507s3.628-.728 4.9493-2.0507l6.364-6.364c.3907-.3907.3907-1.024 0-1.4147Z";
const DO = 180 / Math.PI, DAI = KHUC.map(dodai), MOC = DAI.reduce((m, l) => [...m, m.at(-1) + l], [0]), TONG = MOC[7], CO = MOC[2];
/** Bẻ dây: day là dãy mốc phần dây đã tuột vào (0 đủ dây, -1 tuột tới giữa vòng trên); choai: góc choãi của [vòng trên, vòng ngoài]; root: cả chiếc kẹp. */
export const beDay = (dur, { day, choai, root }) => {
  const D = track("tx", day, dur), G = choai.map((s) => track("r", s, dur)), op = yenDong(dur), ra = (t) => TONG + tai(D, t) * (TONG - CO);
  const phan = KHUC.map((_, i) => {
    if (!i) return { o: "12 12", op: op.dong };
    const l = DAI[i], them = daiDu(HET[i]), k = KHOP[i - 1];
    let tat = 5, hien; while (tat < dur && ra(tat) > MOC[i]) tat++; hien = tat; while (hien < dur && ra(hien) <= MOC[i]) hien++;
    return {
      // Vị trí khớp i sau khi mọi khớp trước đã choãi.
      ...khung(dur, k.join(" "), undefined, (t) => {
        let g = 0, x = KHOP[0][0], y = KHOP[0][1];
        for (let j = 0; j < i; j++) { if (j) { const a = KHOP[j][0] - KHOP[j - 1][0], b = KHOP[j][1] - KHOP[j - 1][1], c = Math.cos(g / DO), n = Math.sin(g / DO); x += a * c - b * n; y += a * n + b * c; } g += tai(G[j < 3 ? 0 : 1], t) / 3; }
        return { tx: x - k[0], ty: y - k[1], r: g, d: (1 - Math.min(l, Math.max(0, ra(t) - MOC[i])) / (l + them)) / 1.01 };
      }),
      // Khúc chưa ra thì tắt hẳn, để đầu tròn của nó không ló trước đầu dây.
      op: hien > tat ? `0L 0, 1L 1, ${tat}L 1, ${tat + 1}L 0, ${hien}L 0, ${hien + 1}L 1, ${dur - 3}L 1, ${dur - 2}L 0` : op.dong,
    };
  });
  return { root: { o: "12 12", ...root }, yen: { o: "12 12", op: op.yen }, ...Object.fromEntries(phan.map((p, i) => [`k${i}`, p])) };
};
const day = (c = 1, yen = net("yen", DAY, c)) => yen + KHUC.map((d, i) => net(`k${i}`, i ? chia(d) + DU : d, c, AN)).join("");
const DUR = 920;
export default {
  y: "Dây thép tuột ra còn cái móc trong, rồi chạy ra lại từ trong ra ngoài: vòng trên còn choãi thì bẻ ập vào, vòng ngoài choãi rộng hơn bẻ ập theo, cả chiếc kẹp nẩy lên vì sức bật rồi yên",
  spec: spec(DUR, beDay(DUR, {
    day: "190S -.9, 205L -.9, 480S 0", choai: ["190S 10, 270L 10, 385F -3, 520G 0", "190S 16, 430L 16, 550F -5, 680G 1.5, 800G 0"],
    root: { r: "190S -7, 430G -4, 550F 8, 700G -2, 860G 0", tx: "190S -.4, 550F -.5, 700G 0", ty: "190S .5, 440G .3, 560F -.6, 710G .2, 860G 0" },
  }), { tron: true }),
  ve: { outline: day(), "outline-duo": day(), fill: day(1, mang("yen", KHOI)), "fill-duo": mo(0.4, day(2, mang("yen", KHOI, 2))) },
};
