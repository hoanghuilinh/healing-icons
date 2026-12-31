import { spec, net, mo } from "./_dung.mjs";
const DOC = "M12 4.3333V19.6667", NGANG = "M4.3333 12H19.6667";
// Hai nét khác màu (Outline, Fill) và khác độ đậm (Fill Duo): xoay 90 độ là đổi chỗ màu, nên xoay đúng nửa vòng cho trùng hình nghỉ.
export default {
  y: "Dấu cộng thu lại vặn ngược lấy đà, bung to xoay nửa vòng, quá một chút rồi khớp thẳng lại",
  spec: spec(800, {
    cong: { o: "12 12", deu: 180, r: "150O -18, 480S 192, 700G 180", s: "150O .8, 420S 1.2, 470L 1.2, 700G 1" },
  }),
  ve: {
    outline: net("cong", DOC, 2) + net("cong", NGANG),
    "outline-duo": net("cong", DOC) + net("cong", NGANG),
    fill: net("cong", NGANG, 2) + net("cong", DOC),
    "fill-duo": mo(0.4, net("cong", NGANG, 2)) + net("cong", DOC),
  },
};
