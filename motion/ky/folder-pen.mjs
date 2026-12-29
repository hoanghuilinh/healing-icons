import { spec, net, mang, den, AN } from "./_dung.mjs";
import { thuMuc } from "./folder-bookmark.mjs";
const BUT = "M13.7959 16.4542L16.9571 13.293C17.3476 12.9025 17.3476 12.2693 16.9571 11.8788L16.3713 11.293C15.9808 10.9025 15.3476 10.9025 14.9571 11.293L11.7959 14.4542L11.0001 17.2501L13.7959 16.4542Z";
const BUTT = "M17.3627 11.2217L17.0273 10.8863C16.3671 10.2247 15.2143 10.2252 14.5522 10.8858L11.391 14.0469C11.3104 14.1275 11.2494 14.2251 11.2123 14.3325L10.2914 17.0034C10.1976 17.2749 10.267 17.5757 10.4701 17.7783C10.6132 17.9214 10.8046 17.998 11.0004 17.998C11.0824 17.998 11.165 17.9848 11.245 17.957L13.9159 17.0361C14.0233 16.999 14.121 16.938 14.2015 16.8574L17.3626 13.6963C17.6932 13.3657 17.8753 12.9263 17.8753 12.459C17.8753 11.9912 17.6933 11.5518 17.3627 11.2217Z";
// Cùng động từ với file-pen, cùng chỗ trong khung: ngòi viết một gợn hình dấu ngã từ trái sang phải (thấp và ngắn hơn, vì đuôi bút dựng ngay dưới góc phải thư mục), nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N, DUR] = [150, 530, 24, 900], n2 = (v) => +v.toFixed(2);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { t: Math.round(T0 + (T1 - T0) * u), x: 10.15 + 2.45 * e, y: 16.65 - 0.42 * Math.sin(2 * Math.PI * e), r: 7 - 25 * Math.min(1, e * 1.15) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(f(v, i))}`).join(", "), lui = 0.5, het = 1 - lui / dai[N];
const MUC = net("muc", "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"), 1, AN);
// Đáy bút chạm đúng 18 lúc nghỉ: trình duyệt vẽ hình đang chạy nhoè thêm 0,1, nên giữ lùi vào 0,12 tới sát lúc hết.
const DAU = {
  but: { o: "11 17.25", tx: `2L -.12, 90O -.85, ${moc((v) => v.x - 11)}, 600G 1, 750G -.3, 870G -.12, 898.3L -.12, 899.1L 0`, ty: `2L -.1, 90O -.6, ${moc((v) => v.y - 17.25)}, 600G -.75, 660G -.6, 780G -.2, 870G -.12, 898.3L -.12, 899.1L 0`, r: `90O 10, ${moc((v) => v.r)}, 545L -18, 600G -13, 745G 1.5, 870G 0` },
  muc: { o: "11.2 16.5", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 610G ${n2(-het)}`, op: `${T0 - 1}L 0, ${T0}L 1, 609L 1, 610L 0` },
};
export default {
  y: "Bút ký một nét gợn ở góc thư mục, thư mục bị tì ngả lên nhường chỗ cho bút và hé nắp theo nét viết, rồi bút nhấc về và nắp khép lại",
  spec: spec(DUR, {
    // Giữ nghiêng suốt lúc bút viết (không nảy như hich), vì đuôi bút dựng lên ngay dưới góc phải.
    than: { o: "2.25 16", r: "155L 0, 350O -6.3, 610G -6.3, 775G .9, 870G 0", tx: "155L 0, 350O -.05, 610G -.05, 775G 0" },
    lung: { o: "9 9", up: "than", sy: "170L 1, 370O 1.09, 610G 1.09, 775G .985, 870G 1" },
    truoc: { o: "9 16", up: "than", sy: "170L 1, 390O .97, 610G .97, 775G 1" },
    ...DAU,
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(thuMuc({
    lung: 8.281, vai: "M15.689 8.281C15.477 7.404 14.692 6.75 13.75 6.75", day: 8.4503, ho: den("but", BUTT, 'stroke="#000" stroke-width="2" stroke-linejoin="round"'),
    nen: "M13.75 6.75C14.7736 6.75 15.6167 7.51816 15.7354 8.50977V8.75293C15.0811 8.73876 14.4231 8.91899 13.8574 9.29785L13.6113 9.48047L13.3662 9.70215L10.2051 12.8633C10.0523 13.0161 9.9227 13.1892 9.82031 13.377L9.72754 13.5693L9.69434 13.6523L9.66211 13.7422L9.63184 13.8379L9.19141 15.25H4.25C3.145 15.25 2.25 14.355 2.25 13.25V8.75C2.25 7.645 3.145 6.75 4.25 6.75H13.75Z",
    khuyet: "M9.05068 16L9.79447 13.8428C9.90579 13.5205 10.0889 13.2277 10.3303 12.9863L13.4927 9.82397C14.2931 9.02539 15.4466 8.73808 16.5 8.96583H20V20H9.05068Z",
  }, (c, s) => /fill/.test(s) ? mang("but", BUTT, c) : (s === "outline" ? "" : mang("but", BUT, 2, 'opacity=".3"')) + net("but", BUT, c))).map(([s, h]) => [s, MUC + h])),
};
