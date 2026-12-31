import { spec, net, den } from "./_dung.mjs";
import { KEP, nay, nen, bangTo, bangDuo } from "./clipboard-user.mjs";
const PHAI = "M19.6667 7.6999V6.3333C19.6667 4.86 18.4733 3.6667 17 3.6667H15.6667", TRAI = "M8.3333 3.6667H7C5.5267 3.6667 4.3333 4.86 4.3333 6.3333V19C4.3333 20.4733 5.5267 21.6667 7 21.6667H11.3067";
const M1 = "M15 15V14.3333A2.6667 2.6667 0 0 1 17.6667 11.6667H19A2.6667 2.6667 0 0 1 21.6667 14.3333V15", M2 = "M15 19V19.6667A2.6667 2.6667 0 0 0 17.6667 22.3333H19A2.6667 2.6667 0 0 0 21.6667 19.6667V19", G1 = "M18.3333 15.3333V17.3333", G2 = "M18.3333 16.6667V18.6667";
// Khoảng hở 1,5 quanh dấu: mỗi nửa đi theo mắt xích của nó, nên giãn ra bao nhiêu bảng nhường bấy nhiêu.
const HO = den("m1", "M12 18.6667V14.3333A5.6667 5.6667 0 0 1 17.6667 8.6667H19A5.6667 5.6667 0 0 1 24.6667 14.3333V18.6667z") + den("m2", "M12 16V19.6667A5.6667 5.6667 0 0 0 17.6667 25.3333H19A5.6667 5.6667 0 0 0 24.6667 19.6667V16z");
// Thanh giữa là hai nét gối lên nhau, tách về hai đầu khi dây căng: thanh dài ra mà nét vẫn đủ dày.
const xich = (c) => net("m1", M1, c) + net("m2", M2, c) + net("t1", G1, c) + net("t2", G2, c), vien = net("bang", TRAI) + net("bang", PHAI);
export default {
  y: "Hai mắt xích dồn vào nhau cho chùng rồi giật căng ra hai đầu, mắt trên giật tấm bảng nghiêng đi và kẹp nảy lên",
  spec: spec(860, {
    ...nay(335, -4, { tx: -.4667, ty: .4, k: -.7333 }),
    xich: { o: "18.3333 17", r: "160O 8, 345F -11, 470L -10, 640G 2, 770G 0", tx: "160O 0, 345F -.6, 470L -.6, 640G 0", ty: "160G -.1333, 345F -.4, 470L -.4, 640G 0" },
    m1: { o: "18.3333 13.3333", up: "xich", ty: "160O .6667, 345F -.8267, 470L -.7733, 640G .2, 770G 0" },
    m2: { o: "18.3333 20.6667", up: "xich", ty: "160O -.5333, 345F .4667, 470L .4267, 640G -.1333, 770G 0" },
    t1: { o: "18.3333 17", up: "xich", ty: "160O .1333, 345F -.6667, 470L -.6267, 640G .1333, 770G 0" },
    t2: { o: "18.3333 17", up: "xich", ty: "160O -.1333, 345F .4, 470L .3733, 640G 0" },
  }, { tron: true }),
  ve: {
    outline: vien + net("kep", KEP) + xich(2),
    "outline-duo": nen(HO) + vien + net("kep", KEP) + xich(1),
    fill: bangTo(HO) + xich(2),
    "fill-duo": bangDuo(HO) + xich(1),
  },
};
