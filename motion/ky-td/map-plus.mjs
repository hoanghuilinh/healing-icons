import { spec } from "./_td.mjs";
import goc, { PHAI, DAY, tatCung, congXoay } from "../ky/map-plus.mjs";
import { giay } from "../ky/map-check.mjs";
const DUR = 960;
export default {
  y: "Dấu cộng vặn ngược thu nhỏ lấy đà rồi bật bổng lên thật to, xoay trọn nửa vòng, các nếp gấp của tờ bản đồ bị bẻ bật ngược chiều làm cả tờ nảy lên, chỗ lồi thành lõm, rồi bật về nếp cũ",
  spec: spec(DUR, {
    ...tatCung(giay(DUR, { cham: 270, sau: -1.65, gap: 0.12, neo: 0.4, keo: [-1.2, -1.6], nghieng: -5, tre: 18, phai: PHAI, day: DAY, nhip: [[150, "O", 1], [195, "L", 1], [385, "G", -0.18], [530, "G", 0]], rut: { day: "200L 0, 340O 1.6, 480L 1.6, 690G 0", phai: "185L 0, 290O 1.1, 480L 1.1, 690G 0" } }), DUR),
    ...congXoay({ r: "150O -36, 195L -36, 480S 188, 640G 178, 800G 180", s: "150O .86, 205L .86, 420O 1.2, 485L 1.2, 650G .96, 800G 1", tx: "150O 0, 205L 0, 410O -.2, 485L -.2, 670G 0", ty: "150O 0, 205L 0, 410O -1.8, 485L -1.6, 670F .2, 800G 0" }, "205L 1, 420O 1.15, 485L 1.15, 650G 1"),
  }, { tron: true }),
  ve: goc.ve,
};
