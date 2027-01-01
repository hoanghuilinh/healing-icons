import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
import { yenDong, DU } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
// ---- Gốc của họ arrow-back-to-*: một sợi dây chạy quanh khung, đầu kia là mũi tên. Mọi số viết cho hướng dưới trái, ba hướng kia là soi gương qua 12 12.
//   spec: khungTen(DUR, H, { dau, duoi, khung, canh, lech, root }), ve: veKhungTen(H, { than, dau }); H = [h, v]: h = -1 mũi chỉ sang trái, 1 sang phải; v = 1 mũi ở đáy, -1 ở đỉnh.
// Hai nét nối nhau ở giữa cạnh có mũi: `dt` từ đó tới mũi, `dd` từ đó vòng quanh khung tới đuôi, mỗi nét dài ngắn bằng d nên nét luôn dày 2. `dt` không có đầu tròn (đầu kia đã có mũi che) để chỗ nối không nổi hạt.
const GIUA = 13, Y = 17.6667, MUI = [5.0107, 17.656], DT = [3, 11.6667], THEM = 3.6, HUT = 0.3, n4 = (x) => +x.toFixed(4), DO = 180 / Math.PI;
const VONG = `M${GIUA} ${Y}H18.3333C19.8067 17.6667 21 16.4733 21 15V7.6667C21 6.1933 19.8067 5 18.3333 5H5.6667C4.1933 5 3 6.1933 3 7.6667V11.6667`, VD = dodai(VONG), VDAI = `${VONG}V${n4(DT[1] + THEM)}`;
const NEN = "M2.6667 7.6667C2.6667 6.1939 3.8606 5 5.3333 5H18.3333C19.8061 5 21 6.1939 21 7.6667V14.6667C21 16.1395 19.8061 17.3333 18.3333 17.3333H5.3333C3.8606 17.3333 2.6667 16.1395 2.6667 14.6667V7.6667Z";
/** Soi gương một đường vẽ (M, L, H, V, C viết hoa). */
const guong = ([h, v], d) => { const X = (x) => n4(h < 0 ? +x : 24 - x), T = (y) => n4(v > 0 ? +y : 24 - y); return d.replace(/([MLHVC])([^MLHVCZ]*)/g, (_, c, n) => c + n.match(/-?[\d.]+/g).map((x, i) => (c === "H" || (c !== "V" && i % 2 === 0) ? X(x) : T(x))).join(" ")); };
/** Chỗ đuôi dây khi rút q đơn vị (âm là dài thêm), hướng dưới trái. */
const cho = (q) => { const l = 4, c = 4.18; if (q <= l) return [3, 11.6667 - q]; if (q <= l + c) { const a = ((q - l) / c) * (Math.PI / 2); return [5.6667 - 2.6667 * Math.cos(a), 7.6667 - 2.6667 * Math.sin(a)]; } return [5.6667 + q - l - c, 5]; };
/** dau: mũi đi tới (dương) hay lùi; duoi: đuôi dây rút vào (dương, chạy ngược lên cạnh bên rồi vòng qua cạnh kia) hay dài thêm, tối đa 3,4; khung: cả khung trượt theo hướng mũi; canh: hai cánh cụp về thân (âm là xoè), độ; root: cả icon. */
export const khungTen = (dur, H, { dau, duoi, khung: K = "1L 0", canh, root }) => {
  const [h, v] = H, P = doc("tx", dau, dur), Q = doc("tx", duoi, dur), B = doc("tx", K, dur), op = yenDong(dur), o = "12 12", m = `${n4(h < 0 ? MUI[0] : 24 - MUI[0])} ${n4(v > 0 ? MUI[1] : 24 - MUI[1])}`, so = (moc, k) => moc.replace(/([\d.]+[A-Z]) (-?[\d.]+)/g, (_, t, x) => `${t} ${n4(x * k)}`);
  const LD = dodai(guong(H, VDAI) + DU), LT = dodai(guong(H, `M${GIUA} ${Y}H-1`) + DU), tx = so(K, h);
  // Mũi phóng rất nhanh ngay sau mỗi mốc: lấy mẫu dày ở đó để đầu `dt` không chạy trước mũi; đầu ấy còn dừng thấp hơn mũi HUT đơn vị.
  const day = [dau, K].flatMap((x) => x.split(",").map(parseFloat)).flatMap((t) => [0, 3, 6, 10, 15, 22, 30, 40].map((a) => t + a)).filter((t) => t > 0 && t < dur);
  // Lớp nhạt: phần không còn dây bao thì khuất theo, mép là đường thẳng từ góc có mũi tới đuôi dây.
  const quet = khung(dur, `${n4(h < 0 ? 2.6667 : 21.3333)} ${n4(v > 0 ? 17.5 : 6.5)}`, undefined, (t) => { const [x, y] = cho(Math.max(0, Q(t))); return { tx: h * B(t), r: -h * v * Math.atan2(x - 3, 17.5 - y) * DO }; });
  return spec(dur, {
    ...(root ? { root } : {}), yen: { o, op: op.yen }, nen: { o, tx }, quet,
    dd: { ...khung(dur, o, undefined, (t) => ({ d: (1 - (VD - Q(t)) / LD) / 1.01 })), tx, op: op.dong },
    dt: { ...khung(dur, o, undefined, (t) => ({ d: (1 - (GIUA - MUI[0] - HUT + P(t) - B(t)) / LT) / 1.01 }), day), tx, op: op.dong },
    ...Object.fromEntries([["ca", -1], ["cb", 1]].map(([n, k]) => [n, { o: m, tx: so(dau, h), ...(canh ? { r: so(canh, k * h * v) } : {}), op: op.dong }])),
  }, { tron: true });
};
/** Bốn style. than, dau: đường gốc bản tô lúc nghỉ, { fill: [thân, đầu], duo: [thân, đầu] }. */
export const veKhungTen = (H, { fill, duo }) => {
  const g = (d) => guong(H, d), [x, y] = MUI, [h] = H, W = 3.9893, r = h < 0 ? "M2.6667-30V60H-60V-30Z" : "M21.3333-30V60H84V-30Z";
  const day = (c, yen) => yen + net("dd", chia(g(VDAI) + DU), c, AN) + `<path ${c === 2 ? 'data-color="color-2" ' : ""}data-part="dt" fill="none" stroke-width="2" stroke-linejoin="round" ${c === 2 ? 'style="stroke:var(--hi-c2,currentColor)"' : 'stroke="currentColor"'} d="${g(`M${GIUA} ${Y}H-1`) + DU}" ${AN}/>`;
  const mui = (yen) => yen + net("ca", g(`M${x} ${y}L${x + W} ${n4(y - W)}`), 1, AN) + net("cb", g(`M${x} ${y}L${x + W} ${n4(y + W)}`), 1, AN);
  const YD = g(`M${DT[0]} ${DT[1]}V7.6667C3 6.1933 4.1933 5 5.6667 5H18.3333C19.8067 5 21 6.1933 21 7.6667V15C21 16.4733 19.8067 17.6667 18.3333 17.6667H${MUI[0]}`), YM = net("yen", g(`M9 13.6667L${x} ${y}L9 21.6467`));
  return {
    outline: day(2, net("yen", YD, 2)) + mui(YM),
    "outline-duo": khoet(`<path data-part="quet" fill="#000" d="${r}"/>`, mang("nen", g(NEN), 2, 'opacity=".3"')) + day(1, net("yen", YD)) + mui(YM),
    fill: day(2, mang("yen", fill[0], 2)) + mui(mang("yen", fill[1])),
    "fill-duo": mo(0.4, day(2, mang("yen", duo[0], 2))) + mui(mang("yen", duo[1])),
  };
};

// ---- arrow-back-to-bottom-left ----
export const HUONG = [-1, 1];
export default {
  y: "Mũi tên lùi lại đẩy sợi dây trượt quanh khung cho đuôi thò dài ra, rồi lao vút vào góc dưới trái kéo cả sợi dây chạy theo, đuôi dây vút ngược lên quanh góc khung, mũi dừng thì đuôi chạy trở về chỗ",
  spec: khungTen(880, HUONG, {
    dau: "150S -2.6, 180L -2.6, 360O 3.3, 455L 3.2, 650S -.5, 810S 0", duoi: "145S -1.9, 160L -1.9, 400S 11.5, 480L 11.4, 690S -1.2, 840S 0",
    khung: "150S -.7, 185L -.7, 365O 1, 455L 1, 650S -.3, 810S 0", canh: "150S -6, 180L -6, 270O 10, 370O -5, 500S 0",
  }),
  ve: veKhungTen(HUONG, {
    fill: [
      "M18.3333 18.6667H5.344c-.552 0-1-.448-1-1s.448-1 1-1H18.3333c.9187 0 1.6667-.748 1.6667-1.6667V7.6667c0-.9187-.748-1.6667-1.6667-1.6667H5.6667c-.9187 0-1.6667.748-1.6667 1.6667v4c0 .552-.448 1-1 1s-1-.448-1-1v-4c0-2.0227 1.644-3.6667 3.6667-3.6667H18.3333c2.0227 0 3.6667 1.644 3.6667 3.6667v7.3333c0 2.0227-1.644 3.6667-3.6667 3.6667Z",
      "M9 22.6467c-.256 0-.512-.0973-.7067-.2933l-3.9893-3.9907c-.3907-.3907-.3907-1.024 0-1.4147l3.9893-3.9893c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-3.2827 3.2827 3.2827 3.2827c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933Z",
    ],
    duo: [
      "M18.3333 18.6667H5.344C4.792 18.6667 4.344 18.2187 4.344 17.6667 4.344 17.1147 4.792 16.6667 5.344 16.6667H18.3333C19.252 16.6667 20 15.9187 20 15V7.6667C20 6.748 19.252 6 18.3333 6H5.6667C4.748 6 4 6.748 4 7.6667V11.6667C4 12.2187 3.552 12.6667 3 12.6667 2.448 12.6667 2 12.2187 2 11.6667V7.6667C2 5.644 3.644 4 5.6667 4H18.3333C20.356 4 22 5.644 22 7.6667V15C22 17.0227 20.356 18.6667 18.3333 18.6667Z",
      "M9 22.6467C8.744 22.6467 8.488 22.5493 8.2933 22.3533L4.304 18.3627C3.9133 17.972 3.9133 17.3387 4.304 16.948L8.2933 12.9587C8.684 12.568 9.3173 12.568 9.708 12.9587 10.0987 13.3493 10.0987 13.9827 9.708 14.3733L6.4253 17.656 9.708 20.9387C10.0987 21.3293 10.0987 21.9627 9.708 22.3533 9.5133 22.548 9.256 22.6467 9 22.6467Z",
    ],
  }),
};
