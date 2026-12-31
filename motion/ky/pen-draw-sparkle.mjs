import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const BUT = "m9.6667,15l4.2113-1.6317,4.7277-6.8221c.7053-1.0347.4387-2.4467-.596-3.152h0c-1.0347-.7053-2.4467-.4387-3.152.596l-4.7277,6.8221-.4633,4.1876Z";
const BUTT = "m19.8541,4.4844c-.1459-.7708-.5827-1.4381-1.2305-1.8796-1.336-.9115-3.1673-.5657-4.0703.7597l-5.2005,7.2949c-.0657.0924-.1075.2005-.1197.3132l-.4629,4.1875c-.0253.2317.0716.4603.2565.6023.1185.0912.2617.138.4063.138.0813,0,.1628-.0149.2409-.0449l4.2109-1.6315c.1211-.0469.2265-.1289.3021-.2351l5.2083-7.306c.4415-.6477.6041-1.4284.4589-2.1985Z";
const DOM = "m8.7853,5.2073l-2.02-.6795-.6733-2.0344c-.2187-.658-1.3-.658-1.5187,0l-.6733,2.0344-2.02.6795c-.3267.1088-.5467.4176-.5467.7641s.22.6553.5467.7641l2.02.6795.6733,2.0344c.1093.3289.416.5505.76.5505s.6493-.2216.76-.5505l.6733-2.0344,2.02-.6795c.3267-.1088.5467-.4176.5467-.7641s-.2213-.654-.548-.7641Z";
const TRAI = "m2.3789,11.5861c.4191,3.9151,3.6528,7.6132,6.9544,9.0805", PHAI = "m13.3333,18c1.7223 1.1389,6.6008,2.45,7.9167-1.3333,1.2248-3.5213-.8545-6.924-3.3075-9.1425";
// Ngòi đi đúng trên nét cong bên trái, đầu nét dài ra theo ngòi. Nét chỉ rút tới S0 (còn hơn một phần ba), không mất hẳn.
const P = [[2.3789, 11.5861], [2.798, 15.5012], [6.0317, 19.1993], [9.3333, 20.6667]], S0 = 0.38, [T0, T1, N] = [160, 470, 22], n2 = (v) => +v.toFixed(3);
const diem = (t) => [0, 1].map((k) => (1 - t) ** 3 * P[0][k] + 3 * (1 - t) ** 2 * t * P[1][k] + 3 * (1 - t) * t * t * P[2][k] + t ** 3 * P[3][k]);
const D = [0]; for (let i = 1; i <= 400; i++) { const a = diem((i - 1) / 400), b = diem(i / 400); D.push(D[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
const tai = (s) => { const i = D.findIndex((x) => x >= s * D[400] - 1e-9); return diem(i / 400); };
const vet = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), s = S0 + (1 - S0) * e, [x, y] = tai(s); return { t: Math.round(T0 + (T1 - T0) * u), s, x, y, r: 6 - 42 * e }; });
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "G"} ${n2(f(v))}`).join(", ");
// Đầu trên của nét cong phải nằm dưới viền bút: khoét theo lòng bút để lúc bút về quá đà đầu nét không lồi vào trong.
const NETN = (c) => net("trai", TRAI, c) + khoet(den("but", BUT), net("phai", PHAI, c), "p");
const NETS = (c) => net("trai", TRAI, c) + net("phai", PHAI, c);
export default {
  y: "Bút lùi về giữa nét cong rồi vẽ tiếp cho nét dài ra tới hết, đuôi bút vung theo, nét xong thì đốm sáng loé lên và bút nhấc về chỗ",
  spec: spec(920, {
    but: { o: "9.6667 15", tx: `${moc((v) => v.x - 9.6667)}, 500G -.3333, 680O .16, 840G 0`, ty: `${moc((v) => v.y - 15)}, 500G 5.4667, 680O -.3333, 840G 0`, r: `${moc((v) => v.r)}, 500G -35, 680O 3, 840G 0` },
    trai: { o: "5.3333 16", d: moc((v) => 1 - v.s) },
    phai: { o: "17.3333 13.3333", tx: "290G 0, 450O .8, 510G .8, 690G -.1067, 840G 0", ty: "290G 0, 450O .4, 510G .4, 690G 0" },
    dom: { o: "5.3333 6", deu: 90, s: "160O .47, 500G .47, 635O 1.15, 660G 1.14, 780G .95, 880G 1", r: "160O -20, 500G -20, 680S 95, 850G 90", tx: "160O -.9333, 500G -.9333, 640O -.4, 820G 0", ty: "160O -1.0667, 500G -1.0667, 640O -.8, 820G 0" },
  }, { tron: true }),
  ve: {
    outline: NETN(2) + net("but", BUT) + mang("dom", DOM, 2),
    "outline-duo": mang("but", BUT, 2, 'opacity=".3"') + net("but", BUT) + NETN(1) + mang("dom", DOM),
    fill: NETS(2) + mang("dom", DOM, 2) + mang("but", BUTT),
    "fill-duo": mo(0.4, NETS(2)) + mang("dom", DOM) + mang("but", BUTT),
  },
};
