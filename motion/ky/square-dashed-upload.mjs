import { spec, net } from "./_dung.mjs";
import { khungBon, veBon, tenDung } from "./square-dashed-download.mjs";
export default {
  y: "Mũi tên nén xuống, bốn góc khung nét đứt nới ra, mũi tên phóng vọt lên kéo đuôi theo thì khung ôm lại, cạnh trên bị đẩy vồng lên rồi về",
  spec: spec(880, {
    ...tenDung([[180, "O", 2.4, 0.6], [220, "L", 2.4, 0.6], [345, "S", -2, -1.6], [430, "L", -2, -2.4], [640, "G", 0.3, 0.3], [790, "G", 0, 0]], -1),
    ...khungBon([[50, "L", 0, 0, 0, 0, 0, 0], [220, "O", -0.95, -0.95, 0.95, 0.95, 0, 0], [295, "L", -0.95, -0.95, 0.95, 0.95, 0, 0], [420, "O", 0.4, -1.2, -0.4, -0.4, 6, 0], [455, "L", 0.4, -1.2, -0.4, -0.4, 6, 0], [645, "G", -0.12, 0.25, 0.12, 0.12, -1.5, 0], [795, "G", 0, 0, 0, 0, 0, 0]]),
  }),
  ve: veBon((c) => net("ten", "M6.25 8.5L9 5.75L11.75 8.5", c) + net("cuong", "M9 5.75V12.75", c)),
};
