import { truyen, VE } from "../ky/circle-dots-vertical.mjs";
export default {
  y: "Búa đóng: bi trên nhấc cao rồi giáng xuống, cú đập truyền qua bi giữa tới bi dưới, bi dưới thụi đáy đóng cả vòng lún tụt hẳn xuống dưới, vòng dội lên thì cú đập truyền ngược, bi trên húc trần lôi cả vòng nẩy vọt khỏi chỗ rồi rơi về",
  spec: truyen(1050, {
    a: "8S -1.8, 9L -1.8, 14F 1.7, 18O 1.1, 33L 1.1, 38L -1.8, 42S -2.15, 50S .5, 63S 0",
    b: "14L 0, 17L 1.7, 21O 1.3, 29L 1.3, 33L -.6, 40S -.9, 51S .4, 63S 0",
    c: "17L 0, 20L 2.3, 25L 2.3, 29L -.4, 38S -.3, 50S .6, 63S 0",
    v: { sy: "20L 1, 24S 1.055, 31S .95, 38L .95, 42S 1.05, 50S .97, 58S 1", sx: "20L 1, 24S .945, 31S 1.05, 38L 1.05, 42S .96, 50S 1.03, 58S 1" },
    root: { ty: "8S -.5, 14S -.2, 19L 0, 26S 3.9, 28L 3.9, 37S 0, 43O -4.1, 52F .6, 62S 0" },
  }),
  ve: VE,
};
