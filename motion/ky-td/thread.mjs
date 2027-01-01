import { chay } from "../ky/msg-dotted.mjs";
import { cuonChi, veChi } from "../ky/thread.mjs";
const DUR = 1000, THEM = ["C22.0006 7.6363 22.6 4.6 24.9 5.2C27 5.8 26.6 8.4 25.4 9.4", "C22.0236 8.3514 22.6 4.9 24.9 5.5C27 6.1 26.6 8.6 25.4 9.6"];
export default {
  y: "Đuôi chỉ bị giật mạnh: sợi chùng lại lấy đà rồi phóng dài ra ngoài cuộn thành vòng như dây thòng lọng, kéo ống chỉ nghiêng đổ theo và quay tít, các lớp chỉ trôi xuống nối nhau, rồi sợi thu về, ống lật đật đứng lại",
  spec: cuonChi(DUR, {
    quay: `150S -.35, 190L -.35, ${chay(190, -0.35, 620, 2.16)}, 800G 1.96, 950G 2`, keo: "150S -2.5, 190L -2.5, 500O 11.3, 620L 11.3, 830G -.6, 960G 0", them: THEM,
    ong: { r: "150S -5, 190L -5, 400O 10, 600L 9.5, 790S -3.5, 910G 1, 985G 0", tx: "150S -.6, 190L -.6, 340O -2.8, 600L -2.6, 790G 0", ty: "190L 0, 400O -.6, 600L -.6, 760F 0" },
    vay: "150S -8, 190L -8, 340S 1, 480S -8, 620S -2, 780G -6, 930G 0",
  }),
  ve: veChi(THEM),
};
