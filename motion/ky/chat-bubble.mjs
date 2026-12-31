import { spec, net, mang, mo } from "./_dung.mjs";
// Khung bong bóng chia góc và cạnh: góc chỉ dời, cạnh chỉ dài ngắn dọc theo chính nó, nên nét luôn dày đều. Đuôi không có động tác.
// Mỗi nhịp nói: [ms, đường cong, mép trên dời, mép phải dời]. Mím lại, há "a" (cao, hẹp), bành "e" (thấp, rộng), há nhỏ, yên.
const NOI = [[130, "O", 1.3333, 0.4], [280, "O", -2.3333, -1.7333], [440, "G", 2.1333, 1.4667], [600, "G", -0.8, -0.5333], [760, "G", 0, 0]];
const m = (f) => NOI.map(([t, e, y, x]) => `${t}${e} ${+f(y, x).toFixed(4)}`).join();
const len = (y) => y, ngang = (y, x) => x;
const GTT = "M3 6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667", GTP = "M18.3333 3.6667a2.6667 2.6667 0 0 1 2.6667 2.6667", GDP = "M21 15a2.6667 2.6667 0 0 1-2.6667 2.6667", DUOI = "M3 21.6667L8 17.6667", BE = 'style="stroke-linecap:butt"';
const NETS = net("gtt", GTT) + net("ct", "M5.6667 3.6667H18.3333", 1, BE) + net("gtp", GTP) + net("cp", "M21 6.3333V15", 1, BE) + net("gdp", GDP) + net("cd", "M18.3333 17.6667H8", 1, BE) + net("cl", "M3 6.3333V21.6667", 1, BE) + net("duoi", DUOI);
// Cạnh cắt phẳng, đầu tròn của góc và đuôi che chỗ nối. Mảng tô: thân co giãn quanh góc dưới trái, đuôi là mảnh riêng đứng yên, chồng vào trong thân.
const THAN = "M5.6667 2.6667C3.6413 2.6667 2 4.308 2 6.3333V17.7333H7.8V18.6667H18.3333C20.3587 18.6667 22 17.0253 22 15V6.3333C22 4.308 20.3587 2.6667 18.3333 2.6667Z";
const CHOP = "M2 17.3333V21.6667C2 22.0507 2.22 22.4013 2.5667 22.568C2.9133 22.7347 3.324 22.688 3.6253 22.448L8.3507 18.6667V17.3333H10.6667V14H3.3333V17.3333Z";
export default {
  y: "Bong bóng nói thành tiếng: thân há cao rồi bành rộng theo từng nhịp như cái miệng, đuôi đứng yên chỉ vào người nói",
  spec: spec(860, {
    gtt: { o: "3 17.6667", ty: m(len) },
    gtp: { o: "3 17.6667", ty: m(len), tx: m(ngang) },
    gdp: { o: "3 17.6667", tx: m(ngang) },
    ct: { o: "5.6667 3.6667", ty: m(len), sx: m((y, x) => 1 + x / 12.6667) },
    cp: { o: "21 15", tx: m(ngang), sy: m((y) => 1 - y / 8.6667) },
    cd: { o: "8 17.6667", sx: m((y, x) => 1 + x / 10.3333) },
    cl: { o: "3 21.6667", sy: m((y) => 1 - y / 15.3333) },
    than: { o: "2 18.6667", sx: m((y, x) => 1 + x / 20), sy: m((y) => 1 - y / 16) },
    nen: { o: "3 17.6667", sx: m((y, x) => 1 + x / 18), sy: m((y) => 1 - y / 14) },
  }, { tron: true }),
  ve: {
    outline: NETS,
    "outline-duo": mo(0.3, mang("nen", "M18.3333 3.6667H5.6667C4.1933 3.6667 3 4.86 3 6.3333V17.6667H18.3333C19.8067 17.6667 21 16.4733 21 15V6.3333C21 4.86 19.8067 3.6667 18.3333 3.6667Z", 2), mang("duoi", "M3 16.8V21.6667L8 17.6667V16H10.6667V14H4.3333V16.8Z", 2)) + NETS,
    fill: mang("than", THAN) + mang("duoi", CHOP),
    "fill-duo": mo(0.4, mang("than", THAN, 2), mang("duoi", CHOP, 2)),
  },
};
