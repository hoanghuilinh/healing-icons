import { spec, track, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
// Dùng chung cho họ side-profile-*: đầu người nhìn nghiêng gập quanh khớp cổ ("so"), hai nét cổ ("ct" gáy, "cp" họng) có chân đứng yên và đầu trên bám theo sọ.
// Lúc nghỉ hai nét cổ là nét gốc ("yen"); lúc động là nét dài hơn, vẽ bao nhiêu thì dài bấy nhiêu, nên nét đủ dày và đầu vẫn tròn.
const SO = "M8.3333 17.4067C5.3013 15.8307 3.388 12.4013 4.1813 8.6067C4.8133 5.5867 7.2547 3.144 10.276 2.5133C15.4467 1.4333 20 5.352 20 10.3333L22 13L19.9947 13.8013L19.8453 15.8587C19.744 17.2533 18.584 18.3333 17.1853 18.3333H15";
const DAC = "M22.7987 12.3987L20.9933 9.992C20.8973 7.4 19.6973 4.9933 17.6733 3.3467C15.5573 1.628 12.7867.9693 10.072 1.5347C6.6733 2.2453 3.9133 5.004 3.2013 8.4027C2.4027 12.2267 4.0533 16.0027 7.3333 17.9907L16 19.332H17.1867C19.1 19.332 20.7067 17.8373 20.8427 15.9307L20.9467 14.4973L22.3707 13.928C22.66 13.8133 22.8787 13.5693 22.9613 13.2693C23.0453 12.9693 22.9867 12.648 22.7987 12.3987Z";
const KHOP = [11.6667, 18], DAY = 21.6667, DAI = 5.0667, DO = 180 / Math.PI;
/** Đầu gật: r là góc (dương là cúi tới), tx, ty là dời thêm. Hai nét cổ ngả, dài ngắn theo đúng hai đầu nối của sọ nên nét luôn đủ dày. */
export const gat = (dur, { r, tx = "0L 0", ty = "0L 0" }) => {
  const R = track("r", r, dur), X = track("tx", tx, dur), Y = track("ty", ty, dur);
  const co = (x, y) => khung(dur, `${x} ${DAY}`, undefined, (t) => {
    const g = tai(R, t) / DO, a = x - KHOP[0], b = y - KHOP[1], u = KHOP[0] + a * Math.cos(g) - b * Math.sin(g) + tai(X, t) - x, v = DAY - (KHOP[1] + a * Math.sin(g) + b * Math.cos(g) + tai(Y, t));
    return { r: Math.atan2(u, v) * DO, d: 1 - Math.hypot(u, v) / DAI };
  });
  // Hai lớp trùng khít nhau 1 ms lúc đổi, nên không khung nào cổ bị mờ.
  const op = `0L 0, 1L 1, ${dur - 1}L 1, ${dur}L 0`;
  return { so: { o: KHOP.join(" "), r, tx, ty }, ct: { ...co(8.3333, 17.4067), op }, cp: { ...co(15, 18.3333), op }, yen: { o: KHOP.join(" "), op: `0L 1, 1L 1, 2L 0, ${dur - 2}L 0, ${dur - 1}L 1` } };
};
const co = (c) => net("yen", `M8.3333 17.4067V${DAY}M15 18.3333V${DAY}`, c) + net("ct", `M8.3333 ${DAY}v-${DAI}`, c, AN) + net("cp", `M15 ${DAY}v-${DAI}`, c, AN), viet = (d) => `M8.3333 16.6667V${d}H15V16.6667Z`;
/** Bốn style. hinh(c): hình trong đầu (bộ phận có up "so"); lo: cùng hình đó để khoét ở bản Fill. */
export const veDau = (hinh, lo) => {
  const khoi = (c) => mang("so", DAC, c) + mang("co", viet(DAY), c) + co(c) + net("co", `M8.3333 ${DAY}H15`, c), vien = net("so", SO) + co(1);
  return {
    outline: vien + hinh(2),
    "outline-duo": mo(0.3, mang("so", SO, 2), mang("co", viet(22), 2)) + vien + hinh(1),
    fill: khoet(lo, khoi(1), "f"),
    "fill-duo": mo(0.4, khoi(2)) + hinh(1),
  };
};
const TIM = "M11.7307 13.8493C11.9 13.9387 12.0987 13.9387 12.268 13.8493C13.1653 13.3773 15.9987 11.668 15.9987 8.888C16.0027 7.6667 15.0253 6.6733 13.812 6.6653C13.0827 6.6747 12.404 7.0453 11.9987 7.656C11.5933 7.0453 10.9147 6.6747 10.1853 6.6653C8.972 6.6733 7.9947 7.6667 7.9987 8.888C7.9987 11.668 10.832 13.3773 11.7307 13.8493Z";
const DUR = 900;
export default {
  y: "Đầu hơi ngửa ra lấy đà lúc tim bóp lại, rồi gật hẳn tới trước, tim bên trong đập thình một nhịp thật mạnh ngay cuối cái gật, đầu ngẩng về chỗ",
  spec: spec(DUR, {
    ...gat(DUR, { r: "165O -5, 200L -5, 415G 12, 470L 12, 660G -1.5, 800G 0", tx: "200L 0, 415G -.4, 470L -.4, 660G 0" }),
    co: { o: "12 22.6667" },
    tim: { o: "12 10.5333", up: "so", sx: "165O .88, 290L .88, 460O 1.2, 620G .95, 780G 1", sy: "165O .82, 290L .82, 460O 1.2, 620G .94, 780G 1", r: "165O -9, 290L -9, 460O 4, 620G -1, 760G 0", tx: "290L 0, 460O .4667, 640G 0" },
  }, { tron: true }),
  ve: veDau((c) => mang("tim", TIM, c), den("tim", TIM)),
};
