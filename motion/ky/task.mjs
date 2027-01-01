import { spec, net, mang, khoet, track } from "./_dung.mjs";
import { netDen, tai } from "./file.mjs";
import { veNhac } from "./chat-task.mjs";
import { cach, yenDong } from "./chats.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
import { doanMuc, veDoan } from "./pen-writing.mjs";
import { doiCho } from "./pen-writing-7.mjs";
const MAY = "M19.4883 18.1244C20.8026 17.2237 21.6667 15.7136 21.6667 14C21.6667 11.6852 20.0867 9.7572 17.952 9.1881C17.704 6.1025 15.1493 3.6666 12 3.6666C8.6867 3.6666 6 6.3534 6 9.6666C6 10.1334 6.0653 10.5813 6.1653 11.0171C4.036 11.1066 2.3333 12.8491 2.3333 14.9999C2.3333 17.1164 3.9818 18.8306 6.0622 18.9726", GO = "M12.94 10.6667C13.856 9.644 15.1853 9 16.6667 9C17.1107 9 17.5427 9.0787 17.952 9.188";
const NEN = "M17.952 9.188C17.704 6.1027 15.1493 3.6667 12 3.6667C8.6867 3.6667 6 6.3533 6 9.6667C6 10.1333 6.0653 10.5813 6.1653 11.0173C4.036 11.1067 2.3333 12.8493 2.3333 15C2.3333 17.2093 4.124 19 6.3333 19H16.6667C19.428 19 21.6667 16.7613 21.6667 14C21.6667 11.6853 20.0867 9.7573 17.952 9.188Z";
const KHOI = "M18.876 8.4347C16.844 7.632 14.2777 8 12.1667 9.8611C12.5 8.1667 15.2157 6.0077 18.0307 6.144C16.8133 4.0627 14.5627 2.6667 12.0387 2.6667C8.192 2.6667 5.064 5.8067 5.064 9.6667C5.064 9.8333 5.0707 10 5.0853 10.1693C2.892 10.7267 1.2867 12.748 1.336 15.112C1.364 16.4453 1.908 17.6867 2.8667 18.6107C3.8 19.5093 5.0173 20 6.2867 20H16.688C19.9853 20 22.6667 17.3093 22.6667 13.9987C22.6627 11.52 21.1587 9.3373 18.876 8.4347Z";
const DX = 1.3333, DY = 6, YG = 21.6667, NHAC = "M9 21.6667L12 18.6667L9 15.6667", GACH = "M14.3333 21.6667H17.6667";
// Dấu nhắc ở đây nhỏ hơn của chat-task một chút nên thay đường vẽ. Gạch dưới lúc động là một nét liền (dong), dài ngắn theo d nên mép luôn đều.
const nhac = (c) => doiCho(veNhac(c), DX, DY).replace(/(data-part="nhac"[^>]* d=")[^"]*/, `$1${NHAC}`).replace(/<path[^>]*data-part="gach[23]"[^>]*\/>/g, "") + veDoan("dong", YG, c);
// Khoảng hở trong mây là chính dấu nhắc và gạch dưới tô dày: đi theo từng bộ phận nên lúc nào cũng hở đều.
const HO = netDen("nhac", NHAC, 6) + netDen("gach", GACH, 6) + veDoan("dong", YG, 1).replace('stroke="currentColor"', 'stroke="#000"').replace('stroke-width="2"', 'stroke-width="6"');
/** Mây nghiêng đổ dốc, dấu nhắc trượt theo và ủi gạch dưới đi. may, nhac: dãy mốc của từng phần; gach: gạch tự trôi tới đâu (dấu nhắc ủi tới thì gạch luôn bị đẩy trước nó khe đơn vị); gachY: gạch nhấc lên. */
export const doDoc = (dur, { may, nhac, gach, gachY, khe = 1.05 }) => {
  const N0 = { o: "10.5 18.6667", ...nhac }, M = theoXien(dur, N0), G = track("tx", gach, dur), op = yenDong(dur), H = gachY ? track("ty", gachY, dur) : null;
  const trai = (t) => { const P = [[9, 15.6667], [12, 18.6667], [9, 21.6667]].map(M(t)), y = YG + (H ? tai(H, t) : 0); let g = tai(G, t); while (cach([14.3333 + g, y], P) < 2 + khe && g < 9) g += 0.02; return g; };
  return { may, nhac: N0, gach: { o: "16 21.6667", op: op.yen }, dong: { ...doanMuc(dur, YG, (t) => 14.3333 + trai(t), (t) => 17.6667 + trai(t), op.dong), ...(H ? { ty: gachY } : {}) } };
};
const DUR = 940;
export default {
  y: "Mây ngả nhẹ về sau rồi chổng đuôi nghiêng đổ dốc, dấu nhắc trượt chéo xuống ủi gạch dưới văng sang phải, mây đung đưa ngả lại kéo cả hai về chỗ",
  spec: spec(DUR, doDoc(DUR, {
    may: { o: "19 19", r: "170S -3, 200L -3, 400G 11, 445L 11, 660S -3, 820S .8, 920G 0", tx: "170S .1, 400G -1, 445L -1, 660S .1, 820G 0", ty: "170S 0, 400G .3, 445L .3, 660S 0" },
    nhac: { tx: "170S .15, 200L .15, 400G 3.35, 450L 3.35, 680S .1, 840G 0", ty: "170S -2.2, 200L -2.2, 385G 0", r: "170S -6, 200L -6, 400G 8, 450L 8, 680S -2, 840G 0" },
    gach: "330L 0, 450O 3.9, 480L 3.9, 720S -.3, 860G 0",
  }), { tron: true }),
  ve: {
    outline: net("may", GO) + net("may", MAY) + nhac(2),
    "outline-duo": khoet(HO, mang("may", NEN, 2, 'opacity=".3"')) + net("may", GO) + net("may", MAY) + nhac(1),
    fill: khoet(HO, mang("may", KHOI)) + nhac(2),
    "fill-duo": khoet(HO, mang("may", KHOI, 2, 'opacity=".4"')) + nhac(1),
  },
};
