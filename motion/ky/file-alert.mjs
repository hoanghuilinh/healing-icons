import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { gap, khung, tai, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 10.2031V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H8.4652", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H12.5099", L2T = "M7.6667 13H11.6667", L2D = "M7.6667 13H12";
const TAM = "M21 22.3333H21.5773C22.6281 22.3333 23.266 21.1744 22.7037 20.2865L18.7931 14.1119C18.2696 13.2853 17.0637 13.2853 16.5403 14.1119L12.6296 20.2865C12.0673 21.1743 12.7052 22.3333 13.756 22.3333H14.3333", THAN = "M17.6667 17.6667V20.3333", CHAM = "M17.6667 24a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M23.5488 19.7516L19.638 13.5771C19.2076 12.898 18.4707 12.4917 17.6667 12.4917C16.8627 12.4917 16.1256 12.898 15.6953 13.5771L11.7845 19.7516C11.3295 20.4704 11.3015 21.3799 11.7116 22.1253C12.1217 22.8708 12.9049 23.3336 13.7559 23.3336H21.5775C22.4284 23.3336 23.2116 22.8707 23.6217 22.1253C24.0319 21.38 24.0039 20.4704 23.5488 19.7516Z", THANT = "M17.6667 15.6669V18.0003", CHAMT = "M17.6667 22.0003a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const DUR = 900;
// Khoảng hở 1,5 quanh tam giác đi theo dấu.
const HO = den("dau", TAMT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"');
// Tam giác đứng trên cạnh đáy nên lắc là đổi chân: góc bên này chống xuống thì góc bên kia nhấc lên (CHAN là nửa bề rộng chân).
// Dấu sát mép phải và đáy khung: lúc động giữ lùi vào 0,12, chỉ về đúng chỗ ở 2 ms cuối.
const CHAN = 4.9333, NGHIENG = track("r", "150O -5, 215L -5, 320F 0, 430O 11.5, 580S -5.2, 710S 2.2, 830S 0", DUR), NHAC = track("ty", "150O -.1333, 215L -.1333, 320F 0", DUR), LUI = track("tx", "150G -.16, 320G -.3333, 430O -.6667, 580G -.2667, 830G -.16, 897L -.16, 899L 0", DUR), DAY = track("ty", "150G -.16, 897L -.16, 899L 0", DUR);
const lac = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c), dac = (c) => khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t");
export default {
  y: "Biển tam giác nhấc nghiêng lên, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, trang giấy giật ngả và góc giấy hé lên",
  spec: spec(DUR, {
    than: { o: "12 22.6667", r: "318L 0, 415O -4.5, 590G .5, 760G 0" },
    ...gap(DUR, "323L 1, 430O .45, 600G 1.08, 760G 1"),
    dau: khung(DUR, "17.6667 23.3333", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: tai(NHAC, t) + tai(DAY, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }, [897, 899]),
    // Dòng chữ dưới rụt lại một chút mỗi khi biển ngả về phía nó.
    chu2: { o: "7.6667 13", up: "than", d: "150O .13, 215L .13, 320F 0, 470L 0, 580G .13, 710G 0" },
    than2: { o: "17.6667 23.4667", up: "dau", ty: "150O -1.4667, 215L -1.4667, 320F 0", s: "150O .84, 215L .84, 320F 1.07, 400L 1.07, 560G 1" },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("chu2", L2) + lac(2),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("chu2", L2) + lac(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("chu2", L2T)) + dac(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("chu2", L2D) + dac(1),
  },
};
