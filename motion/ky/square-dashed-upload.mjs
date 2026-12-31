import { spec, net } from "./_dung.mjs";
import { khungBon, veBon, tenDung } from "./square-dashed-download.mjs";
export default {
  y: "Mũi tên nén xuống, bốn góc khung nét đứt nới ra, mũi tên phóng vọt lên kéo đuôi theo thì khung ôm lại, cạnh trên bị đẩy vồng lên rồi về",
  spec: spec(880, {
    ...tenDung([[180, "O", 3.2, 0.8], [220, "L", 3.2, 0.8], [345, "S", -2.6667, -2.1333], [430, "L", -2.6667, -3.2], [640, "G", 0.4, 0.4], [790, "G", 0, 0]], -1),
    ...khungBon([[50, "L", 0, 0, 0, 0, 0, 0], [220, "O", -1.2667, -1.2667, 1.2667, 1.2667, 0, 0], [320, "L", -1.2667, -1.2667, 1.2667, 1.2667, 0, 0], [420, "O", 0.5333, -1.6, -0.5333, -0.5333, 6, 0], [455, "L", 0.5333, -1.6, -0.5333, -0.5333, 6, 0], [645, "G", -0.16, 0.3333, 0.16, 0.16, -1.5, 0], [795, "G", 0, 0, 0, 0, 0, 0]]),
  }),
  ve: veBon((c) => net("ten", "M8.3333 11.3333L12 7.6667L15.6667 11.3333", c) + net("cuong", "M12 7.6667V17", c)),
};
