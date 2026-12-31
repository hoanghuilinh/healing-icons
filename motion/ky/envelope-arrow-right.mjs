import { spec, track, net, mang, den, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { DU, daiDu, netNe, yenDong } from "./chats.mjs";
import { phongBi } from "./envelope-ban.mjs";
// Phong bì hở góc dưới phải vì dấu, dùng chung cho envelope-arrow-right, -clip, -feather, -notification, -phone. Viền là hai nét cùng đi từ giữa góc dưới trái: `tren` qua đỉnh rồi xuống cạnh phải, `duoi` qua đáy rồi lên cạnh phải; đầu mỗi nét luôn né dấu, dấu đi xa thì nét mọc theo.
const vienTren = (y) => `M3.1144 ${18.8856 + y}C2.6143 ${18.3855 + y} 2.3333 ${17.7073 + y} 2.3333 ${17 + y}V${7 + y}C2.3333 ${5.5272 + y} 3.5272 ${4.3333 + y} 5 ${4.3333 + y}H19C20.4728 ${4.3333 + y} 21.6667 ${5.5272 + y} 21.6667 ${7 + y}V${18.5 + y}`;
const vienDuoi = (y) => `M3.1144 ${18.8856 + y}C3.6145 ${19.3857 + y} 4.2927 ${19.6667 + y} 5 ${19.6667 + y}H19C20.4728 ${19.6667 + y} 21.6667 ${18.4728 + y} 21.6667 ${17 + y}V${9 + y}`;
/** Như theo của pin-pen, thêm kênh k (nghiêng xiên). */
export const theoXien = (dur, p) => {
  const [ox, oy] = p.o.split(" ").map(Number), T = Object.fromEntries(["tx", "ty", "r", "k", "s", "sx", "sy"].filter((k) => p[k]).map((k) => [k, track(k, p[k], dur)])), v = (k, t, n) => (T[k] ? tai(T[k], t) : n);
  return (t) => { const g = (v("r", t, 0) * Math.PI) / 180, c = Math.cos(g), n = Math.sin(g), x = Math.tan((v("k", t, 0) * Math.PI) / 180), s = v("s", t, 1), a = v("sx", t, 1) * s, b = v("sy", t, 1) * s, X = ox + v("tx", t, 0), Y = oy + v("ty", t, 0); return ([px, py]) => { const w = (py - oy) * b, u = (px - ox) * a + x * w; return [X + u * c - w * n, Y + u * n + w * c]; }; };
};
/** Các bộ phận của phong bì. than: chuyển động cả thư; nap: dãy mốc độ hé của nắp (âm là hé lên, đơn vị); vat(t): đường gấp khúc của dấu lúc t (toạ độ khung), day: nửa bề dày nét của dấu;
 * che: ở Fill Duo, góc phải dưới lộ ra dần từ trên xuống theo cạnh phải (nhân mấy lần), để không có mảnh vụn tách rời bên kia dấu; trong ho thêm một mảng den("che", ...) sát mép khoảng hở lúc nghỉ. che cũng nhận hàm (l, m) => ({ tx, ty }): dấu dời sang phải l, xuống dưới m so với thư.
 * y, x: chỗ dứt của cạnh phải và cạnh đáy lúc nghỉ; khe: mép tới mép giữa lượt; hep: [cạnh phải, cạnh đáy] mọc thêm tối đa mấy đơn vị; dy: cả phong bì vẽ cao hay thấp hơn mấy đơn vị (envelope-phone là -.6667). */
export const phongBiNe = (dur, { than, nap, vat, day = 1, y, x, khe = 1.4, hep = [5, 9], dy = 0, v = 1.7, che = 0 }) => {
  const M = theoXien(dur, than), op = yenDong(dur), he = (f) => nap.split(",").map((m) => { const [a, b] = m.trim().split(" "); return `${a} ${+f(+b).toFixed(4)}`; }).join(", ");
  const canh = (d, dau, xa) => { const { kenh } = netNe(dur, { d, dau, M, vat, day, khe, xa: () => xa, v }); return { ...khung(dur, than.o, "than", (t) => ({ d: kenh(t) })), op: op.dong }; };
  const K = che && netNe(dur, { d: `M21.6667 ${7 + dy}V${18.5 + dy}`, dau: [21.6667, y], M, vat, day, khe, xa: () => hep[0], v }).ngon, nguoc = (t) => { const [a, b] = K(t), [e, f] = M(t)([21.6667, 7 + dy]), [g, h] = M(t)([21.6667, 8 + dy]); return 7 + dy + Math.hypot(a - e, b - f) / Math.hypot(g - e, h - f); };
  // Dấu lệch sang phải bao nhiêu so với thư: mảng che đi theo để không khoét vào chỗ dấu vừa rời.
  const giua = (t, k) => { const Q = vat(t); return Q.reduce((s, p) => s + p[k], 0) / Q.length; }, lech = (t, k = 0) => giua(t, k) - giua(0, k) - M(t)([18, 18])[k] + 18;
  return {
    ...(che ? { che: khung(dur, "22 12", "than", (t) => (typeof che === "function" ? che(lech(t), lech(t, 1)) : { tx: Math.max(0, lech(t)), ty: che * (nguoc(t) - y) })) } : {}),
    than, yen: { o: than.o, up: "than", op: op.yen }, tren: canh(vienTren(dy), [21.6667, y], hep[0]), duoi: canh(vienDuoi(dy), [x, 19.6667 + dy], hep[1]),
    nap: { o: `12 ${7.6667 + dy}`, up: "than", ty: he((h) => h), sx: he((h) => 1 - Math.abs(h) * 0.0115) },
    napd: { o: `12 ${6.2667 + dy}`, up: "than", sy: he((h) => 1 + h * 0.1675) },
  };
};
/** Dời các đường vẽ xuống dy đơn vị (lệnh viết thường giữ nguyên). */
const doiY = (s, dy) => (dy ? s.replace(/ d="([^"]+)"/g, (_, d) => ` d="${d.replace(/([A-Za-z])([^A-Za-z]*)/g, (m, c, n) => { const v = (n.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number); return /[MLCA]/.test(c) ? c + v.map((q, i) => (c === "A" ? i % 7 === 6 : i % 2) ? +(q + dy).toFixed(4) : q).join(" ") : c === "V" ? `V${v.map((q) => +(q + dy).toFixed(4)).join(" ")}` : m; })}"`) : s);
const DINH = "M5 4.3333H19A2.6667 2.6667 0 0 1 21.6667 7L20.6667 6.828L12 10.5333L3.3333 6.828L2.3333 7A2.6667 2.6667 0 0 1 5 4.3333Z";
/** Bốn style. ho: khoảng hở quanh dấu ở Fill Duo; dau, dauT, dauD: dấu bản nét, Fill, Fill Duo (nhận màu 1 hay 2). napSau: nắp Fill Duo sâu tới 12,85 như envelope-notification, envelope-pen. */
export const vePhongBi = ({ y, x, ho, dau, dauT = dau, dauD = dauT, dy = 0, napSau }) => {
  const V = phongBi({ y: y - dy, x, ho: "@HO@", phu: () => "" });
  if (napSau) V["fill-duo"] = V["fill-duo"].split("</g>")[0] + "</g>" + mang("than", "M1.3333 7A3.6667 3.6667 0 0 1 5 3.3333h14A3.6667 3.6667 0 0 1 22.6667 7z") + mang("napd", "M1.3333 7c0 .3643.198.6996.5169.8756l9.0227 4.9773c.702.3871 1.552.3872 2.254 0l9.0228-4.9775c.3189-.1759.5169-.5113.5169-.8756L21.2 5.6H2.8z");
  const canh = net("tren", chia(vienTren(dy)) + DU, 1, AN) + net("duoi", chia(vienDuoi(dy)) + DU, 1, AN), nen = (s) => doiY(V[s], dy).replaceAll('data-part="than" fill="none"', 'data-part="yen" fill="none"');
  return {
    outline: nen("outline") + canh + dau(2),
    "outline-duo": nen("outline-duo") + canh + dau(1),
    fill: doiY(mang("than", DINH), dy) + nen("fill").replace('data-part="than"', 'data-part="yen"') + canh + dauT(2),
    "fill-duo": nen("fill-duo").replace("@HO@", ho) + dauD(1),
  };
};
// Mũi tên: đầu (`mui`) và cán (`can`, nét dài gắn vào đầu, thấy bao nhiêu do d) chạy lệch nhịp nên mũi tên giãn ra lúc phóng, dồn lại lúc phanh mà nét vẫn dày 2.
const Y = 18.3333, DAU = "M19.6667 15L23 18.3333L19.6667 21.6667", CANY = "M23 18.3333H16.3333", CAN = `M23 18.3333H8${DU}`, L = 15 + daiDu([8, Y]);
/** mui, chot: dãy mốc dời ngang của đầu và của đuôi cán. Trả về bộ phận và đường gấp khúc của mũi tên. */
export const tenGian = (dur, mui, chot) => {
  const A = track("tx", mui, dur), B = track("tx", chot, dur), op = yenDong(dur), dai = (t) => 6.6667 + tai(A, t) - tai(B, t);
  return {
    parts: { mui: { o: `23 ${Y}`, tx: mui }, cany: { o: `23 ${Y}`, up: "mui", op: op.yen }, can: { ...khung(dur, `23 ${Y}`, "mui", (t) => ({ d: (1 - dai(t) / L) / 1.01 })), op: op.dong } },
    vat: (t) => { const a = tai(A, t), b = tai(B, t); return [[16.3333 + b, Y], [23 + a, Y], [19.6667 + a, 15], [23 + a, Y], [19.6667 + a, 21.6667]]; },
  };
};
const ten = (c) => net("mui", DAU, c) + net("cany", CANY, c) + net("can", CAN, c, AN);
const HO = [["mui", DAU, ""], ["cany", CANY, ""], ["can", CAN, AN]].map(([p, d, a]) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${d}" ${a}/>`).join("") + den("che", "M30 12.85H23.7A1 1 0 0 1 22.7 13.85H18V40H30Z");
/** Mũi tên kéo thư: mui, chot như tenGian; than, nap như phongBiNe. */
export const keoThu = (dur, { mui, chot, than, nap, hep }) => { const { parts, vat } = tenGian(dur, mui, chot); return { ...phongBiNe(dur, { than, nap, vat, y: 11.5533, x: 12.5696, hep, che: (l) => { const u = Math.min(1, Math.max(0, -l / 2.5)); return { tx: l > 0 ? l : -u, ty: l > 0 ? 6 * l : 2.15 * u }; } }), ...parts }; };
const DUR = 900;
export default {
  y: "Mũi tên rụt vào gầm thư lấy đà, dồn thư ngả lui, rồi vọt ra căng dài như dây thun, giật cả lá thư chồm theo, tới nơi thì phanh gấp, thư chúi đầu tới trước và nắp bật hé rồi sập lại",
  spec: spec(DUR, keoThu(DUR, {
    // Mũi chạm mép phải của khung: lúc động giữ lùi .16.
    mui: "190S -5, 250L -5, 370F -.16, 520L -.16, 630G -.7, 770G -.16, 897L -.16, 899L 0",
    chot: "190S -4.2, 335L -4.2, 465F 1, 520L 1, 640G -1, 780G -.1, 897L -.1, 899L 0",
    than: { o: "12 12", tx: "80L 0, 210S -.8, 350L -.8, 480F .5, 530L .5, 700G -.1, 820G 0", k: "80L 0, 210S -2, 350L -2, 450G 7, 485L 7, 585O -6, 720G 1.2, 840G 0" },
    nap: "490L 0, 590O -1.9, 640G -1.8, 760F .25, 850G 0",
  }), { tron: true }),
  ve: vePhongBi({ y: 11.5533, x: 12.5696, ho: HO, dau: ten }),
};
