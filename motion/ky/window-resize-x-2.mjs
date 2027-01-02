import { spec, net } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { netDen } from "./file.mjs";
import { boGoc, veCua } from "./window-minus.mjs";
import { haiDau, luoc, veHaiDau } from "./window-resize-x.mjs";
// ===== Bàn ăn nối dài: kéo lá trái trước, cả bàn xê theo, rồi kéo lá phải =====
const CHOP = [6.6667, 13.3333];
const LO = "M18.0404 14.0404l-2.6667 2.6667c-.1953.1953-.4512.2929-.7071.2929s-.5117-.0976-.7071-.2929c-.3907-.3907-.3907-1.0235 0-1.414l.9596-.9596H9.0806l.9596.9596c.3907.3907.3907 1.0235 0 1.414-.1953.1953-.4512.2929-.7071.2929s-.5117-.0976-.7071-.2929l-2.6667-2.6667c-.3907-.3907-.3907-1.0235 0-1.414L8.626 9.9597c.3907-.3907 1.0235-.3907 1.414 0s.3907 1.0235 0 1.414l-.9596.9596h5.8385l-.9596-.9596c-.3907-.3907-.3907-1.0235 0-1.414s1.0235-.3907 1.414 0l2.6667 2.6667c.3907.3907.3907 1.0235 0 1.414Z";
/** Hai chấm ở Fill, Fill Duo chỉ dời nên dùng chung bộ phận với Outline. */
const gop = (ve) => Object.fromEntries(Object.entries(ve).map(([k, v]) => [k, v.replace(/data-part="[td]([12])"/g, 'data-part="c$1"')]));
/** trai, phai: mốc dời của hai vách (trục x); cao: nóc thấp xuống, đáy nhấc lên gấp ha lần; mt, mp: chóp trái, chóp phải đi ra; cham: hai chấm trượt thêm so với đầu cửa sổ (chấm sau trễ hơn); h: cả khối. Mũi luôn cách vách ít nhất khe. */
export const noiBan = (dur, { trai, phai, cao, mt, mp, cup, cham: [n1, n2], h, khe = 0.75, ha = 1 }) => {
  const theo = (m, k, a = 0) => m.replace(/([LSOGF]) (-?[\d.]+)/g, (_, c, v) => `${c} ${+(a + k * v).toFixed(4)}`), [L, R, A, B] = [trai, phai, mt, mp].map((m) => doc("tx", m, dur)), ho = 2.3333 - khe;
  // Góc và cạnh đứng dùng thẳng mốc gốc (đúng tuyệt đối, nhẹ dữ liệu); chỉ bề ngang phải tính từng khung.
  const day = theo(cao, -ha), K = boGoc(dur, { trai, phai, tren: cao, day, n1: 1, n2: 2 }), { lien } = K;
  // Mốc gãy của hai vách phải có mặt trong dãy mốc bề ngang, tấm ngang của bản tô thì lược chặt, kẻo mép phải lòi gờ.
  const T = [...new Set([...Array.from({ length: Math.round(dur / 10) + 1 }, (_, i) => i * 10), dur, ...[trai, phai].flatMap((m) => m.split(",").map(parseFloat))])].filter((t) => t <= dur).sort((x, y) => x - y);
  const ngang = Object.fromEntries([["ct", 14, 0.1], ["cd", 14, 0.1], ["ruot", 18.6, 0.12], ["tamN", 21.3333, 0.035], ["tamD", 14, 0.2]].map(([k, w, e]) => [k, { sx: luoc(T.map((t) => [t, 1 + (R(t) - L(t)) / w]), e / w) }]));
  const doi = (k, tx, ty, sy) => ({ [k]: { o: K[k].o, op: K[k].op, ...ngang[k], ...(tx === trai && ty === cao ? { up: "neo" } : { tx, ty }), ...(sy ? { sy: theo(cao, -(1 + ha) / sy, 1) } : {}) } });
  const cua = { lien, neo: { o: K.neo.o, tx: trai, ty: cao }, ...doi("tt", trai, cao), ...doi("tp", phai, cao), ...doi("dp", phai, day), ...doi("dt", trai, day), ...doi("ct", trai, cao), ...doi("cd", trai, day), ...doi("cl", trai, cao, 11.3333), ...doi("cr", phai, cao, 11.3333), ...doi("ruot", trai, cao, 16), ...doi("tamN", trai, cao, 11.3333), ...doi("tamD", trai, cao, 18.6667), c1: { o: K.c1.o, up: "neo", tx: n1 }, c2: { o: K.c2.o, up: "neo", tx: n2 } };
  return {
    spec: spec(dur, { ...(h ? { root: { o: "12 12", ...h } } : {}), ...cua, ...haiDau(dur, CHOP, { trai: (t) => Math.min(A(t), ho - L(t)), phai: (t) => Math.min(B(t), ho + R(t)), cup }) }, { tron: true }),
    ve: gop(veCua((c) => veHaiDau(CHOP, (p, d) => net(p, d, c)), veHaiDau(CHOP, (p, d) => netDen(p, d)), LO)),
  };
};
export default {
  y: "Bàn ăn nối dài: hai đầu tên thu tay lại, đầu trái giật lá bàn bên trái ra trước, cả bàn bị lôi xê theo ép đầu phải lùi vào, rồi đầu phải bật lại thúc phắt lá bên phải ra, bàn dài hết cỡ, hai chấm trượt theo mép bàn bị quán tính kéo lại, rồi hai lá khép về",
  ...noiBan(980, { ha: 2,
    trai: "212L 0, 330O -1, 625L -1, 800S .3, 920S 0", phai: "222L 0, 360O -1.2, 418L -1.2, 545O 1, 625L 1, 800S -.3, 920S 0", cao: "420L 0, 560S .65, 625L .65, 800S -.2, 920S 0",
    mt: "130S -.8, 165L -.8, 320O 2.8, 620L 2.8, 800S -.4, 930S 0", mp: "130S -.8, 165L -.8, 250S -.5, 360S -1.1, 385L -1.1, 535O 2.8, 620L 2.8, 800S -.4, 930S 0", cup: "165L 0, 300O -7, 400S 0, 535O -7, 620L -7, 790S 0",
    cham: ["212L 0, 275O .7, 400S -.35, 620L 0, 720S -.3, 860S 0", "212L 0, 290O 1.05, 430S -.35, 620L 0, 730S -.45, 880S 0"],
  }),
};
