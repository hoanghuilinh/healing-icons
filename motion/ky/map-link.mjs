import { spec, net, den } from "./_dung.mjs";
import { giay, veBanDo } from "./map-check.mjs";
const M1 = "M16 22H15.3333C14.0447 22 13 20.9553 13 19.6667V18.3333C13 17.0447 14.0447 16 15.3333 16H16", M2 = "M20 22H20.6667C21.9553 22 23 20.9553 23 19.6667V18.3333C23 17.0447 21.9553 16 20.6667 16H20";
// Thanh giữa là hai nét gối lên nhau, tách về hai đầu khi dây căng: thanh dài ra mà nét vẫn đủ dày.
const G1 = "M16.3333 19H18.5333", G2 = "M17.4667 19H19.6667", xich = (c) => net("m1", M1, c) + net("m2", M2, c) + net("t1", G1, c) + net("t2", G2, c);
// Khoảng hở 1,5 đi theo từng mắt xích.
const HO = den("m1", "M18.6667 13.5H15.3333C12.66 13.5 10.5 15.66 10.5 18.3333V26H18.6667z") + den("m2", "M17.3333 13.5H20.6667C23.34 13.5 25.5 15.66 25.5 18.3333V19.6667C25.5 22.34 23.34 24.5 20.6667 24.5H17.3333z");
const DUR = 880, T = 335;
// Mắt ngoài sát mép 24: lúc động giữ lùi vào 0,16.
export default {
  y: "Hai mắt xích dồn vào nhau trong lòng bản đồ cho chùng, rồi giật căng ra ngoài, kéo mép phải tờ giấy lao theo làm các nếp gấp duỗi phẳng, xong nếp gấp bật về",
  spec: spec(DUR, {
    ...giay(DUR, { cham: T - 10, gap: -0.13, sau: -0.6, sup: 1.1, tre: 20, phai: 12.1012, day: 9.0415, nhip: [[105, "O", 1], [150, "L", 1], [330, "G", -0.2], [460, "G", 0]] }),
    xich: { o: "18 19", r: `170O 12, 200L 12, ${T}F -9, 465L -8, 640G 2, 790G 0`, tx: `2L -.16, 170O -1.7, 200L -1.7, ${T}F -.24, 465L -.24, 640G -.16, 877L -.16, 879L 0`, ty: `170O -1.2, 200L -1.2, ${T}F .2, 465L .2, 640G -.1, 790G 0` },
    m1: { o: "14.6667 19", up: "xich", tx: `170O .75, 200L .75, ${T}F -.5, 465L -.48, 640G .16, 790G 0` },
    m2: { o: "21.3333 19", up: "xich", tx: `170O -.75, 200L -.75, ${T}F 0, 465L 0, 640G -.16, 790G 0` },
    t1: { o: "17.3333 19", up: "xich", tx: `170O .1333, 200L .1333, ${T}F -.4, 465L -.38, 640G .1333, 790G 0` },
    t2: { o: "18.6667 19", up: "xich", tx: `170O -.1333, 200L -.1333, ${T}F 0, 640G 0` },
  }, { tron: true }),
  ve: veBanDo({
    phai: 12.1012, day: 9.0415, nep: 13, choTrai: true, ho: HO,
    khuyet: "M8.6992 17.8004L10.0104 17.9969C10.184 15.2081 12.5008 12.9996 15.3333 12.9996H20.6667C20.9388 12.9996 21.2063 13.0202 21.4675 13.0595H30V30H8.6992Z",
    khuyetT: "M10 19.3368V18.3333C10 15.3879 12.3878 13 15.3333 13H20.6667C21.3739 13 22.0491 13.1377 22.6667 13.3877H30V30H10Z",
  }, xich),
};
