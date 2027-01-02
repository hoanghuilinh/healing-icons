import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Dùng chung với sort-middle-to-top (soi gương qua y = 12): dòng giữa là sợi dây thừng vòng qua khúc cong tới mũi. Mỗi khung hình hiện một nấc vẽ sẵn, ngạnh mũi vẽ liền trong nấc nên nét luôn dày 2 và mũi không rời thân. =====
const R = 3.5, Q = Math.PI * R, NGHI = [3, 17.5, 12.3333, 0, 0, 0, 0], RONG = 7.5, chuong = (x) => (Math.abs(x) < 1 ? (1 + Math.cos(Math.PI * x)) / 2 : 0), so = (x) => `${+x.toFixed(1)}`;
/** Dáng dây [đuôi (x), khúc cong bắt đầu ở x nào, mũi (x), sóng ở đâu (quãng từ đuôi), sóng cao, dòng giữa võng vào lòng, mũi gật (độ)]. Sóng dương là ra ngoài lòng cong. Trả điểm và hướng ở quãng s. */
const dang = ([a, X, m, c, cao, vong]) => {
  const A = X - a, S = A + Q + X - m, goc = (s) => (s <= A ? [a + s, 12, 1, 0] : s >= A + Q ? [X - (s - A - Q), 19, -1, 0] : [X + R * Math.sin((s - A) / R), 12 + R * (1 - Math.cos((s - A) / R)), Math.cos((s - A) / R), Math.sin((s - A) / R)]);
  // Trong lòng cong và sát mũi thì sóng thấp đi: bên ngoài không còn chỗ, mũi chỉ gật chứ không quay hướng.
  const o = (s) => cao * chuong((s - c) / RONG) * (1 - 0.72 * Math.min(1, Math.max(0, (s - A + 3) / 7))) * (1 - 0.45 * Math.min(1, Math.max(0, (s - A - Q + 3) / 6))) - vong * Math.sin(Math.PI * Math.min(1, s / (A + 2))) ** 2;
  const diem = (s) => { const [x, y, u, v] = goc(Math.max(0, Math.min(S, s))), k = o(s); return [x + v * k, y - u * k]; };
  return { S, A, diem, dao: (s) => { const p = diem(Math.max(0, s - 0.02)), q = diem(Math.min(S, s + 0.02)), h = Math.min(S, s + 0.02) - Math.max(0, s - 0.02); return [(q[0] - p[0]) / h, (q[1] - p[1]) / h]; } };
};
/** Đường vẽ của một nấc. H: 1 là đi xuống, -1 là soi gương đi lên. nen: mảng nền thay cho nét. */
const viet = (k, H, nen) => {
  const { S, A, diem, dao } = dang(k), lat = ([x, y]) => [x, H > 0 ? y : 24 - y], lech = (s, e) => Math.max(...[0, 0.25, 0.5, 0.75, 1].map((i) => { const u = s + (e - s) * i, p = diem(u), q = u <= A ? [k[0] + u, 12] : u >= A + Q ? [k[1] - u + A + Q, 19] : [k[1] + R * Math.sin((u - A) / R), 12 + R * (1 - Math.cos((u - A) / R))]; return Math.hypot(p[0] - q[0], p[1] - q[1]); }));
  let q = lat(diem(0)).map((x) => +so(x)), ra = `M${q.map(so).join(" ")}`;
  const gon = (V) => V.map((x) => so(x).replace(/^(-?)0\./, "$1.")).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, ""), noi = (V) => { const W = V.map((p) => p.map((x) => +so(x))), s = gon(W.flatMap(([x, y]) => [x - q[0], y - q[1]])); q = W.at(-1); return s; };
  // Khúc nào sóng không chạm tới thì viết một đoạn thẳng hay một cung cho nhẹ.
  for (const [s, e, n, cung] of [[0, A, nen ? 3 : 4], [A, A + Q, nen ? 2 : 3, 1], [A + Q, S, 1]]) {
    if (lech(s, e) < 0.06) { ra += cung ? `a3.5 3.5 0 0 ${H > 0 ? 1 : 0} ${noi([lat(diem(e))])}` : "l" + noi([lat(diem(e))]); continue; }
    for (let i = 0, h = (e - s) / n; i < n; i++) { const u = s + i * h, v = u + h, [p, r, a, b] = [diem(u), diem(v), dao(u), dao(v)]; ra += "c" + noi([[p[0] + (a[0] * h) / 3, p[1] + (a[1] * h) / 3], [r[0] - (b[0] * h) / 3, r[1] - (b[1] * h) / 3], r].map(lat)); }
  }
  if (nen) return `${ra}L${so(k[0])} ${q[1]}Z`;
  const [u, v] = dao(S), g = Math.atan2(v, u) + (k[6] * Math.PI) / 180, [x, y] = diem(S), canh = (b) => lat([x + 4.2426 * Math.cos(g + b * 2.3562), y + 4.2426 * Math.sin(g + b * 2.3562)]).map(so).join(" ");
  return `${ra}M${canh(1)}L${q.map(so).join(" ")} ${canh(-1)}`;
};
/** duoi, cong, mui: ba chỗ của dây dời theo trục ngang; song, cao, vong, gat: như ở dang; day: kênh của cả dây; gach, dong: kênh của mẩu gạch và dòng đứng riêng. Mọi mốc viết bằng số khung 60 Hz. */
export const dayThung = (dur, { duoi, cong, mui, song, cao, vong, gat, day, gach, dong }, sai = 0.46, yen = 0.16) => {
  const F = [duoi, cong, mui, song, cao, vong, gat].map((m) => (m ? doc("tx", k60(m), dur) : () => 0)), nho = new Map(), P = (k) => { const s = k.join(); if (!nho.has(s)) { const d = dang(k); nho.set(s, Array.from({ length: 13 }, (_, i) => d.diem((d.S * i) / 12))); } return nho.get(s); };
  const kenh = (m) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, k === "o" ? v : k60(v)]));
  const Z = gomNac(dur, (t) => F.map((f, i) => NGHI[i] + f(t)), NGHI, (p, q) => { const y = P(q); return Math.max(0.07 * Math.abs(p[6] - q[6]), 1.5 * Math.abs(p[5] - q[5]), ...P(p).map((v, i) => Math.hypot(v[0] - y[i][0], v[1] - y[i][1]))); }, "n", sai, yen);
  return { nac: Z.nac, spec: spec(dur, { ...(day ? { day: { o: "12 12", ...kenh(day) } } : {}), ...Object.fromEntries(Object.entries(Z.parts).map(([k, p]) => [k, gon({ ...p, up: day && "day" })])), gach: kenh(gach), ...(dong ? { dong: kenh(dong) } : {}) }, { tron: true }) };
};
/** hinh: { ray, mui (nét nghỉ), nen, gach, dong (nét), to: mảng tô của cả dây }. */
export const veThung = (nac, H, { ray, mui, nen, gach, dong, to }) => {
  // Đoạn gập diện tích 0 nới khung bao cho gạch, dòng lúc nghiêng khỏi răng cưa.
  const roi = net("gach", gach), dai = net("dong", dong), dong2 = (c) => netNac(nac, "n", (k) => viet(k, H), c), nghi = (c) => net("ny", ray, c) + net("ny", mui, c);
  return {
    outline: dai + roi + nghi(2) + dong2(2), "outline-duo": mo(0.3, mang("ny", nen, 2), netNac(nac, "n", (k) => viet(k, H, 1), 2).replace(/fill="none"[^>]*?style="[^"]*"/, 'style="fill:var(--hi-c2,currentColor)"')) + dai + roi + nghi(1) + dong2(1),
    fill: dai + roi + mang("ny", to, 2) + dong2(2), "fill-duo": net("dong", dong, 2, 'opacity=".4"') + roi + mang("ny", to) + dong2(1),
  };
};
export const HINH = {
  ray: "M3 12H17.5c1.9333 0 3.5 1.5667 3.5 3.5h0c0 1.9333-1.5667 3.5-3.5 3.5h-5.1667", mui: "M15.3333 16 12.3333 19 15.3333 22", nen: "M2.6667 12H17.6667C19.5076 12 21 13.4924 21 15.3333V15.3333C21 17.1743 19.5076 18.6667 17.6667 18.6667H2.6667V12Z", gach: "M3 19H8.3333", dong: "M3 5H21",
  to: "M17.5 11H3c-.552 0-1 .448-1 1s.448 1 1 1H17.5c1.3787 0 2.5 1.1213 2.5 2.5s-1.1213 2.5-2.5 2.5h-2.752l1.2933-1.2933c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-3 3c-.3907.3907-.3907 1.024 0 1.4147l3 3c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-1.2933-1.2933h2.752c2.4813 0 4.5-2.0187 4.5-4.5s-2.0187-4.5-4.5-4.5Z",
};
const B = dayThung(900, {
  song: "0L -2, 6L -2, 27S 31, 37L 43", cao: "0L 0, 7S 3.6, 27L 3.6, 38S 0", vong: "7S 1.2, 15S 0",
  duoi: "8L 0, 24S 3.4, 32L 3.4, 46S 0", cong: "8S -.6, 20S .9, 30S -.3, 42S 0", mui: "20S 1, 23L 1, 30F -1.55, 33L -1.55, 46S .2, 52S 0",
  gach: { o: "3 19", r: "30L 0, 36O -19, 37L -19, 45F 0, 48O -4, 52F 0", tx: "30L 0, 35O -1.2, 38L -1.2, 50S 0", ty: "30L 0, 36O -.4, 45F 0" },
});
export default {
  y: "Dây thừng bị vẩy: đầu dây bên trái hất lên, gợn sóng lăn dọc dòng giữa rồi lượn qua khúc cong xuống đáy, tới nơi thì đầu mũi quất phập vào mẩu gạch làm nó bập bênh nẩy lên, dây chùng về",
  spec: B.spec, ve: veThung(B.nac, 1, HINH),
};
