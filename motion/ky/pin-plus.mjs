import { spec } from "./_dung.mjs";
import { veGhimTrong } from "./pin-check.mjs";
export default {
  y: "Dấu cộng vặn ngược thu nhỏ lấy đà làm cây ghim thót lại, rồi bật to xoay một phần tư vòng, cây ghim căng phồng lên như được bơm và vặn mình theo sức xoay, xẹp về đúng cỡ rồi đứng yên",
  spec: spec(840, {
    than: { o: "12 22.6667", sx: "140O .92, 185L .92, 370O 1.13, 420L 1.13, 570G .97, 700G 1", sy: "140O .92, 185L .92, 370O 1.05, 420L 1.05, 570G .98, 700G 1", r: "140O 4, 185L 4, 385O -6.5, 425L -6.5, 580G 1.6, 710G 0" },
    dau: { o: "12 10.3333", up: "than", deu: 90, r: "140O -32, 185L -32, 410S 98, 570G 88, 710G 90", s: "140O .82, 185L .82, 380O 1.2, 425L 1.2, 580G .95, 710G 1" },
  }),
  ve: veGhimTrong((ve, y) => ve("dau", `M12 ${7 + y}V${13.6667 + y}M15.3333 ${10.3333 + y}H8.6667`), { cao: 1.3333 }),
};
