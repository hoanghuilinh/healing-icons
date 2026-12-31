import { spec, net, mang, khoet, den } from "./_dung.mjs";
const KHUNG = "M17.6667 3.6667H6.3333C4.8606 3.6667 3.6667 4.8606 3.6667 6.3333V17.6667C3.6667 19.1395 4.8606 20.3333 6.3333 20.3333H17.6667C19.1395 20.3333 20.3333 19.1395 20.3333 17.6667V6.3333C20.3333 4.8606 19.1395 3.6667 17.6667 3.6667Z", KHOI = "M17.6667 2.6667H6.3333C4.3107 2.6667 2.6667 4.3107 2.6667 6.3333V17.6667C2.6667 19.6893 4.3107 21.3333 6.3333 21.3333H17.6667C19.6893 21.3333 21.3333 19.6893 21.3333 17.6667V6.3333C21.3333 4.3107 19.6893 2.6667 17.6667 2.6667Z";
// Chấm theo vòng: trên, phải, dưới, trái. Mỗi chấm thu về giữa cùng lúc (nhỏ lại để không chạm nhau) rồi toả ra trễ hơn chấm trước 35 ms; cả cụm xoay đúng một phần tư vòng nên trùng hình cũ.
const HUONG = [[0, -1.3333], [1.3333, 0], [0, 1.3333], [-1.3333, 0]];
const cham = ([x, y], i) => {
  const t = i * 35, di = (h) => (h ? `170G ${-1.05 * h}, ${200 + t}L ${-1.05 * h}, ${385 + t}O ${0.6 * h}, ${410 + t}L ${0.6 * h}, ${570 + t}G ${-0.12 * h}, ${700 + t}G 0` : "0L 0");
  return { o: `${12 + 3.3 * x} ${12 + 3.3 * y}`, up: "cum", tx: di(x), ty: di(y), s: `170G .7, ${200 + t}L .7, ${385 + t}O 1.12, ${570 + t}G 1` };
};
const ve = (f, r, k) => [[12, 12], ...HUONG.map(([x, y]) => [12 + k * x, 12 + k * y])].map(([x, y], i) => f(i ? `c${i}` : "giua", `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`)).join("");
export default {
  y: "Bốn chấm ngoài co cụm về chấm giữa, khung nén theo, rồi xoáy một phần tư vòng toả ra lần lượt, đẩy khung nở và yên",
  spec: spec(840, {
    khung: { o: "12 12", s: "190G .94, 212L .94, 440S 1.06, 480L 1.06, 640G .99, 780G 1" },
    cum: { o: "12 12", deu: 90, r: "170G -14, 200L -14, 460G 95, 640G 89, 790G 90" },
    giua: { o: "12 12", s: "170G .7, 290L .7, 440S 1.15, 600G 1" },
    ...Object.fromEntries(HUONG.map((h, i) => [`c${i + 1}`, cham(h, i)])),
  }),
  ve: {
    outline: net("khung", KHUNG) + ve((p, d) => mang(p, d, 2), 1, 3.125),
    "outline-duo": mang("khung", KHUNG, 2, 'opacity=".3"') + net("khung", KHUNG) + ve(mang, 1, 3.125),
    fill: khoet(ve(den, 1.3333, 3.5), mang("khung", KHOI)),
    "fill-duo": mang("khung", KHOI, 2, 'opacity=".4"') + ve(mang, 1.3333, 3.5),
  },
};
