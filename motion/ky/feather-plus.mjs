import { spec, net, mang, mo } from "./_dung.mjs";
import { uon, mau, cham } from "./feather-2-plus.mjs";
const n3 = (v) => +v.toFixed(3);
// Đoạn từ a tới b của một đường cong bậc ba.
const doan = (P, a, b) => {
  const chia = (Q, t) => { const l = (u, v) => [u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t], [p, q, r, s] = Q, A = l(p, q), B = l(q, r), C = l(r, s), D = l(A, B), E = l(B, C), F = l(D, E); return [[p, A, D, F], [F, E, C, s]]; };
  const K = chia(chia(P, b)[0], a / b)[1].map((p) => p.map(n3).join(" "));
  return `M${K[0]}C${K[1]} ${K[2]} ${K[3]}`;
};
const diem = ([p, q, r, s], t) => [0, 1].map((i) => (1 - t) ** 3 * p[i] + 3 * (1 - t) ** 2 * t * q[i] + 3 * (1 - t) * t * t * r[i] + t ** 3 * s[i]);
const SONG = [[3.75, 16.25], [3.75, 16.25], [5.062, 4.729], [16.25, 3.75]], TUA = [[13.974, 9.731], [13.5213, 13.256], [10.5367, 13.7994], [7.43823, 13.3238]];
const MEP = [[16.25, 3.75], [15.69, 4.726], [15.677, 6.355], [15.304, 7.989]], TUA2 = [[15.304, 7.989], [14.78, 10], [12.969, 10.25], [10.75, 10.25]];
// Ba khớp uốn, mỗi khớp nằm giữa một điểm trên sống lông (tham số T) và điểm đối diện trên mép dưới (TUA tại Q, TUA2 tại R, đầu TUA2), gần mép dưới hơn: khi oằn xuống thì sống lông căng ra chứ mép dưới không dồn cục.
const T = [0.55, 0.74, 0.87], Q = 0.5, R = 0.34, GAN = 0.75;
const doi = [diem(TUA, Q), diem(TUA2, R), TUA2[0]], tren = T.map((t) => diem(SONG, t));
const KHOP = tren.map((p, i) => [0, 1].map((k) => n3(p[k] + (doi[i][k] - p[k]) * GAN)));
const tai = (p) => `M${p.map(n3).join(" ")}`, lien = (d) => d.replace(/^M[^C]*/, "");
// s0, s1, s2: ba mẩu đầu của sống lông; d0, d1: mép dưới; d2: mép phải; tua: sợi tua tách ra.
const song = (c, them = "", r) => mau("s0", doan(SONG, 0, T[0]), c) + cham("s0", tai(SONG[0]), c, 0.75) + mau("s1", doan(SONG, T[0], T[1]), c) + mau("s2", doan(SONG, T[1], T[2]), c) + mau("ngon", doan(SONG, T[2], 1) + them, c) + cham("s1", tai(tren[0]), c, r) + cham("s2", tai(tren[1]), c, r) + cham("ngon", tai(tren[2]), c, r);
const NETS = song(1, lien(doan(MEP, 0, 1))) + mau("d0", doan(TUA, Q, 1)) + cham("d0", tai(TUA[3]), 1, 0.75) + mau("d1", doan(TUA, 0, Q)) + mau("d2", doan(TUA2, 0, R)) + mau("tua", doan(TUA2, R, 1)) + cham("tua", tai(TUA2[3]), 1, 0.75) + cham("d1", tai(doi[0])) + cham("d2", tai(doi[1])) + cham("ngon", tai(doi[2]));
// Mảng tô của từng đoạn đi theo đúng đường giữa nét rồi cắt ngang tại khớp, mép trong thò 1 đơn vị về phía gốc để uốn không hở; mép ngoài do nét che.
const qua = (i, xuoi) => { // đường cắt ở khớp i, từ mép dưới lên sống lông (xuoi) hay ngược lại
  const A = doi[i], B = tren[i], l = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / l, (B[1] - A[1]) / l], v = [u[1], -u[0]].map((x) => (u[1] < 0 ? x : -x)), at = (d, k) => [0, 1].map((j) => n3(A[j] + u[j] * d + v[j] * k)).join(" ");
  const d0 = i === 1 ? 0.5 : 0.1, D = [at(0, 0), at(d0, 0), at(d0, 1), at(l - 0.1, 1), at(l - 0.1, 0), at(l, 0)];
  return `L${(xuoi ? D : D.toReversed()).join("L")}`;
};
const thang = (i) => `L${doi[i].map(n3).join(" ")}`;
// khe: đường từ khớp giữa vòng qua khe tua tới mép dưới (khác nhau giữa các style).
const khoi = (c, khe, goc = `${lien(doan(TUA, Q, 1))}L4.803 12.506`, phai = lien(doan(MEP, 0, 1))) => mang("goc", `${doan(SONG, 0.2, T[0])}${thang(0)}${goc}Z`, c) + mang("g1", `${doan(SONG, T[0], T[1])}${thang(1)}${khe}${thang(0)}${qua(0, true)}Z`, c)
  + mang("g2", `${doan(SONG, T[1], T[2])}${thang(2)}${lien(doan(TUA2, 0, R))}${qua(1, true)}Z`, c) + mang("ngon", `${doan(SONG, T[2], 1)}${phai}${qua(2, true)}Z`, c);
// Mép ngoài thật của bản tô ở gốc và ngọn.
const GOCT = `${lien(doan(TUA, Q, 0.8))}L8.508 14.17C7.9 14.15 7.2 14.05 6.865 13.987C6.818 13.979 6.016 13.819 5.206 13.456L4.541 13.126`, PHAIT = "L16.9 4.123C16.611 4.628 16.484 5.478 16.349 6.379C16.264 6.951 16.194 7.548 16.036 8.155L15.304 7.989";
const KHE = lien(doan(TUA, 0, Q)), KHET = "L15.1 9.838L14.92 9.986C13.875 10.812 10.578 10.563 10.578 10.563C10.578 10.563 11.943 11.526 14.082 11.847C13.698 12.561 13.171 12.999 12.882 13.211", KHED = "L15.1 9.838L14.92 9.986C13.983 10.713 11.823 10.459 11.823 10.459C11.823 10.459 12.549 11.124 14.272 11.473C13.853 12.398 13.253 12.94 12.882 13.211";
// Mảnh hơn nét thật 0,1 để mép mảng lúc nghỉ không bị vẽ chồng mà đậm lên.
const che = (c) => mau("d0", doan(TUA, Q, 1), c) + mau("d1", doan(TUA, 0.32, Q), c, 1.4) + mau("d2", doan(TUA2, 0, R), c, 1.4) + mau("ngon", doan(MEP, 0.65, 1), c, 1.4) + cham("d2", tai(doi[1]), c, 0.72) + cham("d1", tai(doi[0]), c, 0.69) + cham("ngon", tai(doi[2]), c, 0.69);
const NGON = cham("ngon", tai(SONG[3]), 1, 0.75);
const CONG = "M4.25 1.75V6.75M6.75 4.25H1.75";
const { doan: [goc, g1, g2, ngon], mep } = uon(900, [
  [3.75, 16.25, "235G 0, 420O .5, 480G .5, 660G -.3, 820G 0"],
  [...KHOP[0], "255G 0, 440O 5.5, 490G 5.5, 680G -1.8, 840G 0", "255G 0, 440O .5, 490G .5, 680G 0"],
  [...KHOP[1], "280G 0, 460O 6, 505G 6, 705G -2.2, 855G 0", "280G 0, 460O .4, 505G .4, 705G 0"],
  [...KHOP[2], "305G 0, 485O 5, 525G 5, 730G -2.8, 870G 0", "305G 0, 485O .3, 525G .3, 730G 0"],
]);
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật vào trong, chiếc lông mảnh bị thổi oằn xuống, ngọn quật theo trễ và cong sâu hơn rồi vút lại, đầu bút đứng yên",
  spec: spec(900, {
    cong: { o: "4.25 4.25", deu: 90, r: "140O -24, 170G -24, 390S 96, 440G 97, 610G 88.5, 760G 90", s: "140O .84, 170G .84, 300S .92, 420G 1.15, 460G 1.15, 620G .97, 770G 1", tx: "170G 0, 400G .3, 460G .3, 620G .05, 770G 0", ty: "170G 0, 400G .3, 460G .3, 620G .05, 770G 0" },
    goc, g1, g2, ngon, s0: mep(SONG[0], 0, tren[0], 0.5), s1: mep(tren[0], 0.5, tren[1], 1.5), s2: mep(tren[1], 1.5, tren[2], 3), d0: mep(TUA[3], 0, doi[0], 0.5), d1: mep(doi[0], 0.5, TUA[0], 1), d2: mep(doi[2], 3, doi[1], 1.5), tua: mep(doi[1], 1.5, TUA2[3], 1),
  }, { tron: true }),
  ve: {
    outline: NETS + net("cong", CONG, 2),
    "outline-duo": mo(0.3, khoi(2, KHE)) + NETS + net("cong", CONG),
    fill: khoi(1, KHET, GOCT, PHAIT) + che() + song(1, "", 0.74) + NGON + net("cong", CONG, 2),
    "fill-duo": mo(0.4, khoi(2, KHED, GOCT, PHAIT), che(2)) + song(1, "", 0.74) + NGON + net("cong", CONG),
  },
};
