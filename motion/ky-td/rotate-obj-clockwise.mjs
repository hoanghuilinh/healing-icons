import { giatDay, VE } from "../ky/rotate-obj-clockwise.mjs";
const DUR = 1200;
export default {
  y: "Con quay được giật dây thật mạnh: ô vuông văng khỏi chỗ, vừa quay tít vừa lượn trọn một vòng rộng trên sàn, mũi tên bật lên nhường lối, ô về chỗ thì đứng trên một góc chao nghiêng ngả rồi ngồi phịch xuống nẩy nhẹ",
  spec: giatDay(DUR, {
    ten: { r: "133.333S -15, 166.667L -15, 266.667F 0", ty: "166.667L 0, 283.333S -.4, 550L -.4, 766.667S 0" },
    vuon: "133.333S -1, 166.667L -1, 266.667F 7.6, 383.333L 7.6, 650S -1, 816.667S .4, 950S 0",
    o: {
      r: "133.333S -20, 166.667L -20, 233.333S 32, 550L 425, 600L 466, 650L 490, 700S 502, 766.667S 486, 783.333L 488, 800L 494, 816.667L 504, 833.333L 520, 850L 540, 900O 533, 1000S 540",
      tx: "200L 0, 333.333S 5.2, 483.333S -6.6, 633.333S .8, 716.667S 1.2, 783.333S -1, 850S 0", ty: "133.333S 1, 200L 1, 400S 2.8, 450L 2.8, 633.333S -.4, 783.333L -.4, 850F 1, 933.333O -.5, 1050S 0",
    },
  }),
  ve: VE,
};
