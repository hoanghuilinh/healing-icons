import { spec, net, den } from "./_dung.mjs";
import { KEP, nay, nen, bangTo, bangDuo } from "./clipboard-user.mjs";
const PHAI = "M14.75 5.7749V4.75C14.75 3.645 13.855 2.75 12.75 2.75H11.75", TRAI = "M6.25 2.75H5.25C4.145 2.75 3.25 3.645 3.25 4.75V14.25C3.25 15.355 4.145 16.25 5.25 16.25H8.48";
const M1 = "M11.25 11.25V10.75A2 2 0 0 1 13.25 8.75H14.25A2 2 0 0 1 16.25 10.75V11.25", M2 = "M11.25 14.25V14.75A2 2 0 0 0 13.25 16.75H14.25A2 2 0 0 0 16.25 14.75V14.25", G1 = "M13.75 11.5V13", G2 = "M13.75 12.5V14";
// Khoảng hở 1,5 quanh dấu: mỗi nửa đi theo mắt xích của nó, nên giãn ra bao nhiêu bảng nhường bấy nhiêu.
const HO = den("m1", "M9 14V10.75A4.25 4.25 0 0 1 13.25 6.5H14.25A4.25 4.25 0 0 1 18.5 10.75V14z") + den("m2", "M9 12V14.75A4.25 4.25 0 0 0 13.25 19H14.25A4.25 4.25 0 0 0 18.5 14.75V12z");
// Thanh giữa là hai nét gối lên nhau, tách về hai đầu khi dây căng: thanh dài ra mà nét vẫn đủ dày.
const xich = (c) => net("m1", M1, c) + net("m2", M2, c) + net("t1", G1, c) + net("t2", G2, c), vien = net("bang", TRAI) + net("bang", PHAI);
export default {
  y: "Hai mắt xích dồn vào nhau cho chùng rồi giật căng ra hai đầu, mắt trên giật tấm bảng nghiêng đi và kẹp nảy lên",
  spec: spec(860, {
    ...nay(335, -4, { tx: -.35, ty: .3, k: -.55 }),
    xich: { o: "13.75 12.75", r: "160O 8, 345F -11, 470L -10, 640G 2, 770G 0", tx: "160O 0, 345F -.45, 470L -.45, 640G 0", ty: "160G -.1, 345F -.3, 470L -.3, 640G 0" },
    m1: { o: "13.75 10", up: "xich", ty: "160O .5, 345F -.62, 470L -.58, 640G .15, 770G 0" },
    m2: { o: "13.75 15.5", up: "xich", ty: "160O -.4, 345F .35, 470L .32, 640G -.1, 770G 0" },
    t1: { o: "13.75 12.75", up: "xich", ty: "160O .1, 345F -.5, 470L -.47, 640G .1, 770G 0" },
    t2: { o: "13.75 12.75", up: "xich", ty: "160O -.1, 345F .3, 470L .28, 640G 0" },
  }, { tron: true }),
  ve: {
    outline: vien + net("kep", KEP) + xich(2),
    "outline-duo": nen(HO) + vien + net("kep", KEP) + xich(1),
    fill: bangTo(HO) + xich(2),
    "fill-duo": bangDuo(HO) + xich(1),
  },
};
