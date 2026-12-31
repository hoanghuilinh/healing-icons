import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { viTri, rac, neVat, xa, YEN, DONG } from "./file-pointer.mjs";
// Hai tờ giấy bằng nhau (nếp gấp chỉ lệch 0,67) và cả hình đối xứng qua tâm khung, nên quay nửa vòng là đổi chỗ thật mà vẫn ra đúng hình lúc nghỉ.
const O = "M8.3333 14.3333H4.3333C3.5973 14.3333 3 13.736 3 13V3.6667C3 2.9307 3.5973 2.3333 4.3333 2.3333H9.6667L12.3333 5V6.3333", GO = "M9 2.3333V5H11.6667", B0 = "M21 12.3333V20.3333C21 21.0693 20.4027 21.6667 19.6667 21.6667H13C12.264 21.6667 11.6667 21.0693 11.6667 20.3333V11C11.6667 10.264 12.264 9.6667 13 9.6667H18.3333L21 12.3333Z", GB = "M18.3333 9.6667V12.3333H21";
const C1 = "M8.3333 21.6667C6.124 21.6667 4.3333 19.876 4.3333 17.6667", C2 = "M15.6667 2.3333C17.876 2.3333 19.6667 4.124 19.6667 6.3333";
const AF = "m13.04 4.2933-2.6667-2.6667c-.188-.188-.4427-.2933-.7067-.2933H4.3333c-1.2867 0-2.3333 1.0467-2.3333 2.3333v9.3333c0 1.2867 1.0467 2.3333 2.3333 2.3333h4c.552 0 1-.448 1-1s-.448-1-1-1H4.3333c-.184 0-.3333-.1493-.3333-.3333V3.6667c0-.184.1493-.3333.3333-.3333h4.3333v1.6667c0 .552.448 1 1 1h1.6667v.3333c0 .552.448 1 1 1s1-.448 1-1v-1.3333c0-.2653-.1053-.52-.2933-.7067Z";
const TO = "-2.6667-2.6667c-.188-.188-.4427-.2933-.7067-.2933h-5.3333c-1.2867 0-2.3333 1.0467-2.3333 2.3333v9.3333c0 1.2867 1.0467 2.3333 2.3333 2.3333h6.6667c1.2867 0 2.3333-1.0467 2.3333-2.3333v-8c0-.2653-.1053-.52-.2933-.7067Z", LO3 = "h-2.5853c-.368 0-.6667-.2987-.6667-.6667v-2.5853l3.252 3.252Z";
const BF = "M21.7067 11.6267l" + TO, BL = "M20.5854 13.3334" + LO3, AL = "M11.9187 6.0001" + LO3;
const AD = "M2 3.6667C2 2.3784 3.0451 1.3333 4.3333 1.3333H9.6667C9.9319 1.3333 10.1862 1.4387 10.3738 1.6262L13.0404 4.2929C13.228 4.4804 13.3333 4.7348 13.3333 5V6.6667H13C10.6071 6.6667 8.6667 8.6071 8.6667 11V15.3333H4.3333C3.0451 15.3333 2 14.2883 2 13V3.6667Z", BD = "M10.6667 11C10.6667 9.7117 11.7117 8.6667 13 8.6667H18.3333C18.5985 8.6667 18.8529 8.772 19.0404 8.9596L21.7071 11.6262C21.8947 11.8138 22 12.0681 22 12.3333V20.3333C22 21.6216 20.9549 22.6667 19.6667 22.6667H13C11.7117 22.6667 10.6667 21.6216 10.6667 20.3333V11Z";
const XA = "M13.3333 5.3333H10.3333C9.7811 5.3333 9.3333 4.8856 9.3333 4.3333V1.3333L9.6667 1.3333C9.9319 1.3333 10.1862 1.4387 10.3738 1.6262L13.0404 4.2929C13.228 4.4804 13.3333 4.7348 13.3333 5V5.3333Z", XB = "M22 12.6667H19C18.4477 12.6667 18 12.2189 18 11.6667V8.6667H18.3333C18.5985 8.6667 18.8529 8.772 19.0404 8.9596L21.7071 11.6262C21.8947 11.8138 22 12.0681 22 12.3333V12.6667Z";
// Viền kín của một tờ, vẽ từ chân nếp gấp theo hai chiều: tờ nằm sau dừng nét ở hai bên tờ nằm trước.
const [DX, DY] = [8.6667, 7.3333], n4 = (v) => +v.toFixed(4);
const vong = (x, y) => { const p = (a, b) => `${n4(a + x)} ${n4(b + y)}`, X = (a) => n4(a + x), Y = (b) => n4(b + y); return [`M${p(9.3333, 2.3333)}H${X(9.6667)}L${p(12.3333, 5)}V${Y(13)}C${p(12.3333, 13.736)} ${p(11.736, 14.3333)} ${p(11, 14.3333)}H${X(4.3333)}C${p(3.5973, 14.3333)} ${p(3, 13.736)} ${p(3, 13)}V${Y(3.6667)}C${p(3, 2.9307)} ${p(3.5973, 2.3333)} ${p(4.3333, 2.3333)}H${X(9.3333)}`, `M${p(9.3333, 2.3333)}H${X(4.3333)}C${p(3.5973, 2.3333)} ${p(3, 2.9307)} ${p(3, 3.6667)}V${Y(13)}C${p(3, 13.736)} ${p(3.5973, 14.3333)} ${p(4.3333, 14.3333)}H${X(11)}C${p(11.736, 14.3333)} ${p(12.3333, 13.736)} ${p(12.3333, 13)}V${Y(5)}L${p(9.6667, 2.3333)}H${X(9.3333)}`]; };
const VA = vong(0, 0), VB = vong(DX, DY), GOC0 = -139.764, BK = Math.hypot(DX, DY) / 2;
const CM = [C1, C2].flatMap((d) => rac(d).P.filter((_, i) => i % 6 === 0));
/** Hai tờ giấy đi vòng quanh tâm khung mà vẫn đứng thẳng. goc: góc đã quay (kết thúc ở 180); rx, ry: nửa bề ngang, nửa bề cao của đường đi ở giữa chặng; to: cỡ tờ giấy ở giữa chặng; nga: độ ngả theo chiều đi; rut: hai mũi tên thu ngắn. Mũi tên quay cùng hai tờ giấy, tự nhích góc để luôn cách đều hai tờ. */
export const doiCho = (dur, { goc, rx, ry, to = 1, nga, rut }) => {
  const G = track("r", goc, dur), N = nga ? track("r", nga, dur) : null, q = (t) => tai(G, t), bu = (t) => { const s = Math.min(1, Math.max(0, Math.sin((q(t) * Math.PI) / 180) * 1.8)); return s * s * (3 - 2 * s); };
  const tam = (t, them) => { const f = ((GOC0 + q(t) + them) * Math.PI) / 180, b = bu(t); return [12 + Math.cos(f) * (BK + (rx - BK) * b), 12 + Math.sin(f) * (BK + (ry - BK) * b)]; };
  const to1 = (cx, cy, them) => khung(dur, `${cx} ${cy}`, undefined, (t) => { const [x, y] = tam(t, them); return { tx: x - cx, ty: y - cy, s: 1 + (to - 1) * bu(t), r: N ? tai(N, t) : 0 }; });
  const a = to1(7.6667, 8.3333, 0), b = to1(16.3333, 15.6667, 180), Ma = viTri(dur, a), Mb = viTri(dur, b), Pa = rac(VA[0]).P.filter((_, i) => i % 4 === 0), Pb = rac(VB[0]).P.filter((_, i) => i % 4 === 0);
  // Lúc hai tờ nằm hai bên trái phải, rời hẳn nhau, thì đổi thứ tự trước sau.
  let Ts = 0; while (q(Ts) < -GOC0) Ts++;
  const kin = (P) => [...P, P[0]], neA = (t) => (t < Ts ? [kin(Pb.map(Mb(t)))] : []), neB = (t) => (t >= Ts ? [kin(Pa.map(Ma(t)))] : []), D = DONG(dur);
  const v = (p, up, duong, M, vat) => ({ ...neVat(dur, { o: p.o, up, M, duong, vat, cach: 3.33, v: 5 }), op: D });
  // Lúc đổi thứ tự, mực quét từ trên xuống ở cả hai tờ cùng lúc: tờ này cạn từ đầu trang, tờ kia đầy từ đầu trang, nên góc gấp trắng chuyển thẳng từ tờ này sang tờ kia; mép quét là đường ngang của tờ giấy.
  const quet = `${Ts - 26}L 0, ${Ts - 25}L 5.6, ${Ts + 26}L 11.4, ${Ts + 27}L 15`; // nhảy qua cả nếp gấp trong 1 ms để không cắt đôi góc gấp, rồi mới quét; còn dưới 1 đơn vị thì xong luôn, không để sợi mảnh
  // Góc mũi tên: ở mỗi lúc nhích tối đa 26 độ quanh góc của hai tờ, chọn chỗ xa giấy nhất, rồi làm mượt.
  const n = Math.round(dur * 0.06), Q = CM, khe = (t, g) => { const c = Math.cos((g * Math.PI) / 180), k = Math.sin((g * Math.PI) / 180), W = [kin(Pa.map(Ma(t))), kin(Pb.map(Mb(t)))]; return Math.min(...Q.map(([x, y]) => { const u = x - 12, w = y - 12, p = [12 + u * c - w * k, 12 + u * k + w * c]; return Math.min(...W.map((d) => xa(p, d))); })); };
  const nhich = Array.from({ length: n + 1 }, (_, i) => { const t = (dur * i) / n; let m = [-9, 0]; for (let h = 0; h <= 26; h += 2) for (const g of h ? [h, -h] : [0]) { const v = Math.min(4, khe(t, q(t) + g)) - h * 0.012; if (v > m[0]) m = [v, g]; } return m[1] * Math.min(1, i / 8, (n - i) / 8); });
  const muot = (L) => L.map((_, i) => { let a = 0, w = 0; for (let j = -5; j <= 5; j++) { const v = L[Math.min(n, Math.max(0, i + j))], e = 6 - Math.abs(j); a += v * e; w += e; } return a / w; }), H = muot(nhich).map((v, i) => v * Math.min(1, i / 5, (n - i) / 5));
  return {
    ga: { o: a.o, up: "a", tx: `${Ts - 120}L 0, ${Ts + 40}S .6667`, op: D }, gb: { o: b.o, up: "b", tx: `${Ts - 120}L 0, ${Ts + 40}S -.6667`, op: D },
    yen: { o: "12 12", op: YEN(dur) }, a: { ...a, op: D }, b: { ...b, op: D },
    va1: v(a, "a", VA[0], Ma, neA), va2: v(a, "a", VA[1], Ma, neA), vb1: v(b, "b", VB[0], Mb, neB), vb2: v(b, "b", VB[1], Mb, neB),
    a0: a, b0: b, qa: { o: a.o, up: "a0", ty: quet }, qb: { o: b.o, up: "b0", ty: quet },
    ha: { ...a, op: `0L 0, ${Ts}L 0, ${Ts + 1}L 1` }, hb: { ...b, op: `0L 1, ${Ts}L 1, ${Ts + 1}L 0` },
    cung: { ...khung(dur, "12 12", undefined, (t) => { const x = (t / dur) * n, i = Math.min(n - 1, Math.floor(x)); return { r: q(t) + H[i] + (H[i + 1] - H[i]) * (x - i), s: 1 - 0.015 * bu(t) }; }), deu: 180, d: rut },
  };
};
const hai = (c) => net("cung", chia(C1), c) + net("cung", chia(C2), c);
const vienKin = net("va1", chia(VA[0]), 1, AN) + net("va2", chia(VA[1]), 1, AN) + net("vb1", chia(VB[0]), 1, AN) + net("vb2", chia(VB[1]), 1, AN);
// Lòng nếp gấp tờ trái: hai nét chỉ vừa chạm nhau, lót thêm cho khỏi hở sọc.
const LAP = "M9 3L11.4 5H9Z";
// Hai bản Outline: nếp gấp của tờ trái lệch 0,67 so với tờ phải nên trượt dần giữa chặng; bản Fill gốc thì hai nếp đã bằng nhau.
const vien = vienKin + net("ga", GO, 1, AN) + mang("ga", LAP, 1, AN) + net("gb", GB, 1, AN) + mang("gb", "M18.3333 10.3333L20.7333 12.3333H18.3333Z", 1, AN), vienFA = net("va1", chia(VA[0]), 1, AN) + net("va2", chia(VA[1]), 1, AN) + net("a", "M9.6667 2.3333V5H12.3333", 1, AN), vienFB = net("vb1", chia(VB[0]), 1, AN) + net("vb2", chia(VB[1]), 1, AN) + net("b", GB, 1, AN);
// Mép quét: qa che phần tờ trái chưa có mực (từ mép xuống), qb che phần tờ phải đã cạn (từ mép lên).
const QA = (c) => `<path data-part="qa" fill="${c}" d="M-2 1H17V40H-2z"/>`, QB = (c) => `<path data-part="qb" fill="${c}" d="M7 -20H26V8.3H7z"/>`;
const mucA = (c, lo = "") => khoet(lo + QA("#000"), mang("a", VA[0] + "Z", c, AN), "p"), mucB = (c, lo = "") => khoet(lo + QB("#000"), mang("b", B0, c, AN), "q");
const ho = (part, d, them = "") => den(part, d, `stroke="#000" stroke-width="4" stroke-linejoin="round" ${them}`), ADK = "M2 3.6667C2 2.3784 3.0451 1.3333 4.3333 1.3333H9.6667C9.9319 1.3333 10.1862 1.4387 10.3738 1.6262L13.0404 4.2929C13.228 4.4804 13.3333 4.7348 13.3333 5V13C13.3333 14.2883 12.2883 15.3333 11 15.3333H4.3333C3.0451 15.3333 2 14.2883 2 13V3.6667Z";
const DUR = 960;
export default {
  y: "Hai tờ giấy xoay ngược một chút lấy đà rồi rượt nhau theo hai mũi tên cung nửa vòng quanh tâm: tờ sau vòng qua phía trên sang phải, tờ trước luồn phía dưới sang trái, tách rời nhau ở hai bên rồi khớp lại, đã đổi chỗ cho nhau",
  spec: spec(DUR, {
    ...doiCho(DUR, {
      goc: "170S -15, 200L -15, 590S 188, 740G 178.5, 860G 180", rx: 6.4, ry: 5.2, to: 0.92,
      rut: "170S .3, 200L .3, 400O 0",
    }),
  }, { tron: true }),
  ve: {
    outline: net("yen", O) + net("yen", GO) + mang("yen", LAP) + net("yen", B0) + net("yen", GB) + vien + hai(2),
    "outline-duo": mo(0.3, mang("yen", B0, 2) + mucA(2) + mucB(2)) + net("yen", O) + net("yen", GO) + mang("yen", LAP) + net("yen", B0) + net("yen", GB) + vien + hai(1),
    fill: mang("yen", AF) + mang("yen", BF + BL, 1, 'fill-rule="evenodd"') + khoet(den("a0", AL) + QA("#fff"), vienFA, "u") + khoet(den("b0", BL) + QB("#fff"), vienFB, "w") + mucA(1, den("a0", AL)) + mucB(1, den("b0", BL)) + hai(2),
    "fill-duo": mo(0.4, mang("yen", AD, 2) + mang("yen", BD, 2) + khoet(ho("hb", BD), mang("a", ADK, 2, AN), "a") + khoet(ho("ha", ADK, AN), mang("b", BD, 2, AN), "b")) + mang("yen", XA) + mang("yen", XB) + mang("a", XA, 1, AN) + mang("b", XB, 1, AN) + hai(1),
  },
};
