import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { CHEO } from "./arrow-down-to-line.mjs";
import { hinhCheo } from "./arrow-down-left.mjs";
import { chumTen } from "./arrows-all-directions.mjs";
// ---- Dùng chung cho năm icon arrows-cross, arrows-diagonal-*, arrows-expand*: nhiều mũi tên chéo, mỗi mũi một màu.
//   HINH từng mũi: muiCheo(h, v, đỉnh, dài thân, dài cánh, dài nhất); spec: ...chumCheo(DUR, [{ p, H, moc, tam }]) (mốc như tenManh); ve: veCheo(p, H, màu).
const NOI = 9, so = (n) => +n.toFixed(4);
export const muiCheo = (h, v, mui, dai, canh, toi) => hinhCheo(h, v, mui, { dai, canh, toi, khuc: 0 });
/** Như chumTen, thêm kênh d đứng yên cho cánh: cánh ngang, dọc vẽ kèm đoạn phụ không bao giờ hiện, nên lúc xoay nhẹ mép không bị răng cưa. */
export const chumCheo = (dur, cac) => { const o = chumTen(dur, cac); for (const { p, H } of cac) for (const k of ["ct", "cp"]) { const v = so((1 - H.canh / (H.canh + NOI)) / 1.01); o[p + k] = { ...o[p + k], d: `0L ${v}, ${dur}L ${v}` }; } return o; };
/** Phần động của một mũi: [thân, hai cánh], màu c. thu: hình nhỏ hơn HINH bao nhiêu lần (bản tô đôi của vài icon vẽ mũi ngắn hơn). */
export const thanCanh = (p, H, c = 1, thu = 1) => {
  const [dx, dy] = H.huong, [x, y] = H.mui, le = (n) => +n.toFixed(2), P = (f, v) => `${le(x + f * dx - v * dy)} ${le(y + f * dy + v * dx)}`, w = H.canh * CHEO * thu, n = NOI * CHEO * thu;
  return [net(p + "tl", `M${P(0, 0)}L${P(-H.toi * thu, 0)}`, c, AN), [["ct", -1], ["cp", 1]].map(([k, h]) => net(p + k, `M${P(0, 0)}L${P(-w, h * w)}L${P(-w - n, h * (w - n))}`, c, AN)).join("")];
};
export const veCheo = (...a) => thanCanh(...a).join("");
/** Dãy mốc đổi bậc nhất: giá trị x thành x * k + b. */
export const nhanMoc = (m, k, b = 0) => m.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => so(x * k + b));
export const yen = (dur) => ({ o: "12 12", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` });

// ---- arrows-cross: a là mũi trước (chỉ lên phải), b là mũi sau (chỉ xuống phải), luôn chui dưới mũi trước.
const DAI = 16.6667 * Math.SQRT2;
export const A = muiCheo(1, -1, [20.3333, 3.6667], DAI, 6, DAI + 9), B = muiCheo(1, 1, [20.3333, 20.3333], DAI, 6, DAI + 9);
/** Khoảng cách từ chỗ giao tới tâm đầu nét của mũi sau lúc nghỉ; HEP: nửa bề rộng chỗ che hai cánh mũi sau, hẹp hơn để lúc chui qua cánh không bị cắt thành mẩu vụn. */
const HO = 2.6667 * Math.SQRT2, HEP = 2;
const diem = (s, f) => `${so(12 + (s + f) * CHEO)} ${so(12 + (s - f) * CHEO)}`;
const dai = (a, b) => `<path fill="#000" d="M${diem(a, -40)}L${diem(a, 40)}L${diem(b, 40)}L${diem(b, -40)}Z"/>`, cham = (s) => { const x = so(12 + s * CHEO); return `<path fill="#fff" d="M${so(x - 1)} ${x}a1 1 0 1 1 2 0a1 1 0 1 1-2 0z"/>`; };
/** Mũi sau, chừa khe quanh mũi trước; khe đi theo mũi trước: qt là khe trên thân (chỉ dời, không xoay, để đầu nét tròn nằm đúng trục), qc là khe trên cánh. Bản tô đôi chỉ hở phía dưới, phía trên nằm sát dưới mũi trước. */
const sau = (c, kin) => { const [than, canh] = thanCanh("b", B, c), q = (p, k) => `<g data-part="${p}">${k}</g>`; return khoet(q("qt", dai(kin ? 0 : -HO, HO) + (kin ? "" : cham(-HO)) + cham(HO)), than, "t") + khoet(q("qc", dai(kin ? 0 : -HEP, HEP)), canh, "c"); };
const SAU = ["M14.3333 20.3333H20.3333V14.3333", "M9.3333 9.3333 3.6667 3.6667", "M20.3333 20.3333 14.6667 14.6667"], TRUOC = ["M14.3333 3.6667H20.3333V9.6667", "M20.3333 3.6667 3.6667 20.3333"];
const vien = (c) => SAU.map((d) => net("yen", d, c)).join("") + sau(c) + TRUOC.map((d) => net("yen", d)).join("") + veCheo("a", A);
const TO = [
  ["M20.3333 13.3333c-.552 0-1 .448-1 1v3.5853l-3.96-3.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l3.96 3.96h-3.5853c-.552 0-1 .448-1 1s.448 1 1 1h6c.552 0 1-.448 1-1v-6c0-.552-.448-1-1-1Z", "M8.6267 10.04c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147L4.3733 2.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147L8.6267 10.04Z", "M20.3333 2.6667h-6c-.552 0-1 .448-1 1s.448 1 1 1h3.5853L2.96 19.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933L19.3333 6.0813v3.5853c0 .552.448 1 1 1s1-.448 1-1V3.6667c0-.552-.448-1-1-1Z"],
  ["M20.3333 13.3333C19.7813 13.3333 19.3333 13.7813 19.3333 14.3333V17.9187L15.3733 13.9587C14.9827 13.568 14.3493 13.568 13.9587 13.9587 13.568 14.3493 13.568 14.9827 13.9587 15.3733L17.9187 19.3333H14.3333C13.7813 19.3333 13.3333 19.7813 13.3333 20.3333 13.3333 20.8853 13.7813 21.3333 14.3333 21.3333H20.3333C20.8853 21.3333 21.3333 20.8853 21.3333 20.3333V14.3333C21.3333 13.7813 20.8853 13.3333 20.3333 13.3333Z", "M10.96 12.3733C11.1547 12.568 11.4107 12.6667 11.6667 12.6667 11.9227 12.6667 12.1787 12.5693 12.3733 12.3733 12.764 11.9827 12.764 11.3493 12.3733 10.9587L4.3733 2.96C3.9827 2.5693 3.3493 2.5693 2.9587 2.96 2.568 3.3507 2.568 3.984 2.9587 4.3747L10.96 12.3733Z", "M20.3333 2.6667H14.3333C13.7813 2.6667 13.3333 3.1147 13.3333 3.6667 13.3333 4.2187 13.7813 4.6667 14.3333 4.6667H17.9187L2.96 19.6267C2.5693 20.0173 2.5693 20.6507 2.96 21.0413 3.1547 21.236 3.4107 21.3347 3.6667 21.3347 3.9227 21.3347 4.1787 21.2373 4.3733 21.0413L19.3333 6.0813V9.6667C19.3333 10.2187 19.7813 10.6667 20.3333 10.6667 20.8853 10.6667 21.3333 10.2187 21.3333 9.6667V3.6667C21.3333 3.1147 20.8853 2.6667 20.3333 2.6667Z"],
];
const DUR = 1000;
export default {
  y: "Mũi sau rút gươm lùi chui qua dưới mũi trước, nép về góc trên trái, mũi trước vọt lên nhường chỗ, rồi mũi sau cụp cánh đâm vút chui dưới mũi trước ló ra góc dưới, cả hai nhún về chỗ",
  spec: spec(DUR, {
    yen: yen(DUR),
    ...chumCheo(DUR, [
      { p: "a", H: A, moc: { mui: "66.67S -1.2, 150F 2.3, 200O 3, 433.33L 3, 633.33S -.4, 783.33S 0", duoi: "66.67S -.6, 83.33L -.6, 183.33F 1.6, 250O 2.3, 433.33L 2.3, 650S -.4, 800S 0", cup: "66.67L 0, 133.33F 6, 216.67O -3, 366.67S 0" } },
      { p: "b", H: B, moc: { mui: "83.33L 0, 266.67S -17, 316.67L -17, 416.67F 2.3, 466.67O 3, 566.67L 3, 766.67S -.4, 916.67S 0", duoi: "83.33L 0, 266.67S -2.2, 333.33L -2.2, 450F 1.6, 516.67O 2.3, 566.67L 2.3, 783.33S -.4, 933.33S 0", cup: "83.33L 0, 166.67S 18, 250S 0, 316.67L 0, 383.33S 18, 416.67L 14, 483.33O -3, 633.33S 0" } },
    ]),
  }, { tron: true }),
  ve: {
    outline: vien(2), "outline-duo": vien(1),
    fill: mang("yen", TO[0][0], 2) + mang("yen", TO[0][1], 2) + sau(2) + mang("yen", TO[0][2]) + veCheo("a", A),
    "fill-duo": mo(0.4, mang("yen", TO[1][0], 2), mang("yen", TO[1][1], 2), sau(2, true)) + mang("yen", TO[1][2]) + veCheo("a", A),
  },
};
