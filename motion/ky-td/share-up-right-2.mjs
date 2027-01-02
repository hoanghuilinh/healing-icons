import { H } from "../ky/share-up-right-2.mjs";
import { hopMem, veHop } from "../ky/share-up-left.mjs";
import { nhan } from "../ky/pict-in-pict-bottom-left.mjs";
const DUR = 1200, LAC = "183.333L 0, 300S -9, 433.333S 9, 516.667S 0";
const LOM = "50L 0, 166.667S -2.2, 550L -2.2, 633.333O 2.2, 766.667S 0", MEP = "183.333S -2.2, 550L -2.2, 633.333O 0";
const B = hopMem(DUR, H, {
  ten: {
    mui: "183.333S -1.6, 550L -1.6, 650O 7.2, 783.333L 7.2, 983.333S -.6, 1116.667S 0", duoi: "183.333S -8.6, 550L -8.6, 683.333O 8, 783.333L 8, 983.333S -.6, 1116.667S 0", nghieng: LAC, cup: "183.333S 7, 550L 7, 650O -3, 783.333L -3, 983.333S 0",
  }, tam: 8.3333,
  hop: { o: "14.4408 9.5592", r: LAC + ", 566.667L 0, 666.667O 10, 750S 11, 916.667F -2, 1033.333S 0", tx: "566.667L 0, 683.333O 2.4, 750L 2.4, 900F 0", ty: "566.667L 0, 683.333O -3, 733.333L -3, 900F 0, 950O .5, 1033.333S 0" },
  mem: { lom: LOM, ma: MEP, mb: MEP, gan: nhan(LOM, -0.5) },
});
export default {
  y: "Giương ná ngắm bắn: đuôi mũi tên kéo căng túi đạn rồi cả ná lia sang trái, lia sang phải dò mục tiêu, buông phát mũi tên bay vút cả thân ra ngoài, hộp bị lực bật nhảy chồm theo lật người rồi rơi về chỗ",
  spec: B.spec, ve: veHop(H, B.nac),
};
