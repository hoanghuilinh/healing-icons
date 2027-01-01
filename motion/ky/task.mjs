import { spec, net, mang, khoet, track } from "./_dung.mjs";
import { netDen, tai } from "./file.mjs";
import { veNhac } from "./chat-task.mjs";
import { yenDong } from "./chats.mjs";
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
/** Dấu nhắc rơi như cái nêm, gạch dưới luồn vào dưới nó rồi bị nêm bật ra. nhac: tx, ty của dấu; luon: gạch thò sang trái mấy đơn vị [bắt đầu, xong, xa]; bat: gạch văng sang phải sau khi bị nêm [đỉnh, xa, về, trớn, xong]; khe: nêm tới gạch. */
export const nemGach = (dur, { nhac: [x, y], luon: [l0, l1, xa], cham, bat: [b0, bx, b1, bt, b2], khe = 0.95, may }) => {
  const V = track("ty", y, dur), H = track("tx", x, dur), G = track("tx", `${l0}L 0, ${l1}S ${-xa}, ${cham}L ${-xa}, ${b0}O ${bx}, ${b1}G ${bt}, ${b2}G 0`, dur), P = track("tx", `${cham}L 0, ${b0}O ${bx}, ${b1}G ${bt}, ${b2}G 0`, dur);
  const cachNem = (g, t) => { const px = 14.3333 + g - tai(H, t), py = 21.6667 - tai(V, t); const k = Math.min(1, Math.max(0, ((px - 12) * -1 + (py - 18.6667)) / 6)); return Math.hypot(px - 12 + 3 * k, py - 18.6667 - 3 * k); };
  const trai = (t) => { let g = tai(G, t); while (cachNem(g, t) < 2 + khe && g < 3) g += 0.02; return g; }, op = yenDong(dur);
  return { may, nhac: { o: "9.3333 18.6667", tx: x, ty: y }, gach: { o: "16 21.6667", op: op.yen }, dong: doanMuc(dur, YG, (t) => 14.3333 + trai(t), (t) => 17.6667 + Math.max(tai(P, t), trai(t) - 3.2), op.dong) };
};
const DUR = 900;
export default {
  y: "Mây lún xuống hút dấu nhắc vào bụng, gạch dưới luồn sang nằm đợi bên dưới, rồi mây nhả cho dấu nhắc rơi phập xuống như cái nêm, gạch dưới bị bật văng sang phải, mây nhẹ bớt nên nảy lên",
  spec: spec(DUR, nemGach(DUR, {
    nhac: ["1L 0", "185S -3, 235L -3, 360F .1, 430O 0"], luon: [25, 195, 4.9], cham: 335, bat: [455, 3.1, 660, -0.35, 820],
    may: { o: "12 19", sy: "185S .93, 235L .93, 300F 1, 470O 1.03, 660G .985, 820G 1", sx: "185S 1.03, 235L 1.03, 300F 1, 470O .985, 660G 1.008, 820G 1", ty: "235L 0, 330F .3, 490O -1.3, 680G .15, 830G 0" },
  }), { tron: true }),
  ve: {
    outline: net("may", GO) + net("may", MAY) + nhac(2),
    "outline-duo": khoet(HO, mang("may", NEN, 2, 'opacity=".3"')) + net("may", GO) + net("may", MAY) + nhac(1),
    fill: khoet(HO, mang("may", KHOI)) + nhac(2),
    "fill-duo": khoet(HO, mang("may", KHOI, 2, 'opacity=".4"')) + nhac(1),
  },
};
