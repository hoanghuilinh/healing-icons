import { noiApSuat, veNoi } from "../ky/speedometer.mjs";
export default {
  y: "Nồi áp suất xì bay: kim nhích lên hai nấc làm mặt đồng hồ phồng căng, rồi xì một phát cả mặt phụt bay lên bên phải, lượn vòng sang trái như bóng bay xả hơi, kim quay tít trọn vòng, rồi rơi phịch về chỗ",
  spec: noiApSuat(1000, "4S -12, 8S 38, 11L 35, 15S 86, 17S 80, 19S 84, 43S 372, 50S 360", {
    o: "12 14",
    tx: "19L 0, 26S 4.6, 35S -4.5, 45S .3, 54S 0", ty: "4S .4, 19L .4, 27S -4.8, 36S -3.3, 45F .4, 54S 0", r: "6L 0, 8S 2, 10S -1.5, 13S 0, 15S 4, 17S -4, 19S 4, 26S 24, 35S -22, 45S 3, 54S 0",
    sy: "4S .93, 8S 1.05, 11S 1.01, 15S 1.13, 19L 1.13, 27S .98, 36S .88, 44S .95, 47O .88, 53S 1.02, 58S 1", sx: "4S 1.04, 8S 1.03, 11S 1.01, 15S 1.11, 19L 1.11, 27S .88, 36S .94, 44S 1, 47O 1.07, 53S .99, 58S 1",
  }, 360),
  ve: veNoi,
};
