import { spec, net, mang, mo } from "./_dung.mjs";
import { NGHI } from "./arrows-opposite-direction-x.mjs";
import { nuaVong, tenNua } from "./circle-half-arrow-up.mjs";
const N = nuaVong({ h: 0, khuc: [[0, 0.06], [15, 0.1], [28, 0.14], [40, 0.16], [52, 0.18], [64, 0.18], [76, 0.18]] }), A = tenNua(0);
/** Găng: đốt tập trung ở hai đầu cung như ngón tay, lòng bàn tay ít cong. */
export const bat = (dur, { ten: t, gang }) => spec(dur, { ...NGHI(dur), ...N.di(dur, gang), ...A.di(dur, t) }, { tron: true });
const CUNG = "M12 2.3333c5.3387 0 9.6667 4.328 9.6667 9.6667s-4.328 9.6667-9.6667 9.6667", TEN = "M12 16.3333 16.3333 12 12 7.6667M16.3333 12H2.3333";
const DIA = "M2.3333 12a9.6667 9.6667 0 1 0 19.3333 0a9.6667 9.6667 0 1 0 -19.3333 0Z";
const TENTO = "m11.2929 15.6263c-.3907.3907-.3907 1.0235 0 1.414.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l4.3333-4.3333c.3907-.3907.3907-1.0235 0-1.414l-4.3333-4.3333c-.3907-.3907-1.0235-.3907-1.414 0s-.3907 1.0235 0 1.414l2.6263 2.6263H2.3333c-.5521 0-1 .4479-1 1s.4479 1 1 1h11.586l-2.6263 2.6263Z";
const CUNGTO = "m12 1.3333c-.5521 0-1 .4479-1 1s.4479 1 1 1c4.7787 0 8.6667 3.888 8.6667 8.6667s-3.888 8.6667-8.6667 8.6667c-.5521 0-1 .4479-1 1s.4479 1 1 1c5.8815 0 10.6667-4.7852 10.6667-10.6667S17.8815 1.3333 12 1.3333Z";
export default {
  y: "Như bắt bóng: găng xoè ra chìa tới đón, mũi tên lùi rồi lao vào lòng găng, găng bị đẩy lùi, các ngón khép lại tóm gọn lấy tên, giữ một nhịp rồi mở ra thả tên về",
  spec: bat(940, {
    ten: {
      mui: "190S -2.8, 200L -2.8, 340F .7, 460O 3.1, 540L 3.1, 760S -.25, 890G 0",
      duoi: "190S -1.1, 200L -1.1, 340F .9, 460O 4.3, 540L 3.6, 760S -.25, 890G 0",
      xoe: "190S -5, 200L -5, 340F -5, 460O 2, 540L 0, 760S 0, 890G 0",
    },
    gang: {
      dat: "190S -1.4, 340L -1.4, 460O 1.15, 540L 1.15, 760S -.2, 890G 0",
      cup: "190S -12, 335L -12, 475S 26, 550L 26, 760S -4, 890G 0",
      nen: { ngang: "335L 0, 475S -.17, 550L -.17, 760S 0" },
    },
  }),
  ve: {
    outline: net("yen", CUNG) + N.net(1) + net("yen", TEN, 2) + A.net(2),
    "outline-duo": mang("vg", DIA, 2, 'opacity=".3"') + net("yen", CUNG) + N.net(1) + net("yen", TEN) + A.net(1),
    fill: mang("yen", CUNGTO) + N.net(1) + mang("yen", TENTO, 2) + A.net(2),
    "fill-duo": mo(0.4, mang("yen", CUNGTO, 2) + N.net(2)) + mang("yen", TENTO) + A.net(1),
  },
};
