import { spec, track, net, den, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { doi } from "./chat-bubble-forward.mjs";
import { DU, daiDu, yenDong } from "./chats.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
import { thanNe, veThanNe } from "./message.mjs";
// Cán lúc động là một nét dài gắn vào mũi, vẽ bao nhiêu dài bấy nhiêu: đầu rụt vào thì cán ngắn lại chứ không đâm sang đuôi bong bóng, đầu phóng ra thì cán tới sau.
const DAU = "M19 14.3333L22.3333 17.6667L19 21", CANY = "M22.3333 17.6667H15.6667", CAN = `M22.3333 17.6667H8${DU}`, LC = 14.3333 + daiDu([8, 17.6667]), O = "19 17.6667";
const ten = (f) => f("ten", DAU, "") + f("cany", CANY, "") + f("can", CAN, AN);
const lo = (w) => (p, d, a = "") => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}" ${a}/>`;
// Lỗ: một đi theo mũi tên, một nằm dưới cạnh phải đi theo thân (hẹp hơn chút để hình nghỉ không đổi), nhờ vậy góc thân không mọc gai mà giữ đúng miệng khuyết của hình gốc.
// Mũi tên rụt vào thì thêm `ranh` (quãng ngạnh trên vừa quét qua) và `lap` (khoảng giữa đuôi cán với ngạnh dưới, lúc nghỉ nép trọn trong lỗ mũi tên) để miệng lõm vào liền một đường, không còn mẩu nhọn giữa các lỗ.
const RANH = `M19 14.3333H31${DU}`, LR = 12 + daiDu([31, 14.3333]);
const HO = ten(lo(6)) + lo(6)("ranh", RANH, AN) + lo(6)("lap", "M19 21V16") + lo(5.8)("goc", "M20.5 15.8333L24 19.3333") + den("goc", "M19 14.4H28V28H19Z");
const KHUC = [[15.6667, 17.6667], [22.3333, 17.6667], [19, 14.3333], [22.3333, 17.6667], [19, 21]];
/** ten: chuyển động của đầu mũi tên; cuoi: đuôi cán dời ngang mấy đơn vị (cán dài ngắn theo hiệu hai đầu); than: bong bóng quanh chóp đuôi. lanh: đầu mũi tên ra xa 1 đơn vị thì góc thân lành lại mấy đơn vị; hep: hai nét viền mọc thêm tối đa mấy đơn vị. */
export const luon = (dur, { ten: t0, cuoi, than, hep = [2.6, 9], lanh = 0 }) => {
  const T = { o: O, ...t0 }, M = theoXien(dur, T), X = track("tx", T.tx, dur), E = track("tx", cuoi, dur), dai = (t) => tai(X, t) - tai(E, t), op = yenDong(dur);
  return {
    ten: T, cany: { o: O, up: "ten", op: op.yen }, can: { ...khung(dur, O, "ten", (t) => ({ d: (1 - (6.6667 + dai(t)) / LC) / 1.01 })), op: op.dong },
    ranh: { ...khung(dur, O, "ten", (t) => ({ d: (1 - Math.max(0.001, -1.9 * tai(X, t)) / LR) / 1.01 })), op: op.dong }, lap: khung(dur, O, "ten", (t) => ({ tx: Math.max(0, 1.5 + 0.6 * Math.min(0, tai(X, t))) })),
    goc: { o: "20 14", up: "than", tx: doi(T.tx, (v) => Math.max(0, v) * lanh) },
    ...thanNe(dur, { than: { o: "7.6667 21.6667", ...than }, vat: (t) => KHUC.map(([x, y], i) => [i ? x : x - dai(t), y]).map(M(t)), tren: [21.6667, 11.3731], duoi: [11.7372, 18.4105], hep }),
  };
};
const DUR = 860;
// Mũi chạm gần mép 24 nên lúc động giữ lùi .16.
export default {
  y: "Mũi tên rụt đầu thẳng vào trong bong bóng như rùa rụt cổ, đẩy bong bóng lùi lại, khựng một nhịp rồi phóng thẳng ra khỏi góc, đuôi tới sau, bong bóng bị kéo chúi theo rồi bật về",
  spec: spec(DUR, luon(DUR, {
    ten: { tx: "30L 0, 235S -5, 300L -5, 385F -.16, 480L -.16, 600G -.9, 740G -.16, 856L -.16, 859L 0", r: "385L 0, 450O -4, 600G 2, 740G 0" },
    cuoi: "30L 0, 235S -1.1, 340L -1.1, 460O -.16, 505L -.16, 630G -.9, 760G -.16, 856L -.16, 859L 0",
    than: { r: "50L 0, 250S -3, 310L -3, 455O 4, 500L 4, 640G -2, 790G 0", tx: "50L 0, 250S .3, 310L .3, 455O -.3, 500L -.3, 640G 0" },
  }), { tron: true }),
  ve: veThanNe({
    khungNet: "M21.6667 11.3731V5.6667C21.6667 4.1947 20.4733 3 19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L11.7372 18.4105",
    nen: "M5 3H19C20.4733 3 21.6667 4.1947 21.6667 5.6667L21.5788 11.5993C21.5736 11.944 21.3089 12.3874 21.0583 12.1507C19.8825 11.0408 18.0295 11.0612 16.8787 12.212C16.208 12.8827 15.9212 13.792 16.0184 14.6667H15.6667C14.0099 14.6667 12.6667 16.0099 12.6667 17.6667C12.6667 17.7716 12.7135 18.2344 12.7135 18.2344L7.6667 21.6667V17.6667H5C3.5267 17.6667 2.3333 16.472 2.3333 15V5.6667C2.3333 4.1947 3.5267 3 5 3Z",
    ho: HO, phu: (c) => ten((p, d, a) => net(p, d, c, a)),
  }),
};
