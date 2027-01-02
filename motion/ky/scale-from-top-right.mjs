import { keoGoc } from "./scale-from-bottom-right.mjs";
export default {
  y: "Thang rút: ô ở góc trên phải co lại, đẩy cạnh đáy thòng xuống dài ngoẵng chạm sàn làm đáy khung trĩu, chốt lại, rồi cạnh bên mới phóng sang trái húc vách khung bật ra, khựng một nhịp, rồi thu ngược lại, bề ngang rút trước, bề dọc rút sau",
  ...keoGoc(960, "tren phai", {
    cao: "115S -1.2, 135L -1.2, 280G 8.3, 680L 8.3, 825S -.6, 915S 0", rong: "370L 0, 525G 8.3, 590L 8.3, 730S -.6, 830S 0",
    kDoc: "700L 2.2, 835S -.35, 920S 0", kNgang: "610L 2.2, 745S -.35, 845S 0",
  }),
};
