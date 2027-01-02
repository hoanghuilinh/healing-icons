import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { VO, KHOI } from "./layout-move-to-bottom.mjs";
// Ba vạch là ba món trên ba nấc kệ. Mọi thứ chỉ dời và bẹp nhẹ, không cần dáng nào.
const Y = [8.3333, 12, 15.6667], n4 = (v) => +v.toFixed(4);
const PHU = "M5 3.6667H11V20.3333H5C3.5272 20.3333 2.3333 19.1395 2.3333 17.6667V6.3333C2.3333 4.8606 3.5272 3.6667 5 3.6667Z";
const PHAI = "M19 2.6667H12V21.3333H19C21.0223 21.3333 22.6667 19.6888 22.6667 17.6667V6.3333C22.6667 4.3112 21.0223 2.6667 19 2.6667Z", TRAI = "M5 2.6667C2.9779 2.6667 1.3333 4.3112 1.3333 6.3333V17.6667C1.3333 19.6888 2.9779 21.3333 5 21.3333H12V2.6667Z";
const LONG = "M12 4.6667H19C19.9187 4.6667 20.6667 5.4147 20.6667 6.3333V17.6667C20.6667 18.5853 19.9187 19.3333 19 19.3333H12Z";
/** mon: ba bộ mốc [{ ty, tx, r }] của món trên, giữa, dưới; hop: cả hộp, tâm `o`. */
export const keDo = (dur, { mon, hop: { o = "12 12", ...hop } }) => {
  const dong = (f, a, b) => Y.map((y, i) => f("m" + i, `M${n4(a)} ${y}H${n4(b)}`)).join("");
  return {
    spec: spec(dur, { hop: { o, ...hop }, ...Object.fromEntries(mon.map((m, i) => ["m" + i, { o: `6.6667 ${Y[i]}`, up: "hop", ...m }])) }, { tron: true }),
    ve: {
      outline: net("hop", "M11 3.6667V20.3333", 2) + net("hop", VO) + dong((p, d) => net(p, d, 2), 5.6667, 7.6667),
      "outline-duo": mang("hop", PHU, 2, 'opacity=".3"') + net("hop", "M11 3.6667V20.3333") + net("hop", VO) + dong((p, d) => net(p, d), 5.6667, 7.6667),
      fill: khoet(den("hop", LONG) + dong((p, d) => netDen(p, d), 5.6667, 7.6667), mang("hop", KHOI)),
      "fill-duo": mang("hop", PHAI) + mang("hop", TRAI, 2, 'opacity=".4"') + dong((p, d) => net(p, d), 5, 8.3333),
    },
  };
};
export default {
  y: "Kệ rơi đồ: ba món trong khoang trái tuột khỏi kệ, món dưới rơi trước, hai món trên rơi theo, chồng khít thành một đống dưới đáy làm hộp lún xuống, rồi hộp nẩy lên hất cả ba món bay về đúng nấc của mình",
  ...keDo(960, {
    mon: [
      { ty: "110S -.7, 185L -.7, 410F 4.1, 455O 3.6, 505F 4.1, 545L 4.1, 720O -.75, 850S 0", r: "185L 0, 300S -9, 410F 0, 560L 0, 660S 8, 800S 0" },
      { ty: "100S -.5, 140L -.5, 330F 3, 372O 2.7, 410F 3, 545L 3, 700O -.55, 820S 0", r: "140L 0, 240S 8, 330F 0" },
      { ty: "90S -.3, 105L -.3, 245F 1.9, 285O 1.5, 325F 1.9, 545L 1.9, 680O -.4, 790S 0" },
    ],
    hop: { ty: "90S 0, 243L 0, 275O .3, 328L .2, 360O .6, 408L .5, 470O 1.05, 520L 1.05, 610O -1, 740F .25, 850S 0" },
  }),
};
