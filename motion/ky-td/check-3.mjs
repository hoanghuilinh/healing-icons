import { mocTich } from "../ky/check-2.mjs";
import { H } from "../ky/check-3.mjs";
export default {
  y: "Chiếc nhíp lò xo đứng trên khuỷu: hai cành bị bóp chụm lại và dìm xuống, tuột tay thì bung toang ra hai bên, đà bung bắn cả dấu lộn nghiêng lên cao quá khỏi khung, rơi xuống hai cành còn nhún khép mở tắt dần",
  ...mocTich(980, H, {
    ty: "175S 1.4, 225L 1.4, 445S -6, 492S -6.3, 665F .6, 725O 1.1, 875S 0", tx: "225L 0, 435S .6, 500L .6, 655S 0", r: "225L 0, 455S -10, 510S -10, 655S 0",
  }, {
    ma: "175S -6, 225L -6, 385S 12, 480L 12, 660S -8, 805S 5, 930S 0", ca: "175S -4, 225L -4, 420S 5, 670S -5, 815S 2, 940S 0",
    mb: "175S -6, 225L -6, 385S 17, 480L 17, 660S -7, 805S 5, 930S 0", cb: "175S -6, 225L -6, 410S 7, 675S -8, 820S 3, 950S 0",
  }, [1.7, 3, 1.7, 3, 0.02]),
};
