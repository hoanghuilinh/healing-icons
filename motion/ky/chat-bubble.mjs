import { spec, net, mang, mo } from "./_dung.mjs";
// Khung bong bóng chia góc và cạnh: góc chỉ dời, cạnh chỉ dài ngắn dọc theo chính nó, nên nét luôn dày đều. Đuôi không có động tác.
// Mỗi nhịp nói: [ms, đường cong, mép trên dời, mép phải dời]. Mím lại, há "a" (cao, hẹp), bành "e" (thấp, rộng), há nhỏ, yên.
const NOI = [[130, "O", 1, 0.3], [280, "O", -1.75, -1.3], [440, "G", 1.6, 1.1], [600, "G", -0.6, -0.4], [760, "G", 0, 0]];
const m = (f) => NOI.map(([t, e, y, x]) => `${t}${e} ${+f(y, x).toFixed(4)}`).join();
const len = (y) => y, ngang = (y, x) => x;
const GTT = "M2.25 4.75a2 2 0 0 1 2-2", GTP = "M13.75 2.75a2 2 0 0 1 2 2", GDP = "M15.75 11.25a2 2 0 0 1-2 2", DUOI = "M2.25 16.25L6 13.25", BE = 'style="stroke-linecap:butt"';
const NETS = net("gtt", GTT) + net("ct", "M4.25 2.75H13.75", 1, BE) + net("gtp", GTP) + net("cp", "M15.75 4.75V11.25", 1, BE) + net("gdp", GDP) + net("cd", "M13.75 13.25H6", 1, BE) + net("cl", "M2.25 4.75V16.25", 1, BE) + net("duoi", DUOI);
// Cạnh cắt phẳng, đầu tròn của góc và đuôi che chỗ nối. Mảng tô: thân co giãn quanh góc dưới trái, đuôi là mảnh riêng đứng yên, chồng vào trong thân.
const THAN = "M4.25 2C2.731 2 1.5 3.231 1.5 4.75V13.3H5.85V14H13.75C15.269 14 16.5 12.769 16.5 11.25V4.75C16.5 3.231 15.269 2 13.75 2Z";
const CHOP = "M1.5 13V16.25C1.5 16.538 1.665 16.801 1.925 16.926C2.185 17.051 2.493 17.016 2.719 16.836L6.263 14V13H8V10.5H2.5V13Z";
export default {
  y: "Bong bóng nói thành tiếng: thân há cao rồi bành rộng theo từng nhịp như cái miệng, đuôi đứng yên chỉ vào người nói",
  spec: spec(860, {
    gtt: { o: "2.25 13.25", ty: m(len) },
    gtp: { o: "2.25 13.25", ty: m(len), tx: m(ngang) },
    gdp: { o: "2.25 13.25", tx: m(ngang) },
    ct: { o: "4.25 2.75", ty: m(len), sx: m((y, x) => 1 + x / 9.5) },
    cp: { o: "15.75 11.25", tx: m(ngang), sy: m((y) => 1 - y / 6.5) },
    cd: { o: "6 13.25", sx: m((y, x) => 1 + x / 7.75) },
    cl: { o: "2.25 16.25", sy: m((y) => 1 - y / 11.5) },
    than: { o: "1.5 14", sx: m((y, x) => 1 + x / 15), sy: m((y) => 1 - y / 12) },
    nen: { o: "2.25 13.25", sx: m((y, x) => 1 + x / 13.5), sy: m((y) => 1 - y / 10.5) },
  }, { tron: true }),
  ve: {
    outline: NETS,
    "outline-duo": mo(0.3, mang("nen", "M13.75 2.75H4.25C3.145 2.75 2.25 3.645 2.25 4.75V13.25H13.75C14.855 13.25 15.75 12.355 15.75 11.25V4.75C15.75 3.645 14.855 2.75 13.75 2.75Z", 2), mang("duoi", "M2.25 12.6V16.25L6 13.25V12H8V10.5H3.25V12.6Z", 2)) + NETS,
    fill: mang("than", THAN) + mang("duoi", CHOP),
    "fill-duo": mo(0.4, mang("than", THAN, 2), mang("duoi", CHOP, 2)),
  },
};
