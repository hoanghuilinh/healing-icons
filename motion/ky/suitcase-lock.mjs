import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const CANG = "M17 17V15C17 13.896 17.896 13 19 13C20.104 13 21 13.896 21 15V17", KHOA = "M21.6667 17H16.3333C15.5973 17 15 17.5973 15 18.3333V20.3333C15 21.0693 15.5973 21.6667 16.3333 21.6667H21.6667C22.4027 21.6667 23 21.0693 23 20.3333V18.3333C23 17.5973 22.4027 17 21.6667 17Z";
const KHOAT = "M16.3333 16H21.6667A2.3333 2.3333 0 0 1 24 18.3333V20.3333A2.3333 2.3333 0 0 1 21.6667 22.6667H16.3333A2.3333 2.3333 0 0 1 14 20.3333V18.3333A2.3333 2.3333 0 0 1 16.3333 16Z";
// Vali riêng của icon này: khoá mở thì nửa trên vali hé lên như nắp, bản lề ở giữa cạnh trái, nên thân tách làm nắp (nap) và đáy (day). Lúc nghỉ là một khối liền (lien).
const Y = 13.3333, QUAI = "M8.3333 12V3C8.3333 2.264 8.9307 1.6667 9.6667 1.6667H14.3333C15.0693 1.6667 15.6667 2.264 15.6667 3V12", QUAID = "M9.3333 3C9.3333 2.816 9.4827 2.6667 9.6667 2.6667H14.3333C14.5173 2.6667 14.6667 2.816 14.6667 3V12H16.6667V3C16.6667 1.712 15.6213 .6667 14.3333 .6667H9.6667C8.3787 .6667 7.3333 1.712 7.3333 3V12H9.3333z";
const QUAIT = "M15.6667 7.3333C15.1147 7.3333 14.6667 6.8853 14.6667 6.3333V3C14.6667 2.816 14.5173 2.6667 14.3333 2.6667H9.6667C9.4827 2.6667 9.3333 2.816 9.3333 3V6.3333C9.3333 6.8853 8.8853 7.3333 8.3333 7.3333C7.7813 7.3333 7.3333 6.8853 7.3333 6.3333V3C7.3333 1.7133 8.38 .6667 9.6667 .6667H14.3333C15.62 .6667 16.6667 1.7133 16.6667 3V6.3333C16.6667 6.8853 16.2187 7.3333 15.6667 7.3333Z";
const TO = "M12.1162 21.3333C12.0402 21.0123 12 20.6775 12 20.3333V18.3333C12 16.7881 12.8069 15.4495 14.0097 14.6857C14.1723 12.0721 16.3481 10 19 10C20.4473 10 21.7528 10.6172 22.6667 11.6028V9C22.6667 6.976 21.024 5.3333 19 5.3333H5C2.976 5.3333 1.3333 6.976 1.3333 9V17.6667C1.3333 19.6907 2.976 21.3333 5 21.3333Z";
const NEN = "M14.0091 14.6901C14.1705 12.0768 16.3463 10 19 10C19.8048 10 20.5644 10.1932 21.238 10.533C21.3851 10.6072 21.5111 10.4575 21.6667 10.1752V9C21.6667 7.5267 20.4733 6.3333 19 6.3333H5C3.5267 6.3333 2.3333 7.5267 2.3333 9V17.6667C2.3333 19.14 3.5267 20.3333 5 20.3333H12V18.3333C12 16.8275 12.7956 15.4675 14.0091 14.6901Z";
const HO = netDen("cang", CANG, 5.7333) + den("khoa", KHOAT, 'stroke="#000" stroke-width="3.7333" stroke-linejoin="round"');
/** Mảng thân d màu c, độ mờ op: lúc nghỉ liền khối, lúc động là đáy và nắp cắt ngang ở Y; cat mở khe rộng thêm phía trong bản lề để khe không thành sợi mảnh. */
const hai = (d, c, op, id) => { const h = khoet(HO, mang("lien", d, c) + khoet(den("than", `M-6.6667-6.6667H33.3333V${Y}H3.3333V${Y - 1.0667}H-6.6667z`), mang("day", d, c, AN), id + "d") + khoet(den("nap", `M-6.6667 ${Y}H33.3333V33.3333H-6.6667z`) + den("cat", `M33.3333 ${Y}H3.8667A.5333 .5333 0 0 0 3.3333 ${Y + 0.5333}V33.3333H33.3333z`), mang("napm", d, c, AN), id + "n"), id); return op ? mo(op, h) : h; };
const NAP = `M21.6667 9.6563V9C21.6667 7.528 20.4733 6.3333 19 6.3333H5C3.5267 6.3333 2.3333 7.528 2.3333 9V${Y}`, DAY = `M2.3333 ${Y}V17.6667C2.3333 19.1387 3.5267 20.3333 5 20.3333H11`;
const CHE = den("nap", "M5.3333 6.6667H18.6667V17.3333H5.3333z"), vien = khoet(CHE, net("quai", QUAI), "q") + net("lien", NAP + DAY.slice(DAY.indexOf("V"))) + net("napm", NAP, 1, AN) + net("day", DAY, 1, AN);
const DUR = 900, T = 500, M = 175, LE = `2.3333 ${Y}`;
const HE = `${M}L 0, 345O -9, 400L -8.7, ${T}F 0`, MO = `0L 0, ${M - 1}L 0, ${M}L 1, ${T}L 1, ${T + 1}L 0`;
export default {
  y: "Càng khoá bật mở, nắp vali được thả liền bung hé lên quanh bản lề bên trái, rồi càng sập xuống khoá lại, nắp sập theo, vali lún một nhịp, quai dập xuống rồi nảy lên",
  spec: spec(DUR, {
    // Mép phải ổ khoá chạm 24: lúc động giữ lùi vào 0,12.
    khoa: { o: "19 22.6667", tx: `2L -.16, 60G -.2667, 490L -.2667, 570O -.4267, 595L -.4267, 740G -.2667, 830G -.16, 898.6L -.16, 899.3L 0`, sy: `120O .85, 270O 1, ${T}L 1, ${T + 70}O .84, ${T + 95}L .84, ${T + 250}G 1.02, 840G 1`, sx: `${T}L 1, ${T + 70}O 1.03, ${T + 95}L 1.03, ${T + 250}G 1`, ty: `120O 0, 280O .6667, 400L .6667, ${T}F .8, ${T + 95}L .8, ${T + 260}G 0` },
    cang: { o: "21 17", up: "khoa", r: `120L 0, 325P 38, 400L 38, ${T}F 0`, ty: `120L 0, 280O -.6, 400L -.6, ${T}F 0` },
    than: { o: "12 21.3333", ty: `${M}L 0, 345O 1.0667, ${T}L 1.0667, ${T + 95}L 1.0667, ${T + 260}G -.0667, 860G 0`, sy: `${T}L 1, ${T + 75}O .93, ${T + 100}L .93, ${T + 260}G 1.01, 860G 1` },
    lien: { o: "12 21.3333", up: "than", op: MO.replace(/ ([01])(?=,|$)/g, (_, v) => ` ${1 - v}`) },
    day: { o: "12 21.3333", up: "than", op: MO },
    nap: { o: LE, up: "than", r: HE }, cat: { o: LE, up: "than", r: HE, ty: `${M}L 0, ${M + 70}O -.6, ${T - 45}L -.6, ${T}F 0` },
    napm: { o: LE, up: "than", r: HE, op: MO },
    // Chỉ bản Outline: mép dưới của nắp vẽ dài ra từ bản lề khi nắp nhấc, rút hết về bản lề trước khi sập.
    mep: { o: LE, up: "than", r: HE, d: `0L 1, ${M + 10}L 1, 300O 0, 425L 0, ${T - 5}S 1`, op: `0L 0, ${M + 10}L 0, ${M + 11}L 1, ${T - 7}L 1, ${T - 6}L 0` },
    quai: { o: LE, up: "than", r: HE, ty: `${M}L 0, 330O .8, 400L .7333, ${T}F 0, ${T + 85}O 1, ${T + 105}L 1, ${T + 245}G -.16, 860G 0` },
  }, { tron: true }),
  ve: {
    outline: vien + net("mep", `M2.3333 ${Y}H14.1333`, 1, AN) + net("cang", CANG, 2) + net("khoa", KHOA, 2),
    "outline-duo": hai(NEN, 2, 0.3, "a") + mang("khoa", KHOA, 2, 'opacity=".3"') + vien + net("cang", CANG) + net("khoa", KHOA),
    fill: hai(TO, 1, 0, "f") + mang("quai", QUAIT) + net("cang", CANG, 2) + mang("khoa", KHOAT, 2),
    "fill-duo": hai(TO, 2, 0.4, "g") + khoet(den("nap", "M1.3333 5.3333H22.6667V14H1.3333z"), mang("quai", QUAID), "q") + net("cang", CANG) + mang("khoa", KHOAT),
  },
};
