import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { hienDong, yenNghi } from "./arrow-trend-down.mjs";
import { nhan } from "./grid-empty-obj-bottom-left.mjs";
// Khung cửi: ba sợi dọc 1 2 3, ba sợi ngang a (trên, neo trái), b (giữa, neo phải), c (dưới, neo trái).
// Sợi ngang là bốn thanh liền xếp nối trượt chồng lên nhau (kéo giãn thêm tối đa 8) nên đổi độ dài liên tục, nét luôn dày 2, không có nấc.
const Y = { a: [7, 1], b: [12, -1], c: [17, 1] }, THANH = [0, 1, 2, 3].map((k) => [3 + 3.8333 * k, 9.5 + 3.8333 * k].map((x) => +x.toFixed(4))), X = [7, 12, 17];
const soi = (n) => { const [y, h] = Y[n]; return THANH.map(([p, q], k) => [n + k, h > 0 ? `M${p} ${y}H${q}` : `M${24 - p} ${y}H${24 - q}`]); };
/** ngang: { a: { dau, duoi }, ... }: đầu sợi và chân sợi chạy bao nhiêu theo hướng phóng (âm là rút về); doc: mốc từng sợi dọc { 1: {tx, ty}, ... }; ban: cả tấm vải (ba sợi ngang) bị dập. Mốc đếm bằng khung 60 Hz. */
export const khungCui = (dur, { ngang, doc: D, ban = {} }) => {
  const K = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, k60(m)])), op = hienDong(dur), o = "12 12", P = {};
  for (const [n, { dau, duoi = "1L 0" }] of Object.entries(ngang)) for (let k = 0; k < 4; k++) P[n + k] = { o, up: "ban", op, ...K({ ...(k ? { tx: nhan((k / 3) * Y[n][1], dau) } : {}), ...(k < 3 ? { tx2: nhan((1 - k / 3) * Y[n][1], duoi) } : {}) }) };
  // Nền Outline Duo là hai dải vải: dải trên theo đầu sợi a, dải dưới theo đầu sợi c.
  const dai = (n) => { const f = doc("tx", k60(ngang[n].dau), dur), r = Math.round(dur * 0.06); let ra = []; for (let i = 0; i <= r; i++) { const v = +((Math.max(7, Math.min(17.3333, 21 + f((i * 50) / 3))) - 6.6667) / 10.6667).toFixed(3); ra.push([i, v]); } ra = ra.filter(([, v], i) => i === 0 || i === r || v !== ra[i - 1][1] || v !== ra[i + 1][1]); return k60(ra.map(([i, v]) => `${i}L ${v}`).join(", ")); };
  return spec(dur, { yen: yenNghi(dur), ban: { o, ...K(ban) }, ...P, ...Object.fromEntries([1, 2, 3].map((i) => ["d" + i, { o, ...K(D[i]) }])), na: { o: "6.6667 12", up: "ban", sx: dai("a") }, nc: { o: "6.6667 12", up: "ban", sx: dai("c") } }, { tron: true });
};
const doc3 = X.map((x, i) => net("d" + (i + 1), `M${x} 3V21`)).join(""), ngang3 = (c) => net("yen", "M21 12H3M21 17H3M21 7H3", c) + Object.keys(Y).flatMap(soi).map(([n, d]) => net(n, d, c, AN)).join("");
export const VE = {
  outline: ngang3(2) + doc3, "outline-duo": mo(0.3, mang("na", "M6.6667 6.6667H17.3333V12.4H6.6667Z", 2), mang("nc", "M6.6667 11.6H17.3333V17.3333H6.6667Z", 2)) + ngang3(1) + doc3,
  fill: ngang3(2) + doc3, "fill-duo": mo(0.4, ngang3(2)) + doc3,
};
const dap = (a) => [14, 24, 34].map((t, i) => `${t - 1}L 0, ${t + 2}F ${a[i]}, ${t + 4}L ${a[i]}, ${t + 8}S 0`).join(", "), giat = [13, 23, 33].map((t, i) => `${t}L 0, ${t + 3}O ${i % 2 ? -0.9 : 0.9}, ${t + 8}S 0`).join(", ");
const d = { tx: giat, ty: dap([1.2, 1.3, 1.7]) };
export default {
  y: "Khung cửi: sợi ngang trên rút về bên trái rồi phóng vụt sang phải, ba sợi dọc bị giật theo và dập khít xuống, sợi giữa phóng ngược từ phải, sợi dưới phóng từ trái, mỗi sợi qua là một nhịp dập, nhịp cuối mạnh nhất",
  spec: khungCui(950, {
    ngang: { a: { dau: "9S -11, 10L -11, 14F 1.2, 20S 0" }, b: { dau: "8L 0, 18S -11, 20L -11, 24F 1.2, 30S 0" }, c: { dau: "18L 0, 28S -11, 30L -11, 34F 1.4, 41S 0" } },
    doc: { 1: d, 2: d, 3: d }, ban: { ty: dap([0.4, 0.5, 0.7]) },
  }),
  ve: VE,
};
