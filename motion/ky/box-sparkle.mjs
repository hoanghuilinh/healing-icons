import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
// ===== Hộp mở =====
// Hai cánh trước xoè quanh mép miệng hộp. Độ dài và hướng nhìn thấy của cánh tính theo góc bung: 0 là hình nghỉ, âm là bung rũ xuống, dương là nhấc lên.
// Mỗi cánh gồm hai cạnh bên (quay và dài ngắn dọc thân), mép ngoài (chỉ trượt) nên nét luôn đủ dày; mặt cánh (mảng) xiên theo.
const DUR = 900, H = [5.75, 2.5], O0 = [-3.3333, 4], RAD = Math.PI / 180;
const BUNG = track("r", "150O 13, 240L 13, 415S -16, 460G -16, 610G 5, 770G 0", DUR);
const canh = (t) => { const a = tai(BUNG, t) * RAD; return [O0[0] * Math.cos(a), O0[1] * Math.cos(a) - 5.3333 * Math.sin(a)]; };
/** Ma trận [[a, c], [b, d]] thành góc quay, xiên, co. ben = -1: soi gương cho cánh phải. */
const tach = ([a, b, c, d], ben) => { const sx = Math.hypot(a, b), sy = (a * d - b * c) / sx; return { r: (ben * Math.atan2(b, a)) / RAD, k: (ben * Math.atan((a * c + b * d) / sx / sy)) / RAD, sx, sy }; };
const mat = (t) => { const [x, y] = canh(t), D = H[0] * O0[1] - H[1] * O0[0]; return [(H[0] * O0[1] - x * H[1]) / D, (H[1] * O0[1] - y * H[1]) / D, (x * H[0] - H[0] * O0[0]) / D, (y * H[0] - H[1] * O0[0]) / D]; };
const doc = (t) => { const [x, y] = canh(t), L = Math.hypot(...O0), u = [O0[0] / L, O0[1] / L], l = Math.hypot(x, y) / L, q = Math.atan2(y, x) - Math.atan2(O0[1], O0[0]), c = Math.cos(q), s = Math.sin(q), A = 1 + (l - 1) * u[0] * u[0], B = (l - 1) * u[0] * u[1], C = 1 + (l - 1) * u[1] * u[1]; return [c * A - s * B, s * A + c * B, c * B - s * C, s * B + c * C]; };
const VAI = 17.4592, boCanh = (ten, ben) => {
  const X = (x) => 12 + ben * (x - 12), k = (o, f) => khung(DUR, o, "than", f);
  return {
    [`${ten}m`]: k(`${X(4.3333)} 7.6667`, (t) => tach(mat(t), ben)),
    [`${ten}a`]: k(`${X(4.3333)} 7.6667`, (t) => tach(doc(t), ben)), [`${ten}b`]: k("12 11", (t) => tach(doc(t), ben)),
    [`${ten}c`]: k(`${X(4.3333)} 11.6667`, (t) => { const [x, y] = canh(t); return { tx: ben * (x - O0[0]), ty: y - O0[1] }; }),
    // Cạnh đứng của thùng dài ngắn theo chỗ mép cánh che tới.
    [`${ten}d`]: k(`${X(4.3333)} ${VAI}`, (t) => { const [x, y] = canh(t); return { sy: (VAI - (7.6667 + y - (x * H[1]) / H[0])) / (VAI - 13.116) }; }),
  };
};
const DOM = "m14.876 2.6723-1.6827-.5653-.5613-1.696c-.1827-.548-1.0827-.548-1.2653 0l-.5613 1.696-1.6827.5653c-.272.0907-.456.348-.456.636s.184.5455.456.6361l1.6827.5653.5613 1.696c.0907.2733.3467.4587.6333.4587s.5413-.1853.6333-.4587l.5613-1.696 1.6827-.5653c.272-.0907.456-.348.456-.6361s-.1853-.5453-.4573-.636Z";
const cham = (x) => `M${x} 3.3333a1 1 0 1 0 0-2a1 1 0 1 0 0 2Z`;
const PHANG = 'style="stroke-linecap:butt"';
const mieng = (ten, x) => (f) => f(`${ten}m`, `M${x(4.3333)} 7.6667L12 11L${x(8.6667)} 15L${x(1)} 11.6667Z`);
const T = (x) => x, P = (x) => 24 - x, hai = (f) => mieng("t", T)(f) + mieng("p", P)(f);
const netCanh = [["t", T], ["p", P]].map(([n, x]) => net(`${n}a`, `M${x(4.3333)} 7.6667L${x(1)} 11.6667`, 1, PHANG) + net(`${n}b`, `M12 11L${x(8.6667)} 15`, 1, PHANG) + net(`${n}c`, `M${x(1)} 11.6667L${x(8.6667)} 15`)).join("");
const MIENG = net("than", "M16.6877 6.3715L19.6667 7.6667L12 11L4.3333 7.6667L7.3123 6.3715");
const DAY = net("td", "M4.3333 13.116V17.4592", 1, PHANG) + net("pd", "M19.6667 13.116V17.4592", 1, PHANG) + net("than", "M4.3333 17.4592c0 .5308.3149 1.0111.8017 1.2228l6.3333 2.7536c.3391.1475.7241.1475 1.0633 0l6.3333-2.7536c.4868-.2116.8017-.6919.8017-1.2228");
const THUNG = "M4.3333 7.6667L12 11L19.6667 7.6667V17.4592c0 .5309-.3149 1.0111-.8017 1.2229l-6.3333 2.7536c-.3391.1475-.7241.1475-1.0632 0l-6.3333-2.7536c-.4868-.2119-.8017-.692-.8017-1.2229z";
const thung = (c, them) => khoet(hai((n, d) => den(n, d)), mang("than", THUNG, c, them), "h");
const phu = (c) => mang("dom", DOM, c) + mang("c1", cham(5.6667), c) + mang("c2", cham(18.3333), c);
// Chấm thu lại, tụt về phía miệng hộp rồi bật ra loé, trễ hơn đốm.
const loe = (a, x) => ({ s: `150O .55, ${a}L .55, ${a + 130}O 1.45, ${a + 170}G 1.45, ${a + 300}G 1`, tx: `150O ${x}, ${a}L ${x}, ${a + 130}O ${-x}, ${a + 170}L ${-x}, ${a + 300}G 0`, ty: `150O 1.1333, ${a}L 1.1333, ${a + 130}O 0` });
export default {
  y: "Đốm sáng thu nhỏ tụt vào lòng hộp, phóng vọt lên xoay một phần tư vòng làm hai cánh hộp bung rộng ra và thùng giật lún, hai chấm loé lần lượt, rồi cánh hộp khép về",
  spec: spec(DUR, {
    dom: { o: "12 3.3081", deu: 90, ty: "150O 3.2667, 190L 3.2667, 340S .6667, 430L .6, 620G .1333, 897L .1333, 899L 0", s: "150O .5, 190L .5, 375S 1.14, 430G 1.11, 610G .95, 770G 1", r: "150O -20, 190L -20, 370S 95, 430L 95, 600G 88, 770G 90" },
    c1: { o: "5.6667 2.3333", ...loe(330, .6667) }, c2: { o: "18.3333 2.3333", ...loe(410, -.6667) },
    than: { o: "12 22.5333", ty: "245L 0, 405S 1, 450G 1, 600G -.2, 740G 0" },
    ...boCanh("t", 1), ...boCanh("p", -1),
  }, { tron: true }),
  ve: {
    outline: DAY + net("than", "M12 21.5447V11") + MIENG + netCanh + phu(2),
    "outline-duo": thung(2, 'opacity=".3"') + DAY + net("than", "M12 21.5447V11") + MIENG + netCanh + phu(1),
    fill: thung(1, 'stroke="currentColor" stroke-width="2" stroke-linejoin="round"') + MIENG + netCanh + phu(2),
    "fill-duo": mang("than", "M12 10.3333H4.3333c-.5521 0-1 .4479-1 1v6.1256c0 .9291.5508 1.7689 1.4024 2.14l6.3347 2.7539c.2949.1283.612.192.9297.192V10.3333Z", 2, 'opacity=".2"') + mang("than", "M12 10.3333h7.6667c.5521 0 1 .4479 1 1v6.1256c0 .9291-.5508 1.7689-1.4024 2.14l-6.3347 2.7539c-.2949.1283-.612.192-.9297.192V10.3333Z", 2, 'opacity=".4"')
      + khoet(den("dom", DOM, 'stroke="#000" stroke-width="2.6667" stroke-linejoin="round"'), mang("than", "m20.0651 6.7493-3.5605-1.5481c-.2807.2735-.6012.5088-.9903.6393l-.7351.2468-.2473.7468c-.3685 1.0983-1.3848 1.8307-2.5319 1.8307-1.1524 0-2.1699-.7357-2.5319-1.8307l-.2473-.7468-.7351-.2468c-.3889-.1305-.7096-.3659-.9903-.6393l-3.5605 1.5481c-.3652.1588-.6016.5189-.6016.9173s.2363.7584.6016.9173l7.6667 3.3333c.1269.0553.2624.0827.3984.0827s.2715-.0273.3984-.0827l7.6667-3.3333c.3652-.1588.6016-.5189.6016-.9173s-.2363-.7584-.6016-.9173Z", 1, 'opacity=".4"'), "k")
      + net("than", "M19.6667 7.6667L12 11L4.3333 7.6667") + hai((n, d) => mang(n, d)) + netCanh + phu(1),
  },
};
