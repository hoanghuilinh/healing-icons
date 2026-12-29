import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const BUT = "m7.25,11.25l3.1585-1.2238,3.5458-5.1166c.529-.776.329-1.835-.447-2.364h0c-.776-.529-1.835-.329-2.364.447l-3.5458,5.1166-.3475,3.1407Z";
const BUTT = "m14.8906,3.3633c-.1094-.5781-.437-1.0786-.9229-1.4097-1.002-.6836-2.3755-.4243-3.0527.5698l-3.9004,5.4712c-.0493.0693-.0806.1504-.0898.2349l-.3472,3.1406c-.019.1738.0537.3452.1924.4517.0889.0684.1963.1035.3047.1035.061,0,.1221-.0112.1807-.0337l3.1582-1.2236c.0908-.0352.1699-.0967.2266-.1763l3.9062-5.4795c.3311-.4858.4531-1.0713.3442-1.6489Z";
const DOM = "m6.589,3.9055l-1.515-.5096-.505-1.5258c-.164-.4935-.975-.4935-1.139,0l-.505,1.5258-1.515.5096c-.245.0816-.41.3132-.41.5731s.165.4915.41.5731l1.515.5096.505,1.5258c.082.2467.312.4129.57.4129s.487-.1662.57-.4129l.505-1.5258,1.515-.5096c.245-.0816.41-.3132.41-.5731s-.166-.4905-.411-.5731Z";
const TRAI = "m1.7842,8.6896c.3143,2.9363,2.7396,5.7099,5.2158,6.8104", PHAI = "m10,13.5c1.2917.8542,4.9506,1.8375,5.9375-1,.9186-2.641-.6409-5.193-2.4806-6.8569";
// Ngòi đi đúng trên nét cong bên trái, đầu nét dài ra theo ngòi. Nét chỉ rút tới S0 (còn hơn một phần ba), không mất hẳn.
const P = [[1.7842, 8.6896], [2.0985, 11.6259], [4.5238, 14.3995], [7, 15.5]], S0 = 0.38, [T0, T1, N] = [160, 470, 22], n2 = (v) => +v.toFixed(3);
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
    but: { o: "7.25 11.25", tx: `${moc((v) => v.x - 7.25)}, 500G -.25, 680O .12, 840G 0`, ty: `${moc((v) => v.y - 11.25)}, 500G 4.1, 680O -.25, 840G 0`, r: `${moc((v) => v.r)}, 500G -35, 680O 3, 840G 0` },
    trai: { o: "4 12", d: moc((v) => 1 - v.s) },
    phai: { o: "13 10", tx: "290G 0, 450O .6, 510G .6, 690G -.08, 840G 0", ty: "290G 0, 450O .3, 510G .3, 690G 0" },
    dom: { o: "4 4.5", deu: 90, s: "160O .47, 500G .47, 635O 1.15, 660G 1.14, 780G .95, 880G 1", r: "160O -20, 500G -20, 680S 95, 850G 90", tx: "160O -.7, 500G -.7, 640O -.3, 820G 0", ty: "160O -.8, 500G -.8, 640O -.6, 820G 0" },
  }, { tron: true }),
  ve: {
    outline: NETN(2) + net("but", BUT) + mang("dom", DOM, 2),
    "outline-duo": mang("but", BUT, 2, 'opacity=".3"') + net("but", BUT) + NETN(1) + mang("dom", DOM),
    fill: NETS(2) + mang("dom", DOM, 2) + mang("but", BUTT),
    "fill-duo": mo(0.4, NETS(2)) + mang("dom", DOM) + mang("but", BUTT),
  },
};
