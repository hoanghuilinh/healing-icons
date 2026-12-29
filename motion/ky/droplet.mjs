import { spec, net, mang, mo, khoet } from "./_dung.mjs";
// Giọt nước chia ở chỗ bụng rộng nhất (y 10,733), nơi thành giọt thẳng đứng: chóp và bụng co giãn khác nhau mà viền vẫn liền.
const CHOP = "M3.5 10.733C3.5 6.542 6.583 4.75 9 1.75C11.417 4.75 14.5 6.542 14.5 10.733", BUNG = "M3.5 10.733C3.5 13.78 5.962 16.25 9 16.25C12.038 16.25 14.5 13.78 14.5 10.733";
// Mảng tô: hai nửa lấn nhau 2 đơn vị, phần lấn lùi vào 1 đơn vị.
const CHOPN = CHOP + "L13.4 12.7H4.6Z", BUNGN = BUNG + "L13.4 9.6H4.6Z";
const CHOPT = "M2.75 10.733C2.75 7.302 4.599 5.376 6.556 3.336C7.179 2.686 7.824 2.013 8.416 1.279C8.7 .925 9.3 .925 9.584 1.279C10.175 2.014 10.82 2.686 11.444 3.336C13.401 5.376 15.25 7.302 15.25 10.733L14.1 12.7H3.9Z", BUNGT = "M2.75 10.733C2.75 14.189 5.554 17 9 17C12.446 17 15.25 14.189 15.25 10.733L14.1 9.4H3.9Z";
const SANG = "M9 13.25C7.6216 13.25 6.5 12.1211 6.5 10.7334", SANGT = "M9 13.75C7.345 13.75 6 12.397 6 10.733";
const RANH = `<path data-part="sang" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${SANGT}"/>`;
const nets = () => net("bung", BUNG) + net("chop", CHOP);
export default {
  y: "Giọt nước co tròn đọng ở trên cao, trĩu dài ra rồi rơi xuống bẹp bụng, chóp sụp theo sau, vệt sáng sóng sánh rồi giọt căng lại",
  spec: spec(860, {
    // Chạm đất ở 350 ms: từ đó đáy đứng yên (y 17,6), ty và sy của bụng cùng đi đều để đáy không trôi.
    root: { o: "9 10.733", ty: "160G -1.35, 200G -1.35, 350G .55, 450L 1.85, 500G 1.85, 650G -.3, 790G 0", sx: "160G 1.07, 200G 1.07, 350G .87, 450O 1.15, 500G 1.15, 650G .96, 790G 1" },
    chop: { o: "9 10.733", sy: "160G .88, 200G .88, 350G 1.12, 400G 1.1, 500O .84, 540G .84, 690G 1.05, 810G 1" },
    bung: { o: "9 10.733", sy: "160G .92, 200G .92, 350G 1, 450L .8, 500G .8, 650G 1.04, 790G 1" },
    sang: { o: "9 10.733", r: "200G 8, 350G 14, 500O -26, 690G 6, 820G 0", sy: "160G .92, 200G .92, 350G 1, 450L .84, 500G .84, 650G 1.04, 790G 1" },
  }),
  ve: {
    outline: net("sang", SANG, 2) + nets(),
    "outline-duo": mo(0.3, mang("bung", BUNGN, 2), mang("chop", CHOPN, 2)) + net("sang", SANG) + nets(),
    fill: khoet(RANH, mang("bung", BUNGT) + mang("chop", CHOPT)),
    "fill-duo": mo(0.4, mang("bung", BUNGT, 2), mang("chop", CHOPT, 2)) + net("sang", SANGT),
  },
};
