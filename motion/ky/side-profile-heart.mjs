import { spec, track, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
// Dùng chung cho họ side-profile-*: đầu người nhìn nghiêng gập quanh khớp cổ ("so"), hai nét cổ ("ct" gáy, "cp" họng) có chân đứng yên và đầu trên bám theo sọ.
// Lúc nghỉ hai nét cổ là nét gốc ("yen"); lúc động là nét dài hơn, vẽ bao nhiêu thì dài bấy nhiêu, nên nét đủ dày và đầu vẫn tròn.
const SO = "M6.25 13.055C3.976 11.873 2.541 9.301 3.136 6.455C3.61 4.19 5.441 2.358 7.707 1.885C11.585 1.075 15 4.014 15 7.75L16.5 9.75L14.996 10.351L14.884 11.894C14.808 12.94 13.938 13.75 12.889 13.75H11.25";
const DAC = "M17.099 9.299L15.745 7.494C15.673 5.55 14.773 3.745 13.255 2.51C11.668 1.221 9.59.727 7.554 1.151C5.005 1.684 2.935 3.753 2.401 6.302C1.802 9.17 3.04 12.002 5.5 13.493L12 14.499H12.89C14.325 14.499 15.53 13.378 15.632 11.948L15.71 10.873L16.778 10.446C16.995 10.36 17.159 10.177 17.221 9.952C17.284 9.727 17.24 9.486 17.099 9.299Z";
const KHOP = [8.75, 13.5], DAY = 16.25, DAI = 3.8, DO = 180 / Math.PI;
/** Đầu gật: r là góc (dương là cúi tới), tx, ty là dời thêm. Hai nét cổ ngả, dài ngắn theo đúng hai đầu nối của sọ nên nét luôn đủ dày. */
export const gat = (dur, { r, tx = "0L 0", ty = "0L 0" }) => {
  const R = track("r", r, dur), X = track("tx", tx, dur), Y = track("ty", ty, dur);
  const co = (x, y) => khung(dur, `${x} ${DAY}`, undefined, (t) => {
    const g = tai(R, t) / DO, a = x - KHOP[0], b = y - KHOP[1], u = KHOP[0] + a * Math.cos(g) - b * Math.sin(g) + tai(X, t) - x, v = DAY - (KHOP[1] + a * Math.sin(g) + b * Math.cos(g) + tai(Y, t));
    return { r: Math.atan2(u, v) * DO, d: 1 - Math.hypot(u, v) / DAI };
  });
  // Hai lớp trùng khít nhau 1 ms lúc đổi, nên không khung nào cổ bị mờ.
  const op = `0L 0, 1L 1, ${dur - 1}L 1, ${dur}L 0`;
  return { so: { o: KHOP.join(" "), r, tx, ty }, ct: { ...co(6.25, 13.055), op }, cp: { ...co(11.25, 13.75), op }, yen: { o: KHOP.join(" "), op: `0L 1, 1L 1, 2L 0, ${dur - 2}L 0, ${dur - 1}L 1` } };
};
const co = (c) => net("yen", `M6.25 13.055V${DAY}M11.25 13.75V${DAY}`, c) + net("ct", `M6.25 ${DAY}v-${DAI}`, c, AN) + net("cp", `M11.25 ${DAY}v-${DAI}`, c, AN), viet = (d) => `M6.25 12.5V${d}H11.25V12.5Z`;
/** Bốn style. hinh(c): hình trong đầu (bộ phận có up "so"); lo: cùng hình đó để khoét ở bản Fill. */
export const veDau = (hinh, lo) => {
  const khoi = (c) => mang("so", DAC, c) + mang("co", viet(DAY), c) + co(c) + net("co", `M6.25 ${DAY}H11.25`, c), vien = net("so", SO) + co(1);
  return {
    outline: vien + hinh(2),
    "outline-duo": mo(0.3, mang("so", SO, 2), mang("co", viet(16.5), 2)) + vien + hinh(1),
    fill: khoet(lo, khoi(1), "f"),
    "fill-duo": mo(0.4, khoi(2)) + hinh(1),
  };
};
const TIM = "M8.798 10.387C8.925 10.454 9.074 10.454 9.201 10.387C9.874 10.033 11.999 8.751 11.999 6.666C12.002 5.75 11.269 5.005 10.359 4.999C9.812 5.006 9.303 5.284 8.999 5.742C8.695 5.284 8.186 5.006 7.639 4.999C6.729 5.005 5.996 5.75 5.999 6.666C5.999 8.751 8.124 10.033 8.798 10.387Z";
const DUR = 900;
export default {
  y: "Đầu hơi ngửa ra lấy đà lúc tim bóp lại, rồi gật hẳn tới trước, tim bên trong đập thình một nhịp thật mạnh ngay cuối cái gật, đầu ngẩng về chỗ",
  spec: spec(DUR, {
    ...gat(DUR, { r: "165O -5, 200L -5, 415G 12, 470L 12, 660G -1.5, 800G 0", tx: "200L 0, 415G -.3, 470L -.3, 660G 0" }),
    co: { o: "9 17" },
    tim: { o: "9 7.9", up: "so", sx: "165O .88, 290L .88, 460O 1.2, 620G .95, 780G 1", sy: "165O .82, 290L .82, 460O 1.2, 620G .94, 780G 1", r: "165O -9, 290L -9, 460O 4, 620G -1, 760G 0", tx: "290L 0, 460O .35, 640G 0" },
  }, { tron: true }),
  ve: veDau((c) => mang("tim", TIM, c), den("tim", TIM)),
};
