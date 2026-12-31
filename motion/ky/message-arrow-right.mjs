import { spec, net, den } from "./_dung.mjs";
import { doi } from "./chat-bubble-forward.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
import { thanNe, veThanNe } from "./message.mjs";
const TEN = "M19 14.3333L22.3333 17.6667L19 21M22.3333 17.6667H15.6667", O = "19 17.6667";
// Hai lỗ: một đi theo mũi tên, một nằm dưới cạnh phải đi theo thân (hẹp hơn chút để hình nghỉ không đổi). Nhờ vậy lúc mũi tên rúc vào hay luồn ra, góc thân không mọc gai mà giữ đúng miệng khuyết của hình gốc.
const HO = [["ten", 6, TEN], ["goc", 5.8, "M20.5 15.8333L24 19.3333"]].map(([p, w, d]) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join("") + den("goc", "M19 14.4H28V28H19Z");
const KHUC = [[15.6667, 17.6667], [22.3333, 17.6667], [19, 14.3333], [22.3333, 17.6667], [19, 21]];
/** ten: chuyển động của mũi tên quanh tâm nó; than: của bong bóng quanh chóp đuôi. lanh: mũi tên ra xa 1 đơn vị thì góc thân lành lại mấy đơn vị; hep: hai nét viền mọc thêm tối đa mấy đơn vị. */
export const luon = (dur, { ten, than, hep = [2.6, 9], lanh = 0 }) => {
  const M = theoXien(dur, { o: O, ...ten });
  return { ten: { o: O, ...ten }, goc: { o: "20 14", up: "than", tx: doi(ten.tx, (v) => Math.max(0, v) * lanh) }, ...thanNe(dur, { than: { o: "7.6667 21.6667", ...than }, vat: (t) => KHUC.map(M(t)), tren: [21.6667, 11.3731], duoi: [11.7372, 18.4105], hep }) };
};
const DUR = 900;
// Mũi tên lách như con rắn: rúc chúi đầu vào gầm góc, trườn ra thì ngóc đầu, tới nơi quẫy trả một cái. Mũi chạm gần mép 24 nên lúc động giữ lùi .16.
export default {
  y: "Mũi tên rúc chúi đầu vào gầm góc bong bóng, rồi uốn mình luồn ra ngoài như con rắn, ngóc đầu rồi quẫy trả, bong bóng đang bị tì liền bật ngược ra sau quanh chóp đuôi rồi đung đưa về",
  spec: spec(DUR, luon(DUR, {
    ten: { tx: "190S -2.7, 235L -2.7, 420O -.16, 520L -.16, 700G -.3, 896L -.16, 899L 0", ty: "190S .9, 235L .9, 330G 1, 450O -.6, 520L -.6, 680G .2, 800G 0", r: "190S 32, 235L 32, 420G -24, 480L -24, 640G 9, 800G 0" },
    than: { r: "60L 0, 200S 2.5, 260L 2.5, 430O -7.5, 490L -7.5, 670G 2, 820G 0", tx: "60L 0, 200S 0, 260L 0, 430O 1.15, 490L 1.15, 670G 0" },
  }), { tron: true }),
  ve: veThanNe({
    khungNet: "M21.6667 11.3731V5.6667C21.6667 4.1947 20.4733 3 19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L11.7372 18.4105",
    nen: "M5 3H19C20.4733 3 21.6667 4.1947 21.6667 5.6667L21.5788 11.5993C21.5736 11.944 21.3089 12.3874 21.0583 12.1507C19.8825 11.0408 18.0295 11.0612 16.8787 12.212C16.208 12.8827 15.9212 13.792 16.0184 14.6667H15.6667C14.0099 14.6667 12.6667 16.0099 12.6667 17.6667C12.6667 17.7716 12.7135 18.2344 12.7135 18.2344L7.6667 21.6667V17.6667H5C3.5267 17.6667 2.3333 16.472 2.3333 15V5.6667C2.3333 4.1947 3.5267 3 5 3Z",
    ho: HO, phu: (c) => net("ten", TEN, c),
  }),
};
