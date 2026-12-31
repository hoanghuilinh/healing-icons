import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { o, ngoaiO } from "./square-user-plus.mjs";
// Đốm sáng chính là cái đầu của người trong khung, nên vai ("than") phản ứng theo nó.
const DOM = "M15.4533 9.5467L13.4333 8.872L12.76 6.852C12.5413 6.1987 11.46 6.1987 11.2413 6.852L10.568 8.872L8.548 9.5467C8.2213 9.6547 8.0013 9.9613 8.0013 10.3053C8.0013 10.6493 8.2213 10.956 8.548 11.064L10.568 11.7387L11.2413 13.7587C11.3507 14.0853 11.6573 14.3053 12.0013 14.3053C12.3453 14.3053 12.6507 14.0853 12.7613 13.7587L13.4347 11.7387L15.4547 11.064C15.7813 10.956 16.0013 10.6493 16.0013 10.3053C16.0013 9.9613 15.78 9.6547 15.4533 9.5467Z";
const THAN = "M4.8667 28L6.8347 20.3333C7.4267 18.0333 9.5147 16.3333 12 16.3333C14.4853 16.3333 16.5733 18.0333 17.1653 20.3333L19.1333 28";
const THANT = "M3.88 28L5.8667 20.084C6.5867 17.2867 9.1093 15.3333 12 15.3333C14.8907 15.3333 17.4133 17.2867 18.1333 20.084L20.12 28Z", THAND = "M3.9467 28L5.8672 20.7472C6.5713 18.018 9.0485 16 12 16C14.9515 16 17.4287 18.0179 18.1328 20.7471L20.0533 28Z";
const nguoi = (c) => khoet(ngoaiO(8.3333), net("than", THAN, c), "a"), DUR = 880, T = 330;
export default {
  y: "Đốm sáng làm đầu người thu nhỏ xoay ngược lấy đà, bùng to xoay một phần tư vòng, hai vai bị ép hụp xuống, khung vuông nảy lên rồi tất cả lắng về",
  spec: spec(DUR, {
    dom: { o: "12 10.3053", up: "o", deu: 90, r: "165O -20, 195L -20, 430S 97, 590G 88.5, 740G 90", s: `165O .5, 195L .5, ${T}F 1, 425O 1.2, 470L 1.2, 635G .94, 780G 1`, ty: `165O .6667, 195L .6667, ${T}F 0, 425O .0667, 470L .0667, 640G 0` },
    than: { o: "12 20", up: "o", ty: `${T}L 0, 445O 1, 485L 1, 665G -.2267, 800G 0` },
    o: { o: "12 12", ty: `${T}L 0, 440O -1.7333, 480L -1.7333, 650G .2667, 790G 0` },
  }, { tron: true }),
  ve: {
    outline: nguoi(2) + net("o", o(8.3333)) + mang("dom", DOM, 2),
    "outline-duo": khoet(den("than", THAN), mang("o", o(8.3333), 2, 'opacity=".3"'), "n") + nguoi(1) + net("o", o(8.3333)) + mang("dom", DOM),
    fill: khoet(ngoaiO(9.2), mang("than", THANT, 2), "a") + net("o", o(8.3333)) + mang("dom", DOM, 2),
    "fill-duo": mang("o", o(9.3333), 2, 'opacity=".4"') + khoet(ngoaiO(9.3333), mang("than", THAND), "a") + mang("dom", DOM),
  },
};
