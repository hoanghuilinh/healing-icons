import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong, mauDuong, cach } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { phim, vePhim } from "./export.mjs";
// A: hình tròn nằm sau, viền hở chỗ gần B; B: hình vuông nằm trước. Mỗi vật là một ô bo góc [w: nửa bề rộng, k: bán kính góc chia w] nên tròn hoá vuông và ngược lại bằng một đường liền, nét luôn dày 2.
const CA = 8.3333, CB = 16, WA = 5.3333, WB = 5, KB = 0.4, RAD = Math.PI / 180, s = (n) => +n.toFixed(2);
const A0 = "M13.478 7C12.8832 4.7037 10.8155 3 8.3333 3 5.388 3 3 5.388 3 8.3333 3 10.8155 4.7039 12.8832 7 13.4779", B0 = "M19 11H13C11.8955 11 11 11.896 11 13V19C11 20.104 11.8955 21 13 21H19C20.1045 21 21 20.104 21 19V13C21 11.896 20.1045 11 19 11Z";
/** Ô kín tâm c; no: nở ra quanh đường giữa nét. */
const o = (c, w, r, no = 0) => { const a = w + no, b = Math.min(a, r + no), e = a - b, A = `A${s(b)} ${s(b)} 0 0 1 `, p = (x, y) => `${s(c + x)} ${s(c + y)}`; return `M${p(-e, -a)}L${p(e, -a)}${A}${p(a, -e)}L${p(a, e)}${A}${p(e, a)}L${p(-e, a)}${A}${p(-a, e)}L${p(-a, -e)}${A}${p(-e, -a)}Z`; };
/** Nửa viền trên phải của ô A, đi từ giữa góc trên trái tới giữa góc dưới phải: điểm ở quãng l. */
const nuaA = (w, r) => { const e = w - r, c = (Math.PI / 2) * r, D = [c / 2, 2 * e, c, 2 * e, c / 2], q = (x, y, g) => [CA + x + r * Math.cos(g), CA + y + r * Math.sin(g)], P = Math.PI; return { dai: D.reduce((a, b) => a + b), diem: (l) => { let i = 0; while (i < 4 && l > D[i]) l -= D[i++]; return [() => q(-e, -e, -P * 0.75 + l / r), () => [CA - e + l, CA - w], () => q(e, -e, -P / 2 + l / r), () => [CA + w, CA - e + l], () => q(e, e, l / r)][i](); }, D }; };
/** Viền hở của A, rút tới quãng l ở cả hai đầu, soi gương qua đường chéo. */
const ho = (w, r, l) => { const { D, diem } = nuaA(w, r), A = (x, y, h) => `A${s(r)} ${s(r)} 0 0 ${h} ${s(x)} ${s(y)}`, N = [], e = w - r; let q = D[0]; const [x, y] = diem(l); N.push([CA - e, CA - w, 1]); for (const [i, d] of [[1, 0], [2, 1], [3, 0], [4, 1]]) { if (l <= q + 1e-6) break; const z = q + D[i]; N.push(l >= z ? [...diem(z), d] : [x, y, d]); q = z; } const ve = N.map(([a, b, c], i) => (i === 0 ? "" : c ? A(a, b, 1) : `L${s(a)} ${s(b)}`)).join(""), ng = N.map(([a, b, c], i) => (i === 0 ? "" : c ? A(b, a, 0) : `L${s(b)} ${s(a)}`)).join(""); return `M${s(CA - e)} ${s(CA - w)}${ve}M${s(CA - w)} ${s(CA - e)}${ng}M${s(CA - w)} ${s(CA - e)}${A(CA - e, CA - w, 1)}`; };
// Mũi tên thứ nhất: khúc cong đứng trên vệt, khúc thẳng đi theo đầu. Mũi tên thứ hai là nó quay nửa vòng quanh tâm khung.
const R = 3.3333, O1 = [16.3333, 5.6667], CONG = (Math.PI / 2) * R, KEO = 4, lat = (d) => d.replace(/([MLHV])(-?[\d.]+)(?: (-?[\d.]+))?/g, (_, c, a, b) => `${c}${s(24 - a)}${b === undefined ? "" : ` ${s(24 - b)}`}`).replace(/A([\d.]+) ([\d.]+) 0 0 (\d) (-?[\d.]+) (-?[\d.]+)/g, (_, a, b, c, x, y) => `A${a} ${b} 0 0 ${c} ${(24 - x).toFixed(4)} ${(24 - y).toFixed(4)}`);
const VET = `M19.6667 5.6667${Array.from({ length: 9 }, (_, i) => `A${R} ${R} 0 0 0 ${(O1[0] + R * Math.cos((i + 1) * 10 * RAD)).toFixed(4)} ${(O1[1] - R * Math.sin((i + 1) * 10 * RAD)).toFixed(4)}`).join("")}H${16.3333 - KEO}`, NGANH = "M19.6667 7.6667L22 5.3333", THANG = "M19.6667 7.6667V-4.3333";
const Y1 = "M15.6667 2.3333H16.3333C18.1743 2.3333 19.6667 3.8257 19.6667 5.6667V7.6667L22 5.3333", Y2 = "M8.3333 21.6667H7.6667C5.8257 21.6667 4.3333 20.1743 4.3333 18.3333V16.3333L2 18.6667";
// Hình nghỉ bản Fill là bốn mảng gốc.
const G = [
  "M22.7069 4.6263C22.3163 4.2356 21.6835 4.2356 21.2929 4.6263L20.6484 5.2701C20.4479 3.0657 18.5885 1.3333 16.3333 1.3333H15.6667C15.1145 1.3333 14.6667 1.7812 14.6667 2.3333 14.6667 2.8855 15.1145 3.3333 15.6667 3.3333H16.3333C17.6197 3.3333 18.6667 4.3803 18.6667 5.6667V7.6667C18.6667 8.0709 18.9101 8.4356 19.2839 8.5905 19.4076 8.642 19.5377 8.6667 19.6667 8.6667 19.9271 8.6667 20.1823 8.5651 20.3737 8.3737L22.7071 6.0404C23.0977 5.6497 23.0976 5.0168 22.7069 4.6263Z",
  "M8.3334 20.6667H7.6667C6.3803 20.6667 5.3334 19.6197 5.3334 18.3333V16.3333C5.3334 15.9291 5.0899 15.5644 4.7162 15.4095 4.3425 15.2545 3.9115 15.3404 3.6263 15.6263L1.293 17.9596C.9023 18.3503.9023 18.9831 1.293 19.3736 1.6837 19.7641 2.3165 19.7643 2.707 19.3736L3.3515 18.7297C3.5521 20.9341 5.4114 22.6665 7.6666 22.6665H8.3333C8.8854 22.6665 9.3333 22.2187 9.3333 21.6665 9.3333 21.1144 8.8855 20.6667 8.3334 20.6667Z",
  "M19 10H13C11.3431 10 10 11.3431 10 13V19C10 20.6568 11.3431 22 13 22H19C20.6568 22 22 20.6568 22 19V13C22 11.3431 20.6568 10 19 10Z",
  "M6.7487 14.446C6.8333 14.4675 6.918 14.4779 7.0013 14.4779 7.4453 14.4779 7.8516 14.1791 7.9675 13.7285 8.1068 13.194 7.7852 12.6484 7.2513 12.5097 5.3373 12.0143 4 10.2968 4 8.3333 4 5.944 5.944 4 8.3333 4 10.2969 4 12.0143 5.3365 12.5104 7.2507 12.6471 7.7852 13.1913 8.1009 13.7292 7.9681 14.2631 7.8295 14.5847 7.2839 14.4453 6.7493 13.7213 3.9531 11.2084 2 8.3333 2 4.8412 2 2 4.8412 2 8.3333 2 11.2083 3.9531 13.722 6.7487 14.446Z",
];
/** Gõ rồi hoá hình. m1, m2: { vung (độ, âm là lùi), go (đầu tên đâm tới), duoi (đuôi thu theo) }; a, b: { w, k, xoay, day (dời theo đường chéo, dương là xa tâm khung) }. */
export const goHoa = (dur, { m1, m2, a, b }) => {
  const f = (m, k, n) => (m[k] ? doc("tx", `0L ${n}, ${m[k]}`, dur) : () => n), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2], K = (t, g, up) => khung(dur, t, up, g, DOI);
  const aw = f(a, "w", WA), ak = f(a, "k", 1), ad = f(a, "day", 0), bw = f(b, "w", WB), bk = f(b, "k", KB), bd = f(b, "day", 0), bx = f(b, "xoay", 0);
  // Đầu viền của A cách viền B 4 đơn vị tim tới tim như lúc nghỉ.
  const can = (t) => { const w = aw(t), r = w * ak(t), { dai, diem } = nuaA(w, r), c = Math.cos(bx(t) * RAD), z = Math.sin(bx(t) * RAD), d = (bd(t) + ad(t)) / Math.SQRT2, V = mauDuong(o(0, bw(t), bw(t) * bk(t)).replace(/A[\d.]+ [\d.]+ 0 0 1 /g, "L").replace("Z", ""), 0.4).map(([x, y]) => [CB + d + x * c - y * z, CB + d + x * z + y * c]); V.push(V[0]); let l = dai * 0.3; while (l < dai && cach(diem(l), V) > 4) l += 0.05; return l / dai; };
  const c0 = can(0), PA = phim(dur, "a", (t) => [aw(t), ak(t), can(t) - c0], [0.25, 0.12, 0.05], "A"), PB = phim(dur, "b", (t) => [bw(t), bk(t)], [0.25, 0.12], "B");
  const ten = (n, m, h) => { const v = f(m, "vung", 0), g = f(m, "go", 0), d = f(m, "duoi", 0), O = h > 0 ? O1 : O1.map((x) => 24 - x), chu = O.join(" "); return { ["V" + n]: K(chu, (t) => ({ r: v(t) })), ["n" + n]: { ...K(chu, (t) => ({ ty: h * g(t) }), "V" + n), op: op.dong }, ["t" + n]: { ...K(chu, (t) => ({ ty: h * g(t), d: (1 - (2 + g(t)) / 12) / 1.01 }), "V" + n), op: op.dong }, ["c" + n]: { ...K(chu, (t) => ({ d: (1 - (CONG + 0.6667 - d(t)) / (CONG + KEO)) / 1.01 }), "V" + n), op: op.dong }, ["y" + n]: { o: chu, op: op.yen } }; };
  return { spec: spec(dur, { ...PA.bp, ...PB.bp, ...nhe({ A: K("12 12", (t) => ({ tx: -ad(t) / Math.SQRT2, ty: -ad(t) / Math.SQRT2 })), B: { ...K(`${CB} ${CB}`, (t) => ({ tx: bd(t) / Math.SQRT2, ty: bd(t) / Math.SQRT2, r: bx(t) })), deu: 90 }, ...ten(1, m1, 1), ...ten(2, m2, -1) }) }, { tron: true }), ve: ve(PA, PB, c0) };
};
const ve = (PA, PB, c0) => {
  const a = (c = 1, g) => vePhim(PA, ([w, k, l], an, p) => g && !an ? mang(p, g) : net(p, an ? ho(w, w * k, (c0 + l) * nuaA(w, w * k).dai) : A0, c, an)), ten = (c, g) => [[1, (d) => d, Y1], [2, lat, Y2]].map(([n, q, y]) => (g ? mang("y" + n, g[n - 1], c) : net("y" + n, y, c)) + net("c" + n, q(VET), c, AN) + net("t" + n, q(THANG), c, AN) + net("n" + n, q(NGANH), c, AN)).join("");
  const b = (v, no) => vePhim(PB, ([w, k], an, p) => v(p, an || no ? o(CB, w, w * k, no) : B0, an)), vien = b((p, d, an) => net(p, d, 1, an));
  return {
    outline: ten(2) + vien + a(),
    "outline-duo": ten(1) + mo(0.3, b((p, d, an) => mang(p, d, 2, an))) + vien + a(),
    fill: ten(2, G) + b((p, d, an) => mang(p, an ? d : G[2], 1, an), 1) + a(1, G[3]),
    "fill-duo": ten(1) + khoet(b((p, d, an) => `<path data-part="${p}" fill="#000" d="${d}" ${an}/>`, 3), mo(0.4, vePhim(PA, ([w, k], an, p) => mang(p, o(CA, w, w * k, 1), 2, an))), "m") + mo(0.4, b((p, d, an) => mang(p, d, 2, an), 1)),
  };
};
export default {
  y: "Hai mũi tên cong vung lùi rồi lần lượt gõ vào hai hình và bật ra: hình vuông bị gõ xoay một phần tư vòng hoá thành hình tròn, hình tròn bị gõ nảy ra ngoài một chút rồi vuông góc dần thành hình vuông, đổi vai một nhịp rồi hình vuông xoay nốt về chỗ, hình kia bo tròn trở lại",
  ...goHoa(960, {
    m1: { vung: "165S -24, 200L -24, 300F 3, 345L 3, 450S -4, 560L -4, 720S 2, 850S 0", go: "200L 0, 300F 1.6, 335L 1.6, 440S 0, 850L 0", duoi: "165S .5, 200L .5, 340S 2.2, 460S .6, 720S 0" },
    m2: { vung: "190S -17, 240L -17, 360F 3, 395L 3, 500S -4, 600L -4, 750S 2, 880S 0", go: "240L 0, 360F 1.6, 385L 1.6, 480S -.6, 610L -.6, 760S 0", duoi: "190S 1.7, 240L 1.7, 390S 2.4, 500S 1, 760S 0" },
    b: { w: "298L 5, 340O 4.5, 450S 5.5, 530S 5.3333, 575L 5.3333, 650S 4.7, 760S 5.2, 870S 5", k: "300L .4, 430S 1, 575L 1, 730S .4", xoay: "298L 0, 455S 96, 540S 90, 575L 90, 750S 186, 870S 180", day: "298L 0, 345O .8, 470S 0" },
    a: { w: "358L 5.3333, 400O 4.8, 500S 5.3, 560S 5.1, 605L 5.1, 680S 4.8, 790S 5.45, 890S 5.3333", k: "360L 1, 480S .4, 605L .4, 750S 1", day: "358L 0, 400O .9, 510S .2, 605L .2, 740S 0" },
  }),
};
