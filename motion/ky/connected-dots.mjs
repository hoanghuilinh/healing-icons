import { spec, track, net, mang, mo, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { yenDong } from "./chats.mjs";
const DO = 180 / Math.PI, n4 = (v) => +v.toFixed(4);
/** Chấm tròn tâm (x, y) bán kính r. */
export const tron = ([x, y], r) => { const k = 0.5523 * r, p = (...v) => v.map((a, i) => n4(a + (i % 2 ? y : x))).join(" "); return `M${p(0, r)}C${p(k, r, r, k, r, 0)}C${p(r, -k, k, -r, 0, -r)}C${p(-k, -r, -r, -k, -r, 0)}C${p(-r, k, -k, r, 0, r)}Z`; };
/** Dây nối hai đầu di động: nét thẳng từ a tới b, dư đoạn phía b để kéo dài thêm tối đa DU_DAY; vẽ bằng veDay, chạy bằng dayNoi. Hai mẩu ngang DUOI không bao giờ hiện, chỉ nới khung bao để Chromium không cắt mép nét thẳng đứng; giữ ngắn vì sai số của d nhân với cả chiều dài đường. */
const DU_DAY = 7, DUOI = "h2h-4";
const keo = ([ax, ay], [bx, by]) => { const l = Math.hypot(bx - ax, by - ay), k = (l + DU_DAY) / l; return [n4(ax + (bx - ax) * k), n4(ay + (by - ay) * k)]; };
export const veDay = (part, a, b, c = 1) => net(part, `M${a.join(" ")}L${keo(a, b).join(" ")}${DUOI}`, c, AN);
/** a, b: hai đầu dây lúc nghỉ; A(t), B(t): chỗ của hai đầu lúc t. Dây chỉ quay và dài ngắn, nét luôn đủ dày. Lúc nghỉ dùng nét gốc (bộ phận riêng, op: yenDong(dur).yen). */
export const dayNoi = (dur, a, b, A, B) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) + DU_DAY + 6, g0 = Math.atan2(b[1] - a[1], b[0] - a[0]);
  return { ...khung(dur, a.join(" "), undefined, (t) => { const [x, y] = A(t), [u, v] = B(t); return { tx: x - a[0], ty: y - a[1], r: ((Math.atan2(v - y, u - x) - g0) * DO + 540) % 360 - 180, d: (1 - Math.hypot(u - x, v - y) / L) / 1.01 }; }), op: yenDong(dur).dong };
};
const KENH = (dur, k, moc) => { const T = track(k, moc, dur); return (t) => tai(T, t); };
const NUT = [12, 13], TEN = ["tren", "phai", "trai"];
const TAM = [[12, 6], [18.6667, 18], [5.3333, 18]], DAU = [[12, 9], [16.2093, 16.28], [7.7907, 16.28]];
const TAMD = [[12, 5.6667], [19, 18.3333], [5, 18.3333]];
const HUONG = DAU.map(([x, y]) => { const l = Math.hypot(x - NUT[0], y - NUT[1]); return [(x - NUT[0]) / l, (y - NUT[1]) / l]; });
/** Ba chấm dồn vào nút rồi vọt ra lần lượt. vao, ra: dồn vào và văng quá mấy đơn vị; T: lúc từng chấm bật; nut: nút giật ngược mấy đơn vị. */
export const donBat = (dur, { vao, ra, T, het, nut, tron: T0 = 210 }) => {
  const di = T.map((t) => KENH(dur, "tx", `${T0}S ${-vao}, ${t}L ${-vao}, ${t + 125}O ${ra}, ${t + 160}L ${ra}, ${t + 290}G ${-0.16 * ra}, ${Math.min(het, t + 420)}G 0`));
  const s = T.map((t) => KENH(dur, "s", `${T0}S .93, ${t}L .93, ${t + 100}O 1.05, ${t + 290}G 1`));
  const giat = T.map((t) => KENH(dur, "tx", `${t}L 0, ${t + 75}O ${-nut}, ${t + 250}G 0`));
  const N = (t) => [0, 1].map((k) => NUT[k] + HUONG.reduce((m, h, i) => m + h[k] * giat[i](t), 0));
  const op = yenDong(dur), parts = { yen: { o: "12 13", op: op.yen } };
  TEN.forEach((ten, i) => {
    const [hx, hy] = HUONG[i], dich = (t) => ({ tx: hx * di[i](t), ty: hy * di[i](t) }), r0 = Math.hypot(DAU[i][0] - TAM[i][0], DAU[i][1] - TAM[i][1]);
    parts[ten] = khung(dur, TAM[i].join(" "), undefined, (t) => ({ ...dich(t), s: s[i](t) }));
    parts[`${ten}d`] = khung(dur, TAMD[i].join(" "), undefined, (t) => ({ ...dich(t), s: s[i](t) }));
    // Đầu dây luôn nằm trên vành chấm, hướng về nút.
    const dau = (t) => { const [nx, ny] = N(t), { tx, ty } = dich(t), x = TAM[i][0] + tx, y = TAM[i][1] + ty, l = Math.hypot(nx - x, ny - y), r = r0 * s[i](t); return [x + ((nx - x) / l) * r, y + ((ny - y) / l) * r]; };
    parts[`d${ten}`] = dayNoi(dur, NUT, DAU[i], N, dau);
  });
  return parts;
};
const YEN = DAU.map((p) => `M${p.join(" ")}L12 13`), dayDong = (c) => TEN.map((n, i) => veDay(`d${n}`, NUT, DAU[i], c)).join("");
const veDays = (c) => YEN.map((d) => net("yen", d, c)).join("") + dayDong(c), cham = (f) => TEN.map((n, i) => f(n, i)).join("");
const DAYD = "M16.8243 15.4909L13 12.5111V9C13 8.4479 12.5521 8 12 8S11 8.4479 11 9V12.5111L7.1757 15.4909C6.7401 15.8308 6.662 16.4591 7.0012 16.8945C7.1984 17.1477 7.4933 17.28 7.7909 17.28C8.0057 17.28 8.2225 17.2109 8.4048 17.0691L11.9999 14.268L15.5949 17.0691C15.7772 17.2109 15.994 17.28 16.2088 17.28C16.5063 17.28 16.8012 17.1479 16.9985 16.8945C17.3377 16.4589 17.2599 15.8307 16.8243 15.4909Z";
const DUR = 900;
export default {
  y: "Ba chấm bị ba dây rút dồn sát vào nút, rồi nút bật nhả lần lượt chấm trên, chấm phải, chấm trái văng ra hết dây, nút giật ngược mỗi lần nhả, dây kéo chấm về chỗ",
  spec: spec(DUR, donBat(DUR, { vao: 2.2, ra: 1.2, T: [265, 345, 425], het: 850, nut: 0.75 }), { tron: true }),
  ve: {
    outline: veDays(2) + cham((n, i) => net(n, tron(TAM[i], 3))),
    "outline-duo": mo(0.3, cham((n, i) => mang(n, tron(TAM[i], 3), 2))) + veDays(1) + cham((n, i) => net(n, tron(TAM[i], 3))),
    fill: veDays(2) + cham((n, i) => mang(n, tron(TAM[i], 4))),
    "fill-duo": mo(0.4, mang("yen", DAYD, 2), dayDong(2)) + cham((n, i) => mang(`${n}d`, tron(TAMD[i], 3.6667))),
  },
};
