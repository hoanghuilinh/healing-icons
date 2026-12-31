import { spec, net, mang, den, track } from "./_dung.mjs";
import { tai, khung } from "./file.mjs";
import { tru } from "./database-check.mjs";
const MAY = "M19.3333 14.3333C17.6396 14.3333 16.2281 15.488 15.8071 17.0485C15.654 17.0169 15.4956 17 15.3333 17C14.0447 17 13 18.0447 13 19.3333C13 20.622 14.0447 21.6667 15.3333 21.6667H19.3333C21.3584 21.6667 23 20.0249 23 18C23 15.9751 21.3584 14.3333 19.3333 14.3333Z", MAYT = "M15.1295 16.0061C15.8735 14.4328 17.4653 13.3333 19.3333 13.3333C21.9107 13.3333 24 15.4228 24 18C24 20.5772 21.9107 22.6667 19.3333 22.6667H15.3333C13.4924 22.6667 12 21.1743 12 19.3333C12 17.5608 13.3835 16.1115 15.1295 16.0061Z";
/** Trụ bị hích dạt ngang cả khối. day, dia: đường đi ngang (chuỗi mốc `tx`) của vành dưới và mặt đĩa; mặt đĩa đi trễ một chút thì vành giữa, thành trái và khối mờ trượt xiên theo đúng tỉ lệ chiều cao nên nét không gãy, không hở. them: kênh thêm cho từng bộ phận (như `d` rút đầu vành). */
export const datTru = (dur, day, dia, them = {}) => {
  const A = track("tx", day, dur), B = track("tx", dia, dur), a = (t) => tai(A, t), b = (t) => tai(B, t);
  const xien = () => khung(dur, "12 18.3333", undefined, (t) => ({ tx: a(t), k: (Math.atan((a(t) - b(t)) / 12.6667) * 180) / Math.PI }));
  const ngang = (f, o, k) => ({ ...khung(dur, o, undefined, (t) => ({ tx: f(t) })), ...k });
  return { day: ngang(a, "3.6667 18.3333", them.day), giua: ngang((t) => (a(t) + b(t)) / 2, "3.6667 12", them.giua), dia: ngang(b, "12 5.6667"), thanh: xien(), khoi1: xien(), khoi2: xien() };
};
const DUR = 900;
// Mây lấn vào chỗ hở của trụ: hai vành rút đầu nét lại, trụ dạt đi rồi thì vươn ra lại.
const rut = (d) => ({ d: `170L 0, 325S ${d}, 380L ${d}, 470G ${d / 2}, 640G 0` });
export default {
  y: "Mây bẹp xuống nghiêng ra sau, lướt ngang vào hích trụ, cả trụ dạt sang trái, mặt đĩa trên đi trễ một chút, trụ trượt về quá một chút rồi đứng yên, mây trôi về chỗ cũ",
  spec: spec(DUR, {
    dau: {
      o: "18 22.6667", k: "150O -4, 170L -4, 350S 2.5, 440L 2.5, 640G -2, 790G 0", sx: "150O 1.03, 170L 1.03, 350S 1.05, 440L 1.05, 640G 1", sy: "150O .86, 170L .86, 350S 1, 440L 1, 640G .98, 790G 1",
      tx: "2L -.16, 150O -.6667, 170L -.6667, 350S -2.6667, 440L -2.6667, 650G -.4667, 790G -.16, 898.6L -.16, 899.3L 0", ty: "150O .1333, 170L .1333, 350S -.6, 440L -.6, 650G 0",
    },
    ...datTru(DUR, "305L 0, 430S -2.1, 475L -2.1, 670G .5333, 810G 0", "325L 0, 450S -2.2, 480L -2.2, 677G .5333, 820G 0", { day: rut(0.2), giua: rut(0.2) }),
  }, { tron: true }),
  ve: tru({
    giua: "M3.6667 12C3.6667 13.5045 6.7409 14.7496 10.7511 14.9665", day: "M3.6667 18.3333C3.6667 19.6459 6.0093 20.7624 9.2715 21.1691", phai: 10.3985,
    ho: den("dau", MAYT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"'),
  }, (c, s) => /fill/.test(s) ? mang("dau", MAYT, c) : (s === "outline" ? "" : mang("dau", MAY, 2, 'opacity=".3"')) + net("dau", MAY, c)),
};
