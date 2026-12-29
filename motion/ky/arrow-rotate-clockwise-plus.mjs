import { spec, net } from "./_dung.mjs";
import { quayVong, veVong } from "./arrow-rotate-anticlockwise-check.mjs";
const CUNG = "M16.247 9.203a7.25 7.25 0 1 1-.56-3.01", DAU = "M16.12 3.305L15.712 6.25L12.768 5.843",
  TO = "M16.268 8.453c-.396-.035-.76.315-.77.73A6.464 6.464 0 0 1 9 15.5c-3.584 0-6.5-2.916-6.5-6.5S5.416 2.5 9 2.5a6.47 6.47 0 0 1 5.327 2.801l-1.457-.2a.75.75 0 1 0-.205 1.485l2.944.407a.75.75 0 0 0 .846-.64l.408-2.945a.75.75 0 0 0-1.486-.206l-.115.833A7.97 7.97 0 0 0 9 1C4.589 1 1 4.589 1 9s3.589 8 8 8a7.957 7.957 0 0 0 7.997-7.777.75.75 0 0 0-.73-.77";
const NGANG = "M6.25 9H11.75", DOC = "M9 6.25V11.75";
// Dấu cộng qua góc chéo lúc còn nhỏ rồi mới bật to, để đầu dấu không chạm cánh trong của mũi tên.
export default {
  y: "Mũi tên vòng lùi lại rút đuôi lấy đà rồi quay trọn một vòng, vừa về đích thì dấu cộng ở giữa xoay bật một phần tư vòng",
  spec: spec(960, {
    ...quayVong(1, 626),
    cong: { o: "9 9", deu: 90, r: "130O -24, 480L -24, 660S 99, 830G 90", s: "130O .88, 600L .88, 700O 1.16, 860G 1" },
  }, { tron: true }),
  ve: veVong(CUNG, DAU, TO, (c) => net("cong", NGANG, c) + net("cong", DOC, c)),
};
