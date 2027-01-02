import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/hourglass.mjs";
const DUR = 1000;
// Co quanh tâm nên bù 10 x phần bẹp: đế luôn đứng trên mặt bàn lúc nhún và lúc đáp.
const SY = "170G .8, 245O 1.05, 320G 1, 590L 1, 660O .82, 800G 1.03, 920G 1";
const sy = doc("sy", SY, DUR), nay = doc("ty", "660L 0, 750O -.9, 850F 0", DUR);
// Bay theo đường ném thật: cao nhất đúng lúc nằm ngang, khi đó vật thấp nhất nên được nhấc cao nhất.
const cao = (t) => { const u = Math.min(1, Math.max(0, (t - 200) / 390)); return nay(t) - 16.8 * u * (1 - u); };
export default {
  y: "Đồng hồ cát nhún thụp xuống rồi bật tung lên cao, lộn đúng nửa vòng giữa không trung, rơi nện xuống bằng đầu kia, bẹp hẳn lại rồi nẩy nhẹ và đứng yên",
  spec: spec(DUR, {
    than: { o: "12 12", deu: 180, r: "200L 0, 250S 18, 540L 162, 590S 180", ty: ghi((t) => cao(t) + 10 * (1 - sy(t)), DUR), sy: SY, sx: "170G 1.08, 245O .97, 320G 1, 590L 1, 660O 1.08, 800G .99, 920G 1" },
  }),
  ve: goc.ve,
};
