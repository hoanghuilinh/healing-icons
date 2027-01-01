import { H, hopMem, veHop } from "../ky/share-up-left.mjs";
import { nhan } from "../ky/pict-in-pict-bottom-left.mjs";
const DUR = 1200, MEP = "50L 0, 150S 2.2, 166.667L 2.2, 250S -2.2, 333.333L -2.2, 383.333S 1.2, 466.667S -2.2, 583.333L -2.2, 666.667S 2.2, 683.333L 2.2, 733.333O 0";
const B = hopMem(DUR, H, {
  ten: {
    mui: "133.333S -6, 200L -6, 300O -.6, 316.667L -.6, 383.333S -5, 433.333L -5, 533.333O .2, 566.667L .2, 633.333S -6, 700L -6, 800O 7.6, 866.667L 7.6, 1016.667S -.6, 1166.667S 0",
    duoi: "133.333S -4.2, 200L -4.2, 300O -1, 316.667L -1, 383.333S -3.8, 433.333L -3.8, 533.333O -.4, 566.667L -.4, 633.333S -4.4, 700L -4.4, 816.667O 7.6, 866.667L 7.6, 1016.667S -.6, 1166.667S 0",
    nghieng: "183.333L 0, 266.667S -11, 316.667L -11, 383.333S 0, 416.667L 0, 516.667S 11, 566.667L 11, 650S 0", cup: "133.333S 8, 183.333L 8, 266.667S 0, 316.667L 0, 383.333S 8, 400L 8, 500S 0, 566.667L 0, 633.333S 10, 700L 10, 783.333O -4, 883.333L -4, 1050S 0",
  }, tam: 11,
  hop: { o: "20.3333 20.3333", r: "700L 0, 816.667O 9, 866.667L 9, 983.333F -1.5, 1083.333S 0", tx: "700L 0, 816.667O 1.2, 866.667L 1.2, 1033.333S 0", ty: "700L 0, 816.667O .8, 866.667L .8, 983.333F 0" },
  mem: { ma: MEP, mb: MEP, xoe: "700L 0, 783.333O 1.1, 900L 1.1, 1050S 0", gan: nhan(MEP, 0.5) },
});
export default {
  y: "Chuột ló đầu ngó sang trái, thụt vào, ló ra ngó sang phải, thụt sâu lần nữa rồi phóng cả mình ra khỏi hang, chân sau đạp hộp ngửa chổng lên trên góc dưới phải, hộp ngồi phịch lại và chuột quay về cửa hang",
  spec: B.spec, ve: veHop(H, B.nac),
};
