import { spec, net, mang, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
const DAU = "M10.6667 11C13.0599 11 15 9.0599 15 6.6667 15 4.2734 13.0599 2.3333 10.6667 2.3333 8.2734 2.3333 6.3333 4.2734 6.3333 6.6667 6.3333 9.0599 8.2734 11 10.6667 11Z", VAI = "M2.604 18.6667C4.3347 16.056 7.3 14.3333 10.6667 14.3333";
const NON = "M6.4309 5.7481C7.7691 6.1771 11.2695 6.7571 14.9053 5.7615 14.4891 3.8028 12.7495 2.3333 10.6667 2.3333 8.5886 2.3333 6.8522 3.7961 6.4309 5.7481Z";
const LAP = "M19.9 21.6667H11.6667L14.1573 16.0627C14.264 15.8213 14.5027 15.6667 14.7667 15.6667H21.9747C22.4573 15.6667 22.78 16.1627 22.584 16.604L20.5093 21.2707C20.4027 21.512 20.164 21.6667 19.9 21.6667Z", DE = "M11.6667 21.6667H7.6667";
const LAPD = "M14.7667 14.6667C14.1197 14.6667 13.4964 15.0568 13.2382 15.6724L11.017 20.6667H7.6667C7.1144 20.6667 6.6667 21.1144 6.6667 21.6667 6.6667 22.2189 7.1144 22.6667 7.6667 22.6667H11.6667 19.9C20.572 22.6667 21.1615 22.2605 21.4233 21.6719L23.4968 17.0163C23.9836 15.9233 23.1907 14.6667 21.9747 14.6667H14.7667Z";
const NHO = "m4.6573 11.3587-1.2613-.42-.4213-1.2627c-.136-.408-.812-.408-.948 0l-.4213 1.2627-1.2613.42c-.204.068-.3427.2587-.3427.4747s.1387.4067.3427.4747l1.2613.42.4213 1.2627c.068.204.2587.3413.4733.3413s.4067-.1387.4733-.3413l.4213-1.2627 1.2613-.42c.204-.068.3427-.2587.3427-.4747s-.1387-.4067-.3427-.4747Z", LON = "m23.544 8.7013-1.684-.5613-.5613-1.684c-.1827-.544-1.0827-.544-1.2653 0l-.5613 1.684-1.684.5613c-.272.0907-.456.3453-.456.632s.184.5413.456.632l1.684.5613.5613 1.684c.0907.272.3467.456.6333.456s.5413-.184.6333-.456l.5613-1.684 1.684-.5613c.272-.0907.456-.3453.456-.632s-.184-.5413-.456-.632Z", CHAM = "M20 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z";
const DAUD = "M10.6667 12C13.6121 12 16 9.6105 16 6.6667 16 3.7228 13.6121 1.3333 10.6667 1.3333 7.7212 1.3333 5.3333 3.7228 5.3333 6.6667 5.3333 9.6105 7.7212 12 10.6667 12Z", VAID = "M1.7703 18.1145C3.8472 14.9784 7.2641 13.3291 10.6768 13.3322 14.0828 13.3353 17.4903 14.9847 19.5631 18.1145 19.7664 18.4216 19.7845 18.8155 19.6103 19.1399 19.436 19.4643 19.0976 19.6667 18.7293 19.6667H2.604C2.2358 19.6667 1.8973 19.4643 1.7231 19.1399 1.5488 18.8155 1.5669 18.4216 1.7703 18.1145Z", NOND = "M15.8936 5.601C10.7741 7.1219 6.9409 6.0775 5.4837 5.4054 6.0506 3.0695 8.1562 1.3333 10.6669 1.3333 13.2472 1.3333 15.3997 3.1671 15.8936 5.601Z";
// Dải mũ ôm quanh đầu; vành mũ là đoạn nét nối tiếp dải, chìa ra ngoài. B(x): độ cao của dải tại x (nửa trái, bên phải lấy đối xứng).
const TAM = 10.6667, cat = (p, u) => { const l = (a, b) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], [a, b, c] = [l(p[0], p[1]), l(p[1], p[2]), l(p[2], p[3])], d = l(a, b), e = l(b, c), g = l(d, e); return [[p[0], a, d, g], [g, e, c, p[3]]]; };
const TRAI = [[10.6667, 6.3333], [8.156, 6.3333], [5.7814, 5.7546], [3.6667, 4.7253]], U = 0.6, [TRONG, NGOAI] = cat(TRAI, U), c = (p) => `C${p.slice(1).map((q) => q.map((v) => v.toFixed(4)).join(" ")).join(" ")}`;
const B = (dx) => { let a = 0, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (TAM - cat(TRAI, m)[0][3][0] < dx) a = m; else b = m; } return cat(TRAI, a)[0][3][1]; };
const DAI = `M14.9053 5.7653C13.5547 6.136 12.1333 6.3333 10.6667 6.3333${c(TRONG)}`, VANH = `M${NGOAI[0].map((v) => v.toFixed(4)).join(" ")}${c(NGOAI)}`;
const CHAN = TAM - NGOAI[0][0], MUI = TAM - 3.6667, soi = (d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${(2 * TAM - x).toFixed(4)} ${y}`), VANHP = soi(VANH);
const TRUOC = `M${(TAM - CHAN + 0.3).toFixed(3)} 5.9C8 7.75 13.4 7.75 ${(TAM + CHAN - 0.3).toFixed(3)} 5.9Q${TAM} 7 ${(TAM - CHAN + 0.3).toFixed(3)} 5.9Z`;
/** Mũ xoay một vòng quanh trục dọc của đầu: `goc` là dãy mốc góc (0 là vành ở bên trái, 90 là vành ở trước mặt, 180 là bên phải, 270 là sau gáy). Vành luôn dày đủ nét, chỉ dài ngắn và trượt theo dải mũ. */
export const xoayMu = (dur, goc) => {
  const G = track("r", goc, dur), g = (t) => (tai(G, t) * Math.PI) / 180;
  const ben = (dau) => khung(dur, `${dau < 0 ? NGOAI[0][0] : 2 * TAM - NGOAI[0][0]} ${NGOAI[0][1]}`, "dau", (t) => {
    const co = Math.cos(g(t)) * -dau, sn = Math.sin(g(t)), k = Math.max(0, co), x = CHAN * k, truoc = Math.max(0, sn);
    return { tx: dau * (x - CHAN), ty: B(x) - NGOAI[0][1] + truoc * 0.9, d: Math.min(1, (1 - k) / 1.01), op: k > (sn < -0.02 ? 0.57 : 0.03) ? 1 : 0 };
  });
  return { vanh: ben(-1), vanhp: ben(1), truoc: khung(dur, `${TAM} 6`, "dau", (t) => { const s = Math.sin(g(t)); return { sy: Math.max(0.05, s), tx: -Math.cos(g(t)) * 1.1, op: s > 0.25 ? 1 : 0 }; }) };
};
/** Nhịp xoay: vút qua bên trái, chậm lại lúc vành ngang trước mặt và sang bên phải, rồi vút qua sau gáy về chỗ. Nối các mốc bằng đường cong trơn, không khựng. */
export const nhipXoay = (lay, qua) => {
  const M = [[160, lay], [250, 38], [325, 84], [400, 132], [470, 182], [545, 285], [600, 350], [640, 360 + qua]], n = M.length, S = M.slice(1).map((m, i) => (m[1] - M[i][1]) / (m[0] - M[i][0]));
  const D = M.map((_, i) => (i === 0 || i === n - 1 ? 0 : (2 * S[i - 1] * S[i]) / (S[i - 1] + S[i]))), o = [`130O ${lay}`, `160L ${lay}`];
  for (let t = 172; t <= 640; t += 12) { const i = Math.min(n - 2, M.findLastIndex((m) => m[0] <= t)), h = M[i + 1][0] - M[i][0], u = (t - M[i][0]) / h; o.push(`${t}L ${((1 + 2 * u) * (1 - u) ** 2 * M[i][1] + u * (1 - u) ** 2 * h * D[i] + u * u * (3 - 2 * u) * M[i + 1][1] + u * u * (u - 1) * h * D[i + 1]).toFixed(2)}`); }
  return `${o.join(", ")}, 790G 360`;
};
const DUR = 1000, loe = (a, to) => ({ deu: 90, s: `${a - 130}G .7, ${a}L .7, ${a + 110}O ${to}, ${a + 150}L ${to}, ${a + 310}G 1`, r: `${a - 130}G -15, ${a}L -15, ${a + 190}S 96, ${a + 320}G 90` });
const AN = 'data-an="" opacity="0"', TRAN = 'stroke-width="2" stroke-linejoin="round" stroke="currentColor"';
const mu = net("dau", DAI) + net("vanh", VANH) + net("vanhp", VANHP, 1, AN) + `<g data-an="" data-part="truoc" opacity="0"><path fill="currentColor" ${TRAN} d="${TRUOC}"/></g>`;
const dom = (k) => mang("nho", NHO, k) + mang("lon", LON, k) + mang("cham", CHAM, k), lap = net("lap", LAP) + net("lap", DE);
export default {
  y: "Vặn ngược mũ nồi rồi xoay vụt trọn một vòng quanh đầu, vành mũ quét ngang mặt, lướt qua đâu thì đốm sáng ở đó loé lên, máy tính nảy theo",
  spec: spec(DUR, {
    dau: { o: "10.6667 12", r: "140O 4, 165L 4, 440S -5, 640G 3, 830G 0", tx: "140O -.4, 165L -.4, 440S .5, 640G 0" },
    ...xoayMu(DUR, nhipXoay(-20, 12)),
    vai: { o: "10.6667 19.6667", ty: "175L 0, 420S .6, 680L .5, 850G 0" },
    lap: { o: "15.6667 22.6667", ty: "425L 0, 530O .9, 570L .9, 710O -.5, 850G 0" },
    cham: { o: "19 3", s: "375L 1, 480O 1.4, 530L 1.4, 730G 1", tx: "375L 0, 480O 2.2, 530L 2.2, 730G 0", ty: "375L 0, 480O -.9, 530L -.9, 730G 0" },
    lon: { o: "20.6667 9.3333", ...loe(425, 1.1), tx: "60G -.16, 425L -.16, 535O -.48, 575L -.48, 740G -.2, 980L -.2, 998G 0", ty: "425L 0, 535O .2, 575L .2, 740G 0" },
    nho: { o: "2.5 11.8333", ...loe(590, 1.15), tx: "60G .16, 590L .16, 700O .62, 740L .62, 900G .2, 980L .2, 998G 0", ty: "590L 0, 700O -.55, 740L -.55, 900G 0" },
  }, { tron: true }),
  ve: {
    outline: net("dau", DAU) + mu + net("vai", VAI) + lap + dom(2),
    "outline-duo": mang("dau", NON, 2, 'opacity=".3"') + mang("lap", LAP, 2, 'opacity=".3"') + net("dau", DAU) + mu + net("vai", VAI) + lap + dom(1),
    fill: net("dau", DAU) + mang("dau", NON) + mu + net("vai", VAI) + mang("lap", LAPD) + dom(2),
    "fill-duo": mang("vai", VAID, 2, 'opacity=".4"') + mang("dau", DAUD, 2, 'opacity=".4"') + mang("dau", NOND) + mu + mang("lap", LAPD) + dom(1),
  },
};
