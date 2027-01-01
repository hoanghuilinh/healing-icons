import { spec } from "./_td.mjs";
import goc, { HINH, voiNuoc } from "../ky/arrow-turn-right-2.mjs";
const DUR = 1250;
export default {
  y: "Nước tuôn qua ống hai đợt: cột nước dâng vọt khỏi miệng ống, đổ ập xuống rồi ngoặt ngang thành bướu sóng hất mũi vọt ra ngoài khung như vòi nước mất người giữ, đợt sau dội tới quật mũi xuống, rồi sóng sánh rút về phẳng lặng",
  spec: spec(DUR, voiNuoc(DUR, HINH, {
    mui: "180S -6, 230L -6, 420S 2.6, 520S 2.2, 660S 3.8, 880S -1.2, 1080S 0", duoi: "180S -5.6, 215L -5.6, 325F 2.4, 400O 2.8, 500S -1, 600F 2.4, 800S -1.4, 1020S 0",
    x: "325S 0, 660S 1.6, 880S -.4, 1080S 0", y: "215L 0, 325F 2, 480S -1, 600S .8, 800S 0"
  }, [{ tu: 16 }, { tu: 37, lat: true }]), { tron: true }),
  ve: goc.ve,
};
