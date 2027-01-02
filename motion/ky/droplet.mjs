import { spec, net, mang, mo, khoet } from "./_dung.mjs";
// Giọt nước chia ở chỗ bụng rộng nhất (y 10,733), nơi thành giọt thẳng đứng: chóp và bụng co giãn khác nhau mà viền vẫn liền.
const CHOP = "M4.6667 14.3107C4.6667 8.7227 8.7773 6.3333 12 2.3333C15.2227 6.3333 19.3333 8.7227 19.3333 14.3107", BUNG = "M4.6667 14.3107C4.6667 18.3733 7.9493 21.6667 12 21.6667C16.0507 21.6667 19.3333 18.3733 19.3333 14.3107";
// Mảng tô: hai nửa lấn nhau 2 đơn vị, phần lấn lùi vào 1 đơn vị.
const CHOPN = CHOP + "L17.8667 16.9333H6.1333Z", BUNGN = BUNG + "L17.8667 12.8H6.1333Z";
const CHOPT = "M3.6667 14.3107C3.6667 9.736 6.132 7.168 8.7413 4.448C9.572 3.5813 10.432 2.684 11.2213 1.7053C11.6 1.2333 12.4 1.2333 12.7787 1.7053C13.5667 2.6853 14.4267 3.5813 15.2587 4.448C17.868 7.168 20.3333 9.736 20.3333 14.3107L18.8 16.9333H5.2Z", BUNGT = "M3.6667 14.3107C3.6667 18.9187 7.4053 22.6667 12 22.6667C16.5947 22.6667 20.3333 18.9187 20.3333 14.3107L18.8 12.5333H5.2Z";
const SANG = "M12 17.6667C10.1621 17.6667 8.6667 16.1615 8.6667 14.3112", SANGT = "M12 18.3333C9.7933 18.3333 8 16.5293 8 14.3107";
const RANH = `<path data-part="sang" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${SANGT}"/>`;
const nets = () => net("bung", BUNG) + net("chop", CHOP);
export default {
  y: "Giọt nước co tròn đọng ở trên cao, trĩu dài ra rồi rơi xuống bẹp bụng, chóp sụp theo sau, vệt sáng sóng sánh rồi giọt căng lại",
  spec: spec(860, {
    // Chạm đất ở 350 ms: từ đó đáy đứng yên (y 17,6), ty và sy của bụng cùng đi đều để đáy không trôi.
    root: { o: "12 14.3107", ty: "160S -1.6, 200S -1.85, 350F .7333, 450L 2.4667, 500G 2.4667, 650G -.4, 790G 0", sx: "160S 1.07, 200S 1.05, 350F .9, 450O 1.1, 500G 1.1, 650G .96, 790G 1" },
    chop: { o: "12 14.3107", sy: "160S .88, 200S .91, 350F 1.12, 400G 1.1, 500O .84, 540G .84, 690G 1.05, 810G 1" },
    bung: { o: "12 14.3107", sy: "160S .92, 200S .95, 350F 1, 450L .8, 500G .8, 650G 1.04, 790G 1" },
    sang: { o: "12 14.3107", r: "200G 8, 350F 14, 500O -26, 690G 6, 820G 0", sy: "160S .92, 200S .95, 350F 1, 450L .84, 500G .84, 650G 1.04, 790G 1" },
  }),
  ve: {
    outline: net("sang", SANG, 2) + nets(),
    "outline-duo": mo(0.3, mang("bung", BUNGN, 2), mang("chop", CHOPN, 2)) + net("sang", SANG) + nets(),
    fill: khoet(RANH, mang("bung", BUNGT) + mang("chop", CHOPT)),
    "fill-duo": mo(0.4, mang("bung", BUNGT, 2), mang("chop", CHOPT, 2)) + net("sang", SANGT),
  },
};
