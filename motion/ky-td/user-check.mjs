import { spec } from "./_td.mjs";
import goc from "../ky/user-check.mjs";
import { thieu, moc, dua, hinh, roi } from "./_vien.mjs";
const DUR = 1100, HAI = thieu([12.5486, 13.028], [10.8827, 21.6169]);
const huy = { o: "18.6667 18.6667", tx: "110O -.5, 145L -.5, 300G 3.1, 540L 3.1, 640S .4, 720O .5, 860G 0", ty: `110O .9, 145L .9, 400S -16.2, 440L -16.2, ${roi(440, 640, -16.2, 0)}, 720O 2.2, 860G -.7, 980G 0`, r: "145L 0, 400S 14, 440L 14, 640F -8, 720O -8, 880G 0" };
const nguoi = { o: "12 22.6667", tx: "145L 0, 330G -1.8, 560L -1.8, 700G 0", r: "145L 0, 330G -8, 560L -8, 720G 4, 880G -1, 980G 0", ty: "640L 0, 725O 1.6, 850G 0" };
const vai = { o: "12 22.6667", up: "nguoi", sy: "640L 1, 725O .8, 860G 1.07, 980G 1", sx: "640L 1, 725O 1.04, 860G .98, 980G 1" };
const M = dua(DUR, huy);
export default {
  y: "Huy hiệu bay vòng lên cao khỏi khung, người ngả ra ngước nhìn theo, huy hiệu rơi đóng phập vào vai làm người lún sâu, rồi rướn bật lên và đứng thẳng",
  spec: spec(DUR, {
    huy, tich: { o: "18.6667 18.6667", up: "huy" }, nguoi, vai,
    dau: { o: "12 6", up: "nguoi", ty: "200L 0, 430S -.9, 480L -.9, 640S 0, 735O 2.5, 875G -1.8, 1000G 0", tx: "145L 0, 260G -.5, 440S .4, 500L .4, 640S 0" },
    ...moc(DUR, HAI, vai, nguoi, (t) => { const c = M(t, [18.6667, 18.6667]); return [[c, c]]; }, { ho: 8.3, v: 2 }),
  }, { tron: true }),
  ve: hinh(goc.ve, HAI, (s) => s.replace("M18.6667 11.6a7.0666 7.0666 0 1 0 0 14.1333 7.0666 7.0666 0 0 0 0-14.1333", "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667 7.3333 7.3333 0 0 0 0-14.6667")),
};
