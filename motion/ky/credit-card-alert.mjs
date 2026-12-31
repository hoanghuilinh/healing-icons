import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { batThe, the, HO_TRON } from "./credit-card-heart.mjs";
const TAM = "M21 21.6667H21.5773C22.628 21.6667 23.2667 20.508 22.704 19.62L18.7933 13.4453C18.2693 12.6187 17.064 12.6187 16.54 13.4453L12.6293 19.62C12.0667 20.508 12.7053 21.6667 13.756 21.6667H14.3333", THAN = "M17.6667 17V19.6667", CHAM = "M17.6667 23.3333a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M23.5488 19.0828L19.638 12.9083C19.2076 12.2292 18.4707 11.8229 17.6667 11.8229C16.8627 11.8229 16.1256 12.2292 15.6953 12.9083L11.7845 19.0828C11.3295 19.8016 11.3015 20.7111 11.7116 21.4565C12.1217 22.202 12.9049 22.6648 13.7559 22.6648H21.5775C22.4284 22.6648 23.2116 22.2019 23.6217 21.4565C24.0319 20.7112 24.0039 19.8016 23.5488 19.0828Z", THANT = "M17.6667 14.9981V17.3315", CHAMT = "M17.6667 21.3315a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const DUR = 920, T = 290;
// Tam giác đứng trên cạnh đáy nên lắc là đổi chân (CHAN là nửa bề rộng chân), cùng nhịp với box-alert và envelope-alert.
const CHAN = 4.9333, NGHIENG = track("r", `130O 3, 180L 3, ${T}F 0, 330L 0, 455G -9, 480G -9, 590F 0`, DUR), LUI = track("tx", "2L -.16, 130G -.3333, 290G -.16, 917L -.16, 919L 0", DUR), LUN = track("sy", `130O .92, 180L .92, ${T}F 1, 590L 1, 655O .94, 725G .95, 830G 1`, DUR);
const net3 = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c);
const A = {
  khung: "M21.6667 9.6667V7.6667C21.6667 6.1947 20.4733 5 19 5H5C3.5267 5 2.3333 6.1947 2.3333 7.6667V16.3333C2.3333 17.8053 3.5267 19 5 19H8.5917",
  // Bản tô: cả tấm thẻ, chỉ lỗ rộng 1,5 đi theo biển khoét ra đúng hình gốc, nên thẻ bật lên thì lộ thêm mặt thẻ, không trơ mẩu nhọn bên phải.
  mat: "M1.3333 10.6667H22.6667V16.3333C22.6667 18.356 21.0227 20 19 20H5C2.9773 20 1.3333 18.356 1.3333 16.3333Z",
  matd: "M1.3333 7.6667C1.3333 5.6411 2.9744 4 5 4H19C21.0256 4 22.6667 5.6411 22.6667 7.6667V16.3333C22.6667 18.3589 21.0256 20 19 20H5C2.9744 20 1.3333 18.3589 1.3333 16.3333V7.6667Z",
  daid: "M1.3333 8.6667H22.6667V10.6667H1.3333Z",
  ho: den("dau", TAMT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"'),
  phu: net3, phut: (c) => khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t"),
};
const VE = the(A);
// Outline Duo gốc cho nền chạm thẳng tim nét biển, không chừa khe: nền là cả thẻ, khoét theo lòng biển, nên thẻ bật lên vẫn liền với nét.
const NEN = khoet(den("dau", TAM), mang("than", "M2.3333 9.6667H21.6667V16.3333C21.6667 17.8067 20.4733 19 19 19H5C3.5267 19 2.3333 17.8067 2.3333 16.3333Z", 2, 'opacity=".3"'), "n");
export default {
  y: "Biển tam giác rụt thấp, dấu than rút lên rồi gõ mạnh xuống, biển lắc nhấc một chân, tấm thẻ giật bật chéo quanh góc dưới trái, vạch số trượt trễ, rồi thẻ đập xuống nằm yên",
  spec: spec(DUR, {
    dau: khung(DUR, "17.6667 22.6667", undefined, (t) => { const r = tai(NGHIENG, t); return { r, sy: tai(LUN, t), tx: tai(LUI, t), ty: -CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }, [917, 919]),
    than2: { o: "17.6667 22.8", up: "dau", ty: `130O -1.4667, 180L -1.4667, ${T}F 0`, s: `130O .84, 180L .84, ${T}F 1.07, 370L 1.07, 530G 1` },
    ...batThe(T + 45, { dai: 130, giu: 40, so: 1.2, sot: .1333 }),
  }, HO_TRON),
  // Vạch số của Fill Duo gốc ngắn hơn ba bản kia 1 đơn vị.
  ve: { ...VE, "outline-duo": NEN + net("than", "M2.3333 9.6667H21.6667") + net("so", "M5.6667 15H9.6667") + net("than", A.khung) + net3(1), "fill-duo": VE["fill-duo"].replace("M5.6667 15H9.6667", "M5.6667 15H8.3333").replace(mang("than", A.daid), khoet(A.ho, mang("than", A.daid), "v")) },
};
