import { spec, net, mang, track, AN } from "./_dung.mjs";
import { tai, khung } from "./file.mjs";
const LUNG = "M6.6667 19.6667H5.6667C4.1933 19.6667 3 18.4733 3 17V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667H8.1C8.8827 3.6667 9.6253 4.0107 10.132 4.6067L12.164 7H18.332C19.8053 7 20.9987 8.1933 20.9987 9.6667V11", LUNGM = "M9 19.6667" + LUNG.slice(LUNG.indexOf("H5.6667"), LUNG.indexOf("C19.8053")); // lưng lúc động: bỏ góc và cạnh phải, đáy dài thêm chui dưới mặt trước
const LUNGT = "M6.6667 20.6667h-1c-2.0227 0-3.6667-1.644-3.6667-3.6667V6.3333c0-2.0227 1.644-3.6667 3.6667-3.6667h2.4333c1.0787 0 2.096.472 2.7947 1.2933l1.7333 2.04h5.7053c2.0227 0 3.6667 1.644 3.6667 3.6667v1.3333h-2v-1.3333c0-.9187-.748-1.6667-1.6667-1.6667h-6.168c-.2933 0-.572-.1293-.7613-.3533l-2.032-2.3933c-.3173-.3733-.78-.5867-1.2707-.5867h-2.4333c-.9187 0-1.6667.748-1.6667 1.6667V17c0 .9187.748 1.6667 1.6667 1.6667h1v2Z";
const LUNGD = "M2 6.3333C2 4.3077 3.6411 2.6667 5.6667 2.6667H8.1C9.1764 2.6667 10.1975 3.1398 10.8939 3.959L12.6268 6H18.332C20.3576 6 21.9987 7.6411 21.9987 9.6667V11C21.9987 11.0524 21.9945 11.1047 21.9864 11.1565L20.9 18L18.5 20H9V20.6667H5.6667C3.6411 20.6667 2 19.0256 2 17V6.3333Z";
const MAT = "M21.5307 17.6933 22.6547 13.52C22.9973 12.2493 22.04 11 20.724 11H8.2C7.296 11 6.504 11.6067 6.2693 12.48L5.0133 17.1467C4.6707 18.4173 5.628 19.6667 6.944 19.6667H18.956C20.1613 19.6667 21.2173 18.8573 21.5307 17.6933Z";
// Ruột gọt bớt bốn góc (vẫn nằm dưới nét) để lúc xiên không chọc ra ngoài nét.
const RUOT = "M21.5307 17.6933L22.6547 13.52L22.112 11.935L20.724 11H8.2L7.135 11.612L6.2693 12.48L5.0133 17.1467L5.556 18.732L6.944 19.6667H18.956L20.021 19.055Z";
// Lúc động mặt trước vẽ bằng bốn cung góc bán kính 2 (chỉ dời, cung dài ngắn theo góc ngả) và bốn đoạn thẳng, nên nét luôn dày 2 và góc luôn tròn. Hình nghỉ là nét gốc.
const M = -0.2692, D = 19.6667, R = 2, RP = 2.6667, CUNG = 130, RAD = Math.PI / 180, so = (n) => +n.toFixed(4);
const goc4 = (px, py) => "M12 12" + Array.from({ length: CUNG / 10 }, (_, i) => { const u = (i + 1) * 10 * RAD; return `A2 2 0 0 ${px * py > 0 ? 1 : 0} ${so(12 + px * R * Math.sin(u))} ${so(12 + py * R * (1 - Math.cos(u)))}`; }).join("");
/** cao: mép trên mặt trước ở độ cao nào (nghỉ 11); nga: độ ngả so với hình nghỉ (dương là dựng dậy, 15,07 là đứng thẳng); trai: cạnh trái dạt bao nhiêu (-1,335 là trùng cạnh trái của lưng). */
export const matTruoc = (dur, { cao, nga, trai }) => {
  const C = track("tx", `0L 11, ${cao}`, dur), N = track("tx", nga, dur), T = track("tx", trai, dur), hien = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  const g = (f) => (t) => { const y = tai(C, t), tk = Math.tan(tai(N, t) * RAD), x = tai(T, t), goc = Math.atan(-(M + tk)); return f({ y, tk, x, goc, cao: D - y, trai: 4.335 + x, tau: (dau) => R * Math.tan((Math.PI / 2 + dau * goc) / 2) }); };
  const phan = (o, f) => ({ ...khung(dur, o, undefined, g(f)), op: hien });
  const cung = (tren, phai) => phan("12 12", (p) => { const dau = tren === phai ? 1 : -1, x = (phai ? 21 : p.trai) + (tren ? Math.tan(p.goc) * p.cao : 0); return { tx: x + (phai ? -1 : 1) * p.tau(dau) - 12, ty: (tren ? p.y : D) - 12, d: (1 - (90 + (dau * p.goc) / RAD) / CUNG) / 1.01 }; });
  const suon = (phai) => phan("12 12", (p) => { const duoi = p.tau(phai ? -1 : 1), dai = p.cao / Math.cos(p.goc) - duoi - p.tau(phai ? 1 : -1); return { tx: (phai ? 21 : p.trai) + Math.sin(p.goc) * duoi - 12, ty: D - Math.cos(p.goc) * duoi - 12, r: p.goc / RAD, sy: dai / 4 }; });
  const mep = (tren) => phan("12 12", (p) => { const lech = tren ? Math.tan(p.goc) * p.cao : 0, a = p.trai + lech + p.tau(tren ? -1 : 1), b = 21 + lech - p.tau(tren ? 1 : -1); return { tx: a - 12, ty: (tren ? p.y : D) - 12, sx: (b - a) / 4 }; });
  return {
    mat: { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` },
    ptl: cung(true, false), ptr: cung(true, true), pbl: cung(false, false), pbr: cung(false, true), pt: mep(true), pb: mep(false), sl: suon(false), sr: suon(true),
    ruot: khung(dur, `21 ${D}`, undefined, g((p) => { const a = (16.665 - p.x) / 16.665, s = p.cao / 8.6667; return { sx: a, sy: s, k: Math.atan(M + p.tk - (a * M) / s) / RAD }; })),
    // Góc và cạnh phải của lưng là một nét dài ngắn, luôn dừng ngay dưới mép trên của mặt trước.
    lp: { ...khung(dur, "21 9.6667", undefined, g((p) => { const h = p.y - 7, dai = h < RP ? RP * Math.acos(1 - Math.max(0, h) / RP) : (RP * Math.PI) / 2 + h - RP; return { d: (1 - Math.max(0.02, dai) / (10 + (RP * Math.PI) / 2)) / 1.01 }; })), op: hien },
    lung: { o: "12 20.6667", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, lungm: { o: "12 20.6667", op: hien }, lungt: { o: "12 20.6667" },
  };
};
const thang = (n, d) => net(n, d, 1, AN).replace('linecap="round"', 'linecap="butt"');
const LP = `M18.332 7${Array.from({ length: 9 }, (_, i) => { const u = (i + 1) * 10 * RAD; return `A${RP} ${RP} 0 0 1 ${so(18.332 + RP * Math.sin(u))} ${so(7 + RP * (1 - Math.cos(u)))}`; }).join("")}v10`, mat = () => net("mat", MAT) + net("ptl", goc4(-1, 1), 1, AN) + net("ptr", goc4(1, 1), 1, AN) + net("pbl", goc4(-1, -1), 1, AN) + net("pbr", goc4(1, -1), 1, AN) + ["pt", "pb"].map((n) => thang(n, "M12 12h4")).join("") + ["sl", "sr"].map((n) => thang(n, "M12 12v-4")).join("");
const DUR = 900;
export default {
  y: "Mặt trước ngả thêm ra cho miệng bìa mở rộng, rồi dựng phắt dậy đóng phập kín vào lưng làm cả bìa giật, bật ra và ngả về dáng đang mở",
  spec: spec(DUR, {
    root: { o: "12 20.6667", r: "400L 0, 465O -3.5, 610G .8, 760G 0", tx: "185O -.3, 215L -.3, 400F 0, 465O .5, 610G 0", ty: "185O .5, 215L .5, 400F 0, 465O -.9, 590F 0", sy: "590L 1, 660O .97, 780G 1" },
    ...matTruoc(DUR, { cao: "185O 13.8, 215L 13.8, 400F 7, 495L 7, 660O 11.7, 820G 11", nga: "185O -7, 215L -7, 400F 15.07, 495L 15.07, 660O -2, 820G 0", trai: "215L 0, 400F -1.335, 495L -1.335, 660O 0" }),
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG, 2) + net("lungm", LUNGM, 2, AN) + net("lp", LP, 2, AN) + mat(),
    "outline-duo": mang("ruot", RUOT, 2, 'opacity=".3"') + net("lung", LUNG) + net("lungm", LUNGM, 1, AN) + net("lp", LP, 1, AN) + mat(),
    fill: mang("lungt", LUNGT, 2) + net("lungt", "M5.6667 19.6667H9", 2) + net("lp", LP, 2, AN) + mang("ruot", RUOT) + mat(),
    "fill-duo": mang("lungt", LUNGD, 2, 'opacity=".4"') + mang("ruot", RUOT) + mat(),
  },
};
