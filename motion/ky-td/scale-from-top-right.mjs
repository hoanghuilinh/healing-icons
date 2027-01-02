import { keoGoc } from "../ky/scale-from-bottom-right.mjs";
export default {
  y: "Thang rút: ô ở góc trên phải co lại, đẩy cạnh đáy thòng xuống dài ngoẵng làm đáy khung trĩu hẳn ra ngoài, chốt lại, rồi cạnh bên mới phóng sang trái húc vách khung bật ra ngoài, khựng một nhịp, rồi thu ngược lại, bề ngang rút trước, bề dọc rút sau",
  ...keoGoc(1080, "tren phai", {
    cao: "120S -1.4, 140L -1.4, 320G 12, 765L 12, 935S -.7, 1030S 0", rong: "410L 0, 600G 12, 675L 12, 835S -.7, 945S 0",
    kDoc: "785L 5.9, 955S -.5, 1040S 0", kNgang: "695L 5.9, 860S -.5, 960S 0",
  }),
};
