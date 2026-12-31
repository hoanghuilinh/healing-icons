import { spec } from "./_td.mjs";
import goc, { nha } from "../ky/house-user-2.mjs";
const DUR = 960, DAU = (d) => `150O 1.5, 185L 1.5, 420O ${d}, 480L ${d}, 610F 1.4, 670O 2.8, 725L 2.8, 860G -.3, 930G 0`, THAN = (d) => `150O 1.3, 185L 1.3, 420O ${d}, 480L ${d}, 610F 1.2, 670O 2.4, 725L 2.4, 860G -.2, 930G 0`;
const sx = "150O 1.05, 185L 1.05, 420O .92, 480L .92, 610F 1, 670O 1.08, 725L 1.08, 860G 1";
export default {
  y: "Người trong nhà đứng hẳn dậy, đầu đội mái nhấc bổng lên cao, rồi mái sập mạnh xuống quá chỗ cũ, ấn người rụt đầu thụp vai, tường đẩy mái về",
  spec: spec(DUR, {
    ...nha(DUR, DAU(-6.6), 2.7, "150O 1.6", 480, "480L -3.9, 610F 3, 660O 3.5, 810G -.5, 910G 0"),
    dau: { o: "12 11", ty: DAU(-6.6) }, than: { o: "12 21.6667", ty: THAN(-5.6), sx }, dauf: { o: "12 11", ty: DAU(-7.8) }, thanf: { o: "12 21.6667", ty: THAN(-6.7), sx },
  }, { tron: true }),
  ve: goc.ve,
};
