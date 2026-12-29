import { spec, net, mang, khoet, den } from "./_dung.mjs";
const kim = (part, d) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
const CANH = "M13.0784 7.81812L3.00502 2.58802C2.60102 2.37802 2.14302 2.756 2.27202 3.193L3.99302 9.00001L2.27202 14.807C2.14302 15.244 2.60102 15.622 3.00502 15.412", DUOI = "M3.00502 15.412L7.84762 12.8974", GIUA = "M8.38598 9H3.99298";
const NEN = "M13.3226 7.9457L3.00499 2.58802C2.60099 2.37802 2.14299 2.75602 2.27199 3.19302L3.99299 9.00002L2.27199 14.807C2.14199 15.244 2.60099 15.622 3.00499 15.412L8.58203 12.957L11.6 10.6L13 8.5Z";
// Bản tô vẽ trọn máy bay, phần nằm sau đồng hồ do lỗ khoét che: bay tới thì mũi ló ra, không bị cụt.
const KHOI = "M3.35091 1.92254L15.2172 8.0844C15.7575 8.365 15.7575 9.635 15.2172 9.9156L3.35091 16.0775C2.35851 16.5927 1.23707 15.6638 1.55269 14.5947L2.98848 9.75H8.38598C8.80019 9.75 9.13598 9.41421 9.13598 9C9.13598 8.58579 8.80019 8.25 8.38598 8.25H2.98848L1.55292 3.40612C1.23727 2.33685 2.35843 1.40693 3.35091 1.92254Z";
const KHOID = "M14.8167 7.87639L3.35075 1.92244C2.3583 1.40677 1.2373 2.33676 1.55296 3.40611L3.21074 9L1.5529 14.5939C1.23438 15.6668 2.3613 16.5916 3.3509 16.0775L14.8167 10.1236C15.7 9.665 15.7 8.335 14.8167 7.87639Z";
const HO = den("ho", "M14 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11");
const phu = (c) => khoet(kim("gio", "M14 14L15.6191 14.665") + kim("phut", "M14 14V12.25"), mang("dau", "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8", c), "t");
const BAY = { o: "8 9", tx: "150G -1.35, 610L -1.35, 770F 1.9, 820L 1.9, 990G -.15, 1080G 0", ty: "150G 0, 610L 0, 770F -.75, 820L -.75, 990G .05, 1080G 0", r: "750L 0, 840O 2.5, 990G -1, 1080G 0" };
const NHAY = "2L -.12, 110O .25, 300G -.12, 545L -.12, 620O -.4, 670G -.4, 800G -.05, 900G -.12, 1118L -.12, 1119L 0";
export default {
  y: "Máy bay giấy lùi lại chờ, kim đồng hồ quét trọn một vòng, điểm giờ mặt đồng hồ giật lên thì máy bay phóng vụt tới theo hướng mũi, phanh chúi mũi rồi lướt về",
  spec: spec(1120, {
    dau: { o: "14 14", s: "110O .9, 300G 1, 545L 1, 620O 1.04, 670G 1.04, 800G .98, 900G 1", r: "545L 0, 620O 14, 670G 14, 800G -2, 900G 0", tx: "2L -.12, 545L -.12, 620O -.28, 670G -.28, 800G -.12, 1118L -.12, 1119L 0", ty: NHAY },
    ho: { o: "14 14", ty: "545L 0, 620O -.28, 670G -.28, 800G 0" },
    phut: { o: "14 14", up: "dau", r: "85O -20, 595S 364, 720G 360" },
    gio: { o: "14 14", up: "dau", r: "85G -35, 595S 4, 720G 0" },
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
