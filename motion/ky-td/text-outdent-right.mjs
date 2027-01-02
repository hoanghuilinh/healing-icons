import { thutLe } from "../ky/text-outdent-left.mjs";
import goc from "../ky/text-outdent-right.mjs";
export default {
  y: "Dồn xe: hai dòng giữa lùi ra khỏi lề trái, dòng trên phóng đi trước húc vào cánh trên làm mũi vẹo hẳn đi, dòng dưới tới muộn mà chạy nhanh hơn, húc cánh dưới bẻ mũi thẳng lại và hất nó bay ra ngoài bên phải, rồi hai dòng dội lùi về lề, mũi trôi về",
  spec: thutLe(960, 1, { tx: "247L 0, 325O 1.6, 360L 1.6, 455O 5.3, 515L 5.3, 715S -.9, 870S 0", r: "247L 0, 325O 16, 360L 16, 455O -12, 520L -10, 700S 6, 860S 0" }, [
    { goc: "135S -1.4, 165L -1.4, 290S 4, 360S 4, 450S 3, 690S -.8, 850S 0", ngon: "135S -1.2, 155L -1.2, 247F 2.7, 325O 5.5, 360L 5.3, 520S 2.2, 710S -.8, 870S 0" },
    { goc: "165S -2, 240L -2, 390S 5.5, 480S 6.6, 710S -1, 880S 0", ngon: "165S -1.9, 225L -1.9, 355F 2.9, 440O 7.8, 490L 7.8, 725S -1, 890S 0" },
  ]),
  ve: goc.ve,
};
