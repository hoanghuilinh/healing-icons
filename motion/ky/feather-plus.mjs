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
const SONG = [[5, 21.6667], [5, 21.6667], [6.7493, 6.3053], [21.6667, 5]], TUA = [[18.632, 12.9747], [18.0284, 17.6747], [14.0489, 18.3992], [9.9176, 17.7651]];
const MEP = [[21.6667, 5], [20.92, 6.3013], [20.9027, 8.4733], [20.4053, 10.652]], TUA2 = [[20.4053, 10.652], [19.7067, 13.3333], [17.292, 13.6667], [14.3333, 13.6667]];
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
  const d0 = i === 1 ? 0.6667 : 0.1333, D = [at(0, 0), at(d0, 0), at(d0, 1.3333), at(l - 0.1333, 1.3333), at(l - 0.1333, 0), at(l, 0)];
  return `L${(xuoi ? D : D.toReversed()).join("L")}`;
};
const thang = (i) => `L${doi[i].map(n3).join(" ")}`;
// khe: đường từ khớp giữa vòng qua khe tua tới mép dưới (khác nhau giữa các style).
const khoi = (c, khe, goc = `${lien(doan(TUA, Q, 1))}L6.404 16.6747`, phai = lien(doan(MEP, 0, 1))) => mang("goc", `${doan(SONG, 0.2, T[0])}${thang(0)}${goc}Z`, c) + mang("g1", `${doan(SONG, T[0], T[1])}${thang(1)}${khe}${thang(0)}${qua(0, true)}Z`, c)
  + mang("g2", `${doan(SONG, T[1], T[2])}${thang(2)}${lien(doan(TUA2, 0, R))}${qua(1, true)}Z`, c) + mang("ngon", `${doan(SONG, T[2], 1)}${phai}${qua(2, true)}Z`, c);
// Mép ngoài thật của bản tô ở gốc và ngọn.
const GOCT = `${lien(doan(TUA, Q, 0.8))}L11.344 18.8933C10.5333 18.8667 9.6 18.7333 9.1533 18.6493C9.0907 18.6387 8.0213 18.4253 6.9413 17.9413L6.0547 17.5013`, PHAIT = "L22.5333 5.4973C22.148 6.1707 21.9787 7.304 21.7987 8.5053C21.6853 9.268 21.592 10.064 21.3813 10.8733L20.4053 10.652";
const KHE = lien(doan(TUA, 0, Q)), KHET = "L20.1333 13.1173L19.8933 13.3147C18.5 14.416 14.104 14.084 14.104 14.084C14.104 14.084 15.924 15.368 18.776 15.796C18.264 16.748 17.5613 17.332 17.176 17.6147", KHED = "L20.1333 13.1173L19.8933 13.3147C18.644 14.284 15.764 13.9453 15.764 13.9453C15.764 13.9453 16.732 14.832 19.0293 15.2973C18.4707 16.5307 17.6707 17.2533 17.176 17.6147";
// Mảnh hơn nét thật 0,1 để mép mảng lúc nghỉ không bị vẽ chồng mà đậm lên.
const che = (c) => mau("d0", doan(TUA, Q, 1), c) + mau("d1", doan(TUA, 0.32, Q), c) + mau("d2", doan(TUA2, 0, R), c) + mau("ngon", doan(MEP, 0.65, 1), c) + cham("d2", tai(doi[1]), c, 0.72) + cham("d1", tai(doi[0]), c, 0.69) + cham("ngon", tai(doi[2]), c, 0.69);
const NGON = cham("ngon", tai(SONG[3]), 1, 0.75);
const CONG = "M5.6667 2.3333V9M9 5.6667H2.3333";
const { doan: [goc, g1, g2, ngon], mep } = uon(900, [
  [5, 21.6667, "235G 0, 420O 3.2, 480G 3.2, 660G -.8, 820G 0"],
  [...KHOP[0], "255G 0, 440O 4, 490G 4, 680G -1.4, 840G 0", "255G 0, 440O .6667, 490G .6667, 680G 0"],
  [...KHOP[1], "280G 0, 460O 4.4, 505G 4.4, 705G -1.7, 855G 0", "280G 0, 460O .5333, 505G .5333, 705G 0"],
  [...KHOP[2], "305G 0, 485O 4, 525G 4, 730G -2.1, 870G 0", "305G 0, 485O .4, 525G .4, 730G 0"],
]);
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật vào trong, chiếc lông mảnh bị thổi oằn xuống, ngọn quật theo trễ và cong sâu hơn rồi vút lại, đầu bút đứng yên",
  spec: spec(900, {
    cong: { o: "5.6667 5.6667", deu: 90, r: "140O -24, 170G -24, 390S 96, 440G 97, 610G 88.5, 760G 90", s: "140O .84, 170G .84, 300S .92, 420G 1.15, 460G 1.15, 620G .97, 770G 1", tx: "170G 0, 400G .4, 460G .4, 620G .0667, 770G 0", ty: "170G 0, 400G .4, 460G .4, 620G .0667, 770G 0" },
    goc, g1, g2, ngon, s0: mep(SONG[0], 0, tren[0], 0.5), s1: mep(tren[0], 0.5, tren[1], 1.5), s2: mep(tren[1], 1.5, tren[2], 3), d0: mep(TUA[3], 0, doi[0], 0.5), d1: mep(doi[0], 0.5, TUA[0], 1), d2: mep(doi[2], 3, doi[1], 1.5), tua: mep(doi[1], 1.5, TUA2[3], 1),
  }, { tron: true }),
  ve: {
    outline: NETS + net("cong", CONG, 2),
    "outline-duo": mo(0.3, khoi(2, KHE)) + NETS + net("cong", CONG),
    fill: khoi(1, KHET, GOCT, PHAIT) + che() + song(1, "", 0.74) + NGON + net("cong", CONG, 2),
    "fill-duo": mo(0.4, khoi(2, KHED, GOCT, PHAIT), che(2)) + song(1, "", 0.74) + NGON + net("cong", CONG),
  },
};
