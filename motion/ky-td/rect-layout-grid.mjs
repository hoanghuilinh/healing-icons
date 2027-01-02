import { luoi, doVach } from "../ky/rect-layout-grid.mjs";
export default {
  y: "Tủ sách ọp ẹp: vách dọc chới với ra sau rồi đổ ập sang phải, kéo hai đợt ván chúi xuống theo, sức nặng lật cả tủ kênh lên trên góc chân phải, tủ sập chân xuống thì vách bật dựng lại, ván kênh lên một chút rồi nằm phẳng",
  ...luoi(1000, {
    moc: ["125S -.28, 340G 1.1, 480L 1.1, 670S -.2, 830S 0"], dang: ([k]) => doVach(k), nac: [0.083],
    khung: { o: "20.5 21.3333", r: "215L 0, 430S 12, 480L 12, 640F 0, 720O 2, 800F 0", tx: "215L 0, 430S 1.8, 480L 1.8, 640F 0" },
  }),
};
