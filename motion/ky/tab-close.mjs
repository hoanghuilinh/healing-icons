import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac, tenNe } from "./open-external.mjs";
// ===== Dùng chung cho tab-close, tab-open: thẻ nhỏ đứng trên thân mềm, một mũi tên =====
// Dáng [h, c, b, w]: nóc thẻ nhô lên h, giữa nóc trũng thêm c (âm là khum tròn), nóc thân cao thêm b, thân bè ra mỗi bên w. Chân thẻ luôn cách nóc thân như hình nghỉ nên thẻ không rời thân; thẻ và thân của một dáng là một đường.
const so = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), noi = (...v) => v.map(so).join(" ").replace(/ -/g, "-");
/** Vòm kín ba phía từ chân trái (x, y0) qua nóc y sang chân phải: góc bo rx, ry, nóc trũng c bằng hai khúc cong tiếp tuyến ngang nên không gãy; c âm thì góc bo rộng thêm chừng ấy và cao thêm, nóc khum thành vòm. */
const vom = (x, y0, y, rx, ry, c = 0) => { if (c < 0) { rx -= c; ry = Math.min(y0 - y, ry - 0.4 * c); c = 0; } const l = 12 - x - rx, m = l * 0.55, v = y0 - y - ry, g = `a${noi(rx, ry, 0, 0, 1, rx)}`, V = (u) => (Math.abs(u) < 0.01 ? "" : `v${so(u)}`); return `M${noi(x, y0)}${V(-v)}${g}${noi(-ry).replace(/^(?!-)/, " ")}${Math.abs(c) < 0.05 ? `h${so(2 * l)}` : `c${noi(l - m, 0, m, c, l, c)}s${noi(m, -c, l, -c)}`}${g} ${so(ry)}${V(v)}`; };
const nghi = (goc, f) => (q) => (q.some((v) => v) ? f(q) : goc);
const NET = nghi("M5.6667 15C5.6667 13.8933 6.5627 13 7.6667 13H16.3333C17.4373 13 18.3333 13.8933 18.3333 15M3 21.6667V21C3 19.52 4.1933 18.3333 5.6667 18.3333H18.3333C19.8067 18.3333 21 19.52 21 21V21.6667", ([h, c, b, w]) => vom(5.667, 15 - b, 13 - h, 2, Math.min(2, 2 + h - b), c) + vom(3 - w, 21.667, 18.333 - b, 2.667, Math.min(2.667, 3 + b)));
const NEN = nghi("M5.6667 14.6667C5.6667 13.7468 6.4133 13 7.3333 13H16.6667C17.5867 13 18.3333 13.7468 18.3333 14.6667V15.3333H5.6667V14.6667ZM3 20C3 19.0801 3.7467 18.3333 4.6667 18.3333H19.3333C20.2533 18.3333 21 19.0801 21 20V22H3V20Z", ([h, c, b, w]) => `${vom(5.667, 15.333 - b, 13 - h, 1.8, Math.min(1.8, 2.333 + h - b), c)}z${vom(3 - w, 22, 18.333 - b, 2.3, Math.min(2.3, 3 + b))}z`);
const than = (y, w) => `${vom(2 - w, 21.667, y, 3.667, Math.min(3.667, 21.3 - y))}a1 1 0 0 1-1 1H${so(3 - w)}a1 1 0 0 1-1-1z`;
const DAC = nghi("M5.6667 15.3333H18.3333C18.676 15.3333 19.008 15.3733 19.3333 15.44V15C19.3333 13.3467 17.988 12 16.3333 12H7.6667C6.012 12 4.6667 13.3467 4.6667 15V15.44C4.992 15.3735 5.324 15.3333 5.6667 15.3333ZM18.3333 17.3333H5.6667C3.644 17.3333 2 18.9733 2 21V21.6667C2 22.2133 2.448 22.6667 3 22.6667H21C21.552 22.6667 22 22.2133 22 21.6667V21C22 18.9733 20.356 17.3333 18.3333 17.3333Z", ([h, c, b, w]) => `${vom(4.667, 15.433 - b, 12 - h, 3, Math.min(3, 3.23 + h - b), c)}q-.5-.1-1-.1H5.667q-.5 0-1 .1z${than(17.333 - b, w)}`);
const THE = nghi("M18.3333 21H5.6667C5.1147 21 4.6667 20.5467 4.6667 20V15C4.6667 13.3467 6.012 12 7.6667 12H16.3333C17.988 12 19.3333 13.3467 19.3333 15V20C19.3333 20.5467 18.8853 21 18.3333 21Z", ([h, c]) => `${vom(4.667, 21, 12 - h, 3, 3, c)}z`);
const THAN = nghi("M21 22.6667H3C2.448 22.6667 2 22.2133 2 21.6667V19.6667C2 17.64 3.644 16 5.6667 16H18.3333C20.356 16 22 17.64 22 19.6667V21.6667C22 22.2133 21.552 22.6667 21 22.6667Z", ([, , b, w]) => than(16 - b, w));
/** Nóc thẻ viết bằng toạ độ tuyệt đối, chỉ để `tenNe` đo khe. */
const nocThe = ([h, c]) => { const y = 13 - h; if (c < 0) return `M${7.6667 - c} ${y}H${16.3333 + c}`; return `M7.67 ${y}C9.6 ${y} 10.05 ${y + c} 12 ${y + c}C13.95 ${y + c} 14.4 ${y} 16.33 ${y}`; };
/** Thẻ bẹp nhất: còn dày gần 2 ở Fill. */
const BEP = 1.4;
/** T: mũi tên như tenKeo; dáng: mốc h, c, b, w, hoặc chỉ h kèm theo: (h) => [h, c, b, w] để lúc lên lúc xuống dùng chung dáng, nhẹ hơn; deu: đoạn lắng giữ nấc mịn như đoạn đầu; ten: mốc mui, duoi, cup; dau: đầu nào của mũi tên đối mặt thẻ. */
export const theTab = (dur, T, { h, c, b, w, theo, deu, nac = [0.24, 0.4, 0.3, 0.36] }, ten, dau = "mui") => {
  const F = [h, c, b, w].map((m) => (m ? doc("tx", m, dur) : () => 0)), P = dangNe(dur, "k", giuNac(deu ? 2 * dur : dur, theo ? (t) => [F[0](t)] : (t) => { const [h, c, b, w] = F.map((f) => f(t)); const H = Math.max(h, b - BEP); return [H, Math.min(c, 1.75 + H - b), b, w]; }, theo ? [nac[0]] : nac), [0.01, 0.01, 0.01, 0.01]);
  if (theo) P.hinh = P.hinh.map(([n, [v]]) => [n, v ? theo(v) : [0, 0, 0, 0]]);
  const N = tenNe(dur, T, ten, [{ P, ve: nocThe, dau }], 0.52), vien = lopDang(P, NET, "net");
  return {
    spec: spec(dur, { ...P.bp, ...nhe(N.bp) }, { tron: true }),
    ve: { outline: vien + veTen(T, 2), "outline-duo": mo(0.3, lopDang(P, NEN, "mang", 2)) + vien + veTen(T, 1), fill: lopDang(P, DAC, "mang") + veTen(T, 2), "fill-duo": mo(0.4, lopDang(P, THE, "mang", 2)) + lopDang(P, THAN, "mang") + veTen(T, 1) },
  };
};
export const T = { chop: [12, 9.6667], canh: [[8.6667, 6.3333], [15.3333, 6.3333]], duoi: [12, 2.3333] };
export default {
  y: "Nhét thẻ vào thân: mũi tên rướn lên một chút rồi ấn xuống giữa nóc thẻ nhỏ, nóc trũng theo đầu mũi rồi cả thẻ bẹp dí sát thân, thân bị dồn nên lùn đi và phình bè sang hai bên, ghì một nhịp, rồi thân tóp lại đẩy thẻ bật lên hất mũi tên về chỗ",
  ...theTab(900, T, {
    h: "243L 0, 345O -3.1, 455L -3.1, 560S .9, 680S -.2, 780S 0", c: "232L 0, 250L 1.2, 272L 1.2, 292L 0, 455L 0, 560S -2.4, 680S 0", b: "255L 0, 355O -1.7, 455L -1.7, 575S .6, 710S 0", w: "255L 0, 365O 1.8, 455L 1.8, 575S -.8, 710S 0",
  }, { mui: "140S -1.1, 165L -1.1, 228F .8, 250L 2.2, 285L 4.2, 345O 5, 455L 5, 560S -1, 700S .3, 820S 0", duoi: "140S -.9, 180L -.9, 262F .6, 365O 4.3, 455L 4.3, 575S -.9, 720S .2, 830S 0", cup: "165L 0, 245S 8, 345O -7, 455L -7, 580S 4, 740S 0" }),
};
