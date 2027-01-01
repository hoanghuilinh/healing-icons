import { spec, net, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { hopMieng, vienHop, nhe } from "./download-2.mjs";
// Khay là phần dưới của chiếc hộp hở miệng (bỏ môi và góc trên), treo ở hai đầu và đu quanh một điểm phía trên.
const H = { x1: 3.6667, x2: 20.3333, y1: 13, y2: 20.3333, mep: 0, khuc: 5, vach: 1 }, T = { chop: [12, 13.6667], canh: [[7.3333, 9], [16.6667, 9]], duoi: [12, 3.6667] };
const CO = /^(hy|h[tp]|[vw][tp]0?|d\d)$/;
/** vong: đáy võng; nhay: khay dời dọc; du: cả khay lẫn mũi tên đu quanh điểm treo (độ); ten: mốc mũi tên trong khay. */
export const HOP = H, vong = (dur, { vong, nhay, du }, ten, h = H) => spec(dur, { root: { o: "12 1", r: du }, ...nhe({ ...Object.fromEntries(Object.entries(hopMieng(dur, h, { vong, nhay })).filter(([k]) => CO.test(k))), ...noi(tenKeo(dur, T, ten)) }) }, { tron: true });
// Thân tên thẳng đứng mà nghiêng vài độ thì Chromium cắt mép thành răng cưa: nối thêm khúc ngang ở phần không vẽ để nới khung bao.
const DAI = 24, NO = 8, noi = (B) => ({ ...B, can: { ...B.can, d: B.can.d.split(", ").map((m) => { const [t, v] = m.split(" "); return `${t} ${((1 - (DAI * (1 - 1.01 * v)) / (DAI + NO)) / 1.01).toFixed(4)}`; }).join(", ") } });
const veNoi = (c) => veTen(T, c).replace(/(data-part="can"[^>]* d="[^"]+)"/, '$1h2h-4h2"');
const khay = (c, h) => vienHop(h, (p, d, a) => (!CO.test(p) ? "" : net(p, p === "hy" ? "M20.3333 15.6667V17.6667C20.3333 19.14 19.14 20.3333 17.6667 20.3333H6.3333C4.86 20.3333 3.6667 19.14 3.6667 17.6667V15.6667" : d, c, a)));
export const veKhay = (h) => ({ outline: khay(1, h) + veNoi(2), "outline-duo": khay(1, h) + veNoi(1), fill: khay(1, h) + veNoi(2), "fill-duo": mo(0.4, khay(2, h)) + veNoi(1) });
export default {
  y: "Mũi tên rướn lên rồi thả mình rơi tõm vào khay, đáy khay võng trĩu xuống như chiếc võng, cả hai đung đưa sang phải rồi sang trái, mũi tên nghiêng trễ theo, nhịp đu nhỏ dần và đáy khay căng lại nâng mũi tên lên",
  spec: vong(1000, { vong: "322L 0, 415O 2.2, 620L 1.7, 860S 0", du: "322L 0, 470S -8, 635S 7, 790S -2.5, 920S 0" }, {
    mui: "170S -1.9, 205L -1.9, 330F 4.2, 415O 5, 600L 4.4, 860S 0", duoi: "170S -1.2, 210L -1.2, 340F 3.6, 425O 4.6, 600L 4.2, 870S 0", nghieng: "330L 0, 440S 5, 560S -6, 720S 5, 850S -1.5, 950S 0", cup: "205L 0, 300S 7, 410O -3, 600L -3, 760S 0",
  }),
  ve: veKhay(H),
};
