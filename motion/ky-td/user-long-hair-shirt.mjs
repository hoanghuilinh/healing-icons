import { spec } from "./_td.mjs";
import goc from "../ky/user-long-hair-shirt.mjs";
const co = { sx: "155G .7, 190L .7, 315O 1.5, 415G .8, 550O 1.7, 670G .88, 800G 1", sy: "155G .85, 190L .85, 315O 1.16, 415G .9, 550O 1.2, 670G .95, 800G 1" };
export default {
  y: "Nóng rũ người, túm cổ áo phẩy hai cái thật mạnh: cổ áo bung toang ra rồi khép phập, luồng gió hất cả người nhổm lên, lọn tóc bay ngược lên đỉnh đầu, đầu ngửa bổng lên thở phào rồi rơi về",
  spec: spec(1000, {
    root: { o: "12 22.3333", r: "155G 3, 190L 3, 350O -2, 430S 0, 585O -5, 670L -5, 880G 0", ty: "430S 0, 575O -3.2, 660L -3.2, 800F .2, 890G 0" },
    dau: { o: "12 14.6667", r: "155G 9, 190L 9, 350O -5, 435S 0, 585O -9, 670L -9, 880G 0", tx: "155G .9, 190L .9, 350O -.3, 585O -.8, 670L -.8, 880G 0", ty: "155G 1.4, 190L 1.4, 350O -2, 435S -.9, 585O -2.7, 680L -2.7, 800F .5, 900G 0" },
    mai: { o: "12 13.6667", up: "dau", tx: "155G .9, 190L .9, 350O -.4, 585O -.8, 670L -.8, 880G 0", sy: "155G .88, 190L .88, 350O 1.16, 435S 1.08, 585O 1.3, 680L 1.3, 860G 1" },
    phai: { o: "19 12.3333", up: "dau", r: "195L 14, 365S -72, 455S -16, 620S -118, 675L -114, 855S 18, 940G 0", s: "195L 1, 360O 1.1, 455S 1, 600O 1.2, 670L 1.2, 835G 1", tx: "455L 0, 600O 1.6, 670L 1.6, 835G 0", ty: "455L 0, 600O -1.4, 670L -1.4, 835G 0" },
    vai: { o: "12 22.3333", sy: "155G .82, 190L .82, 325O 1.14, 415G 1, 555O 1.2, 670G 1.1, 810G .95, 910G 1" },
    co: { o: "12 17", up: "vai", ...co }, cot: { o: "12 16", up: "vai", ...co },
  }, { tron: true }),
  ve: goc.ve,
};
