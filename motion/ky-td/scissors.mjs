import { spec } from "./_td.mjs";
import goc from "../ky/scissors.mjs";
export default {
  y: "Kéo lùi xuống há thật rộng, rồi vừa tiến chéo lên vừa cắt liền hai nhát, nhát sau lao hẳn ra ngoài, mẩu giấy gập xuống sau từng nhát, kéo rút về thì giấy bật lên",
  spec: spec(1040, {
    // Hai nhát liền trên một đường chéo: khép thì lao tới, mở thì gần như đứng. Giấy chỉ gập khi lưỡi đã tới sát.
    keo: { o: "12.36 10.3333", tx: "180G -1.9, 330F 1.6, 430G 2, 590F 5.6, 660O 5.8, 880G -.4, 1000G 0", ty: "180G .8, 330F -.7, 430G -.9, 590F -2.7, 660O -2.8, 880G .2, 1000G 0" },
    a: { o: "12.36 10.3333", up: "keo", r: "180G 20, 330F 4, 430G 17, 590F 4, 660G 4, 880G -2, 1000G 0" },
    b: { o: "12.36 10.3333", up: "keo", r: "180G -20, 330F 24, 430G -2, 590F 24, 660G 24, 880G -3, 1000G 0" },
    vach: { o: "21.6667 10.3333", r: "328L 0, 400O -22, 580S -25, 650O -42, 710L -42, 880G 8, 1000G 0", ty: "328L 0, 400O 1, 580S 1.2, 650O 2.6, 710L 2.6, 880G -.3, 1000G 0" },
  }),
  ve: goc.ve,
};
