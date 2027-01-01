import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veDay, dayNoi } from "./connected-dots.mjs";
import { gon } from "./circle-open-arrow-down-left.mjs";
import { nhe } from "./dollar-value-down.mjs";
import { chia } from "./link-2-slash.mjs";
// Mũi tên chạy trên một đường ray cố định: cột x = 3 đi xuống, góc bo 2,6667, rồi rẽ sang phải ở y = 19. Chỗ của mũi tính bằng quãng s dọc ray, 0 là lúc nghỉ.
const X = 3, Y0 = 4.3333, YG = 16.3333, R = 2.6667, CUNG = (R * Math.PI) / 2, NGANG = 11 - X - R, THEM = 5, COT = 12, CAT = 12.2, DO = 180 / Math.PI, O = "12 12";
const DONG = [[8, 4.3333, 21], [8, 11.6667, 21], [15, 19, 21]];
/** Chỗ và hướng (độ, 0 là sang phải) của mũi ở quãng s. Hướng bắt đầu đổi trước góc và xong sau góc 3,7 đơn vị cho mũi không giật. */
const choMui = (s) => { const u = s + NGANG, g = 90 * Math.max(0, Math.min(1, (3.7 - u) / (CUNG + 7.4))); if (u >= 0) return [X + R + u, 19, g]; if (u >= -CUNG) { const a = -u / R; return [X + R - R * Math.sin(a), YG + R * Math.cos(a), g]; } return [X, YG + u + CUNG, g]; };
const L = YG - COT + CUNG + NGANG + THEM + 2 + 15; // dài của đoạn ray từ y = 12 tới hết phần dư, kể cả đuôi phụ không bao giờ hiện (nới khung bao cho mép cột khỏi bị cắt)
/** Phần ngạnh rụt ngắn lúc chui qua góc rồi bung ra, không thì ngạnh trong dính vào cột thành cục. */
const khep = (s) => { const k = s > -6 ? (-1.2 - s) / 2.8 : (s + 13) / 2.8, u = Math.max(0, Math.min(1, k)); return 0.74 * u * u * (3 - 2 * u); };
/** mui: quãng mũi chạy dọc ray; duoi: đuôi cột dời xuống; cup: hai ngạnh xoè ra (độ, âm là cụp vào thân); t1, t2, t3: đầu trái của ba dòng; p1, p2, p3: đầu phải; tx, ty: cả icon. */
export const rayDong = (dur, moc) => {
  const f = (k) => (moc[k] ? doc("tx", moc[k], dur) : () => 0), m = f("mui"), q = f("duoi"), cup = f("cup"), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2];
  const M = (t) => choMui(m(t)), canh = (h) => ({ ...khung(dur, "11 19", undefined, (t) => { const [x, y, r] = M(t); return { tx: x - 11, ty: y - 19, r: r + h * cup(t), d: khep(m(t)) / 1.01 }; }, DOI), op: op.dong });
  const du = (t) => NGANG + CUNG + YG - COT + m(t), hien = Array.from({ length: dur }, (_, t) => t).filter((t) => du(t) > 0.05 !== du(t + 1) > 0.05).flatMap((t) => [t, t + 1]); // mũi lên quá y = 12 thì đoạn ray dưới tắt
  return { ...(moc.tx || moc.ty ? { root: { o: O, ...(moc.tx ? { tx: moc.tx } : {}), ...(moc.ty ? { ty: moc.ty } : {}) } } : {}), ...nhe(gon({
    yen: { o: O, op: op.yen }, c1: canh(1), c2: canh(-1),
    cot: dayNoi(dur, [X, Y0], [X, CAT], (t) => [X, Y0 + q(t)], (t) => [X, Math.min(CAT, Math.max(Y0 + q(t) + 0.5, M(t)[1]))]),
    ray: khung(dur, O, undefined, (t) => ({ d: (1 - Math.max(0, du(t)) / L) / 1.01, op: t > 0.5 && t < dur - 2.5 && du(t) > 0.05 ? 1 : 0 }), [...DOI, ...hien]),
    ...Object.fromEntries(DONG.map(([a, y, b], i) => { const g = f(`t${i + 1}`), h = f(`p${i + 1}`); return [`d${i + 1}`, dayNoi(dur, [a, y], [b, y], (t) => [a + g(t), y], (t) => [b + h(t), y])]; })),
  })) };
};
const ten = (c) => veDay("cot", [X, Y0], [X, CAT], c) + net("ray", chia(`M${X} ${COT}V${YG}C3 17.8061 4.1939 19 5.6667 19H${11 + THEM}V21H1`), c, AN) + net("c1", "M11 19L8 16", c, AN) + net("c2", "M11 19L8 22", c, AN);
const dong = (c) => DONG.map(([a, y, b], i) => veDay(`d${i + 1}`, [a, y], [b, y], c)).join("");
const TEN = "M8 16 11 19 8 22M3 4.3333v12c0 1.4728 1.1939 2.6667 2.6667 2.6667h5.3333", NET = DONG.map(([a, y, b]) => `M${b} ${y}H${a}`).join("");
const TENT = "m8.7071 15.2929c-.3907-.3907-1.0235-.3907-1.414 0s-.3907 1.0235 0 1.414l1.2929 1.2929h-2.9193c-.9193 0-1.6667-.7473-1.6667-1.6667V4.3333c0-.5521-.4479-1-1-1s-1 .4479-1 1v12c0 2.0221 1.6445 3.6667 3.6667 3.6667h2.9193l-1.2929 1.2929c-.3907.3907-.3907 1.0235 0 1.414.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l3-3c.3907-.3907.3907-1.0235 0-1.414l-3-3Z";
const DONGT = ["m21 18h-6c-.5521 0-1 .4479-1 1s.4479 1 1 1h6c.5521 0 1-.4479 1-1s-.4479-1-1-1Z", "m21 10.6667H8c-.5521 0-1 .4479-1 1s.4479 1 1 1h13c.5521 0 1-.4479 1-1s-.4479-1-1-1Z", "m8 5.3333h13c.5521 0 1-.4479 1-1s-.4479-1-1-1H8c-.5521 0-1 .4479-1 1s.4479 1 1 1Z"];
const DUR = 980;
export default {
  y: "Mũi tên rụt cánh rút ngược theo ray, chui qua góc lên cột, rồi lao xuống theo cột: bung cánh, vai huých dồn từng dòng sang phải như đẩy từng ngăn kéo, rụt cánh cua qua góc, đâm thẳng vào dòng cuối, rồi các dòng lần lượt trượt về",
  spec: spec(DUR, rayDong(DUR, {
    mui: "250S -16.6, 285L -16.6, 520S 1.2, 560L 1.2, 720G -.4, 870G 0", cup: "170S -13, 290L -13, 420L -10, 520O 6, 600G 0", duoi: "0L 0, 980L 0",
    tx: "60L 0, 220S .9, 440L .9, 570G 0",
    t1: "60L 0, 200S .3, 285L .3, 385O 4.6, 430L 4.6, 640G -.3, 760G 0", p1: "285L 0, 400O .6, 430L .6, 640G 0", t2: "360L 0, 440O 4.6, 500L 4.6, 715G -.3, 840G 0", p2: "360L 0, 450O .6, 500L .6, 715G 0",
    t3: "470L 0, 530O 2, 575L 2, 760G -.2, 890G 0", p3: "475L 0, 535O .8, 575L .8, 760G 0",
  }), { tron: true }),
  ve: {
    outline: net("yen", NET) + dong(1) + net("yen", TEN, 2) + ten(2),
    "outline-duo": net("yen", NET) + dong(1) + net("yen", TEN) + ten(1),
    fill: DONGT.map((d) => mang("yen", d)).join("") + dong(1) + mang("yen", TENT, 2) + ten(2),
    "fill-duo": mo(0.4, ...DONGT.map((d) => mang("yen", d, 2)), dong(2)) + mang("yen", TENT) + ten(1),
  },
};
