import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
// ===== Hộp mở =====
// Hai cánh trước xoè quanh mép miệng hộp. Độ dài và hướng nhìn thấy của cánh tính theo góc bung: 0 là hình nghỉ, âm là bung rũ xuống, dương là nhấc lên.
// Mỗi cánh gồm hai cạnh bên (quay và dài ngắn dọc thân), mép ngoài (chỉ trượt) nên nét luôn đủ dày; mặt cánh (mảng) xiên theo.
const DUR = 900, H = [5.75, 2.5], O0 = [-2.5, 3], RAD = Math.PI / 180;
const BUNG = track("r", "150O 13, 215L 13, 410S -24, 455G -24, 610G 6, 770G 0", DUR);
const canh = (t) => { const a = tai(BUNG, t) * RAD; return [O0[0] * Math.cos(a), O0[1] * Math.cos(a) - 4 * Math.sin(a)]; };
/** Ma trận [[a, c], [b, d]] thành góc quay, xiên, co. ben = -1: soi gương cho cánh phải. */
const tach = ([a, b, c, d], ben) => { const sx = Math.hypot(a, b), sy = (a * d - b * c) / sx; return { r: (ben * Math.atan2(b, a)) / RAD, k: (ben * Math.atan((a * c + b * d) / sx / sy)) / RAD, sx, sy }; };
const mat = (t) => { const [x, y] = canh(t), D = H[0] * O0[1] - H[1] * O0[0]; return [(H[0] * O0[1] - x * H[1]) / D, (H[1] * O0[1] - y * H[1]) / D, (x * H[0] - H[0] * O0[0]) / D, (y * H[0] - H[1] * O0[0]) / D]; };
const doc = (t) => { const [x, y] = canh(t), L = Math.hypot(...O0), u = [O0[0] / L, O0[1] / L], l = Math.hypot(x, y) / L, q = Math.atan2(y, x) - Math.atan2(O0[1], O0[0]), c = Math.cos(q), s = Math.sin(q), A = 1 + (l - 1) * u[0] * u[0], B = (l - 1) * u[0] * u[1], C = 1 + (l - 1) * u[1] * u[1]; return [c * A - s * B, s * A + c * B, c * B - s * C, s * B + c * C]; };
const VAI = 13.0944, boCanh = (ten, ben) => {
  const X = (x) => 9 + ben * (x - 9), k = (o, f) => khung(DUR, o, "than", f);
  return {
    [`${ten}m`]: k(`${X(3.25)} 5.75`, (t) => tach(mat(t), ben)),
    [`${ten}a`]: k(`${X(3.25)} 5.75`, (t) => tach(doc(t), ben)), [`${ten}b`]: k("9 8.25", (t) => tach(doc(t), ben)),
    [`${ten}c`]: k(`${X(3.25)} 8.75`, (t) => { const [x, y] = canh(t); return { tx: ben * (x - O0[0]), ty: y - O0[1] }; }),
    // Cạnh đứng của thùng dài ngắn theo chỗ mép cánh che tới.
    [`${ten}d`]: k(`${X(3.25)} ${VAI}`, (t) => { const [x, y] = canh(t); return { sy: (VAI - (5.75 + y - (x * H[1]) / H[0])) / (VAI - 9.837) }; }),
  };
};
const DOM = "m11.157 2.0042-1.262-.424-.421-1.272c-.137-.411-.812-.411-.949 0l-.421 1.272-1.262.424c-.204.068-.342.261-.342.477s.138.4091.342.4771l1.262.424.421 1.272c.068.205.26.344.475.344s.406-.139.475-.344l.421-1.272 1.262-.424c.204-.068.342-.261.342-.4771s-.139-.409-.343-.477Z";
const cham = (x) => `M${x} 2.5a.75.75 0 1 0 0-1.5a.75.75 0 1 0 0 1.5Z`;
const PHANG = 'style="stroke-linecap:butt"';
const mieng = (ten, x) => (f) => f(`${ten}m`, `M${x(3.25)} 5.75L9 8.25L${x(6.5)} 11.25L${x(0.75)} 8.75Z`);
const T = (x) => x, P = (x) => 18 - x, hai = (f) => mieng("t", T)(f) + mieng("p", P)(f);
const netCanh = [["t", T], ["p", P]].map(([n, x]) => net(`${n}a`, `M${x(3.25)} 5.75L${x(0.75)} 8.75`, 1, PHANG) + net(`${n}b`, `M9 8.25L${x(6.5)} 11.25`, 1, PHANG) + net(`${n}c`, `M${x(0.75)} 8.75L${x(6.5)} 11.25`)).join("");
const MIENG = net("than", "M12.5158 4.7786L14.75 5.75L9 8.25L3.25 5.75L5.4842 4.7786");
const DAY = net("td", "M3.25 9.837V13.0944", 1, PHANG) + net("pd", "M14.75 9.837V13.0944", 1, PHANG) + net("than", "M3.25 13.0944c0 .3981.2362.7583.6013.9171l4.75 2.0652c.2543.1106.5431.1106.7975 0l4.75-2.0652c.3651-.1587.6013-.5189.6013-.9171");
const THUNG = "M3.25 5.75L9 8.25L14.75 5.75V13.0944c0 .3982-.2362.7583-.6013.9172l-4.75 2.0652c-.2543.1106-.5431.1106-.7974 0l-4.75-2.0652c-.3651-.1589-.6013-.519-.6013-.9172z";
const thung = (c, them) => khoet(hai((n, d) => den(n, d)), mang("than", THUNG, c, them), "h");
const phu = (c) => mang("dom", DOM, c) + mang("c1", cham(4.25), c) + mang("c2", cham(13.75), c);
// Chấm thu lại, tụt về phía miệng hộp rồi bật ra loé, trễ hơn đốm.
const loe = (a, x) => ({ s: `150O .55, ${a}L .55, ${a + 130}O 1.45, ${a + 170}G 1.45, ${a + 300}G 1`, tx: `150O ${x}, ${a}L ${x}, ${a + 130}O ${-x}, ${a + 170}L ${-x}, ${a + 300}G 0`, ty: `150O .85, ${a}L .85, ${a + 130}O 0` });
export default {
  y: "Đốm sáng thu nhỏ tụt vào lòng hộp, phóng vọt lên xoay một phần tư vòng làm hai cánh hộp bung rộng ra và thùng giật lún, hai chấm loé lần lượt, rồi cánh hộp khép về",
  spec: spec(DUR, {
    dom: { o: "9 2.4811", deu: 90, ty: "150O 2.45, 190L 2.45, 340S .5, 430L .45, 620G .1, 897L .1, 899L 0", s: "150O .5, 190L .5, 375S 1.14, 430G 1.11, 610G .95, 770G 1", r: "150O -20, 190L -20, 370S 95, 430L 95, 600G 88, 770G 90" },
    c1: { o: "4.25 1.75", ...loe(330, .5) }, c2: { o: "13.75 1.75", ...loe(410, -.5) },
    than: { o: "9 16.9", ty: "240L 0, 400S .75, 450G .75, 600G -.15, 740G 0" },
    ...boCanh("t", 1), ...boCanh("p", -1),
  }, { tron: true }),
  ve: {
    outline: DAY + net("than", "M9 16.1585V8.25") + MIENG + netCanh + phu(2),
    "outline-duo": thung(2, 'opacity=".3"') + DAY + net("than", "M9 16.1585V8.25") + MIENG + netCanh + phu(1),
    fill: thung(1, 'stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"') + MIENG + netCanh + phu(2),
    "fill-duo": mang("than", "M9 7.75H3.25c-.4141 0-.75.3359-.75.75v4.5942c0 .6968.4131 1.3267 1.0518 1.605l4.751 2.0654c.2212.0962.459.144.6973.144V7.75Z", 2, 'opacity=".2"') + mang("than", "M9 7.75h5.75c.4141 0 .75.3359.75.75v4.5942c0 .6968-.4131 1.3267-1.0518 1.605l-4.751 2.0654c-.2212.0962-.459.144-.6973.144V7.75Z", 2, 'opacity=".4"')
      + khoet(den("dom", DOM, 'stroke="#000" stroke-width="2" stroke-linejoin="round"'), mang("than", "m15.0488 5.062-2.6704-1.1611c-.2105.2051-.4509.3816-.7427.4795l-.5513.1851-.1855.5601c-.2764.8237-1.0386 1.373-1.8989 1.373-.8643 0-1.6274-.5518-1.8989-1.373l-.1855-.5601-.5513-.1851c-.2917-.0979-.5322-.2744-.7427-.4795l-2.6704 1.1611c-.2739.1191-.4512.3892-.4512.688s.1772.5688.4512.688l5.75 2.5c.0952.0415.1968.062.2988.062s.2036-.0205.2988-.062l5.75-2.5c.2739-.1191.4512-.3892.4512-.688s-.1772-.5688-.4512-.688Z", 1, 'opacity=".4"'), "k")
      + net("than", "M14.75 5.75L9 8.25L3.25 5.75") + hai((n, d) => mang(n, d)) + netCanh + phu(1),
  },
};
