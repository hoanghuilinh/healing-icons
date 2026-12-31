import { spec, net, mang, khoet, den } from "./_dung.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
const CANH = "M17.4379 10.4242L4.0067 3.4507C3.468 3.1707 2.8574 3.6747 3.0294 4.2573L5.324 12L3.0294 19.7427C2.8574 20.3253 3.468 20.8293 4.0067 20.5493", DUOI = "M4.0067 20.5493L10.4635 17.1965", GIUA = "M11.1813 12H5.324";
const NEN = "M17.7635 10.5943L4.0067 3.4507C3.468 3.1707 2.8573 3.6747 3.0293 4.2574L5.324 12L3.0293 19.7427C2.856 20.3253 3.468 20.8293 4.0067 20.5493L11.4427 17.276L15.4667 14.1333L17.3333 11.3333Z";
// Bản tô vẽ trọn máy bay, phần nằm sau đồng hồ do lỗ khoét che: bay tới thì mũi ló ra, không bị cụt.
const KHOI = "M4.4679 2.5634L20.2896 10.7792C21.01 11.1533 21.01 12.8467 20.2896 13.2208L4.4679 21.4367C3.1447 22.1236 1.6494 20.8851 2.0703 19.4596L3.9846 13H11.1813C11.7336 13 12.1813 12.5523 12.1813 12C12.1813 11.4477 11.7336 11 11.1813 11H3.9846L2.0706 4.5415C1.6497 3.1158 3.1446 1.8759 4.4679 2.5634Z";
const KHOID = "M19.7556 10.5019L4.4677 2.5633C3.1444 1.8757 1.6497 3.1157 2.0706 4.5415L4.281 12L2.0705 19.4585C1.6458 20.8891 3.1484 22.1221 4.4679 21.4367L19.7556 13.4981C20.9333 12.8867 20.9333 11.1133 19.7556 10.5019Z";
const HO = den("ho", "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667");
const phu = (c) => khoet(kim("gio", "M18.6667 18.6667L20.8255 19.5533") + kim("phut", "M18.6667 18.6667V16.3333"), mang("dau", "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", c), "t");
const BAY = { o: "10.6667 12", tx: "150G -1.8, 610L -1.8, 770F 2.5333, 820L 2.5333, 990G -.2, 1080G 0", ty: "150G 0, 610L 0, 770F -1, 820L -1, 990G .0667, 1080G 0", r: "750L 0, 840O 2.5, 990G -1, 1080G 0" };
const NHAY = "2L -.16, 110O .3333, 300G -.16, 545L -.16, 620O -.5333, 670G -.5333, 800G -.0667, 900G -.16, 1118L -.16, 1119L 0";
export default {
  y: "Máy bay giấy lùi lại chờ, kim đồng hồ quét trọn một vòng, điểm giờ mặt đồng hồ giật lên thì máy bay phóng vụt tới theo hướng mũi, phanh chúi mũi rồi lướt về",
  spec: spec(1120, {
    dau: { o: "18.6667 18.6667", s: "110O .9, 300G 1, 545L 1, 620O 1.04, 670G 1.04, 800G .98, 900G 1", r: "545L 0, 620O 14, 670G 14, 800G -2, 900G 0", tx: "2L -.16, 545L -.16, 620O -.3733, 670G -.3733, 800G -.16, 1118L -.16, 1119L 0", ty: NHAY },
    ho: { o: "18.6667 18.6667", ty: "545L 0, 620O -.3733, 670G -.3733, 800G 0" },
    phut: { o: "18.6667 18.6667", up: "dau", r: "85O -20, 595S 364, 720G 360" },
    gio: { o: "18.6667 18.6667", up: "dau", r: "85G -35, 595S 4, 720G 0" },
    than: BAY,
    // Cạnh dưới là nét riêng, bay vào sau đồng hồ thì đầu nét rút lại bấy nhiêu để khe với mặt đồng hồ không hẹp đi.
    duoi: { ...BAY, d: "670L 0, 770F .37, 820L .37, 990G 0" },
  }, { tron: true }),
  ve: {
    outline: net("than", GIUA) + net("than", CANH) + net("duoi", DUOI) + phu(2),
    "outline-duo": khoet(HO, mang("than", NEN, 2, 'opacity=".3"')) + net("than", GIUA) + net("than", CANH) + net("duoi", DUOI) + phu(1),
    fill: khoet(HO, mang("than", KHOI)) + phu(2),
    "fill-duo": khoet(HO, mang("than", KHOID, 2, 'opacity=".4"')) + phu(1),
  },
};
