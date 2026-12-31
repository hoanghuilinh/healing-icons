import { spec } from "./_td.mjs";
import goc, { caVong } from "../ky/rainbow-cloud.mjs";
const DUR = 980;
export default {
  y: "Mây hít vào nhích lên kéo ba dải cầu vồng co khỏi mặt đất, rồi bật hẳn ra góc dưới, phóng từng dải đổ xuống lần lượt từ trong ra ngoài, dải nào cũng đổ dài quá chân rồi rút về",
  spec: spec(DUR, caVong(DUR, {
    con: [0.46, 0.4, 0.36], luc: (i) => [50 - 25 * i, 235 - 15 * i, 250 + 50 * i, 445 + 65 * i], qua: [0.85, 1.5, 2.3], ve: (i) => 690 + 60 * i,
    may: { sx: "200O 1.08, 250L 1.08, 460O .97, 700G 1.01, 860G 1", sy: "200O .84, 250L .84, 460O 1.05, 700G .98, 860G 1", ty: "200O -1, 250L -1, 460O 2.6, 700G -.3, 860G 0", tx: "200O -.8, 250L -.8, 460O 2.4, 700G -.3, 860G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
