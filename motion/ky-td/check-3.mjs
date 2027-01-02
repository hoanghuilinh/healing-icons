import { mocTich } from "../ky/check-2.mjs";
import { H } from "../ky/check-3.mjs";
export default {
  y: "Chiếc nhíp lò xo đứng trên khuỷu: hai cành bị bóp chụm lại và dìm xuống, tuột tay thì bung toang ra hai bên, đà bung bắn cả dấu lộn nghiêng lên cao quá khỏi khung, rơi xuống hai cành còn nhún khép mở tắt dần",
  ...mocTich(980, H, {
    ty: "155S 1.4, 190L 1.4, 390S -6, 440S -6.3, 608F .6, 670O 1.1, 825S 0", tx: "190L 0, 380S 1, 440L 1, 600S 0", r: "190L 0, 400S -19, 455S -19, 600S 0",
  }, {
    ma: "155S -9, 190L -9, 325S 17, 425L 17, 605S -8, 755S 5, 890S 0", ca: "155S -5, 190L -5, 360S 5, 615S -5, 765S 2, 900S 0",
    mb: "155S -7, 190L -7, 325S 19, 425L 19, 605S -7, 755S 5, 890S 0", cb: "155S -7, 190L -7, 350S 7, 620S -8, 770S 3, 910S 0",
  }, [1.7, 3, 1.7, 3, 0.02]),
};
