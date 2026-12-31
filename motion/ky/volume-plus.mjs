import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// ===== Thân loa dùng chung cho họ volume-* có dấu =====
// Loa là ba khối cứng: hộp phía sau (hop), nửa miệng trên (tren) và nửa miệng dưới (duoi) xoay quanh hai góc hộp. Không co giãn gì nên nét giữ nguyên độ dày.
/** Đổi path (chỉ lệnh hoa M L C H V Z): dời ngang dx; lat thì lật qua trục giữa y = 9. */
const doiCho = (d, dx, lat) => d.replace(/([MLCHV])([^MLCHVZ]*)/g, (_, c, s) => c + s.trim().split(/[\s,]+/).map((v, i) => (c === "V" || (c !== "H" && i % 2) ? +(lat ? 24 - v : +v).toFixed(4) : +(+v + dx).toFixed(4))).join(" "));
const CANH = "M6.6667 7.6667L13.9733 2.9907C14.4173 2.7067 15 3.0253 15 3.552";
/** dx: cả loa lệch ngang so với volume-plus. dau: y chỗ nét miệng trên dừng. phu(c): dấu.
 * khuyet: [của nền outline-duo, của bản tô], phần khoét quanh dấu (path đen). Thân tô vẽ kín, khuyết là một hình liền nên miệng há hay khép mép khuyết vẫn trơn. */
export const loa = ({ dx = 0, dau, khuyet, phu }) => {
  const ca = (d, veMot, ten = "") => [0, 1].map((l) => veMot((l ? "duoi" : "tren") + ten, doiCho(d, dx, l))).join("");
  const vien = net("hop", doiCho("M6.6667 7.6667H3C1.896 7.6667 1 8.5627 1 9.6667V14.3333C1 15.4373 1.896 16.3333 3 16.3333H6.6667", dx)) + ca(`${CANH}V${dau}`, (p, d) => net(p, d));
  // Hộp kéo dài tới miệng ở khúc giữa, nên hai nửa miệng há ra vẫn liền một khối.
  const khoi = (hop, tren, x, c, k) => khoet(k, mang("hop", doiCho(`${hop}L${x} 10V14Z`, dx), c) + ca(`${tren}V12H${tren.match(/[\d.]+/)[0]}Z`, (p, d) => mang(p, d, c), "t"));
  const TO = ["M6.3741 17.3333H3C1.3437 17.3333 0 15.9896 0 14.3333V9.6667C0 8.0104 1.3437 6.6667 3 6.6667H6.3741", "M6.3741 6.6667L13.4345 2.1483C14.5429 1.4392 16 2.2339 16 3.552", 16];
  return {
    outline: vien + phu(2),
    "outline-duo": mo(0.3, khoi("M6.6667 16.3333H3C1.896 16.3333 1 15.4373 1 14.3333V9.6667C1 8.5627 1.896 7.6667 3 7.6667H6.6667", CANH, 15, 2, khuyet[0])) + vien + phu(1),
    fill: khoi(...TO, 1, khuyet[1]) + phu(2),
    "fill-duo": mo(0.4, khoi(...TO, 2, khuyet[1])) + phu(1),
  };
};
const nguoc = (s) => s.replace(/([A-Z]) (-?)/g, (_, c, a) => `${c} ${a ? "" : "-"}`);
/** Chuyển động của miệng loa. tren, duoi: góc há của từng nửa (dương là phồng ra, âm là xẹp vào); net*: track riêng của hai nét miệng (d rút đầu nét). */
export const mieng = ({ dx = 0, tren, duoi = tren, hop, netTren = {}, netDuoi = {} }) => {
  const t = { o: `${6.6667 + dx} 7.6667`, up: "hop", r: nguoc(tren) }, d = { o: `${6.6667 + dx} 16.3333`, up: "hop", r: duoi };
  return { hop: { o: "12 12", ...hop }, tren: { ...t, ...netTren }, duoi: { ...d, ...netDuoi }, trent: t, duoit: d };
};
/** Khuyết tròn quanh dấu cộng, dấu trừ (volume-plus, volume-minus), bộ phận "khuyet", tâm 12.25 9. */
export const TRON = [3.3333, 3].map((r) => den("khuyet", `M16.3333 ${12 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`));
// ===== Dấu cộng =====
// Đầu nét miệng rút lại một chút lúc đầu dấu quét qua. Lúc nghỉ dài thừa một sợi tóc để đầu tròn không bị hụt.
const RUT = { d: "0L -.007, 170L -.007, 265G .055, 330L .055, 470G -.007, 860L -.007" };
const CONG = "M19.6667 8.6667V15.3333M23 12H16.3333";
// Dấu nhỏ lúc quét qua góc chéo (đầu dấu gần miệng loa nhất), to nhất khi đã về góc thẳng: bốn đầu chỉ vào khoảng trống giữa hai nửa miệng.
// Mép phải dấu chạm 24: giữ lùi vào trong 0,1 tới sát lúc hết.
export default {
  y: "Loa hơi khép miệng, dấu cộng vặn ngược lấy đà rồi xoay bật to ra một phần tư vòng, màng loa phồng căng về phía dấu trễ một nhịp rồi xẹp về",
  spec: spec(860, {
    cong: { o: "19.6667 12", deu: 90, r: "140O -21, 170G -21, 390S 96, 460G 96, 590G 88.6, 720G 90", s: "140O .84, 170G .84, 312S .87, 425O 1.15, 460G 1.15, 600G .97, 730G 1", tx: "140O -.1333, 170G -.1333, 290S -.4667, 345L -.7067, 460G -.7067, 600G -.2, 720G -.1333, 854L -.1333, 859L 0" },
    khuyet: { o: "16.3333 12", s: "312G 1, 425O 1.06, 460G 1.06, 600G 1", tx: "170G 0, 345S -.8, 460G -.8, 600G 0" },
    ...mieng({ tren: "150O -3, 225G -3, 440S 10.5, 485G 10.5, 660G -1.3, 790G 0", netTren: RUT, netDuoi: RUT }),
  }, { tron: true }),
  ve: loa({ dau: 8, khuyet: TRON, phu: (c) => net("cong", CONG, c) }),
};
