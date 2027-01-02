import { thanhRang, veThanh } from "../ky/gear-arrow-right.mjs";
export default {
  y: "Thanh răng bản tự do: mũi tên chúi xuống dưới luồn vào đáy bánh, móc lên giật một răng, luồn vào lần nữa rồi giật phăng ra hẳn ngoài khung, bánh bị lôi nhào theo quay liền hai răng, bật lùi lại rồi về",
  spec: thanhRang(1100, {
    r: "166.667S .15, 216.667L .15, 366.667S -1.06, 450S -1, 533.333S -.85, 566.667L -.85, 783.333S -3.1, 883.333S -2.95, 966.667S -3",
    banh: { tx: "166.667S -1.6, 216.667L -1.6, 366.667S 1.2, 533.333S -1.8, 566.667L -1.8, 733.333S 3, 866.667S -.7, 966.667S 0", ty: "566.667L 0, 700S -1.6, 850F .3, 950S 0" },
    mui: { tx: "166.667S -4.6, 216.667L -4.6, 350G 1.6, 383.333L 1.6, 533.333S -4.8, 566.667L -4.8, 716.667G 3.7, 783.333L 3.6, 916.667S -.3, 983.333S 0", ty: "100S 2.6, 166.667S 2.2, 216.667S 1.1, 350S 0, 400L 0, 466.667S 2.6, 533.333S 2.2, 566.667S 1.1, 716.667S 0" },
  }),
  ve: veThanh,
};
