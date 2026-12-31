import { spec, net, mang, den } from "./_dung.mjs";
import { tru, songTru } from "./database-check.mjs";
const MAY = "M19.3333 14.3333C17.6396 14.3333 16.2281 15.488 15.8071 17.0485C15.654 17.0169 15.4956 17 15.3333 17C14.0447 17 13 18.0447 13 19.3333C13 20.622 14.0447 21.6667 15.3333 21.6667H19.3333C21.3584 21.6667 23 20.0249 23 18C23 15.9751 21.3584 14.3333 19.3333 14.3333Z", MAYT = "M15.1295 16.0061C15.8735 14.4328 17.4653 13.3333 19.3333 13.3333C21.9107 13.3333 24 15.4228 24 18C24 20.5772 21.9107 22.6667 19.3333 22.6667H15.3333C13.4924 22.6667 12 21.1743 12 19.3333C12 17.5608 13.3835 16.1115 15.1295 16.0061Z";
const DUR = 900;
// Mây phồng lên lấn vào chỗ hở của trụ: hai vành rút đầu nét lại đúng quãng mây lấn tới để khe không hẹp đi, nhưng vành dưới luôn còn từ ba phần tư.
const rut = (d, da) => ({ d: `150O ${da}, 170L ${da}, 340G ${d}, 450L ${d}, 640G ${da / 2}, 790G 0` });
export default {
  y: "Mây bẹp xuống nghiêng về một bên, phồng lên trôi ngang vào trụ làm sóng truyền từ đáy lên: vành dưới, vành giữa rồi mặt đĩa nhấc lên và đặt xuống lần lượt, mây trôi về chỗ cũ",
  spec: spec(DUR, {
    dau: {
      o: "18 22.6667", k: "150O -3, 170L -3, 385G 9, 440L 9, 640G -3, 790G 0", sx: "150O 1.03, 170L 1.03, 385G .97, 440L .97, 640G 1.01, 790G 1", sy: "150O .84, 170L .84, 385G 1.06, 440L 1.06, 640G .96, 790G 1",
      tx: "2L -.16, 150O -.5333, 170L -.5333, 385G -1.6, 440L -1.6, 640G -.4667, 790G -.16, 898.6L -.16, 899.3L 0", ty: "150O .2, 170L .2, 385G -1.3333, 440L -1.3333, 640G .1333, 790G 0",
    },
    ...songTru(DUR, 260, {}, { day: rut(0.25, 0.08), giua: rut(0.27, 0.02) }),
  }, { tron: true }),
  ve: tru({
    giua: "M3.6667 12C3.6667 13.5045 6.7409 14.7496 10.7511 14.9665", day: "M3.6667 18.3333C3.6667 19.6459 6.0093 20.7624 9.2715 21.1691", phai: 10.3985,
    ho: den("dau", MAYT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"'),
  }, (c, s) => /fill/.test(s) ? mang("dau", MAYT, c) : (s === "outline" ? "" : mang("dau", MAY, 2, 'opacity=".3"')) + net("dau", MAY, c)),
};
