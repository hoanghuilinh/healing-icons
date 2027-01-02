import { phongO, gon, cheo } from "./window-expand-bottom-right.mjs";
// ===== Con ếch vồ mồi: ô nhún bẹp xuống đất, bật dài người ra, rơi về nện bẹp =====
/** w là số: bề ngang thêm bằng mấy phần bề cao thêm (âm: bẹp thì bè ra). nhay: ô bay lên chéo mỗi trục; nga: ngả người (độ, dương là chúi sang phải); w, cao: bề ngang, bề cao thêm, chân đứng yên. */
export const echVo = (dur, { nhay, nga, w, cao, khung, xoayKhung, ...c }) => phongO(dur, [1, -1], { ...c, neo: [0, -1], o: { ...cheo(nhay, [1, -1]), r: nga, w, h: cao }, khung: { ...cheo(khung, [1, -1]), r: xoayKhung } });
export default {
  y: "Ếch vồ mồi: ô ngồi thụp xuống bẹp người, rồi bật vọt chéo lên duỗi dài cả thân vồ theo mũi tên, mũi tên giật mình lủi vào góc phòng húc góc vểnh lên, ếch vồ hụt rơi bịch về chỗ cũ bẹp dí, làm căn phòng nẩy một cái",
  ...gon(echVo(940, {
    w: -0.85, cao: "150S -1.8, 195L -1.8, 285S 1.2, 430L 1.2, 560S .4, 592L 0, 640O -1.7, 760S .4, 880S 0",
    nhay: "205L 0, 390S 3, 430L 3, 592F 0", nga: "150S -6, 200L -6, 235S 2, 345S 32, 420L 32, 575S 0",
    khung: "232L 0, 350O 1.5, 440L 1.5, 592S 0", xoayKhung: "262L 0, 365O 0",
    h: { ty: "592L 0, 655O 1.3, 770S -.3, 890S 0" },
    ten: { mui: "150S -.7, 175L -.7, 300O 4, 440L 4, 620S -.5, 780S 0", duoi: "150S -.6, 180L -.6, 320O 3, 440L 3, 640S -.5, 790S 0", cup: "195L 0, 310O -7, 440L -7, 620S 3, 770S 0" },
  })),
};
