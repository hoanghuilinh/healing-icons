import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { DU, netNe, yenDong } from "./chats.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
// Cạnh phải của thùng: từ đáy lên rồi vòng qua góc, đầu nét luôn né lá cờ đang gạt ngang qua.
const PHAI = "M10.3333 19H20.3333C21.0693 19 21.6667 18.4027 21.6667 17.6667V11C21.6667 9.204 20.652 7.6453 19.1653 6.8653";
const CUA = "M7 6.3333C9.576 6.3333 11.6667 8.424 11.6667 11V17.6667C11.6667 18.4027 11.0693 19 10.3333 19H3.6667C2.9307 19 2.3333 18.4027 2.3333 17.6667V11C2.3333 8.424 4.424 6.3333 7 6.3333Z";
const VAI = "M10.3333 19H20.3333C21.0697 19 21.6667 18.4031 21.6667 17.6667V10.6667C21.6667 8.4575 19.8759 6.6667 17.6667 6.6667H8.7344C10.4523 7.3555 11.6666 9.0368 11.6666 11V17.6667C11.6666 18.4027 11.0693 19 10.3333 19Z";
const VAID = "M7 5.3333H17C20.1296 5.3333 22.6667 7.8704 22.6667 11V17.6667C22.6667 18.9549 21.6216 20 20.3333 20H7Z";
const KHE = "M7 11V13", COT = "M11.6667 18.6667V21.6667", CO = "M19 1H15V3H19Z", CAN = "M15 8.3333V2.6667", COF = "M19 0H15C14.448 0 14 .448 14 1V8.3333C14 8.8853 14.448 9.3333 15 9.3333C15.552 9.3333 16 8.8853 16 8.3333V4H19C19.552 4 20 3.552 20 3V1C20 .448 19.552 0 19 0Z";
const VATCO = [[15, 8.3333], [15, 1], [19, 1], [19, 3], [15, 3]];
/** co: { r, ty } lá cờ gạt quanh chốt (15, 8,33) trên thùng; hop: thùng giật quanh đầu cột; khe: dãy mốc độ há của khe thư. */
export const gatCo = (dur, { co, hop, khe }) => {
  const C = { o: "15 8.3333", ...co }, op = yenDong(dur), M = theoXien(dur, C), ne = netNe(dur, { d: PHAI, dau: [19.1653, 6.8653], M: () => (q) => q, vat: (t) => VATCO.map(M(t)), khe: 1, xa: () => 0, v: 2.4 });
  return {
    hop: { o: "11.6667 19", ...hop }, yen: { o: "11.6667 19", up: "hop", op: op.yen },
    phai: { ...khung(dur, "11.6667 19", "hop", (t) => ({ d: ne.kenh(t) })), op: op.dong },
    co: { ...C, up: "hop" }, kt: { o: "7 12", up: "hop", ty: khe.split(",").map((m) => { const [a, b] = m.trim().split(" "); return `${a} ${-b}`; }).join(", ") }, kd: { o: "7 12", up: "hop", ty: khe },
  };
};
const khe2 = (f) => f("kt") + f("kd");
const co = (c) => mang("co", CO, c) + net("co", CO, c) + net("co", CAN, c);
const phai = net("yen", PHAI) + net("phai", chia(PHAI) + DU, 1, AN);
const vien = phai + net("hop", "M7 6.3333H15") + net("hop", CUA) + net("cot", COT);
const loKhe = khe2((p) => den(p, "M6 11a1 1 0 0 1 2 0V13a1 1 0 0 1-2 0Z"));
// Cờ gạt ngang thì phần mảng nhạt phía trên cán không còn viền: miếng khoét gắn với cờ quét mất phần đó (lúc nghỉ nằm trọn dưới nét nóc).
const TREN = den("co", "M14.5 7.2V-14H-6V7.2Z");
const DUR = 960;
export default {
  y: "Cờ gạt sập xuống ngang hông thùng, khe thư há to nuốt lá thư, rồi cờ bật phắt dựng đứng lên báo có thư, giật cả thùng lắc trên đầu cột rồi yên",
  spec: spec(DUR, gatCo(DUR, {
    co: { r: "250S 86, 325L 86, 505S -3, 560L -3, 700G 3, 840G 0", ty: "2L .16, 90L .16, 235S .95, 340L .95, 460O .16, 957L .16, 958L 0", tx: "60L 0, 150S -.55, 250L -.4, 325L -.4, 390L -.55, 500O 0" },
    hop: { r: "60L 0, 240S -1.5, 280G -1.5, 435L -1.2, 550O 4, 575L 4, 690G -2, 840G 0", ty: "435L 0, 520O .3, 575L .3, 700G 0" },
    khe: "200L 0, 300O .9, 360L .9, 440G 0, 520O .6, 640G 0",
  }), { tron: true }),
  ve: {
    outline: vien + khe2((p) => net(p, KHE, 2)) + co(2),
    "outline-duo": khoet(TREN, mang("hop", VAI, 2, 'opacity=".3"'), "v") + vien + khe2((p) => net(p, KHE)) + co(1),
    fill: phai + net("hop", "M7 6.3333H14.3333") + net("cot", COT) + khoet(loKhe, mang("hop", CUA) + net("hop", CUA)) + mang("co", COF, 2),
    "fill-duo": khoet(den("hop", CUA, 'stroke="#000" stroke-width="1.6"'), mang("hop", VAID, 2, 'opacity=".4"'), "v") + net("cot", COT) + khoet(loKhe, mang("hop", CUA) + net("hop", CUA)) + mang("co", COF),
  },
};
