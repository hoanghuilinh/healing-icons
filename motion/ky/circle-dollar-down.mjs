import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { ten } from "./arrows-opposite-direction-x.mjs";
// Gốc của họ đồng tiền (circle-dollar-*, và hình thoi ở circle-coin-out). Cách dùng:
//   const S = soi("s", DOLA);   sợi nét biến dạng tuỳ ý mà nét LUÔN dày 2: cắt thành đốt ngắn, mỗi đốt chỉ dời, xoay và dài ngắn dọc theo chính nó.
//     manh: danh sách đoạn; mỗi đoạn là các khúc nối đuôi: thẳng { tu: [x, y], den: [x, y] } hoặc cung { tam, r, g: [góc đầu, góc cuối] (độ, tăng là theo kim đồng hồ), n: số đốt }
//     S.net(màu 1 | 2 | "#000")   các đốt động ("#000" để khoét trong mặt nạ); hình nghỉ vẽ riêng bằng path gốc, tên `yen`
//     S.di(dur, [["150S", dáng], ["170L", dáng], ...])   dáng là hàm (điểm gốc) => điểm mới; mốc cuối tự về hình nghỉ nếu dáng là NGUYEN
//   ep({ o, h, doc, ngang, r, dat: [x, y] })   dáng hay dùng: co giãn quanh o, `doc` dọc hướng h (độ, 90 là trên dưới), `ngang` vuông góc, rồi xoay r độ, rồi dời
//     Ký hiệu đô la: doc (h 90) giữ từ .8 trở lên kẻo ba vạch ngang dính nhau. ngang về 0 rồi trở ra là xu quay mặt (đừng cho âm: chữ S bị soi gương)
//     Hai dáng kề nhau lệch góc quá khoảng 25 độ thì chèn thêm dáng giữa.
const so = (v, n = 3) => +v.toFixed(n), RAD = Math.PI / 180, O = 12;
// Như CHAY nhưng tắt sớm 1 ms: nhiều đốt còn mờ chồng lên hình nghỉ ở ms cuối làm nét sậm.
const HIEN = (dur) => ({ op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` });
/** Thay NGHI cho icon có `soi`: hình nghỉ hiện đủ rồi các đốt mới tắt. */
export const nghiSom = (dur) => ({ yen: { o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` } });
export const NGUYEN = (p) => p;
export const ep = ({ o = [12, 12], h = 90, doc = 1, ngang = 1, r = 0, dat = [0, 0] }) => {
  const c = Math.cos(h * RAD), s = Math.sin(h * RAD), C = Math.cos(r * RAD), S = Math.sin(r * RAD);
  return ([x, y]) => {
    const u = ((x - o[0]) * c + (y - o[1]) * s) * doc, v = ((y - o[1]) * c - (x - o[0]) * s) * ngang, a = u * c - v * s, b = u * s + v * c;
    return [o[0] + a * C - b * S + dat[0], o[1] + a * S + b * C + dat[1]];
  };
};
export const soi = (k, manh, { goi = 0.25, tron = false, kin = false } = {}) => {
  const dot = [];
  // a2, b2: cung vẽ gối thêm `goi` sang đốt kề; đầu mút ngoài cùng của sợi hở thì không, kẻo đầu nét thò ra.
  for (const doan of manh) {
    const ds = doan.flatMap((m) => {
      if (m.tu) return [{ a: m.tu, b: m.den }];
      const [g0, g1] = m.g, q = (g) => [m.tam[0] + m.r * Math.cos(g * RAD), m.tam[1] + m.r * Math.sin(g * RAD)];
      return Array.from({ length: m.n }, (_, i) => { const u = g0 + ((g1 - g0) * i) / m.n, v = g0 + ((g1 - g0) * (i + 1)) / m.n, e = (goi / m.r / RAD) * Math.sign(g1 - g0); return { a: q(u), b: q(v), a2: q(kin || i || m !== doan[0] ? u - e : u), b2: q(kin || i < m.n - 1 || m !== doan.at(-1) ? v + e : v), r: m.r, xuoi: g1 > g0 ? 1 : 0 }; });
    });
    ds.forEach((d, i) => {
      const L = Math.hypot(d.b[0] - d.a[0], d.b[1] - d.a[1]), g = Math.atan2(d.b[1] - d.a[1], d.b[0] - d.a[0]), dau = tron || (!kin && (i === 0 || i === ds.length - 1));
      const ra = ([x, y]) => `${so(O + (x - d.a[0]) * Math.cos(g) + (y - d.a[1]) * Math.sin(g))} ${so(O + (y - d.a[1]) * Math.cos(g) - (x - d.a[0]) * Math.sin(g))}`;
      const e = dau ? 0 : goi;
      dot.push({ ...d, L, g: g / RAD, dau, path: d.r ? `M${ra(d.a2)}A${d.r} ${d.r} 0 0 ${d.xuoi} ${ra(d.b2)}` : `M${so(O - e)} 12H${so(O + L + e)}` });
    });
  }
  return {
    net: (c) => dot.map((d, i) => { let s = net(k + i, d.path, c === 2 ? 2 : 1, AN); if (!d.dau) s = s.replace('linecap="round"', 'linecap="butt"'); return c === "#000" ? s.replaceAll("currentColor", "#000") : s; }).join(""),
    di: (dur, moc) => Object.fromEntries(dot.map((d, i) => {
      let truoc = d.g;
      const T = [["0L", NGUYEN], ...moc].map(([t, f]) => {
        const a = f(d.a), b = f(d.b), l = Math.hypot(b[0] - a[0], b[1] - a[1]);
        let g = l < 1e-3 ? truoc : Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD; g += 360 * Math.round((truoc - g) / 360); truoc = g;
        return { t, tx: a[0] - O, ty: a[1] - O, r: g, sx: l / d.L };
      });
      const kenh = (n, nghi) => (T.every((m) => Math.abs(m[n] - nghi) < 1e-3) ? {} : { [n]: T.map((m) => `${m.t} ${so(m[n], n === "r" ? 2 : 4)}`).join(", ") });
      return [k + i, { o: "12 12", ...kenh("tx", 0), ...kenh("ty", 0), ...kenh("r", 0), ...kenh("sx", 1), ...HIEN(dur) }];
    })),
  };
};
/** Ký hiệu đô la ở tâm 12 12, trùng mọi circle-dollar-*. */
export const DOLA = [
  [{ tu: [14.3333, 8.3335], den: [11.1664, 8.3335] }, { tam: [11.1664, 10.1668], r: 1.8333, g: [270, 90], n: 5 }, { tu: [11.1664, 12], den: [12.8335, 12] }, { tam: [12.8335, 13.8334], r: 1.8333, g: [270, 450], n: 5 }, { tu: [12.8335, 15.6667], den: [9.6666, 15.6667] }],
  [{ tu: [12, 7.0002], den: [12, 8] }], [{ tu: [12, 17.0002], den: [12, 16] }],
];
export const DOLA_NET = "M14.3333 8.3335H11.1664C10.154 8.3335 9.3333 9.1542 9.3333 10.1666S10.154 12.0002 11.1664 12.0002H12.8335C13.8459 12.0002 14.6666 12.8209 14.6666 13.8333S13.8459 15.6665 12.8335 15.6665H9.6666M12 7V8.3336M12 17V15.6667";
export const DOLA_TO = "m12 18c-.5521 0-1-.4479-1-1v-.3333h-1.3333c-.5521 0-1-.4479-1-1s.4479-1 1-1h3.1667c.4596 0 .8333-.3737.8333-.8333s-.3737-.8333-.8333-.8333h-1.6667c-1.5625 0-2.8333-1.2708-2.8333-2.8327 0-1.5065 1.1816-2.7428 2.6667-2.8295v-.3379c0-.5521.4479-1 1-1s1 .4479 1 1v.3333h1.3333c.5521 0 1 .4479 1 1s-.4479 1-1 1h-3.1667c-.4596 0-.8333.3737-.8333.8333s.3737.8333.8333.8333h1.6667c1.5625 0 2.8333 1.2708 2.8333 2.8333 0 1.5065-1.1816 2.7421-2.6667 2.8288v.3379c0 .5521-.4479 1-1 1Z";
const E2 = soi("e", DOLA.map((m) => m.map((d) => (d.tu ? { tu: [d.tu[0] - 4 / 3, d.tu[1]], den: [d.den[0] - 4 / 3, d.den[1]] } : { ...d, tam: [d.tam[0] - 4 / 3, d.tam[1]] }))));
/** Chỗ khuyết quanh mũi tên trong mặt nạ: nét đen dày 6 (khe 2), bộ phận `kh`, cho đi theo tên. giu: khuyết cả ở chỗ nghỉ, để tên chui vào thì mép đĩa không thò gai ra sau lưng nó. */
export const khuyet = (d, giu = false) => ['data-part="kh" ', ...(giu ? [""] : [])].map((p) => `<path ${p}d="${d}" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
const S = soi("s", DOLA);
const A = ten("a", [20.3333, 17.6667], [20.3333, 6.3333], [[23, 15], [17.6667, 15]], { them: 2, xoe: true });
// Vòng xẹp được mà nét vẫn dày 2: hình bầu ngoài trừ hình bầu trong, hai quạt đen cắt miệng bên phải, hai chấm trắng làm đầu nét tròn.
const DAY = 21.6667, R = 9.6667, G = [-55.85, 57.06], diem = (g, r = R) => [12 + r * Math.cos(g * RAD), 12 + r * Math.sin(g * RAD)], P = (p) => p.map((v) => so(v)).join(" ");
const dia = (r) => `M${so(12 - r)} 12a${r} ${r} 0 1 0 ${so(2 * r)} 0a${r} ${r} 0 1 0 ${so(-2 * r)} 0Z`, quat = (a, b) => `M12 12L${P(diem(a, 20))}L${P(diem((a + b) / 2, 26))}L${P(diem(b, 20))}Z`;
const trang = (k, d) => `<path data-part="${k}" fill="#fff" d="${d}"/>`, cham = (g) => { const [x, y] = diem(g); return `M${so(x - 1)} ${so(y)}a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z`; };
const vongNet = (c = 1) => `<mask id="IDv" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">${trang("vn", dia(R + 1))}${den("vl", dia(R - 1))}${den("w0", quat(G[0], 40))}${den("w1", quat(-40, G[1]))}${trang("c0", cham(G[0]))}${trang("c1", cham(G[1]))}</mask><g data-lop="" mask="url(#IDv)">${mang("vm", "M-8-8h40v40h-40z", c, AN)}</g>`;
/** Đồng tiền xẹp, đáy bám chỗ. vong, dola: cao còn mấy phần; be: bè ngang; ha: dola hạ thêm; dat: cả xu dời; mep: mép dưới của vòng rút về đáy, độ; lech: dời ngang riêng của Fill Duo (mép trái vốn sát khung). */
const dang = ({ vong = 1, dola = 1, be = 1, ha = 0, dat = [0, 0], mep = 0, lech = dat[0] }) => {
  const E = ep({ o: [12, DAY], doc: vong, ngang: be, dat }), T = E([12, 12]), tam = { tx: T[0] - 12, ty: T[1] - 12 };
  const dau = G.map((g, i) => { const p = diem(g + i * mep), q = E(p), z = diem(g); return { c: { tx: q[0] - z[0], ty: q[1] - z[1] }, w: { ...tam, r: Math.atan2(q[1] - T[1], q[0] - T[0]) / RAD - g } }; });
  return {
    s: ep({ o: [12, 17], doc: dola, ngang: 1 + (be - 1) * 1.6, dat: [dat[0], dat[1] + ha] }),
    e: ep({ o: [32 / 3, 17], doc: dola, ngang: 1 + (be - 1) * 1.6, dat: [lech, dat[1] + ha] }),
    bo: {
      vg: { sx: be, sy: vong, tx: dat[0], ty: dat[1] }, vf: { sx: be, sy: vong, tx: lech, ty: dat[1] },
      vn: { ...tam, sx: (R * be + 1) / (R + 1), sy: (R * vong + 1) / (R + 1) }, vl: { ...tam, sx: (R * be - 1) / (R - 1), sy: (R * vong - 1) / (R - 1) },
      w0: dau[0].w, w1: dau[1].w, c0: dau[0].c, c1: dau[1].c,
    },
  };
};
const TAM = { vg: `12 ${DAY}`, vf: "10.6667 22.6667" };
export const xep = (dur, t, moc) => {
  const D = moc.map(([m, d]) => [m, dang(d)]), bo = Object.fromEntries(Object.entries(D[0][1].bo).map(([k, v]) => [k, { o: TAM[k] ?? "12 12", ...Object.fromEntries(Object.keys(v).map((n) => [n, [`0L ${n[0] === "s" ? 1 : 0}`, ...D.map(([m, d]) => `${m} ${so(d.bo[k][n], 4)}`)].join(", ")])) }]));
  // Hai đầu nét đi theo cung nên lấy mẫu riêng mỗi 33 ms, không thì giữa hai dáng xa chúng rời khỏi vòng.
  const so2 = (f) => `0L 0, ${moc.map(([m, d]) => `${m} ${f(d)}`).join(", ")}`, KEY = { vong: 1, be: 1, mep: 0, x: 0, y: 0 };
  const F = Object.fromEntries(Object.entries(KEY).map(([k, n]) => [k, doc("x", so2((d) => ((k === "x" ? d.dat?.[0] : k === "y" ? d.dat?.[1] : d[k]) ?? n) - n), dur)]));
  const M = Array.from({ length: Math.round(dur / 33) + 1 }, (_, i) => (dur * i) / Math.round(dur / 33)).map((u) => [u, dang({ vong: 1 + F.vong(u), be: 1 + F.be(u), mep: F.mep(u), dat: [F.x(u), F.y(u)] }).bo]);
  for (const k of ["w0", "w1", "c0", "c1"]) for (const n of Object.keys(M[0][1][k])) bo[k][n] = M.filter(([, b], i) => !i || i === M.length - 1 || [i - 1, i + 1].some((j) => Math.abs(M[j][1][k][n] - b[k][n]) > 1e-4)).map(([u, b]) => `${so(u, 1)}L ${so(b[k][n])}`).join(", ");
  return spec(dur, { ...nghiSom(dur), ...A.di(dur, t), ...bo, vm: { o: "12 12", ...HIEN(dur) }, ...S.di(dur, D.map(([m, d]) => [m, d.s])), ...E2.di(dur, D.map(([m, d]) => [m, d.e])), kh: { o: "12 12", ty: t.mui } }, { tron: true });
};
const n1 = { vong: 0.91, dola: 0.92, be: 1.02, ha: 0.6, dat: [-0.3, 0], mep: 10, lech: 0.35 }, n2 = { vong: 0.79, dola: 0.87, be: 1.06, ha: 1.3, dat: [-0.5, 0], mep: 26, lech: 0.75 };
const TEN = ["M17.6667 15 20.3333 17.6667 23 15", "M20.3333 17.6667V6.3333"], CUNG = "M17.4267 3.9987C15.88 2.9467 14.012 2.3333 12 2.3333 6.6613 2.3333 2.3333 6.6613 2.3333 12S6.6613 21.6667 12 21.6667C13.9387 21.6667 15.744 21.096 17.2573 20.1133";
export default {
  y: "Giá rơi: mũi tên nhích lên rồi tụt xuống từng bậc, mỗi bậc đồng tiền xẹp đi một nấc như lốp xì hơi, ký hiệu đô la bị đè bẹp xuống theo, rồi đồng tiền từ từ căng lại và tên leo về",
  spec: xep(960, {
    mui: "130S -1.6, 145L -1.6, 270S 1.7, 350L 1.7, 480S 4.4, 540L 4.4, 830S -.25, 930G 0",
    duoi: "130S -1.6, 145L -1.6, 270S 1.3, 350L 1.7, 480S 3.8, 540L 4.4, 830S -.25, 930G 0",
    xoe: "130S 0, 145L 0, 270S -5, 350L 0, 480S -6, 540L 0, 830S 0, 930G 0",
  }, [["190L", {}], ["310S", n1], ["395L", n1], ["525S", n2], ["570L", n2], ["840S", { vong: 1.015, dola: 1.03, lech: 0.1 }], ["935G", {}]]),
  ve: {
    outline: net("yen", CUNG) + vongNet() + TEN.map((d) => net("yen", d, 2)).join("") + A.net(2) + net("yen", DOLA_NET) + S.net(1),
    "outline-duo": mang("vg", "M20.3333 7.098v9.804c-1.6809 2.8515-4.7837 4.7647-8.3333 4.7647-5.3388 0-9.6667-4.3279-9.6667-9.6667S6.6612 2.3333 12 2.3333c3.5496 0 6.6524 1.9132 8.3333 4.7647Z", 2, 'opacity=".3"') + net("yen", CUNG) + vongNet() + TEN.map((d) => net("yen", d)).join("") + A.net(1) + net("yen", DOLA_NET) + S.net(1),
    fill: mang("yen", "m16.712 19.276c-1.4027.9107-3.0307 1.3907-4.712 1.3907-4.7787 0-8.6667-3.888-8.6667-8.6667s3.888-8.6667 8.6667-8.6667c1.7453 0 3.4267.516 4.8653 1.4933.456.3093 1.08.1893 1.388-.2653.3107-.4573.192-1.0787-.2653-1.3893-1.7707-1.2027-3.8413-1.8387-5.988-1.8387C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667c2.068 0 4.0747-.592 5.8013-1.7147.464-.3013.5947-.92.2947-1.3827-.3-.464-.9187-.5973-1.3827-.2947l-.0013.0013Z") + vongNet() + mang("yen", "m23.7067 14.2933c-.3907-.3907-1.024-.3907-1.4147 0l-.96.96v-8.92c0-.552-.448-1-1-1s-1 .448-1 1v8.9187l-.96-.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.6667 2.6667c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l2.6667-2.6667c.3907-.3907.3907-1.024 0-1.4147l.0027.0013Z", 2) + A.net(2) + mang("yen", DOLA_TO) + S.net(1),
    // Bản này ở hình gốc vẽ lệch trái 1,3333, mép đĩa chạm khung: có bộ phận riêng (e*, vf), chỗ khuyết `kh` đi theo tên.
    "fill-duo": khoet(khuyet(TEN.join("")), mang("vf", "M0 12a10.6667 10.6667 0 1 0 21.3333 0a10.6667 10.6667 0 1 0 -21.3333 0Z", 2, 'opacity=".4"'), "n") + mang("yen", "M23.7071 14.2929C23.3164 13.9023 22.6836 13.9023 22.2931 14.2929L21.3335 15.2525V6.3332C21.3335 5.781 20.8856 5.3332 20.3335 5.3332 19.7813 5.3332 19.3335 5.781 19.3335 6.3332V15.2525L18.3739 14.2929C17.9832 13.9023 17.3504 13.9023 16.9599 14.2929 16.5693 14.6836 16.5692 15.3164 16.9599 15.7069L19.6265 18.3736C19.8219 18.5689 20.0777 18.6665 20.3336 18.6665 20.5895 18.6665 20.8453 18.5689 21.0407 18.3736L23.7073 15.7069C24.098 15.3163 24.0977 14.6835 23.7071 14.2929Z") + A.net(1) + mang("yen", "M10.6667 18C10.1145 18 9.6667 17.5521 9.6667 17V16.6667H8.3333C7.7812 16.6667 7.3333 16.2188 7.3333 15.6667 7.3333 15.1145 7.7812 14.6667 8.3333 14.6667H11.5C11.9596 14.6667 12.3333 14.2929 12.3333 13.8333 12.3333 13.3737 11.9596 13 11.5 13H9.8333C8.2708 13 7 11.7292 7 10.1673 7 8.6608 8.1816 7.4246 9.6667 7.3379V7C9.6667 6.4479 10.1145 6 10.6667 6 11.2188 6 11.6667 6.4479 11.6667 7V7.3333H13C13.5521 7.3333 14 7.7812 14 8.3333 14 8.8855 13.5521 9.3333 13 9.3333H9.8333C9.3737 9.3333 9 9.7071 9 10.1667 9 10.6263 9.3737 11 9.8333 11H11.5C13.0625 11 14.3333 12.2708 14.3333 13.8333 14.3333 15.3399 13.1517 16.5755 11.6667 16.6621V17C11.6667 17.5521 11.2188 18 10.6667 18Z") + E2.net(1),
  },
};
