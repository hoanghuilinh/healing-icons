import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veDay, dayNoi } from "./connected-dots.mjs";
import { gon } from "./circle-open-arrow-down-left.mjs";
import { nhe } from "./dollar-value-down.mjs";
import { chia } from "./link-2-slash.mjs";
// Mũi tên chạy trên một đường ray cố định: cột x = 3 đi xuống, góc bo 2,6667, rồi rẽ sang phải ở y = 19. Chỗ của mũi tính bằng quãng s dọc ray, 0 là lúc nghỉ.
const X = 3, Y0 = 4.3333, YG = 16.3333, R = 2.6667, CUNG = (R * Math.PI) / 2, NGANG = 11 - X - R, THEM = 5, DO = 180 / Math.PI, O = "12 12";
const DONG = [[8, 4.3333, 21], [8, 11.6667, 21], [15, 19, 21]];
/** Chỗ và hướng (độ, 0 là sang phải) của mũi ở quãng s. Hướng bắt đầu đổi trước góc và xong sau góc 4,9 đơn vị cho mũi không giật. */
const choMui = (s) => { const u = s + NGANG, g = 90 * Math.max(0, Math.min(1, (4.9 - u) / (CUNG + 8.6))); if (u >= 0) return [X + R + u, 19, g]; if (u >= -CUNG) { const a = -u / R; return [X + R - R * Math.sin(a), YG + R * Math.cos(a), g]; } return [X, YG + u + CUNG, g]; };
const L = YG - Y0 + CUNG + NGANG + THEM + 2 + 15; // dài của ray, kể cả phần dư và đuôi phụ không bao giờ hiện (nới khung bao cho mép cột khỏi bị cắt)
/** Lúc mũi qua góc (0 tới 1, chờm thêm `som` về phía cột, `tre` về phía dòng cuối): ngạnh rụt bớt và ngạnh phía trong xoè ra, vừa đủ để không dính vào cột mà vẫn thấy rõ mũi tên. */
const quaGoc = (s, som = 0, tre = 0) => { const k = s > -7 ? (tre - 2.4 - s) / (3.2 + tre) : (s + 12.6 + som) / (3.2 + som / 2), u = Math.max(0, Math.min(1, k)); return u * u * (3 - 2 * u); };
/** mui: quãng mũi chạy dọc ray; cup: hai ngạnh xoè ra (độ, âm là cụp vào thân); t1, t2, t3: đầu trái của ba dòng; p1, p2, p3: đầu phải; tx, ty: cả icon. */
export const rayDong = (dur, moc) => {
  const f = (k) => (moc[k] ? doc("tx", moc[k], dur) : () => 0), m = f("mui"), cup = f("cup"), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2];
  const canh = (h) => ({ ...khung(dur, "11 19", undefined, (t) => { const s = m(t), [x, y, r] = choMui(s); return { tx: x - 11, ty: y - 19, r: r + h * cup(t) + (h > 0 ? 17 * quaGoc(s, 2, 2.3) : 0), d: (h > 0 ? 0.34 * quaGoc(s) : 0.42 * quaGoc(s, 1.8)) / 1.01 }; }, DOI), op: op.dong });
  return { ...(moc.tx || moc.ty ? { root: { o: O, ...(moc.tx ? { tx: moc.tx } : {}), ...(moc.ty ? { ty: moc.ty } : {}) } } : {}), ...nhe(gon({
    yen: { o: O, op: op.yen }, c1: canh(1), c2: canh(-1),
    ray: { ...khung(dur, O, undefined, (t) => ({ d: (1 - (YG - Y0 + CUNG + NGANG + m(t)) / L) / 1.01 }), DOI), op: op.dong },
    ...Object.fromEntries(DONG.map(([a, y, b], i) => { const g = f(`t${i + 1}`), h = f(`p${i + 1}`); return [`d${i + 1}`, dayNoi(dur, [a, y], [b, y], (t) => [a + g(t), y], (t) => [b + h(t), y])]; })),
  })) };
};
const ten = (c) => net("ray", chia(`M${X} ${Y0}V${YG}C3 17.8061 4.1939 19 5.6667 19H${11 + THEM}V21H1`), c, AN) + net("c1", "M11 19L8 16", c, AN) + net("c2", "M11 19L8 22", c, AN);
const dong = (c) => DONG.map(([a, y, b], i) => veDay(`d${i + 1}`, [a, y], [b, y], c)).join("");
const TEN = "M8 16 11 19 8 22M3 4.3333v12c0 1.4728 1.1939 2.6667 2.6667 2.6667h5.3333", NET = DONG.map(([a, y, b]) => `M${b} ${y}H${a}`).join("");
const TENT = "m8.7071 15.2929c-.3907-.3907-1.0235-.3907-1.414 0s-.3907 1.0235 0 1.414l1.2929 1.2929h-2.9193c-.9193 0-1.6667-.7473-1.6667-1.6667V4.3333c0-.5521-.4479-1-1-1s-1 .4479-1 1v12c0 2.0221 1.6445 3.6667 3.6667 3.6667h2.9193l-1.2929 1.2929c-.3907.3907-.3907 1.0235 0 1.414.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l3-3c.3907-.3907.3907-1.0235 0-1.414l-3-3Z";
const DONGT = ["m21 18h-6c-.5521 0-1 .4479-1 1s.4479 1 1 1h6c.5521 0 1-.4479 1-1s-.4479-1-1-1Z", "m21 10.6667H8c-.5521 0-1 .4479-1 1s.4479 1 1 1h13c.5521 0 1-.4479 1-1s-.4479-1-1-1Z", "m8 5.3333h13c.5521 0 1-.4479 1-1s-.4479-1-1-1H8c-.5521 0-1 .4479-1 1s.4479 1 1 1Z"];
const DUR = 980;
export default {
  y: "Mũi tên rút ngược theo ray, chui qua góc lên cột, rồi lao xuống theo cột: bung cánh, vai huých dồn từng dòng sang phải như đẩy từng ngăn kéo, nghiêng đầu cua qua góc, đâm thẳng vào dòng cuối, rồi các dòng lần lượt trượt về",
  spec: spec(DUR, rayDong(DUR, {
    mui: "250S -16.6, 285L -16.6, 520S 1.6, 560L 1.6, 720G -.4, 870G 0", cup: "170S -6, 300L -6, 365O 3, 540G 4, 640G 0",
    tx: "50L 0, 160S 1.25, 440L 1.25, 570G 0",
    t1: "60L 0, 200S .1, 292L .1, 390O 4.6, 435L 4.6, 640G -.3, 760G 0", p1: "295L 0, 405O .6, 435L .6, 640G 0", t2: "50L 0, 150S .6, 190L .6, 300S 0, 346L 0, 440O 4.6, 505L 4.6, 715G -.3, 840G 0", p2: "350L 0, 460O .6, 505L .6, 715G 0",
    t3: "502L 0, 560O 2.2, 600L 2.2, 775G -.2, 900G 0", p3: "507L 0, 565O .9, 600L .9, 775G 0",
  }), { tron: true }),
  ve: {
    outline: net("yen", NET) + dong(1) + net("yen", TEN, 2) + ten(2),
    "outline-duo": net("yen", NET) + dong(1) + net("yen", TEN) + ten(1),
    fill: DONGT.map((d) => mang("yen", d)).join("") + dong(1) + mang("yen", TENT, 2) + ten(2),
    "fill-duo": mo(0.4, ...DONGT.map((d) => mang("yen", d, 2)), dong(2)) + mang("yen", TENT) + ten(1),
  },
};
