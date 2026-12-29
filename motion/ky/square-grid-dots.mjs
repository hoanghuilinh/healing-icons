import { spec, net, mang, khoet, den } from "./_dung.mjs";
const KHUNG = "M13.25 2.75H4.75C3.64543 2.75 2.75 3.64543 2.75 4.75V13.25C2.75 14.3546 3.64543 15.25 4.75 15.25H13.25C14.3546 15.25 15.25 14.3546 15.25 13.25V4.75C15.25 3.64543 14.3546 2.75 13.25 2.75Z", KHOI = "M13.25 2H4.75C3.233 2 2 3.233 2 4.75V13.25C2 14.767 3.233 16 4.75 16H13.25C14.767 16 16 14.767 16 13.25V4.75C16 3.233 14.767 2 13.25 2Z";
// Chấm theo vòng: trên, phải, dưới, trái. Mỗi chấm thu về giữa cùng lúc (nhỏ lại để không chạm nhau) rồi toả ra trễ hơn chấm trước 35 ms; cả cụm xoay đúng một phần tư vòng nên trùng hình cũ.
const HUONG = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const cham = ([x, y], i) => {
  const t = i * 35, di = (h) => (h ? `170G ${-1.05 * h}, ${200 + t}L ${-1.05 * h}, ${385 + t}O ${0.6 * h}, ${410 + t}L ${0.6 * h}, ${570 + t}G ${-0.12 * h}, ${700 + t}G 0` : "0L 0");
  return { o: `${9 + 3.3 * x} ${9 + 3.3 * y}`, up: "cum", tx: di(x), ty: di(y), s: `170G .7, ${200 + t}L .7, ${385 + t}O 1.12, ${570 + t}G 1` };
};
const ve = (f, r, k) => [[9, 9], ...HUONG.map(([x, y]) => [9 + k * x, 9 + k * y])].map(([x, y], i) => f(i ? `c${i}` : "giua", `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`)).join("");
export default {
  y: "Bốn chấm ngoài co cụm về chấm giữa, khung nén theo, rồi xoáy một phần tư vòng toả ra lần lượt, đẩy khung nở và yên",
  spec: spec(840, {
    khung: { o: "9 9", s: "190G .94, 212L .94, 440S 1.06, 480L 1.06, 640G .99, 780G 1" },
    cum: { o: "9 9", deu: 90, r: "170G -14, 200L -14, 460G 95, 640G 89, 790G 90" },
    giua: { o: "9 9", s: "170G .7, 290L .7, 440S 1.15, 600G 1" },
    ...Object.fromEntries(HUONG.map((h, i) => [`c${i + 1}`, cham(h, i)])),
  }),
  ve: {
    outline: net("khung", KHUNG) + ve((p, d) => mang(p, d, 2), 0.75, 3.125),
    "outline-duo": mang("khung", KHUNG, 2, 'opacity=".3"') + net("khung", KHUNG) + ve(mang, 0.75, 3.125),
    fill: khoet(ve(den, 1, 3.5), mang("khung", KHOI)),
    "fill-duo": mang("khung", KHOI, 2, 'opacity=".4"') + ve(mang, 1, 3.5),
  },
};
