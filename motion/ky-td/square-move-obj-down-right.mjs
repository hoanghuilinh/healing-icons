import { cuaQuat } from "../ky/square-move-obj-down-right.mjs";
import { roi } from "../ky/square-caret-down.mjs";
export default {
  y: "Cánh cửa nặng treo bản lề ở vách trên: mũi tên lùi đuôi tựa vào cửa, cửa quất bật tung gần một phần tư vòng, mặt cửa đập đúng vào đuôi tên hất mũi tên văng dồn vào góc dưới phải, căn phòng bị tông bay chúi hẳn một góc rồi lăn về, cửa sập vào khung cửa làm phòng ngả ngược lại, cửa nẩy hé ra rồi khép",
  ...cuaQuat(1060, {
    mo: `175L 0, ${roi(175, 0, 285, 42)}, 322L 64, 410O 80, 480L 80, ${roi(480, 80, 680, 0)}, 765O 15, 880S 0`,
    ten: { mui: "160S -.8, 250L -.8, 348O 1.9, 415L 1.9, 600S -.6, 760S .3, 910S 0", duoi: "160S -.8, 250L -.8, 360O 2.8, 415L 2.8, 620S -.4, 770S .3, 910S 0", cup: "260L 0, 355O 4, 430L 4, 620S 0" },
    h: { tx: "308L 0, 410O 4.3, 445L 4.3, 600S -.2, 680L 0, 755O -2.4, 920S 0", ty: "308L 0, 410O 4.3, 445L 4.3, 600S -.2, 680L 0, 755O -1.4, 920S 0", r: "308L 0, 410O 10, 445L 10, 600S 0, 680L 0, 755O -8, 860S 2, 970S 0" }, cach: 0.8,
  }),
};
