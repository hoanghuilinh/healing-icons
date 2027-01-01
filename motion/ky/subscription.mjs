import { spec, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Dùng chung cho subscription, subscription-2: cung tròn có ngạnh ở đầu và dấu đô la, vẽ lại bằng toạ độ nên nét luôn dày 2 =====
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), RAD = Math.PI / 180, R = Math.hypot(8.9467, 3.6667), DAU = -22.285;
const DU = 6, sau = (u) => 4.0643 * (1 - 0.18 * u), banKinh = (u) => R * (1 - 0.08 * u);
/** q = [u, v]: v 0 là hình nghỉ; v 1 là hình động: u 0 tới 1 là vòng thu 8% và ngạnh ngả vào để quay không ra ngoài khung. Cung động vẽ dư đuôi DU độ, dài ngắn do nét đứt (`duoiRut`), chẻ khúc 30 độ vì Chromium vẽ hụt nét đứt trên cung dài. doi: 1 là vẽ ảnh qua tâm khung. dai: cung dài bao nhiêu độ lúc nghỉ. */
export const cungMui = (dai, nghi, doi = 0) => ([u, v]) => {
  if (!v) return nghi;
  const r = banKinh(u), e = (-79.8 - 7.5 * u) * RAD, l = sau(u), n = Math.ceil((dai + DU) / 30), b = (dai + DU) / n, f = (x) => s(doi ? 24 - x : x), g = (x) => s(doi ? -x : x);
  let [x, y] = [+(12 + r * Math.cos(DAU * RAD)).toFixed(2), +(12 + r * Math.sin(DAU * RAD)).toFixed(2)], d = `M${f(x + l * Math.cos(e))} ${f(y + l * Math.sin(e))}L${f(x)} ${f(y)}a`;
  for (let i = 1; i <= n; i++) { const X = +(12 + r * Math.cos((DAU - i * b) * RAD) - x).toFixed(2), Y = +(12 + r * Math.sin((DAU - i * b) * RAD) - y).toFixed(2); d += `${i > 1 ? " " : ""}${s(r)} ${s(r)} 0 0 0 ${g(X)} ${g(Y)}`; x += X; y += Y; }
  return d;
};
/** Gắn track nét đứt cho mọi dáng của một cung: đuôi rút `rut` độ chạy liền, không theo nấc. */
export const duoiRut = (F, dai, rut) => { const m = /^0L/.test(rut) ? rut : `0L 0, ${rut}`; for (const [n, [u, v]] of F.hinh) if (v) { const r = banKinh(u) * RAD, k = r / (sau(u) + r * (dai + DU)) / 1.01; F.bp[n].d = m.replace(/([LSOGF]) (-?[\d.]+)/g, (_, c, x) => `${c} ${+((+x + DU) * k).toFixed(4)}`); } return F; };
/** Dấu đô la rộng a, cao b lần. */
export const dola = ([a, b]) => {
  if (a === 1 && b === 1) return "M14.333 8.333h-3.166a1.835 1.835 0 0 0-1.834 1.827c0 1.013.82 1.84 1.834 1.84h1.666c1.012 0 1.834.827 1.834 1.827a1.84 1.84 0 0 1-1.834 1.84H9.667M12 7v1.333M12 17v-1.333";
  const X = (v) => s(12 + (v - 12) * a), Y = (v) => s(12 + (v - 12) * b), c = (...p) => p.map((v, i) => (i % 2 ? Y(v) : X(v))).join(" ");
  return `M${c(14.3333, 8.3333)}H${X(11.1667)}C${c(10.1533, 8.3333, 9.3333, 9.16, 9.3333, 10.16, 9.3333, 11.1733, 10.1533, 12, 11.1667, 12)}H${X(12.8333)}C${c(13.8453, 12, 14.6667, 12.8267, 14.6667, 13.8267, 14.6667, 14.84, 13.8453, 15.6667, 12.8333, 15.6667)}H${X(9.6667)}M12 ${Y(7)}V${Y(8.3333)}M12 ${Y(17)}V${Y(15.6667)}`;
};
export const DIA = "M2.3333 12a9.6667 9.6667 0 1 0 19.3333 0a9.6667 9.6667 0 1 0 -19.3333 0Z";
/** Dáng đô la theo mốc; lat: góc lật quanh trục đứng (độ, hai mặt như nhau), to: cỡ. */
export const dangDola = (dur, { lat, to }, { up, tranh = [], nac = [0.16, 0.08] } = {}) => { const L = lat ? doc("tx", lat, dur) : () => 0, K = to ? doc("s", to, dur) : () => 1; return dangNe(dur, "e", giuNac(dur, (t) => [Math.max(0.16, Math.abs(Math.cos(L(t) * RAD))) * K(t) - 1, K(t) - 1], nac), [0.01, 0.01], { up, tranh }); };
export const veDola = (F, c) => lopDang(F, ([a, b]) => dola([1 + a, 1 + b]), "net", c);
/** Quay nhanh dần rồi chậm dần: [ms, độ] theo từng khung, tốc độ không quá `toi` độ mỗi khung. */
export const quayVot = (t0, a, t1, b, vao = 0.2, ra = 0.42) => { const n = Math.round((t1 - t0) / 16.67), v = 1 / (1 - (vao + ra) / 2), f = (x) => (x < vao ? (v * x * x) / (2 * vao) : x < 1 - ra ? v * (x - vao / 2) : 1 - (v * (1 - x) ** 2) / (2 * ra)); return Array.from({ length: n }, (_, i) => `${+(t0 + ((t1 - t0) * (i + 1)) / n).toFixed(1)}L ${+(a + (b - a) * f((i + 1) / n)).toFixed(2)}`).join(", "); };
/** Fill: dáng nghỉ của phần `ten` dùng đúng mảng gốc, để hình nghỉ trùng từng điểm ảnh. */
export const nghiMang = (k, ten, d) => k.replace(new RegExp(`data-part="${ten}" d="[^"]*"`), `data-part="${ten}" style="fill:currentColor;stroke:none" d="${d}"`);
/** r: vòng quay; thu: vòng thu (0 tới 1); rut: đuôi rút (độ); d: { lat, to } của đô la; h: cả khối; day: dời đô la. */
export const chuKy = (dur, { r, thu, rut, d, h, nay }) => {
  const U = thu ? doc("tx", thu, dur) : () => 0, het = Math.max(...[thu, rut].filter(Boolean).map((m) => parseFloat(m.split(",").at(-1)))), phu = h ? Object.values(h) : [], giu = giuNac(dur, (t) => [U(t)], [0.2]), F = duoiRut(dangNe(dur, "v", (t) => [giu(t)[0], +(t > 0 && t <= het + 8)], [0.01, 1], { up: "vong", tranh: [r, rut, ...phu] }), 336.12, rut), E = dangDola(dur, d, { up: "do", tranh: [nay, ...phu] });
  const vong = (c) => lopDang(F, cungMui(336.12, "m21.667 4.333-.72 4A9.67 9.67 0 0 0 2.333 12c0 5.333 4.328 9.667 9.667 9.667 5.249 0 9.52-4.189 9.663-9.398"), "net", c);
  return {
    spec: spec(dur, { ...(h ? { root: { o: "12 12", ...h } } : {}), vong: { o: "12 12", r }, do: { o: "12 12", ty: nay }, nen: { o: "12 12", s: thu ? thu.replace(/(L|S|O|G) (-?[\d.]+)/g, (_, c, v) => `${c} ${+(1 - 0.08 * v).toFixed(3)}`) : "1L 1" }, ...F.bp, ...E.bp }, { tron: true }),
    ve: { outline: vong(1) + veDola(E, 2), "outline-duo": mang("nen", DIA, 2, 'opacity=".3"') + veDola(E, 1) + vong(1), fill: veDola(E, 2) + nghiMang(vong(1), "v0", "M12 22.6667C6.1185 22.6667 1.3333 17.8815 1.3333 12S6.1185 1.3333 12 1.3333c3.3724 0 6.4596 1.5633 8.4453 4.142l.237-1.3192c.0976-.5436.6172-.8984 1.1614-.8073.5443.0983.905.6179.8074 1.1615l-.72 4a1.001 1.001 0 0 1-.879.817c-.4388.0501-.862-.2031-1.0312-.6146-1.3398-3.2682-4.4882-5.3795-8.0208-5.3795-4.7786 0-8.6666 3.888-8.6666 8.6666s3.888 8.6667 8.6666 8.6667c4.6498 0 8.5364-3.7792 8.6628-8.425.0156-.5521.4571-1.0208 1.0274-.972.5521.015.9869.4746.9726 1.0266-.1588 5.815-4.8425 10.3706-10.6629 10.3706"), "fill-duo": veDola(E, 1) + mo(0.4, vong(2)) },
  };
};
export default {
  y: "Gia hạn: vòng kỳ hạn lùi lại lấy đà rồi vọt trọn một chu kỳ, vừa chạy đuôi vừa vơi đi, mũi lướt qua đỉnh thì quệt đồng đô la nảy lên lật một cái như tung đồng xu, kỳ mới bắt đầu nên vòng chạy quá một chút rồi đầy lại",
  ...chuKy(960, {
    r: `145S -30, 165L -30, ${quayVot(165, -30, 630, 369)}, 800S 358.5, 900S 360`, thu: "130S 1, 700L 1, 860S 0", rut: "165L 0, 330S 40, 470L 40, 690S -4, 840S 0",
    d: { lat: "468L 0, 652S 180, 653L 0", to: "468L 1, 560O 1.08, 740S .96, 860S 1" }, nay: "468L 0, 565O -.75, 690F .5, 820S 0",
  }),
};
