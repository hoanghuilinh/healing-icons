import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { khung, netDen } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Cửa sổ là áo len chui đầu: khe nóc là cổ áo, khe đáy là gấu áo, mũi tên hai đầu là người mặc =====
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), R = 2.6667, TREN = 6.3333, DUOI = 17.6667;
const so = (...v) => v.map(s).join(" ").replace(/ -/g, "-");
/** q = [t, b, n, e]: nóc lên t, đáy xuống b, mỗi hông hẹp vào n, hông cong vào giữa e (âm là phồng). no: nở ra (mảng tô là 1); kin: khép kín cho mảng tô. */
const ao = (no, kin) => ([t, b, n, e]) => {
  const x = 2.3333 + n + R, y1 = 4.3333 - t + R, r = R + no, k = r * 0.5523, H = 19.6667 + b - R - y1, l = Math.hypot(2 * e, H / 2), u = (2 * e * k) / l, v = (k * H) / 2 / l;
  // Góc bo nối liền hướng với hông cong. h 1 là bên trái; z 1 đi từ nóc xuống, -1 đi ngược từ đáy lên.
  const hong = (h, z) => `c${so(-k * h, 0, (-r - u) * h, (r - v) * z, -r * h, r * z)}${e ? `q${so(2 * e * h, (H / 2) * z, 0, H * z)}` : `v${s(H * z)}`}c${so(-u * h, v * z, (r - k) * h, r * z, r * h, r * z)}`, X = (a, h) => s(h > 0 ? a : 24 - a), Y = s(y1 - r);
  return kin ? `M${X(x, 1)} ${Y}${hong(1, 1)}H${X(x, -1)}${hong(-1, -1)}Z` : [1, -1].map((h) => `M${X(8.3437, h)} ${Y}H${X(x, h)}${hong(h, 1)}H${X(8.3437, h)}`).join("");
};
/** dau, chan: đầu vươn lên, chân đạp xuống (âm là co lại); cup: cánh hai đầu mũi khép (độ); t, b: nóc lên, đáy xuống; thon, eo: áo dài thêm 1 thì mỗi hông hẹp vào, eo thắt vào bao nhiêu.
 * Mỗi nấc dài một dáng (bề rộng, eo suy ra từ độ dài nên lượt về dùng lại dáng lượt đi), phần lẻ giữa hai nấc bù bằng co giãn dưới 4% của cả áo nên chạy liền mà nhẹ. */
export const chuiAo = (dur, { dau, chan, cup, t: tren, b: duoi, thon, eo, nac = 0.9 }) => {
  const [D, C, U, T, B] = [dau, chan, cup, tren, duoi].map((m) => doc("tx", m, dur)), rong = (h) => h * (h > 0 ? thon : 0.5), dang = (h) => [h / 2, h / 2, rong(h), h * (h > 0 ? eo : 0.22)];
  const g = giuNac(dur, (t) => [T(t) + B(t)], [nac]), Q = Array.from({ length: Math.ceil(dur * 0.06) + 1 }, (_, i) => g((i * 50) / 3)), P = dangNe(dur, "k", (t) => Q[Math.round(t * 0.06)], [0.05], { up: "ao" }), F = { bp: P.bp, hinh: P.hinh.map(([n, [h]]) => [n, dang(h)]) };
  // Phần lẻ tính đúng với dáng đang hiện, có mốc riêng ở chỗ đổi dáng.
  const LUC = P.hinh.flatMap(([n, [h]]) => { const o = P.bp[n].op?.split(", ").map((m) => m.split("L ").map(Number)) ?? [[0, 1]], R_ = []; let a = o[0][1] ? 0 : null; o.forEach(([t, v], i) => { if (i && v && !o[i - 1][1]) a = o[i - 1][0]; if (i && !v && o[i - 1][1]) { R_.push([a, t, h]); a = null; } }); if (a !== null) R_.push([a, dur, h]); return R_; }).sort((a, b) => a[0] - b[0]);
  const gian = (t, h) => ({ ty: (B(t) - T(t)) / 2, sx: (9.6667 - rong(T(t) + B(t))) / (9.6667 - rong(h)), sy: (15.3333 + T(t) + B(t)) / (15.3333 + h) }), dangO = (t) => LUC.findLast(([a]) => a <= t)[2], DOI = LUC.flatMap(([a]) => (a ? [a - 0.02, a + 0.6] : []));
  const L = DUOI - TREN, canh = (y, h, f) => khung(dur, `12 ${y}`, undefined, (t) => ({ ty: f(t), r: h * U(t) }));
  const bp = { ta: canh(TREN, -1, (t) => -D(t)), tb: canh(TREN, 1, (t) => -D(t)), da: canh(DUOI, 1, C), db: canh(DUOI, -1, C), ao: khung(dur, "12 12", undefined, (t) => gian(t, dangO(t)), DOI), nen: khung(dur, "12 12", undefined, (t) => gian(t, 0)), than: khung(dur, "12 12", undefined, (t) => ({ ty: (C(t) - D(t)) / 2, sy: (L + C(t) + D(t)) / L })) };
  // Nền Outline Duo giãn theo viền, mép luôn nằm dưới nét. Thân thẳng đứng nên co giãn dọc không đổi bề dày; hai đầu cắt phẳng, giấu dưới chóp mũi.
  const ten = (ve) => [["ta", 9.3333, 9], ["tb", 14.6667, 9], ["da", 9.3333, 15], ["db", 14.6667, 15]].map(([p, x, y]) => ve(p, `M12 ${y < 12 ? TREN : DUOI}L${x} ${y}`)).join("") + ve("than", "M12 6.6667V17.3333").replace('linecap="round"', 'linecap="butt"');
  return {
    spec: spec(dur, { ...F.bp, ...nhe(bp) }, { tron: true }),
    ve: {
      outline: lopDang(F, ao(0), "net") + ten((p, d) => net(p, d, 2)), "outline-duo": mang("nen", ao(0, true)([0, 0, 0, 0]), 2, 'opacity=".3"') + lopDang(F, ao(0), "net") + ten((p, d) => net(p, d)),
      fill: khoet(ten((p, d) => netDen(p, d)), lopDang(F, ao(1, true), "mang")), "fill-duo": mo(0.4, lopDang(F, ao(1, true), "mang", 2)) + ten((p, d) => net(p, d)),
    },
  };
};
export default {
  y: "Chui đầu mặc áo len: cửa sổ là chiếc áo bè ngang, mũi tên co mình lại, rồi đầu trên rướn vọt lên kéo cổ áo lên trước, đầu dưới đạp gấu áo xuống theo sau, áo bị kéo dài thượt và thon lại thành khổ đứng, rồi chun áo rút về bè ngang như cũ",
  ...chuiAo(900, {
    dau: "150S -1.1, 190L -1.1, 350G 3.65, 500L 3.65, 705S -.35, 840S 0", chan: "150S -1.1, 270L -1.1, 430G 3.65, 510L 3.65, 715S -.35, 850S 0", cup: "150S -5, 200L -5, 330S 9, 470S 0",
    t: "150S -.5, 190L -.5, 365G 2.7, 505L 2.7, 710S -.3, 840S 0", b: "150S -.5, 280L -.5, 445G 2.7, 515L 2.7, 720S -.3, 850S 0", thon: 0.58, eo: 0.08,
  }),
};
