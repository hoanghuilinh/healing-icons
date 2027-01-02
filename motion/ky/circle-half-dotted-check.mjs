import { spec, net, mang, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
// Bảy chấm của nửa vòng trái, từ dưới (sát đầu dưới nửa vòng liền) lên trên. Dùng chung với circle-half-dotted-plus.
export const CHAM = [[8.3013, 20.9307], [5.164, 18.836], [3.0693, 15.6987], [2.3333, 12], [3.0693, 8.3013], [5.164, 5.164], [8.3013, 3.0693]];
const so = (n) => +n.toFixed(4), nhan = (m, k) => m.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${so(v * k)}`);
export const veCham = (c) => CHAM.map(([x, y], i) => mang(`c${i}`, `M${so(x - 1)} ${y}a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z`, c, c === 2 ? 'opacity=".4"' : ""));
/** Chấm đi dọc bán kính: ra(i) là dãy mốc quãng đi (dương là ra ngoài vòng), to(i) là cỡ. Mốc theo số khung 60 Hz. */
export const chamRa = (ra, to) => Object.fromEntries(CHAM.map(([x, y], i) => { const g = ((112.5 + 22.5 * i) * Math.PI) / 180, m = k60(ra(i)); return [`c${i}`, { o: `${x} ${y}`, ...(i === 3 ? {} : { ty: nhan(m, Math.sin(g)) }), tx: nhan(m, Math.cos(g)), ...(to ? { s: k60(to(i)) } : {}) }]; }));
export const CUNG = "M12 2.3333C17.3387 2.3333 21.6667 6.6613 21.6667 12 21.6667 17.3387 17.3387 21.6667 12 21.6667";
// Nền nhạt chia hai nửa chung một lớp: nửa phải đi cùng nửa vòng liền, nửa trái co vào khi chấm thụt để không lộ mép ra ngoài chấm.
const nuaDia = (phia) => `M12 2.3333A9.6667 9.6667 0 0 ${phia > 0 ? 1 : 0} 12 21.6667H${12 - 0.5 * phia}V2.3333Z`, NEN = mo(0.3, mang("nt", nuaDia(-1), 2), mang("cung", nuaDia(1), 2));
const TICH = "M7.6667 12.3333 10.6667 15.6667 16.3333 8.3333", cham = (c) => veCham(c).join("");
/** cung: kênh của nửa vòng liền (gốc ở tâm), tich: kênh của dấu tích (gốc ở khuỷu), nen: cỡ ngang của nửa nền trái, ca: kênh của cả icon. */
export const ngoi = (dur, { ra, to, cung, tich, nen, ca }) => { const K = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k60(m)])); return spec(dur, { ...(ca ? { root: { o: "12 12", ...K(ca) } } : {}), ...chamRa(ra, to), cung: { o: "12 12", ...K(cung) }, nt: { o: "12 12", ...K(cung), sx: k60(nen) }, tich: { o: "10.6667 15.6667", ...K(tich) } }, { tron: true }); };
export const VE = {
  outline: net("cung", CUNG) + cham(1) + net("tich", TICH, 2),
  "outline-duo": NEN + net("cung", CUNG) + cham(1) + net("tich", TICH),
  fill: mang("cung", "M12 1.3333c-.552 0-1 .448-1 1s.448 1 1 1c4.7787 0 8.6667 3.888 8.6667 8.6667s-3.888 8.6667-8.6667 8.6667c-.552 0-1 .448-1 1s.448 1 1 1c5.8813 0 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Z") + cham(1) + mang("tich", "M17.124 8.944c.3373-.4373.2573-1.0653-.18-1.4027-.4347-.336-1.0653-.2573-1.4027.18l-4.9347 6.3853-2.1973-2.4427c-.3693-.4107-1.0013-.4427-1.4133-.0747-.4107.3693-.444 1.0013-.0747 1.4133l3 3.3333c.1907.2107.46.3307.744.3307.012 0 .0253 0 .0373 0 .296-.0107.572-.1533.7533-.388l5.6667-7.3333Z", 2),
  "fill-duo": cham(2) + mang("cung", "M12.0001 22.6667C11.448 22.6667 11.0001 22.2188 11.0001 21.6667 11.0001 21.1145 11.448 20.6667 12.0001 20.6667 16.7788 20.6667 20.6668 16.7787 20.6668 12 20.6668 7.2213 16.7788 3.3333 12.0001 3.3333 11.448 3.3333 11.0001 2.8855 11.0001 2.3333 11.0001 1.7812 11.448 1.3333 12.0001 1.3333 17.8816 1.3333 22.6668 6.1185 22.6668 12 22.6668 17.8815 17.8816 22.6667 12.0001 22.6667Z") + mang("tich", "M10.6668 16.6667C10.3836 16.6667 10.1135 16.5469 9.9233 16.336L6.9233 13.0027C6.5541 12.5919 6.5873 11.9597 6.9976 11.5899 7.4084 11.222 8.0405 11.2539 8.4104 11.6641L10.6083 14.1068 15.5425 7.722C15.8804 7.2839 16.5087 7.2044 16.9449 7.5423 17.3817 7.8795 17.4625 8.5077 17.1247 8.9447L11.458 16.278C11.2771 16.5131 11.0009 16.6549 10.7048 16.666 10.6917 16.6667 10.6792 16.6667 10.6668 16.6667Z"),
};
export default {
  y: "Ngòi cháy: lửa chạy từ chấm dưới cùng lên chấm trên cùng, chấm nào tới lượt thì thụt vào rồi nổ bắn ra ngoài vòng, trong lúc đó dấu tích nằm đổ sang phải chờ, lửa tới đỉnh thì nửa vòng liền giật nẩy và hất dấu tích bật dậy",
  spec: ngoi(1000, {
    ra: (i) => `${1 + 3 * i}L 0, ${5 + 3 * i}S -1.3, ${9 + 3 * i}S 1, ${10 + 3 * i}L 1, ${18 + 3 * i}S -.2, ${25 + 3 * i}S 0`,
    to: (i) => `${1 + 3 * i}L 1, ${5 + 3 * i}S .85, ${9 + 3 * i}S 1.25, ${10 + 3 * i}L 1.25, ${18 + 3 * i}S 1`,
    nen: "5S .93, 27L .93, 37S 1",
    cung: { tx: "18L 0, 26S -.6, 27L -.6, 31O 1.15, 33L 1.15, 42S -.25, 50S 0" },
    tich: { r: "13S 19, 27L 19, 36S -6, 46S 4, 55S 0", tx: "13S -1.4, 27L -1.4, 36S -.8, 46S 0", ty: "13S 1.3, 27L 1.3, 34O -1.7, 36L -1.7, 46F .5, 55S 0" },
  }),
  ve: VE,
};
