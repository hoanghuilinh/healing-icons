import { moiCau } from "../ky/u-turn-to-up.mjs";
export default {
  y: "Móc câu cắn cá: móc bị cá rỉa một cái rồi kéo chìm hẳn xuống dưới khung, lòng móc banh ra, rồi cần giật phắt lên, cả móc bay vọt qua nóc khung, lòng móc khép chặt, đu qua đu lại dưới đầu dây, rồi rơi về đứng yên",
  ...moiCau(960, {
    mui: "90S -.7, 120S -.2, 205S -2.2, 235L -2.2, 395O 5.2, 450L 5.2, 650S -.6, 830S 0", nang: "90S 0, 205S -.5, 235L -.5, 400O 1.4, 440L 1.4, 620S -.6, 780S 0",
    mo: "90S .9, 120S .3, 205S 2.6, 240L 2.6, 395S -1.3, 440L -1.3, 630S .8, 800S 0", dua: "240L 0, 345S -11, 505S 19, 690S -6, 850S 0", cup: "235L 0, 330S 12, 425O -11, 480L -11, 680S 0",
  }, [0.5, 0.6, 0.6, 0.3, 3]),
};
