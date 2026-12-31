import { spec } from "./_td.mjs";
import goc, { vietNet, NET_GON, rutPhai } from "../ky/pin-pen.mjs";
const DUR = 1000;
const B = vietNet({ ...NET_GON, T0: 235, T1: 545, dau: [[130, "O", 3.6, -4.6, 16], [165, "L", 3.6, -4.6, 16]], dat: "F", thu: [555, 635], ve: [[630, "L", 4.72, -1.4, -27], [735, "O", 8, -4.6, -14], [755, "L", 8, -4.6, -14], [890, "G", -0.3, 0.15, 2.5], [980, "G", 0, 0, 0]] });
export default {
  y: "Bút vung lên cao rồi hạ phắt xuống ký một nét gợn cạnh chân ghim, cây ghim ngả rạp ra nhường chỗ, gật gù theo từng gợn bút, bút phẩy bay lên rồi lượn về, ghim bật thẳng dậy và đứng yên",
  spec: spec(DUR, {
    than: { o: "11 22.6667", r: "235L 0, 345O -9, 400S -7, 515S -15, 635L -14, 810G 3, 910G -.8, 990G 0" },
    vong: { o: "11 10.3333", up: "than", tx: "235L 0, 365O -1.4, 435S .3, 560S -1.6, 650L -1.2, 830G .8, 940G 0" },
    ...rutPhai([[235, "L", 0], [430, "G", 1.6], [780, "L", 1.6], [900, "G", 0]], 12.56),
    but: B.but, muc: B.muc,
  }, { tron: true }),
  ve: goc.ve,
};
