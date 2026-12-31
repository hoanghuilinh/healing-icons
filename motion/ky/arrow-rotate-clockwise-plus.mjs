import { spec, net } from "./_dung.mjs";
import { quayVong, veVong } from "./arrow-rotate-anticlockwise-check.mjs";
const CUNG = "M21.6627 12.2707a9.6667 9.6667 0 1 1-.7467-4.0133", DAU = "M21.4933 4.4067L20.9493 8.3333L17.024 7.7907",
  TO = "M21.6907 11.2707c-.528-.0467-1.0133.42-1.0267.9733A8.6187 8.6187 0 0 1 12 20.6667c-4.7787 0-8.6667-3.888-8.6667-8.6667S7.2213 3.3333 12 3.3333a8.6267 8.6267 0 0 1 7.1027 3.7347l-1.9427-.2667a1 1 0 1 0-.2733 1.98l3.9253.5427a1 1 0 0 0 1.128-.8533l.544-3.9267a1 1 0 0 0-1.9813-.2747l-.1533 1.1107A10.6267 10.6267 0 0 0 12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667a10.6093 10.6093 0 0 0 10.6627-10.3693 1 1 0 0 0-.9733-1.0267";
const NGANG = "M8.3333 12H15.6667", DOC = "M12 8.3333V15.6667";
// Dấu cộng qua góc chéo lúc còn nhỏ rồi mới bật to, để đầu dấu không chạm cánh trong của mũi tên.
export default {
  y: "Mũi tên vòng lùi lại rút đuôi lấy đà rồi quay trọn một vòng, vừa về đích thì dấu cộng ở giữa xoay bật một phần tư vòng",
  spec: spec(960, {
    ...quayVong(1, 626),
    cong: { o: "12 12", deu: 90, r: "130O -24, 480L -24, 660S 99, 830G 90", s: "130O .88, 600L .88, 700O 1.16, 860G 1" },
  }, { tron: true }),
  ve: veVong(CUNG, DAU, TO, (c) => net("cong", NGANG, c) + net("cong", DOC, c)),
};
