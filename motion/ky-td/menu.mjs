import { dayDan, gay } from "../ky/menu.mjs";
const k = { keo: 105, giu: 14, nua: 68, tat: 0.56 };
const { spec, ve } = dayDan(960, [gay(16, 3.8, 5.6, k), gay(128, 3.8, 3.6, k), gay(240, 5.6, 3.4, k)], { ty: "230L 0, 345S .9, 430S -.7, 620S .2, 800S 0" }, 15, 0.8);
export default {
  y: "Ba dây đàn: một ngón tay vuốt mạnh từ trên xuống, móc từng dây trĩu nhọn rồi tuột ra, dây trên bật vọt khỏi nóc khung, dây dưới bị kéo căng quá đáy khung, cả đàn nhún theo cú vuốt cuối, tiếng rung tắt dần rồi ba dây căng thẳng lại",
  spec, ve,
};
