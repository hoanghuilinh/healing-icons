import { spec } from "./_td.mjs";
import goc from "../ky/sliders.mjs";
// Núm gắn vào thanh của nó (up), nên thanh nhảy lên xuống thì núm đi theo; núm chỉ còn trượt ngang.
const nhay = (k) => `120S ${0.25 * k}, 240S ${0.75 * k}, 262L ${0.75 * k}, 400O ${-5.4 * k}, 500S ${-5.2 * k}, 660F ${0.15 * k}, 770S ${-0.5 * k}, 890S 0`;
const truot = (k) => `110S ${1.5 * k}, 125L ${1.5 * k}, 390S ${-7.4 * k}, 490S ${-7 * k}, 740S ${0.5 * k}, 870S 0`;
export default {
  y: "Hai núm phóng ngược chiều nhau, tới giữa thì cụng vào nhau, cú cụng hất thanh trên bay lên qua nóc khung, thanh dưới tụt xuống qua đáy, hai núm trượt nốt tới hai đầu, rồi hai thanh khép về và núm trượt lại nấc cũ",
  spec: spec(980, {
    rt: { o: "12 7", ty: nhay(1), r: "262L 0, 400O 5, 500S 4, 670S -1, 800S 0" }, rd: { o: "12 17", ty: nhay(-1), r: "262L 0, 400O 5, 500S 4, 670S -1, 800S 0" },
    t: { o: "14.6667 7", up: "rt", tx: truot(1) }, d: { o: "9.3333 17", up: "rd", tx: truot(-1) },
  }),
  ve: goc.ve,
};
