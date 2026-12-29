import { spec, net, mang } from "./_dung.mjs";
const TAM = "M5.245 2.878L14.737 8.134C15.422 8.513 15.422 9.487 14.737 9.866L5.245 15.122C4.576 15.493 3.75 15.014 3.75 14.256V3.744C3.75 2.986 4.575 2.507 5.245 2.878Z";
const KHOI = "M15.1 7.478L5.608 2.222C5.055 1.916 4.402 1.925 3.859 2.245C3.321 2.562 3 3.122 3 3.744V14.256C3 14.878 3.321 15.438 3.859 15.755C4.138 15.919 4.445 16.002 4.754 16.002C5.047 16.002 5.34 15.927 5.608 15.779L15.099 10.523C15.655 10.216 16 9.632 16 9.001C16 8.37 15.655 7.785 15.1 7.478Z";
// Gốc ở cạnh sau (x 3): tx là chỗ của cạnh sau, mũi nằm ở 3 + tx + 13 sx. Mũi đi trước, cạnh sau tới trễ rồi dồn vào khi phanh.
export default {
  y: "Tam giác lùi lại co mình lấy đà, mũi nhọn lao tới trước kéo thân dài ra, cạnh sau đuổi kịp và dồn vào khi phanh gấp",
  spec: spec(800, {
    tam: { o: "3 9", tx: "170S -2.1, 230F -1.8, 320L -.7, 365L -.2, 485O 1.2, 720G 0", sx: "170S .89, 320F 1.18, 365L 1.14, 485O .93, 720G 1", sy: "170S 1.04, 320F .92, 365L .94, 485O 1.03, 720G 1" },
  }),
  ve: {
    outline: net("tam", TAM),
    "outline-duo": mang("tam", TAM, 2, 'opacity=".3"') + net("tam", TAM),
    fill: mang("tam", KHOI),
    "fill-duo": mang("tam", KHOI, 2, 'opacity=".4"'),
  },
};
