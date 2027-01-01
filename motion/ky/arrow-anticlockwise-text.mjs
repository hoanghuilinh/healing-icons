import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { chia } from "./link-2-slash.mjs";
import { yenDong } from "./chats.mjs";
import { DIA } from "./arrow-rotate-anticlockwise-check.mjs";
// Cung vẽ từ đuôi tới đầu tên (d âm là rút đuôi); gai của đầu tên vẽ từ mũi ra (d dương là ngắn lại).
const CUNG = "M2.3371 12.2689C2.4795 17.4782 6.7514 21.6667 12 21.6667C17.3387 21.6667 21.6667 17.3333 21.6667 12S17.3387 2.3333 12 2.3333C7.9587 2.3333 4.4973 4.8133 3.0533 8.3333", GAI = "M3.0533 8.3333L2.3333 4.3333";
const CUNGC = CUNG.replace("21.6667 12S17.3387", "21.6667 12C21.6667 6.6667 17.3387");
const TO = "m12 1.3333c-3.3724 0-6.4596 1.5632-8.4453 4.1419l-.2369-1.3191c-.0976-.5436-.6145-.9029-1.1615-.8073-.5443.0983-.9049.6179-.8073 1.1615l.72 4c.0795.4375.4375.7701.8789.8171.4361.0449.862-.2037 1.0312-.6145 1.3399-3.2683 4.4883-5.3796 8.0208-5.3796 4.7787 0 8.6667 3.888 8.6667 8.6667s-3.888 8.6667-8.6667 8.6667c-4.7292 0-8.5339-3.7005-8.6628-8.4251-.0156-.5521-.4623-1.0149-1.0273-.972-.5521.0149-.9869.4747-.9727 1.0267.1588 5.8151 4.8424 10.3704 10.6628 10.3704 5.8815 0 10.6667-4.7852 10.6667-10.6667S17.8815 1.3333 12 1.3333Z";
/** Ba dòng chữ: [tên, y, dài]. Khúc dọc ở cuối dòng không bao giờ vẽ tới, chỉ để nới khung bao. */
const DONG = [["d1", 8.3333, 8.6667], ["d2", 12, 8.6667], ["d3", 15.6667, 5.3333]], DU = 2.5, VE = 4;
const nhan = (moc, f) => moc.replace(/([\d.]+[A-Z]) (-?[\d.]+)/g, (_, t, v) => `${t} ${f(+v).toFixed(4)}`);
/** r, s: cả vòng xoay, co; duoi: phần đuôi cung rút đi; gai: phần gai ngắn lại; dong: độ dài từng dòng, tính theo phần của dòng gốc (1 là đủ). */
export const hoanTac = (dur, { r, s, duoi, gai, dong, root }) => {
  const op = yenDong(dur), o = "12 12", v = { o, r, ...(s ? { s } : {}) };
  return spec(dur, {
    ...(root ? { root } : {}), yen: { o, op: op.yen }, nen: { o, ...(s ? { s } : {}) }, cung: { ...v, d: nhan(duoi, (x) => -x), op: op.dong }, gai: { ...v, d: gai, op: op.dong },
    ...Object.fromEntries(DONG.map(([n, , l], i) => [n, { o, d: nhan(`0L 1, ${dong[i]}`, (x) => (1 - (x * l) / (l + DU + VE)) / 1.01), op: op.dong }])),
  }, { tron: true });
};
const chu = (c, yen) => yen + DONG.map(([n, y, l]) => net(n, `M7.6667 ${y}h${+(l + DU).toFixed(4)}v1.5v-2.5`, c, AN)).join(""), chuYen = (c) => net("yen", DONG.map(([, y, l]) => `M7.6667 ${y}h${l}`).join(""), c);
const vong = (c, yen) => yen + net("cung", chia(CUNGC), c, AN) + net("gai", GAI, c, AN), vongYen = net("yen", CUNG) + net("yen", GAI);
export default {
  y: "Mũi tên vòng nhích lùi lấy đà rồi chạy trọn một vòng ngược chiều kim đồng hồ, quét qua đáy thì dòng cuối bị xoá ngược, qua bên phải thì dòng giữa, qua đỉnh thì dòng đầu, về tới chỗ thì ba dòng viết lại lần lượt",
  spec: hoanTac(1000, {
    r: "140S 16, 160L 16, 652S -367, 800G -360", s: "140S .935, 630L .935, 820G 1", duoi: "140S .06, 160L .06, 300S .11, 450L .11, 690S 0", gai: "140S .28, 600L .28, 790G 0",
    dong: ["385L 1, 515S .14, 590L .14, 755O 1.06, 870G 1", "320L 1, 455S .14, 635L .14, 800O 1.06, 905G 1", "255L 1, 380S .22, 680L .22, 840O 1.1, 940G 1"],
  }),
  ve: {
    outline: chu(2, chuYen(2)) + vong(1, vongYen),
    "outline-duo": mang("nen", DIA, 2, 'opacity=".3"') + chu(1, chuYen(1)) + vong(1, vongYen),
    fill: chu(2, chuYen(2)) + vong(1, mang("yen", TO)),
    "fill-duo": chu(1, chuYen(1)) + mo(0.4, vong(2, mang("yen", TO, 2))),
  },
};
