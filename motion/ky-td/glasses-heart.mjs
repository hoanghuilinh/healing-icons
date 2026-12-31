import { spec } from "./_td.mjs";
import goc, { benKinh } from "../ky/glasses-heart.mjs";
const D = 1100;
export default {
  y: "Hai càng kính choãi ra rồi gập sâu vào, tròng tim thót lại; tim trái đập phồng to hất kính nhảy lên chao một bên, càng trái bật tung, rồi tim phải đập hất kính chao sang bên kia, đáp xuống yên",
  spec: spec(D, {
    root: { o: "12 20", ty: "150O .6, 330G 1, 365L 1, 500O -2.6, 590S -1.9, 700O -2.4, 860F 0, 920O .5, 1030G 0", r: "350L 0, 500O 8, 550L 8, 700G -8, 740L -8, 900G 1, 1020G 0" },
    ...benKinh(D, { sx: "150O 1.05, 330G .85, 360L .85, 480O 1.17, 530L 1.17, 680G .94, 850G 1", sy: "150O 1.05, 330G .78, 360L .78, 480O 1.28, 530L 1.28, 680G .92, 850G 1", r: "330G 0, 480O 5, 530L 5, 700G 0" }, "150O -5, 330G 11, 365L 11, 500O -15, 550L -15, 720G 4, 880G 0"),
    ...benKinh(D, { sx: "150O 1.05, 330G .85, 545L .85, 665O 1.17, 710L 1.17, 850G .95, 1000G 1", sy: "150O 1.05, 330G .78, 545L .78, 665O 1.28, 710L 1.28, 850G .94, 1000G 1", r: "530G 0, 665O 5, 710L 5, 870G 0" }, "150O -5, 330G 11, 550L 11, 685O -15, 730L -15, 890G 4, 1020G 0", true),
  }, { tron: true }),
  ve: goc.ve,
};
