import { spec } from "./_td.mjs";
import goc, { nenBut } from "../ky/pen-draw.mjs";
const DUR = 1040;
export default {
  y: "Bút nhổ hẳn lên khỏi miệng vòng, khựng trên cao rồi lao xuống nện ngòi vào lòng vòng, vòng phồng căng nẩy lên, miệng toang rộng, mực giật chạy tụt xuống luồn hết đáy, bút dội lên một nhịp nhỏ rồi về, mực chạy ngược lên khép miệng",
  spec: spec(DUR, nenBut(DUR, { chui: 290,
    but: { x: "200S 3.2, 245L 3.3, 350F -.7, 480L -.7, 640O 1.1, 800F 0", y: "200S -4, 245L -4.2, 350F 2.3, 385O 1.9, 480L 1.9, 640O -1.8, 800F .35, 900G 0", r: "200S 12, 245L 12, 350F -11, 480L -11, 640G 4, 800G 0" },
    muc: ["245L 0, 350L 1, 480O 6, 510L 6, 1020S 0", "245L 0, 315G 4, 560L 4, 1020S 0"], duoi: "210S -3, 350L -3, 490L 5.8, 525O 6.4, 545L 6.4, 770G -.8, 920G 0",
    vong: { s: "200S .92, 350L .92, 450O 1.1, 510L 1.1, 720G .97, 900G 1", ty: "345L 0, 375O .9, 520G -1, 735G 0, 798L 0, 825O .5, 930G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
