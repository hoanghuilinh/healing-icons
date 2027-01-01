import { spec, net, mang, mo } from "./_dung.mjs";
import { NGHI } from "./arrows-opposite-direction-x.mjs";
import { nuaVong, tenNua, DEU } from "./circle-half-arrow-up.mjs";
const N = nuaVong({ h: 180, khuc: DEU }), A = tenNua(180);
/** Cánh cung: cả nửa vòng uốn đều. */
export const ban = (dur, { ten: t, cung }) => spec(dur, { ...NGHI(dur), ...N.di(dur, cung), ...A.di(dur, t) }, { tron: true });
const CUNG = "M12 21.6667c-5.3387 0-9.6667-4.328-9.6667-9.6667S6.6613 2.3333 12 2.3333", TEN = "M12 7.6667 7.6667 12 12 16.3333M7.6667 12h14";
const DIA = "M2.3333 12a9.6667 9.6667 0 1 0 19.3333 0a9.6667 9.6667 0 1 0 -19.3333 0Z";
const TENTO = "m21.6667 11H10.0807l2.6263-2.6263c.3907-.3907.3907-1.0235 0-1.414s-1.0235-.3907-1.414 0l-4.3333 4.3333c-.3907.3907-.3907 1.0235 0 1.414l4.3333 4.3333c.1953.1953.4512.2929.7071.2929s.5117-.0976.7071-.2929c.3907-.3907.3907-1.0235 0-1.414l-2.6263-2.6263h11.586c.5521 0 1-.4479 1-1s-.4479-1-1-1Z";
const CUNGTO = "m12 20.6667c-4.7787 0-8.6667-3.888-8.6667-8.6667s3.888-8.6667 8.6667-8.6667c.5521 0 1-.4479 1-1s-.4479-1-1-1C6.1185 1.3333 1.3333 6.1185 1.3333 12s4.7852 10.6667 10.6667 10.6667c.5521 0 1-.4479 1-1s-.4479-1-1-1Z";
export default {
  y: "Như giương cung: mũi tên bị kéo lùi từ từ, cánh cung cong gập lại theo, ghì căng một nhịp, rồi buông phựt: cánh cung bật duỗi ra, tên phóng vụt sang trái, cánh cung rung một cái rồi yên",
  spec: ban(920, {
    ten: {
      mui: "275S -3.5, 335L -3.7, 455S 3.1, 500L 3.1, 720S -.3, 870G 0",
      duoi: "275S -1, 335L -1.15, 455S 1.7, 500S 3.1, 720S -.3, 870G 0",
      xoe: "275S -8, 335L -9, 455S -5, 500S 4, 720S 0, 870G 0",
    },
    cung: {
      cup: "275S 21, 335L 22.5, 440S -10, 480L -10, 610S 4.5, 760S -1, 870G 0",
      dat: "275S .4, 335L .5, 455S 1.15, 500L 1.15, 720S -.2, 870G 0",
    },
  }),
  ve: {
    outline: net("yen", CUNG) + N.net(1) + net("yen", TEN, 2) + A.net(2),
    "outline-duo": mang("vg", DIA, 2, 'opacity=".3"') + net("yen", CUNG) + N.net(1) + net("yen", TEN) + A.net(1),
    fill: mang("yen", CUNGTO) + N.net(1) + mang("yen", TENTO, 2) + A.net(2),
    "fill-duo": mo(0.4, mang("yen", CUNGTO, 2) + N.net(2)) + mang("yen", TENTO) + A.net(1),
  },
};
