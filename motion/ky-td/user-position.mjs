import { spec } from "./_td.mjs";
import goc, { vanh } from "../ky/user-position.mjs";
export default {
  y: "Người nhún sâu, vành dưới chân thu lại chờ, bật nhảy bổng lên nghiêng mình rồi giậm mạnh hai chân xuống đúng tâm, vành bung rộng ra ngoài như gợn sóng, co về ôm chân, đầu lắc xác nhận: đứng đúng chỗ này",
  spec: spec(960, {
    ...vanh(960, "150G -2.6, 371L -2.6, 480O 3.4, 505L 3.4, 660G -1, 790G 0", "150G -.12, 371L -.12, 470O 1.1, 505L 1.1, 660G -.12, 790G 0"),
    than: { o: "12 20.6667", sy: "150G .84, 185L .84, 290O 1.04, 365F 1.02, 400O .82, 435L .82, 580G 1.04, 680G .98, 800G 1", sx: "150G 1.07, 185L 1.07, 290O .96, 365F .97, 400O 1.12, 435L 1.12, 580G .98, 680G 1", ty: "185L 0, 290O -2.8, 310L -2.8, 365F 0", r: "150G 5, 185L 5, 290O -12, 310L -12, 365F 0" },
    dau: { o: "12 5", up: "than", ty: "120G -.3, 325L -.3, 362F -.9, 460L -.9, 580G 0", tx: "150G .5, 185L .5, 290O -.9, 370F .2, 450G 0, 525S -1.3, 610S 1.2, 685S -.4, 780S 0" },
  }, { tron: true }),
  ve: goc.ve,
};
