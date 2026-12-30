import { spec, net, mang, den } from "./_dung.mjs";
import { tru, songTru } from "./database-check.mjs";
const MAY = "M14.5 10.75C13.2297 10.75 12.1711 11.616 11.8553 12.7864C11.7405 12.7627 11.6217 12.75 11.5 12.75C10.5335 12.75 9.75 13.5335 9.75 14.5C9.75 15.4665 10.5335 16.25 11.5 16.25H14.5C16.0188 16.25 17.25 15.0187 17.25 13.5C17.25 11.9813 16.0188 10.75 14.5 10.75Z", MAYT = "M11.3471 12.0046C11.9051 10.8246 13.099 10 14.5 10C16.433 10 18 11.5671 18 13.5C18 15.4329 16.433 17 14.5 17H11.5C10.1193 17 9 15.8807 9 14.5C9 13.1706 10.0376 12.0836 11.3471 12.0046Z";
const DUR = 900;
// Mây trôi sang trái vào chỗ hở của trụ: hai vành rút đầu nét lại đúng quãng mây lấn tới để khe không hẹp đi.
const rut = (d, da) => ({ d: `150O ${da}, 175L ${da}, 420G ${d}, 460L ${d}, 640G ${da / 2}, 790G 0` });
export default {
  y: "Mây bẹp xuống nghiêng về một bên, phồng lên trôi ngang vào trụ làm sóng truyền từ đáy lên: vành dưới, vành giữa rồi mặt đĩa nhấc lên và đặt xuống lần lượt, mây trôi về chỗ cũ",
  spec: spec(DUR, {
    dau: {
      o: "13.5 17", k: "150O -4, 175L -4, 420G 8, 460L 8, 640G -3, 790G 0", sx: "150O 1.03, 175L 1.03, 420G .98, 460L .98, 640G 1.01, 790G 1", sy: "150O .86, 175L .86, 420G 1.06, 460L 1.06, 640G .97, 790G 1",
      tx: "2L -.12, 150O -.5, 175L -.5, 420G -1.6, 460L -1.6, 640G -.4, 790G -.12, 898.6L -.12, 899.3L 0", ty: "150O .3, 175L .3, 420G -.7, 460L -.7, 640G .1, 790G 0",
    },
    ...songTru(DUR, 240, {}, { day: rut(0.36, 0.1), giua: rut(0.3, 0.02) }),
  }, { tron: true }),
  ve: tru({
    giua: "M2.75 9C2.75 10.1284 5.05569 11.0622 8.06329 11.2249", day: "M2.75 13.75C2.75 14.7344 4.507 15.5718 6.9536 15.8768", phai: 7.79889,
    ho: den("dau", MAYT, 'stroke="#000" stroke-width="3" stroke-linejoin="round"'),
  }, (c, s) => /fill/.test(s) ? mang("dau", MAYT, c) : (s === "outline" ? "" : mang("dau", MAY, 2, 'opacity=".3"')) + net("dau", MAY, c)),
};
