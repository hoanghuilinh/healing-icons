import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { chia } from "./link-2-slash.mjs";
import { viTri, rac, neVat, xa, YEN, DONG } from "./file-pointer.mjs";
// Hai bìa giống hệt nhau, lệch nhau (7.3333, 9.3333): đổi chỗ là ra đúng hình lúc nghỉ.
const A0 = "M14.3333 8.3333V7C14.3333 5.896 13.4373 5 12.3333 5H8.4986L6.7346 2.8267C6.4813 2.5147 6.1013 2.3333 5.7 2.3333H3.668C2.932 2.3333 2.3346 2.9307 2.3346 3.6667V10.3333C2.3346 11.4373 3.2306 12.3333 4.3346 12.3333H6.3346";
const B0 = "M15.832 14.3333H19.6667C20.7707 14.3333 21.6667 15.2293 21.6667 16.3333V19.6667C21.6667 20.7707 20.7707 21.6667 19.6667 21.6667H11.6667C10.5627 21.6667 9.6667 20.7707 9.6667 19.6667V13C9.6667 12.264 10.264 11.6667 11 11.6667H13.032C13.4333 11.6667 13.8147 11.848 14.0667 12.16L15.832 14.3333Z";
const C1 = "M6.3267 19.6107C4.4387 19.2907 3 17.6467 3 15.6667", C2 = "M17.6733 7.056C19.5613 7.376 21 9.02 21 11";
const AF = "m13.3333 7v1.3333c0 .552.448 1 1 1s1-.448 1-1v-1.3333c0-1.6547-1.3453-3-3-3h-3.3587l-1.4653-1.804c-.444-.548-1.1053-.8627-1.8107-.8627h-2.032c-1.2867 0-2.3333 1.0467-2.3333 2.3333V10.3333c0 1.6547 1.3453 3 3 3h2c.552 0 1-.448 1-1s-.448-1-1-1h-2c-.552 0-1-.448-1-1V3.6667c0-.184.1493-.3333.3333-.3333h2.032c.1013 0 .1947.0453.2587.1227l1.764 2.1733c.1907.2333.4747.3693.7773.3693h3.8347c.552 0 1 .448 1 1Z";
const BF = "M19.6667 13.3333h-3.3587l-1.4653-1.804c-.444-.548-1.1053-.8627-1.8107-.8627h-2.032c-1.2867 0-2.3333 1.0467-2.3333 2.3333v6.6667c0 1.6547 1.3453 3 3 3h8c1.6547 0 3-1.3453 3-3v-3.3333c0-1.6547-1.3453-3-3-3Z";
const AD = "M3.6674 1.3333C2.3791 1.3333 1.3341 2.3784 1.3341 3.6667V10.3333C1.3341 11.9896 2.6778 13.3333 4.3341 13.3333H12.3341C13.9904 13.3333 15.334 11.9896 15.334 10.3333V7C15.334 5.3437 13.9904 4 12.3341 4H8.9755L7.511 2.1971C7.0682 1.6496 6.4008 1.3333 5.6994 1.3333H3.6674Z";
const DX = 7.3333, DY = 9.3333, n4 = (v) => +v.toFixed(4);
// Viền kín một bìa, vẽ từ góc trên trái (chỗ không bao giờ bị che) theo hai chiều: bìa nằm sau dừng nét ở hai bên bìa nằm trước.
const doi = (d) => d.replace(/([MLHVC])([^MLHVC]*)/g, (_, c, n) => { const v = n.match(/-?[\d.]+/g).map(Number); return c + (c === "H" ? n4(v[0] - DX) : c === "V" ? n4(v[0] - DY) : v.map((x, i) => n4(x - (i % 2 ? DY : DX))).join(" ")); });
const VB = ["M11.5 11.6667H13.032C13.4333 11.6667 13.8147 11.848 14.0667 12.16L15.832 14.3333H19.6667C20.7707 14.3333 21.6667 15.2293 21.6667 16.3333V19.6667C21.6667 20.7707 20.7707 21.6667 19.6667 21.6667H11.5", "M11.5 11.6667H11C10.264 11.6667 9.6667 12.264 9.6667 13V19.6667C9.6667 20.7707 10.5627 21.6667 11.6667 21.6667H19.6667C20.7707 21.6667 21.6667 20.7707 21.6667 19.6667V16.3333C21.6667 15.2293 20.7707 14.3333 19.6667 14.3333H15.832"], VA = VB.map(doi);
const AK = doi(B0.replace("Z", "")) + "Z", AT = AD, BT = BF;
const GAN = 2.6;
/** Hai bìa nhảy qua nhau. sat: [a, b, c, d]: từ b tới c hai bìa không chồng nhau, đầu nét được tới gần bìa kia hơn nên viền luôn kín. a, b: động tác từng bìa (gốc giữa đáy, kết thúc ở chỗ của bìa kia); Ts: lúc bìa nhảy ở ngay trên bìa kia, tách hẳn nhau, đổi thứ tự trước sau; c1, c2: độ dài hai vệt cung. */
export const nhayQua = (dur, { a, b, Ts, c1, c2, sat: [s0, s1, s2, s3] }) => {
  const D = DONG(dur), A = { o: "8.3333 12.3333", ...a }, B = { o: "15.6667 21.6667", ...b }, Ma = viTri(dur, A), Mb = viTri(dur, B), thua = (d) => rac(d).P.filter((_, i) => i % 4 === 0), Pa = thua(AK), Pb = thua(B0), kin = (P) => [...P, P[0]];
  const neA = (t) => (t < Ts ? [kin(Pb.map(Mb(t)))] : []), neB = (t) => (t >= Ts ? [kin(Pa.map(Ma(t)))] : []);
  // Khe từ đầu nét tới bìa nằm trước giữ đúng như lúc nghỉ, riêng cho từng đầu nét.
  const cach = [[14.3333, 8.3333], [6.3346, 12.3333]].map((p) => xa(p, kin(Pb)) - 1e-3), v = (p, M, duong, vat, i) => ({ ...p, ...neVat(dur, { o: p.o, M, duong, vat, cach: (t) => cach[i] + (GAN - cach[i]) * Math.min(1, Math.max(0, (t - s0) / (s1 - s0)), 1) * Math.min(1, Math.max(0, (s3 - t) / (s3 - s2))), v: 5 }), op: D });
  const quet = `${Ts - 25}L 0, ${Ts + 25}L 13`;
  return {
    yen: { o: "12 12", op: YEN(dur) }, a: { ...A, op: D }, b: { ...B, op: D },
    va1: v(A, Ma, VA[0], neA, 0), va2: v(A, Ma, VA[1], neA, 1), vb1: v(B, Mb, VB[0], neB, 0), vb2: v(B, Mb, VB[1], neB, 1),
    // Đổi vai: mực quét từ mép trên xuống trong 50 ms, bìa a đầy dần đúng lúc bìa b cạn dần; mép quét là đường ngang của từng bìa.
    da: { ...A, op: `0L 0, ${Ts - 26}L 0, ${Ts - 25}L 1, ${dur - 3}L 1, ${dur - 2}L 0` }, db: { ...B, op: `0L 0, 1L 1, ${Ts + 25}L 1, ${Ts + 26}L 0` },
    qa: { o: "8.3333 12.3333", up: "a", ty: quet }, qb: { o: "15.6667 21.6667", up: "b", ty: quet },
    c1: { o: "4 17", ...c1 }, c2: { o: "20 9", ...c2 },
  };
};
const vien = net("va1", chia(VA[0]), 1, AN) + net("va2", chia(VA[1]), 1, AN) + net("vb1", chia(VB[0]), 1, AN) + net("vb2", chia(VB[1]), 1, AN), cung = (c) => net("c1", chia(C1), c) + net("c2", chia(C2), c);
// Mép quét: qa che phần bìa trên chưa có mực (từ mép xuống), qb che phần bìa dưới đã cạn (từ mép lên).
const dac = (c, a, b) => khoet(den("qa", "M-4 .8H20V30H-4Z"), mang("da", a, c, AN), "p") + khoet(den("qb", "M4 -8H28V10.1H4Z"), mang("db", b, c, AN), "q");
const DUR = 980;
export default {
  y: "Hai tấm bìa chơi nhảy cừu: tấm trên nhún xuống rồi nhảy vọt qua đầu tấm dưới, tấm dưới rạp mình chui sang trái rồi trồi lên chỗ trống, tấm nhảy đáp xuống lún nhẹ, hai vệt cung quét ra theo đường mỗi tấm vừa đi",
  spec: spec(DUR, nhayQua(DUR, {
    Ts: 345, sat: [200, 290, 420, 475],
    a: { tx: "60L 0, 150O .3, 200L .3, 345S 3.6, 465S 8.1, 575S 7.3333", ty: "60L 0, 150O .7, 200L .7, 330O -.9, 385L -.6, 570F 9.3333", sy: "150O .87, 200L .87, 320O 1, 570L 1, 640O .88, 760G 1.03, 860G 1", s: "200L 1, 335S .88, 420L .88, 600S 1", r: "200L 0, 330S -7, 430S 6, 600G 0" },
    b: { tx: "215L 0, 345S -3.2, 470S -8.6, 600S -7.3333", ty: "215L 0, 340S 1.2, 385L 1.1, 610S -9.6, 740G -9.3333", sy: "150L 1, 330S .84, 400L .84, 580S 1.05, 720G 1", s: "215L 1, 345S .9, 430L .9, 620S 1" },
    c1: { d: "60L 0, 200G .6, 270F 1, 505L 1, 740O 0", op: "0L 1, 255L 1, 256L 0, 510L 0, 511L 1" },
    c2: { d: "60L 0, 200G .6, 270F 1, 545L 1, 755O 0", op: "0L 1, 255L 1, 256L 0, 550L 0, 551L 1" },
  }), { tron: true }),
  ve: {
    outline: net("yen", A0) + net("yen", B0) + vien + cung(2),
    "outline-duo": mo(0.3, mang("yen", B0, 2) + dac(2, AK, B0)) + net("yen", A0) + net("yen", B0) + vien + cung(1),
    fill: mang("yen", AF) + mang("yen", BF) + vien + dac(1, AT, BT) + cung(2),
    "fill-duo": mo(0.4, mang("yen", AD, 2) + mang("a", AT, 2, AN) + mang("b", BT, 2, AN)) + mang("yen", BF) + dac(1, AT, BT) + cung(1),
  },
};
