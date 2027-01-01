import goc, { voCanh } from "../ky/peace.mjs";
export default {
  y: "Hai nan chéo giơ bổng lên trong lúc vòng hạ thấp, quạt mạnh xuống đẩy cả vòng bay vọt lên, vỗ thêm một nhịp nhẹ giữa không trung để lượn xuống rồi khép đúng chỗ",
  spec: voCanh(1000, {
    canh: "190S 88, 215L 88, 395S -20, 570S 48, 715S -10, 850G 3, 960G 0",
    vong: { ty: "190S 1.7, 215L 1.7, 460O -3.9, 510L -3.8, 800S .3, 930G 0", sy: "190S .95, 215L .95, 370O 1.05, 520G 1" },
  }),
  ve: goc.ve,
};
