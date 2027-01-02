import { moGap } from "../ky/scale-from-top-left.mjs";
export default {
  y: "Mở tờ giấy gấp chéo: góc ô ở góc trên trái gập vào trong, hai chân chạy xa dọc hai cạnh kéo mép gấp căng thành một đường chéo, rồi nửa giấy lật phạch ra, góc nhọn bung qua góc dưới phải đẩy khung vươn hẳn ra ngoài, rồi cả tờ gập về góc",
  ...moGap(1020, {
    dinh: "140S -2.1, 312S 0, 532G 12, 630L 12, 825S -1, 945S 0", chan: "120S -1, 135L -1, 340G 6.3, 440L 6.3, 545S 8.2, 645L 8.2, 835S -.6, 945S 0", nac: [0.7, 0.6, 0.6],
    goc: "531L 0, 532L 5.9, 645L 5.9, 825S -.6, 945S 0", vai: "400L 0, 532S 2.4, 645L 2.4, 825S -.3, 945S 0",
  }),
};
