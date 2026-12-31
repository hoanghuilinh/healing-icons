import { spec, net, mang, den, AN } from "./_dung.mjs";
import { thuMuc } from "./folder-bookmark.mjs";
const BUT = "M18.3945 21.9389L22.6095 17.724C23.1301 17.2033 23.1301 16.3591 22.6095 15.8384L21.8284 15.0573C21.3077 14.5367 20.4635 14.5367 19.9428 15.0573L15.7279 19.2723L14.6668 23.0001L18.3945 21.9389Z";
const BUTT = "M23.1503 14.9623L22.7031 14.5151C21.8228 13.6329 20.2857 13.6336 19.4029 14.5144L15.188 18.7292C15.0805 18.8367 14.9992 18.9668 14.9497 19.11L13.7219 22.6712C13.5968 23.0332 13.6893 23.4343 13.9601 23.7044C14.1509 23.8952 14.4061 23.9973 14.6672 23.9973C14.7765 23.9973 14.8867 23.9797 14.9933 23.9427L18.5545 22.7148C18.6977 22.6653 18.828 22.584 18.9353 22.4765L23.1501 18.2617C23.5909 17.8209 23.8337 17.2351 23.8337 16.612C23.8337 15.9883 23.5911 15.4024 23.1503 14.9623Z";
// Cùng động từ với file-pen, cùng chỗ trong khung: ngòi viết một gợn từ trái sang phải, bắt đầu thấp ngay dưới đầu nét đáy thư mục (thư mục ngả lên thì chỗ này trống), nét mực là đúng vết ngòi đi qua, bút dựng dần lên.
const [T0, T1, N, DUR] = [200, 535, 32, 900], n2 = (v) => +v.toFixed(2);
const vet = Array.from({ length: N + 1 }, (_, i) => {
  const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u);
  return { t: Math.round(T0 + (T1 - T0) * u), x: 12.3867 + 4.4133 * e, y: 22.1067 + 0.6267 * Math.cos(2 * Math.PI * 1.25 * e), r: 17 - 35 * Math.min(1, e * 1.1) };
});
const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "G"} ${n2(f(v, i))}`).join(", "), lui = 0.6667;
const MUC = net("muc", "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"), 1, AN);
// Đáy bút chạm đúng 24 lúc nghỉ: trình duyệt vẽ hình đang chạy nhoè thêm 0,1, nên giữ lùi vào 0,09 tới sát lúc hết.
const DAU = {
  but: { o: "14.6667 23", tx: `2L -.16, 12L -.6, 85O -1.1733, 110L -1.1733, ${moc((v) => v.x - 14.6667)}, 612L ${n2(vet[N].x - 14.6667)}, 760G -.4, 870G -.12, 898.3L -.12, 899.1L 0`, ty: `2L -.12, 85O -.8, 110L -.8, ${moc((v) => v.y - 23)}, 612L ${n2(vet[N].y - 23)}, 660O -1, 790G -.24, 870G -.12, 898.3L -.12, 899.1L 0`, r: `4L 0, 85O 11, 110L 11, ${moc((v) => v.r)}, 612L -18, 765G 1.5, 870G 0` },
  // Viết xong bút đứng yên cho nét mực rút hết vào dưới ngòi (612), rồi mới tắt mực và nhấc bút.
  muc: { o: "14.9333 22", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / dai[N])}, 604G -.98`, tx: "575L 0, 606G .2133", ty: "575L 0, 606G -.4133", op: `${T0 - 1}L 0, ${T0}L 1, 609L 1, 610L 0` },
};
export default {
  y: "Bút ký một nét gợn ở góc thư mục, thư mục bị tì ngả lên nhường chỗ cho bút và hé nắp theo nét viết, rồi bút nhấc về và nắp khép lại",
  spec: spec(DUR, {
    // Giữ nghiêng suốt lúc bút viết (không nảy như hich), vì đuôi bút dựng lên ngay dưới góc phải.
    than: { o: "3 21.3333", r: "105L 0, 310O -6.3, 622G -6.3, 785G .9, 870G 0", tx: "105L 0, 310O -.0667, 622G -.0667, 785G 0" },
    lung: { o: "12 12", up: "than", sy: "120L 1, 330O 1.09, 622G 1.09, 785G .985, 870G 1" },
    truoc: { o: "12 21.3333", up: "than", sy: "120L 1, 350O .97, 622G .97, 785G 1" },
    ...DAU,
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(thuMuc({
    lung: 11.0413, vai: "M20.9187 11.0413C20.636 9.872 19.5893 9 18.3333 9", day: 11.2671, ho: den("but", BUTT, 'stroke="#000" stroke-width="2.6667" stroke-linejoin="round"'),
    nen: "M18.3333 9C19.6981 9 20.8223 10.0242 20.9805 11.3464V11.6706C20.1081 11.6517 19.2308 11.892 18.4765 12.3971L18.1484 12.6406L17.8216 12.9362L13.6068 17.1511C13.4031 17.3548 13.2303 17.5856 13.0937 17.836L12.9701 18.0924L12.9258 18.2031L12.8828 18.3229L12.8425 18.4505L12.2552 20.3333H5.6667C4.1933 20.3333 3 19.14 3 17.6667V11.6667C3 10.1933 4.1933 9 5.6667 9H18.3333Z",
    khuyet: "M12.0676 21.3333L13.0593 18.4571C13.2077 18.0273 13.4519 17.6369 13.7737 17.3151L17.9903 13.0986C19.0575 12.0339 20.5955 11.6508 22 11.9544H26.6667V26.6667H12.0676Z",
  }, (c, s) => /fill/.test(s) ? mang("but", BUTT, c) : (s === "outline" ? "" : mang("but", BUT, 2, 'opacity=".3"')) + net("but", BUT, c))).map(([s, h]) => [s, MUC + h])),
};
