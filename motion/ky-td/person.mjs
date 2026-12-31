import { spec } from "./_td.mjs";
import goc, { quay } from "../ky/person.mjs";
export default {
  y: "Người nhún xuống vặn mình lấy đà rồi bật khỏi mặt đất xoay một vòng trên không, đáp xuống nhìn thẳng, khuỵu gối một cái cho vững",
  spec: spec(920, {
    ...quay(920, "150O -45, 570S 374, 720G 360", { tx: "150O -3.5, 190L -3.5, 560S 1.2, 740G 0", sy: "150O .88, 280O 1.04, 440G 1, 560L 1, 640O .88, 800G 1.01, 890G 1", ty: "150L 0, 350O -3.4, 410L -3.4, 560F 0" }, { nga: 9 }),
    dau: { o: "12 3.3333", ty: "150O 1.6, 350O -4, 410L -4, 560F 0, 650O 1.9, 810G -.2, 900G 0", tx: "150O -4.6, 190L -4.6, 320G .4, 470G -1.6, 570S 1.4, 740G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
