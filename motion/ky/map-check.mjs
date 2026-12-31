import { spec, track, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
// ---- Tờ bản đồ gấp ba hở góc dưới phải, dùng chung cho các map-* có dấu ở góc. ----
// Tờ giấy có bốn cạnh dọc: 0 mép trái, 1 và 2 hai nếp gấp, 3 mép phải. Chuyển động chỉ là bốn cạnh dời chỗ; ba tấm (p0, p1, p2) và các đoạn mép
// trên, dưới tự suy ra, nên nếp gấp luôn liền, cạnh dọc luôn thẳng đứng và không nét nào đổi bề dày. Cách dùng:
//   spec(DUR, { ...giay(DUR, { cham: 380, sup: 1.9 }), dau: {...} }, { tron: true })
//   ve: veBanDo({ phai, day, nep, khuyet, khuyetT, ho }, (mau, style) => hình dấu)
// Mẫu: map-check (dấu đè nặng, sụp góc), map-clock (gợn), map-heart (hích dồn), map-link (kéo căng), map-download (lún cả tờ).
const X = [2.3333, 8.3333, 15.6667, 21.6667], DO = 180 / Math.PI, r4 = (n) => +n.toFixed(4);
const tach = (a, b, c, d) => { const sx = Math.hypot(a, b), det = a * d - b * c; return { r: Math.atan2(b, a) * DO, k: Math.atan2(a * c + b * d, det) * DO, sx, sy: det / sx }; };
const T0 = [3.3773, 4.7692], T1 = [[7.9533, 3.752], [8.6987, 3.8001]], T2 = [[15.3013, 6.2012], [16.0467, 6.2493]], T3 = [20.044, 5.3613], D0 = [3.956, 18.6388], D1 = [[7.9533, 17.7508], [8.6987, 17.7989]], DOCD = (18.9112 - 17.7989) / (11.7588 - 8.6987), CP = 6.6628;
const cuoiDay = (day) => [day, D1[1][1] + (day - D1[1][0]) * DOCD];
/** Nhịp phản ứng: [số ms sau lúc chạm, đường cong, giá trị]; 1 là hết cỡ, số âm là quá đà. */
const NHIP = [[110, "O", 1], [310, "G", -0.17], [450, "G", 0]];
/** Tờ giấy phản ứng với dấu, trả về các bộ phận cho spec. Mặc định đứng yên; cộng gộp được nhiều kiểu.
 * cham: ms lúc dấu chạm giấy (trước đó giấy không nhúc nhích). Sóng chạy từ mép phải (sát dấu) sang trái, mỗi cạnh trễ thêm `tre` ms.
 * sup: góc phải sụp xuống mấy đơn vị (âm là nhấc lên), nếp trái nảy ngược lên như bập bênh.
 * gap: gập xếp lại (0 đến 1, map.mjs là 1; dùng .15 đến .4), số âm là kéo phẳng ra; neo: điểm đứng yên khi gập, 0 mép trái, 1 mép phải.
 * sau: nếp gấp sâu thêm bao nhiêu, mặc định bằng gap; -.6 đến -.8 là gần như phẳng.
 * keo: [ngang, dọc] cả tờ dời đi. nghieng: độ, quanh điểm `quanh`.
 * nhip: thay nhịp mặc định, viết như NHIP. phai, day: đúng số đưa cho veBanDo.
 * rut: { phai, day } dãy mốc như trong spec, đơn vị khung 24: thu ngắn đầu nét hở để nhường chỗ lúc dấu nhấc lên (hai bản nét).
 * cho: đầu nét hở được nhích về phía dấu bao nhiêu; quá mức đó thì tự thu lại, nên giấy sụp hay bị kéo cũng không đâm vào dấu. */
export const giay = (dur, { cham = 0, sup = 0, gap = 0, sau = gap, neo = 0, keo = [0, 0], nghieng = 0, quanh = "2.3333 18.6667", tre = 22, nhip = NHIP, phai = 10.9011, day = 10.3471, rut = {}, cho = 0.3 } = {}) => {
  const moc = (t0, k = 1) => `${t0}L 0, ` + nhip.map(([t, e, v]) => `${t0 + t}${e} ${r4(v * k)}`).join(", "), W = [3, 2, 1, 0].map((i) => track("tx", moc(cham + i * tre), dur));
  const HEP = 0.38 * gap, GIUA = X[0] + (X[3] - X[0]) * neo;
  const canh = (i) => (t) => { const w = tai(W[i], t); return [w * (keo[0] - (X[i] - GIUA) * HEP), w * (keo[1] + sup * [-0.2, -0.4, 0.55, 1][i] + sau * [0.6, -1.6, 1.6, -0.6][i])]; };
  const c = [0, 1, 2, 3].map(canh), bo = (o, f) => khung(dur, o, "giay", f), so = (m) => (m ? track("d", m, dur) : null), rp = so(rut.phai), rd = so(rut.day);
  // Độ dốc thêm của tấm j.
  const doc = (j, t) => (c[j + 1](t)[1] - c[j](t)[1]) / (X[j + 1] - X[j]);
  const net_ = (b) => ({ ...b, op: `0L 1, ${dur - 1.2}L 1, ${dur - 0.6}L 0` });
  // Góc bo và nửa cung ở nếp: đi cứng theo cạnh i, chỉ nghiêng theo độ dốc của tấm j, nên cạnh đứng giữ bề dày.
  const goc = (i, j) => net_(bo(`${X[i]} 12`, (t) => { const [tx, ty] = c[i](t); return { tx, ty, ...tach(1, doc(j, t), 0, 1) }; }));
  const diem = (i, j, p) => (t) => { const [x, y] = c[i](t); return [x, y + (p[0] - X[i]) * doc(j, t)]; };
  // Đoạn mép thẳng từ a tới b: chỉ dài ngắn dọc theo chính nó và quay, bề dày giữ nguyên.
  const doan = (a, da, b, db, them) => net_(bo(a.map(r4).join(" "), (t) => {
    const p = da(t), q = db(t), u = [b[0] - a[0], b[1] - a[1]], v = [u[0] + q[0] - p[0], u[1] + q[1] - p[1]], g0 = Math.atan2(u[1], u[0]), g1 = Math.atan2(v[1], v[0]), s = Math.hypot(...v) / Math.hypot(...u), [C0, S0, C1, S1] = [Math.cos(g0), Math.sin(g0), Math.cos(g1), Math.sin(g1)];
    return { tx: p[0], ty: p[1], ...tach(s * C1 * C0 + S1 * S0, s * S1 * C0 - C1 * S0, s * C1 * S0 - S1 * C0, s * S1 * S0 + C1 * C0), ...(them ? { d: them(q, t) } : {}) };
  }));
  const tam = (i) => bo(`${X[i]} 12`, (t) => { const p = c[i](t), q = c[i + 1](t); return { tx: p[0], ty: p[1], ...tach(1 + (q[0] - p[0]) / (X[i + 1] - X[i]), doc(i, t), 0, 1) }; });
  // Đầu nét hở: thu ngắn theo rut, và tự thu khi bị đẩy về phía dấu quá `cho`.
  const thu = (dai, r, lan, t) => Math.min(0.98, Math.max(0, (r ? tai(r, t) : 0) + Math.max(0, lan - cho)) / dai);
  const thuP = (t) => thu(phai - CP, rp, c[3](t)[1], t);
  const B = cuoiDay(day), daiB = Math.hypot(B[0] - D1[1][0], B[1] - D1[1][1]), dB = (t) => { const [x, y] = c[1](t), k = (day - X[1]) / (X[2] - X[1]); return [x + (c[2](t)[0] - x) * k, y + (day - X[1]) * doc(1, t)]; }, thuB = (q, t) => thu(daiB, rd, q[0], t);
  return {
    yen: { o: "12 12", op: `0L 0, ${dur - 1.2}L 0, ${dur - 0.6}L 1` },
    giay: { o: quanh, r: nghieng ? moc(cham + tre, nghieng) : "0L 0" },
    bc0: goc(0, 0), bc3: goc(3, 2), bl1: goc(1, 0), br1: goc(1, 1), bl2: goc(2, 1), br2: goc(2, 2), bm0: tam(0), bm1: tam(1), bm2: tam(2),
    bt0: doan(T0, diem(0, 0, T0), T1[0], diem(1, 0, T1[0])), bt1: doan(T1[1], diem(1, 1, T1[1]), T2[0], diem(2, 1, T2[0])), bt2: doan(T2[1], diem(2, 2, T2[1]), T3, diem(3, 2, T3)),
    bd0: doan(D0, diem(0, 0, D0), D1[0], diem(1, 0, D1[0])), bd1: doan(D1[1], diem(1, 1, D1[1]), B, dB, thuB),
    bh: net_(bo("12 12", (t) => { const [tx, ty] = c[3](t); return { tx, ty, d: thuP(t) }; })),
    // Mảng tô rút theo đầu nét hở (bk bên phải, bj ở đáy; bkt chỉ theo rut.phai), để không thò mẩu nhọn ra dưới dấu.
    bk: bo("12 12", (t) => { const [tx, ty] = c[3](t); return { tx, ty: ty - thuP(t) * (phai - CP) }; }),
    bkt: bo("12 12", (t) => { const [tx, ty] = c[3](t); return { tx, ty: ty - (rp ? tai(rp, t) : 0) }; }),
    bj: bo("12 12", (t) => { const q = dB(t); return { tx: q[0] - thuB(q, t) * daiB, ty: q[1] }; }),
  };
};
// Ba tấm ở ba kiểu tô, cắt đúng nếp gấp; tấm trái và giữa có lưỡi rộng 1,5 chui dưới tấm kế bên, vát theo độ dốc tấm đó, để nếp gấp không hở sọc và không lòi mép. {A}, {B} là đáy lưỡi, ngay trên góc khuyết.
const N = ["M8.3333 3.6667L3.3773 4.768C2.768 4.9027 2.3333 5.444 2.3333 6.0693V17.3387C2.3333 18.192 3.1227 18.8253 3.956 18.64L8.3333 17.6667V17.55L9.9 17.6V5L8.3333 3.85Z", "M8.3333 3.6667L15.6667 6.2773V6.4L17.2 7.4V{A}L15.6667 {B}V20.2773L8.3333 17.6667Z", "M15.6667 6.2773L20.044 5.36C20.8773 5.1747 21.6667 5.808 21.6667 6.6613V17.9307C21.6667 18.556 21.232 19.0973 20.6227 19.232L15.6667 20.3333Z"];
const F = ["M8.3333 2.7207C8.1346 2.7131 7.9345 2.7312 7.736 2.776L3.16 3.792C2.0827 4.0306 1.332 4.968 1.332 6.0693V17.3373C1.332 18.0493 1.6493 18.712 2.2053 19.1573C2.76 19.6013 3.476 19.7693 4.1707 19.6147L8.172 18.7267C8.2265 18.715 8.2821 18.7166 8.3333 18.7312V18.6L9.9 18.65V4L8.3333 2.85Z", "M8.3333 2.7207C8.5724 2.7299 8.8093 2.7764 9.0387 2.8586L15.6427 5.2613L15.6667 5.2694V5.4L17.2 6.4V{A}L15.6667 {B}V21.3976L8.356 18.7387L8.3333 18.7312Z", "M15.6667 5.2694C15.7177 5.2834 15.7724 5.2848 15.8267 5.2733L19.828 4.3853C20.5227 4.2306 21.2387 4.3986 21.7933 4.8426C22.3493 5.288 22.6667 5.9506 22.6667 6.6626V17.9307C22.6667 19.0241 21.9068 19.972 20.8392 20.2083L15.6667 21.3976Z"];
const M0 = "M8.2513 2.719C8.0791 2.7184 7.9069 2.7369 7.7381 2.7741L3.1608 3.7917C2.0931 4.028 1.3333 4.9758 1.3333 6.0693V17.3387C1.3333 18.8316 2.7152 19.9403 4.1731 19.6161L8.1736 18.7275C8.1987 18.7217 8.2248 18.7192 8.2513 18.7199";
const D = [M0 + "V18.6L9.9 18.65V4L8.2513 2.85Z", "M15.7573 5.2803V5.4L17.2 6.4V{A}L15.7573 {B}V21.2811C15.4877 21.2812 15.2177 21.2349 14.96 21.1413L8.3573 18.74C8.3225 18.7273 8.2866 18.7208 8.2513 18.7199V2.719C8.5181 2.7198 8.785 2.7661 9.04 2.8587L15.6427 5.26C15.6804 5.2737 15.7193 5.2803 15.7573 5.2803Z", "M15.7573 5.2803V21.2811C15.9267 21.2809 16.0959 21.2625 16.2619 21.2259L20.8392 20.2083C21.9068 19.972 22.6667 19.0241 22.6667 17.9307V6.6613C22.6667 5.1683 21.2848 4.0598 19.8269 4.3839L15.8264 5.2726C15.804 5.2776 15.7808 5.2802 15.7573 5.2803Z"];
/** Tờ giấy và dấu ở bốn style.
 * phai: tung độ đầu nét hở bên phải; day: hoành độ đầu nét hở ở đáy (đọc trong SVG outline của icon).
 * khuyet: góc khuyết của hình gốc ở outline-duo, khuyetT ở hai bản tô (khuyetD nếu fill-duo khác fill): đường khép kín bao trọn góc dưới phải ra ngoài khung, đi theo từng tấm giấy.
 * rutDay: đặt true khi spec có rut.day, để nền outline-duo rút theo đầu nét ở đáy.
 * rutT: đặt true khi dấu nhọn (mũi tên) nhấc lên để lại mẩu giấy nhọn ở mép phải hai bản tô.
 * choTrai: đặt true khi khoảng hở của dấu lấn sang trái quá x = 9,9, để nó khoét cả lưỡi tấm trái (map-link).
 * nep: tung độ viền góc khuyết ở nếp gấp phải (x = 15,667).
 * ho: khoảng hở đi theo dấu (mặt nạ của dấu, nhỏ hơn góc khuyết khoảng 0,6), hoT cho hai bản tô; dau(màu, style): hình dấu.
 * Tên bộ phận đã dùng, dấu đừng đặt trùng: yen, giay và mọi tên bắt đầu bằng b (bc, bl, br: góc và nếp; bt, bd: mép trên, dưới; bh: đầu nét hở; bm: tấm; bk, bj: khoảng rút). */
export const veBanDo = ({ phai, day, nep, khuyet, khuyetT = khuyet, khuyetD = khuyetT, ho, hoT = ho, rutDay = false, rutT = false, choTrai = false }, dau) => {
  const n = (p, d) => net(p, d, 1, AN), rut = (len, p = "bk") => den(p, `M30 ${r4(phai + len)}H21.2L18 ${r4(phai + len + 2.6)}V30H30Z`), bkT = rutT ? rut(1.62, "bkt") : "", q = (a) => a.map(r4).join(" ");
  // Lúc nghỉ là một nét liền như hình gốc; lúc động là các đoạn nối đầu tròn.
  const B = q(cuoiDay(day)), bj = rutDay ? den("bj", `M${r4(day + 1.02)} 40V${r4(cuoiDay(day)[1] - 0.3)}L${day + 3} ${r4(cuoiDay(day)[1] - 3.9)}H30V40Z`) : "";
  const vien = net("yen", `M21.6667 ${phai}V${CP}C21.6667 5.8093 20.8773 5.1761 ${q(T3)}L${q(T2[1])}C15.7987 6.304 15.54 6.2881 ${q(T2[0])}L${q(T1[1])}C8.46 3.7132 8.2013 3.696 ${q(T1[0])}L${q(T0)}C2.7667 4.9053 2.3333 5.4467 2.3333 6.0707V17.3373C2.3333 18.1908 3.1227 18.824 ${q(D0)}L${q(D1[0])}C8.2013 17.6961 8.46 17.712 ${q(D1[1])}L${B}`) + n("bc0", `M${q(D0)}C3.1227 18.824 2.3333 18.1908 2.3333 17.3373V6.0707C2.3333 5.4467 2.7667 4.9053 ${q(T0)}`) + n("bt0", `M${q(T0)}L${q(T1[0])}`) + n("bl1", `M${q(T1[0])}C8.0786 3.7237 8.2065 3.7141 8.3333 3.7227`) + n("br1", `M8.3333 3.7227C8.4575 3.7312 8.5806 3.7571 ${q(T1[1])}`) + n("bt1", `M${q(T1[1])}L${q(T2[0])}`) + n("bl2", `M${q(T2[0])}C15.4194 6.2442 15.5425 6.2698 15.6667 6.2781`) + n("br2", `M15.6667 6.2781C15.7935 6.2865 15.9214 6.2769 ${q(T2[1])}`) + n("bt2", `M${q(T2[1])}L${q(T3)}`) + n("bc3", `M${q(T3)}C20.8773 5.1761 21.6667 5.8093 21.6667 ${CP}`) + n("bh", `M21.6667 ${CP}V${phai}`)
    + n("bd0", `M${q(D0)}L${q(D1[0])}`) + n("bl1", `M${q(D1[0])}C8.0786 17.7232 8.2065 17.7136 8.3333 17.722`) + n("br1", `M8.3333 17.722C8.4575 17.7303 8.5806 17.7559 ${q(D1[1])}`) + n("bd1", `M${q(D1[1])}L${B}`);
  // Mỗi tấm mang góc khuyết của chính nó, nên lúc gập mép khuyết vẫn liền qua nếp.
  const lop = (P, c, k, h, id, cac = [0, 1, 2]) => cac.map((i) => (i ? khoet(den("bm" + i, k) + h, mang("bm" + i, P[i].replace("{A}", r4(nep - 1)).replace("{B}", r4(nep - 0.1)), c), id + i) : choTrai ? khoet(h, mang("bm0", P[0], c), id + 0) : mang("bm0", P[0], c))).join("");
  return {
    outline: vien + dau(2, "outline"),
    "outline-duo": mo(0.3, lop(N, 2, khuyet, ho + rut(0.95) + bj, "n")) + vien + dau(1, "outline-duo"),
    fill: lop(F, 1, khuyetT, hoT + bkT, "f") + dau(2, "fill"),
    // 0,4 = 0,2 phủ thêm 0,25: ba tấm chung một lớp nền nên nếp gấp không hở sọc.
    "fill-duo": mo(0.2, lop(D, 2, khuyetD, hoT + bkT, "d")) + mo(0.25, lop([M0 + "Z", "", D[2]], 2, khuyetD, hoT + bkT, "e", [0, 2])) + dau(1, "fill-duo"),
  };
};
/** Góc khuyết tròn quanh dấu hình đĩa ở 18.6667 18.6667 (map-check, map-clock). */
export const DIA = "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667";
export const QUANH_DIA = { nep: 11.97, khuyet: "M21.2748 11.8129C20.4641 11.5037 19.5851 11.3338 18.6667 11.3338C14.69 11.3338 11.4476 14.5095 11.3372 18.4588L8.6992 17.7999V30H30V11.8129Z", khuyetT: "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667", ho: den("dau", "M18.6667 11.8667a6.8 6.8 0 1 0 0 13.6a6.8 6.8 0 1 0 0-13.6") };

// ---- map-check ----
const TICH = "M16.3333 18.6667L18 20.3333L21 17", DUR = 880;
export default {
  y: "Con dấu tích nhấc cao khỏi góc bản đồ rồi đóng mạnh xuống, góc phải tờ giấy sụp theo, nếp gấp bên trái nảy lên như bập bênh, nét tích vẽ dài ra ngay khi chạm",
  spec: spec(DUR, {
    ...giay(DUR, { cham: 380, sup: 2, rut: { phai: "110L 0, 240O 1.6, 290L 1.6, 380F 0" } }),
    // Dấu sát mép 24: lúc động giữ lùi vào 0,16.
    dau: { o: "18.6667 18.6667", s: "90O .94, 250G .92, 285L .92, 380F .98, 430O .9, 580G 1", tx: "2L -.16, 90G -.16, 250O -1.2, 285L -1.2, 380F -.16, 877L -.16, 879L 0", ty: "2L -.16, 90G -.16, 250O -2.8, 285L -2.8, 380F -.16, 877L -.16, 879L 0", r: "90O 7, 250G -20, 285L -20, 380F 0" },
    tich: { o: "18.1333 18.9333", up: "dau", d: "285L 0, 370G .5, 385L .5, 520O 0", s: "380L 1, 520O 1.18, 680G 1" },
  }, { tron: true }),
  ve: veBanDo({ phai: 10.9011, day: 10.3471, ...QUANH_DIA }, (c) => khoet(netDen("tich", TICH), mang("dau", DIA, c), "t")),
};
