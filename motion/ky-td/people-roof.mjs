import { spec } from "./_td.mjs";
import goc from "../ky/people-roof.mjs";
export default {
  y: "Mái nhà nhấc lên lấy đà rồi hạ sập xuống che, hai người thụp hẳn đầu co vai chụm lại dưới mái, êm rồi thì mái bật lên cao, hai người ló đầu nhìn theo",
  spec: spec(960, {
    mai: { o: "12 5.6667", ty: "110O -1.6, 300F 5.2, 380O 4.7, 470L 4.7, 650O -2.4, 860G 0" },
    vai1: { o: "7 22.3333", ty: "90L 0, 290G 1.8, 490L 1.8, 700G 0", sy: "90L 1, 290G .8, 480L .8, 680G 1.12, 850G 1", sx: "90L 1, 290G 1.03, 480L 1.03, 680G .97, 850G 1" },
    dau1: { o: "7 11", ty: "90L 0, 290G 3.35, 480L 3.35, 690G -1.8, 870G 0", tx: "90L 0, 290G .85, 480L .85, 690G -.3, 870G 0" },
    vai2: { o: "17 22.3333", ty: "90L 0, 290G 1.8, 490L 1.8, 700G 0", sy: "110L 1, 310G .8, 505L .8, 710G 1.12, 880G 1", sx: "110L 1, 310G 1.03, 505L 1.03, 710G .97, 880G 1" },
    dau2: { o: "17 11", ty: "105L 0, 310G 3.35, 495L 3.35, 715G -1.8, 890G 0", tx: "105L 0, 310G -.85, 495L -.85, 715G .3, 890G 0" },
  }),
  ve: goc.ve,
};
