import { gocTheo } from "../ky/arrow-corner-bottom-left.mjs";
import goc, { HUONG } from "../ky/arrow-corner-up-left.mjs";
export default {
  y: "Hai mũi co rúm, cả hình thu mình lùi sâu về góc, rồi mũi trên bung vọt lên giật hình ngả theo, mũi trái bung ra sau kéo hình ngả lại, cả hai thu về",
  spec: gocTheo(900, HUONG, {
    b: "190S -2.6, 240L -2.6, 345O 3, 440L 3, 640G -.7, 820G 0",
    a: "205S -2.6, 345L -2.6, 450O 3, 530L 3, 720G -.7, 880G 0",
    root: { tx: "200S 2.4, 345L 2.4, 450O -1.1, 530L -1.1, 720G .3, 880G 0", ty: "200S 2.4, 240L 2.4, 345O -1.1, 440L -1.1, 640G .3, 820G 0", r: "240L 0, 345O 6, 375L 6, 470O -5, 530L -5, 720G 1, 880G 0" },
  }),
  ve: goc.ve,
};
