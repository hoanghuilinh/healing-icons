import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// ===== Thân loa dùng chung cho họ volume-* có dấu =====
// Loa là ba khối cứng: hộp phía sau (hop), nửa miệng trên (tren) và nửa miệng dưới (duoi) xoay quanh hai góc hộp. Không co giãn gì nên nét giữ nguyên độ dày.
/** Đổi path (chỉ lệnh hoa M L C H V Z): dời ngang dx; lat thì lật qua trục giữa y = 9. */
const doiCho = (d, dx, lat) => d.replace(/([MLCHV])([^MLCHVZ]*)/g, (_, c, s) => c + s.trim().split(/[\s,]+/).map((v, i) => (c === "V" || (c !== "H" && i % 2) ? +(lat ? 18 - v : +v).toFixed(4) : +(+v + dx).toFixed(4))).join(" "));
const CANH = "M5 5.75L10.48 2.243C10.813 2.03 11.25 2.269 11.25 2.664";
/** dx: cả loa lệch ngang so với volume-plus. dau: y chỗ nét miệng trên dừng. phu(c): dấu.
 * khuyet: [của nền outline-duo, của bản tô], phần khoét quanh dấu (path đen). Thân tô vẽ kín, khuyết là một hình liền nên miệng há hay khép mép khuyết vẫn trơn. */
export const loa = ({ dx = 0, dau, khuyet, phu }) => {
  const ca = (d, veMot, ten = "") => [0, 1].map((l) => veMot((l ? "duoi" : "tren") + ten, doiCho(d, dx, l))).join("");
  const vien = net("hop", doiCho("M5 5.75H2.25C1.422 5.75 .75 6.422 .75 7.25V10.75C.75 11.578 1.422 12.25 2.25 12.25H5", dx)) + ca(`${CANH}V${dau}`, (p, d) => net(p, d));
  // Hộp kéo dài tới miệng ở khúc giữa, nên hai nửa miệng há ra vẫn liền một khối.
  const khoi = (hop, tren, x, c, k) => khoet(k, mang("hop", doiCho(`${hop}L${x} 7.5V10.5Z`, dx), c) + ca(`${tren}V9H${tren.match(/[\d.]+/)[0]}Z`, (p, d) => mang(p, d, c), "t"));
  const TO = ["M4.7806 13H2.25C1.0078 13 0 11.9922 0 10.75V7.25C0 6.0078 1.0078 5 2.25 5H4.7806", "M4.7806 5L10.0759 1.6112C10.9072 1.0794 12 1.6754 12 2.664", 12];
  return {
    outline: vien + phu(2),
    "outline-duo": mo(0.3, khoi("M5 12.25H2.25C1.422 12.25 .75 11.578 .75 10.75V7.25C.75 6.422 1.422 5.75 2.25 5.75H5", CANH, 11.25, 2, khuyet[0])) + vien + phu(1),
    fill: khoi(...TO, 1, khuyet[1]) + phu(2),
    "fill-duo": mo(0.4, khoi(...TO, 2, khuyet[1])) + phu(1),
  };
};
const nguoc = (s) => s.replace(/([A-Z]) (-?)/g, (_, c, a) => `${c} ${a ? "" : "-"}`);
/** Chuyển động của miệng loa. tren, duoi: góc há của từng nửa (dương là phồng ra, âm là xẹp vào); net*: track riêng của hai nét miệng (d rút đầu nét). */
export const mieng = ({ dx = 0, tren, duoi = tren, hop, netTren = {}, netDuoi = {} }) => {
  const t = { o: `${5 + dx} 5.75`, up: "hop", r: nguoc(tren) }, d = { o: `${5 + dx} 12.25`, up: "hop", r: duoi };
  return { hop: { o: "9 9", ...hop }, tren: { ...t, ...netTren }, duoi: { ...d, ...netDuoi }, trent: t, duoit: d };
};
/** Khuyết tròn quanh dấu cộng, dấu trừ (volume-plus, volume-minus), bộ phận "khuyet", tâm 12.25 9. */
export const TRON = [2.5, 2.25].map((r) => den("khuyet", `M12.25 ${9 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`));
// ===== Dấu cộng =====
// Đầu nét miệng rút lại một chút lúc đầu dấu quét qua. Lúc nghỉ dài thừa một sợi tóc để đầu tròn không bị hụt.
const RUT = { d: "0L -.007, 170L -.007, 265G .055, 330L .055, 470G -.007, 860L -.007" };
const CONG = "M14.75 6.5V11.5M17.25 9H12.25";
// Dấu nhỏ lúc quét qua góc chéo (đầu dấu gần miệng loa nhất), to nhất khi đã về góc thẳng: bốn đầu chỉ vào khoảng trống giữa hai nửa miệng.
// Mép phải dấu chạm 18: giữ lùi vào trong 0,1 tới sát lúc hết.
export default {
  y: "Loa hơi khép miệng, dấu cộng vặn ngược lấy đà rồi xoay bật to ra một phần tư vòng, màng loa phồng căng về phía dấu trễ một nhịp rồi xẹp về",
  spec: spec(860, {
    cong: { o: "14.75 9", deu: 90, r: "140O -21, 170G -21, 390S 96, 460G 96, 590G 88.6, 720G 90", s: "140O .84, 170G .84, 312S .87, 425O 1.15, 460G 1.15, 600G .97, 730G 1", tx: "140O -.1, 170G -.1, 290S -.35, 345L -.53, 460G -.53, 600G -.15, 720G -.1, 854L -.1, 859L 0" },
    khuyet: { o: "12.25 9", s: "312G 1, 425O 1.06, 460G 1.06, 600G 1", tx: "170G 0, 345S -.6, 460G -.6, 600G 0" },
    ...mieng({ tren: "150O -3, 225G -3, 440S 10.5, 485G 10.5, 660G -1.3, 790G 0", netTren: RUT, netDuoi: RUT }),
  }, { tron: true }),
  ve: loa({ dau: 6, khuyet: TRON, phu: (c) => net("cong", CONG, c) }),
};
