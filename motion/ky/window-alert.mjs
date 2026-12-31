import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { cuaSo, chamNhay } from "./window-download.mjs";
const TAM = "M21 22.3333H21.5773C22.628 22.3333 23.2667 21.1733 22.704 20.28L18.7933 14.1067C18.2693 13.28 17.064 13.28 16.54 14.1067L12.6293 20.28C12.068 21.1733 12.7053 22.3333 13.756 22.3333H14.3333", THAN = "M17.6667 17.6667V20.3333", CHAM = "M17.6667 24a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M23.5495 19.7468L19.6388 13.5735C19.2081 12.8934 18.4708 12.4933 17.6668 12.4933C16.8628 12.4933 16.1255 12.8933 15.6961 13.5735L11.7841 19.7468C11.3294 20.4667 11.3014 21.3735 11.7121 22.12C12.1214 22.8668 12.9055 23.3333 13.7561 23.3333H21.5775C22.4281 23.3333 23.2121 22.8667 23.6215 22.12C24.0321 21.3735 24.0041 20.4667 23.5495 19.7468Z";
const TAMD = "M23.5489 20.418L19.6381 14.2435C19.2077 13.5644 18.4708 13.1582 17.6668 13.1582C16.8628 13.1582 16.1257 13.5644 15.6955 14.2435L11.7847 20.418C11.3296 21.1368 11.3016 22.0463 11.7117 22.7917C12.1219 23.5371 12.9051 24 13.756 24H21.5776C22.4285 24 23.2117 23.5371 23.6219 22.7917C24.032 22.0463 24.004 21.1368 23.5489 20.418Z";
const lo = (y) => netDen("than2", `M17.6667 ${15.6667 + y}V${18 + y}`) + den("than2", `M17.6667 ${22 + y}a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z`);
const DUR = 900, T = 320;
// Cùng nhịp với biển ở file-alert: tam giác lắc là đổi chân (CHAN là nửa bề rộng chân). Đỉnh biển cách vạch tiêu đề có 0,87 nên ba kiểu đầu cho chân lún 0,3 thay vì nhấc cả biển; Fill Duo ("daud") đáy đã chạm 24 mà đỉnh còn rộng thì nhấc đủ.
const CHAN = 4.9333, NGHIENG = track("r", `150O -5, 215L -5, ${T}F 0, 430O 11, 580S -5, 710S 2, 830S 0`, DUR), LUI = track("tx", `150G -.16, ${T}G -.3333, 430O -.6667, 580G -.2667, 800G -.16, 897G -.1333, 899L 0`, DUR), DAY = track("ty", "150G -.16, 800G -.16, 897G -.1333, 899L 0", DUR);
const bien = (lun) => khung(DUR, "17.6667 23.3333", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(LUI, t), ty: tai(DAY, t) + Math.min(0, lun - CHAN * Math.abs(Math.sin((r * Math.PI) / 180))) }; }, [897, 899]);
const go = (up) => ({ o: "17.6667 23.4667", up, ty: `150O -1.4667, 215L -1.4667, ${T}F 0`, s: `150O .84, 215L .84, ${T}F 1.07, 400L 1.07, 560G 1` });
export default {
  y: "Biển tam giác nghiêng lên, dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, cửa sổ giật bắn sang trái rồi lắc về như báo lỗi, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    dau: bien(0.4), daud: bien(0), than2: go("dau"), than3: go("daud"),
    khung: { o: "1.3333 2.6667", tx: `${T}L 0, 410O -1.1333, 435L -1.1333, 575S .6667, 730G 0`, r: `${T}L 0, 415O -2, 440L -2, 590S .5, 740G 0` },
    ...chamNhay(T + 5, T + 85),
  }, { tron: true }),
  // Lòng cửa sổ Fill Duo vẽ đủ, luồn dưới thanh tiêu đề 0,8 để lúc nghiêng không hở sọc; khoảng hở khoét đúng 1,5 quanh dấu và đi theo dấu.
  ve: cuaSo({
    vien: "M21.6667 10.3333V6.3333C21.6667 4.8667 20.4733 3.6667 19 3.6667H5C3.5267 3.6667 2.3333 4.8667 2.3333 6.3333V17.6667C2.3333 19.1333 3.5267 20.3333 5 20.3333H8.4639",
    to: "M8.4745 19.3333H5C4.0795 19.3333 3.3333 18.5872 3.3333 17.6667V10.6667H21.668C22.2203 10.6667 22.668 10.2189 22.668 9.6667V6.3333C22.668 4.3083 21.0264 2.6667 19.0013 2.6667H5C2.9749 2.6667 1.3333 4.3083 1.3333 6.3333V17.6667C1.3333 19.6917 2.9749 21.3333 5 21.3333H8.4745C9.0265 21.3333 9.4745 20.8803 9.4745 20.3333C9.4745 19.7864 9.0265 19.3333 8.4745 19.3333Z",
    long: "M1.3335 8.2667H22.6668V16.6667C22.6668 19.3333 20.6667 21.3333 18 21.3333H5.0002C2.978 21.3333 1.3335 19.6889 1.3335 17.6668Z",
    ho: den("daud", TAMD, 'stroke="#000" stroke-width="4" stroke-linejoin="round"'),
  }, (c, s) => s === "fill" ? khoet(lo(0), mang("dau", TAMT, c), "b") : s === "fill-duo" ? khoet(lo(0.6667).replaceAll("than2", "than3"), mang("daud", TAMD, c), "b") : net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c)),
};
