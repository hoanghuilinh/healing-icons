import { spec, net, mang, khoet } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { netDen } from "./file.mjs";
const CUNG = "M18.6547 19c1.852-1.7613 3.012-4.2427 3.012-7 0-5.3387-4.328-9.6667-9.6667-9.6667S2.3333 6.6613 2.3333 12c0 2.7573 1.16 5.2387 3.012 7", KIM = "M12 12 8 8";
const DIA = "m12 1.3333C6.1185 1.3333 1.3333 6.1185 1.3333 12c0 2.9433 1.1797 5.6868 3.3229 7.7247.1849.1771.4323.2753.6888.2753h13.3099c.2565 0 .5039-.0983.6888-.2753 2.1432-2.0377 3.3229-4.7812 3.3229-7.7247 0-5.8815-4.7852-10.6667-10.6667-10.6667Z";
const TRON = "M2.3333 12a9.6667 9.6667 0 1 1 19.3333 0a9.6667 9.6667 0 1 1-19.3333 0Z";
/** Nồi áp suất: kim là góc quay của kim so với lúc nghỉ, mat: kênh cả mặt đồng hồ (o: gốc, nên ở đế 12 20), deu 360 khi kim quay trọn vòng. Mốc đếm bằng khung 60 Hz. */
export const noiApSuat = (dur, kim, { o = "12 20", ...mat }, deu) => spec(dur, { root: { o, ...Object.fromEntries(Object.entries(mat).map(([k, m]) => [k, k60(m)])) }, kim: { o: "12 12", ...(deu ? { deu } : {}), r: k60(kim) } });
export const veNoi = {
  outline: net("vo", CUNG) + net("kim", KIM, 2), "outline-duo": mang("vo", TRON, 2, 'opacity=".3"') + net("vo", CUNG) + net("kim", KIM),
  fill: khoet(netDen("kim", KIM), mang("vo", DIA)), "fill-duo": mang("vo", DIA, 2, 'opacity=".4"') + net("kim", KIM),
};
export default {
  y: "Nồi áp suất: kim nhích lên ba nấc, mỗi nấc cả mặt đồng hồ phồng thêm và rung mạnh hơn, tới đỉnh thì run bần bật rồi xì, mặt đồng hồ xẹp bẹp xuống lắc lư, kim tụt hẳn về, rồi phồng lại như cũ",
  spec: noiApSuat(1000, "5S -12, 9S 36, 12L 33, 16S 80, 19L 77, 23S 126, 25S 118, 27S 126, 29S 120, 41S -22, 49S 7, 57S 0", {
    sy: "5S .93, 9S 1, 12S .97, 16S 1.035, 19S 1, 23S 1.06, 29L 1.06, 37S .8, 46S 1.03, 56S 1", sx: "5S 1.04, 9S .99, 12S 1, 16S 1.02, 19S 1.01, 23S 1.05, 29L 1.05, 37S 1.055, 46S .98, 56S 1",
    r: "7L 0, 9S 1.5, 11S -1, 13S 0, 14L 0, 16S 2.5, 18S -2, 20S 0, 21L 0, 23S 3, 25S -3, 27S 3, 29S -3, 35S 4, 42S -6, 49S 2, 56S 0",
  }),
  ve: veNoi,
};
