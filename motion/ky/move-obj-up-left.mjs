import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { hinhTheo, vatTheo, veTheo } from "./follow-obj-down.mjs";
export const H = hinhTheo([-1, -1], true);
/** Mũi tên là sợi dây giật, ô vuông là con quay. r về bội của 90 độ. */
export const quay = (dur, ten, vat) => spec(dur, { ...nhe(tenKeo(dur, H.ten, ten)), ...vatTheo(dur, H, vat) }, { tron: true });
export default {
  y: "Ô vuông là con quay: mũi tên rê sang bên tì đuôi vào mé trên, ô vặn ngược như quấn dây, rồi mũi tên giật phắt ra góc, ô xoay tít chạy theo sau mũi tên, chậm dần, lảo đảo rồi đứng yên",
  spec: quay(980, {
    mui: "165S -1, 205L -1, 320O 3.1, 500L 3.1, 720G -.35, 880G 0", duoi: "165S -1.9, 205L -1.9, 330O 3.9, 500L 3.9, 730G -.35, 890G 0", lech: "165S 1.9, 205L 1.9, 310O 0", cup: "205L 0, 290O 12, 430S 0",
  }, { doc: "212L 0, 440O 3.6, 520L 3.6, 740G -.4, 890G 0", r: "90L 0, 165S 16, 205L 16, 222L 10, 239L -4, 365L -150, 521O -192, 660S -174, 790S -180" }),
  ve: veTheo(H),
};
