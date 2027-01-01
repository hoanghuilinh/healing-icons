import goc, { TEN, cuaO, gon } from "../ky/arrow-door-out.mjs";
import { tenKeo } from "../ky/arrow-diagonal-in.mjs";
import { spec } from "./_td.mjs";
const DUR = 1000;
export default {
  y: "Cánh cửa khép dồn ép mũi tên co rúm trong cổ cửa, rồi cửa bật tung đập vào vách dội hai nhịp, mũi tên phụt bay xa khỏi khung, ngóc đầu hãm lại, cả cửa nảy giật lùi, rồi mũi tên đáp xuống lùi về chỗ",
  spec: gon(spec(DUR, {
    ...tenKeo(DUR, TEN, { mui: "190S -3, 238L -3, 355F 2.6, 405O 3.5, 520L 3.5, 740G -.3, 890G 0", duoi: "190S -.6, 246L -.6, 395F 2, 460O 3.2, 530L 3.2, 750G -.3, 900G 0", cup: "100S 13, 260L 13, 370S -4, 560L -4, 720G 0", nghieng: "380L 0, 490S 13, 540L 13, 720G -3, 870G 0", lech: "300L 0, 450O 1.4, 530L 1.4, 690F -.3, 820G 0" }),
    ...cuaO(DUR, 1, { canh: "190S 13.4, 215L 13.4, 320F 17, 405O 15, 480F 16.9, 560L 16.9, 740G 13, 900G 14.332", rut: "80S 1.6, 310L 1.6, 410S 0", dich: { tx: "190S -.8, 235L -.8, 350O 2.6, 480L 2.6, 700G -.3, 860G 0", ty: "315L 0, 395O -1.6, 485F 0, 540O -.5, 610F 0" } }),
  }, { tron: true })),
  ve: goc.ve,
};
