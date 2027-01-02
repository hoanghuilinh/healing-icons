import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { netRong, RONG } from "./screen-sharing.mjs";
// ===== sort-bottom-to-middle: dòng dưới là con rắn nằm trên một đường ray (đáy, khúc cong bên phải, dòng giữa). Đuôi và mũi chạy riêng theo toạ độ, nét luôn dày 2. =====
const DAY = 21, TREN = 14, GACH = 19.8333, so = (n) => +n.toFixed(4);
/** mui, duoi: mũi, đuôi dời theo trục ngang (âm là sang trái); xo: cả con rắn dời; gach: { tx, r, ngan: ngắn đi mấy đơn vị ở đầu trái }; tren: kênh của dòng trên (gốc ở đầu phải). */
export const ranBo = (dur, { mui, duoi, xo, gach: { ngan, ...gach }, tren }) => {
  const [M, D, G] = [mui, duoi, ngan ?? "1L 0"].map((m) => doc("tx", m, dur)), op = hienDong(dur), dai = (f, toi, moc) => gonMoc((t) => (1 - f(t) / toi) / 1.01, dur, 0.002, nutCua(moc), 0, 4);
  return spec(dur, {
    yen: yenNghi(dur), ran: { o: "12 12", tx: xo }, cua: { o: "12 12", up: "ran", op },
    day: { o: "12 12", up: "ran", op, d: dai((t) => 14.5 - D(t), DAY, duoi) }, tren: { o: "12 12", up: "ran", op, d: dai((t) => 5.1667 - M(t), TREN, mui) }, mui: { o: "12.3333 12", up: "ran", tx: mui, op },
    nen: { o: "17.6667 12", up: "ran", sx: gonMoc((t) => Math.max(0.01, 15 - D(t)) / 15, dur, 0.003, nutCua(duoi), 1, 4) }, nep: { o: "12 12", up: "ran" },
    gach: gon({ o: "5.6667 12", ...gach, op, d: dai((t) => 5.3333 - G(t), GACH, ngan) }), dong: { o: "21 5", ...tren },
  }, { tron: true });
};
const MUI = "M15.3333 15 12.3333 12 15.3333 9", RAN = "M3 19H17.5c1.9333 0 3.5-1.5667 3.5-3.5c0-1.9333-1.5667-3.5-3.5-3.5h-5.1667", CUA = "M17.5 19c1.9333 0 3.5-1.5667 3.5-3.5c0-1.9333-1.5667-3.5-3.5-3.5";
const ran = (c) => net("cua", CUA, c, AN) + net("day", `M17.5 19H${17.5 - DAY}`, c, AN) + net("tren", `M17.5 12H${17.5 - TREN}`, c, AN) + net("mui", MUI, c, AN);
// Đoạn gập dọc ở cuối không bao giờ hiện, chỉ nới khung bao cho gạch nghiêng khỏi răng cưa.
const gach = net("gach", "M8.3333 12H.5v4v-8", 1, AN), DONG = "M3 5H21";
const TO = {
  dong: "M21 4H3c-.552 0-1 .448-1 1s.448 1 1 1H21c.552 0 1-.448 1-1s-.448-1-1-1Z", gach: "M3 13H8.3333c.552 0 1-.448 1-1s-.448-1-1-1H3c-.552 0-1 .448-1 1s.448 1 1 1Z",
  ran: "M17.5 11h-2.752l1.2933-1.2933c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-3 3c-.3907.3907-.3907 1.024 0 1.4147l3 3c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-1.2933-1.2933h2.752c1.3787 0 2.5 1.1213 2.5 2.5s-1.1213 2.5-2.5 2.5H3c-.552 0-1 .448-1 1s.448 1 1 1H17.5c2.4813 0 4.5-2.0187 4.5-4.5s-2.0187-4.5-4.5-4.5Z",
};
const nen = mo(0.3, mang("nen", "M2.6667 12H17.6667V18.6667H2.6667Z", 2), mang("nep", "M16.6667 12H17.6667C19.5076 12 21 13.4924 21 15.3333C21 17.1743 19.5076 18.6667 17.6667 18.6667H16.6667Z", 2));
const net4 = (c) => netRong("dong", DONG) + net("yen", "M3 12H8.3333") + gach + net("yen", RAN, c) + net("yen", MUI, c) + ran(c), to4 = (c) => mang("yen", TO.gach) + gach + mang("yen", TO.ran, c) + ran(c);
export const VE = { outline: net4(2), "outline-duo": nen + net4(1), fill: mang("dong", TO.dong + RONG) + to4(2), "fill-duo": mang("dong", TO.dong + RONG, 2, 'opacity=".4"') + to4(1) };
export default {
  y: "Chen hàng: dòng dưới là con rắn rụt đầu lấy đà rồi cả thân tuôn qua khúc cong chui lên hàng giữa, đầu mũi húc mẩu gạch dạt sát sang trái, dòng trên giật mình nẩy lên né, rồi đuôi phóng trả về đáy",
  spec: ranBo(950, {
    xo: "150S .9, 200L .9, 350S 0", mui: "150S 1.3, 200L 1.3, 350F -3.55, 483.333L -3.55, 700S .4, 850S 0", duoi: "166.667S -.6, 200L -.6, 400S 11, 500L 11, 700S -.9, 850S 0",
    gach: { tx: "316.667L 0, 383.333O -2.5, 500L -2.5, 700S .3, 850S 0", ngan: "316.667L 0, 383.333O .75, 500L .75, 650S 0" },
    tren: { ty: "150S .5, 316.667L .5, 416.667O -1.2, 500L -1.2, 700S .3, 850S 0", r: "316.667L 0, 416.667O 5.5, 500L 5.5, 700S -1.2, 850S 0" },
  }),
  ve: VE,
};
