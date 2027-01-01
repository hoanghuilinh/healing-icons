import { spec } from "./_td.mjs";
import goc, { lon, lonKep } from "../ky/message-clip.mjs";
const DUR = 980;
export default {
  y: "Kẹp tuột khỏi góc văng hẳn ra ngoài, vừa bay vừa lộn trọn một vòng, quật trở lại ngoạm góc bong bóng rồi hai vòng dây siết chặt, ấn bong bóng chúi hẳn xuống phía đó rồi bật về",
  spec: spec(DUR, lonKep(DUR, {
    kep: { r: `130S 15, 145L 15, ${lon(145, 15, 530, -367)}, 660G -357, 810G -360`, tx: "140S -.4, 165L -.4, 350O 2.2, 520F -.4, 660G .2, 800G 0", ty: "140S -.4, 165L -.4, 350O 1.2, 520F .3, 660G -.3, 800G 0" },
    siet: ["140S -.7, 505L -.7, 595O 1.1, 645L 1.1, 800G -.2, 920G 0", "140S .4, 505L .4, 595O -.1, 645L -.1, 800G 0"],
    than: { r: "165L 0, 340O -6, 420L -6, 510G -3.5, 615O 9.5, 660L 9.5, 820G -3, 960G 0" }, hep: [5, 9], tan: [660, 890], khe: 1.8,
  }), { tron: true }),
  ve: goc.ve,
};
