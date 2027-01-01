import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { tenManh, vachVong, veManh } from "./arrow-down-to-line.mjs";
export const HINH = { mui: [12, 3.6667], huong: [0, -1], dai: 17.3333, toi: 24, canh: (14 / 3) * Math.SQRT2 };
/** Đường gốc bản tô lúc nghỉ [fill, fill-duo]. */
const TEN = [
  "M12.7067 2.96c-.3907-.3907-1.024-.3907-1.4147 0l-4.6667 4.6667c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0l2.96-2.96V21c0 .552.448 1 1 1s1-.448 1-1V6.0813l2.96 2.96c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-4.6667-4.6667Z",
  "M12.7067 2.96C12.316 2.5693 11.6827 2.5693 11.292 2.96L6.6253 7.6267C6.2347 8.0173 6.2347 8.6507 6.6253 9.0413 7.016 9.432 7.6493 9.432 8.04 9.0413L11 6.0813V21C11 21.552 11.448 22 12 22 12.552 22 13 21.552 13 21V6.0813L15.96 9.0413C16.1547 9.236 16.4107 9.3347 16.6667 9.3347 16.9227 9.3347 17.1787 9.2373 17.3733 9.0413 17.764 8.6507 17.764 8.0173 17.3733 7.6267L12.7067 2.96Z",
];
/** Hai nửa vạch là một dải vải 8 khúc đếm từ phải sang trái, thiếu hai khúc bên phải thân; đầu trong của nửa phải (khúc 1) dài thêm 1/6 cho tới x = 16, đầu trong của nửa trái (khúc 4) ngắn đi 0,6 để nằm khuất dưới thân cả khi vải dốc. */
const VAI = { tam: [12, 13], huong: [0, -1], dai: 50 / 3, khuc: 8 }, PHAI = [0, 1], TRAI = [4, 5, 6, 7], so = (n) => +n.toFixed(3);
/** num: vải bị kéo lên ở giữa (âm là trũng xuống); vong: cả dải phồng đều. Kéo lên thì hai đầu ngoài bị rút vào vì vải không giãn. */
export const vaiKeo = (dur, moc) => { const { vl, ...k } = vachVong(dur, VAI, moc, 1); return { vd: vl, vn: vl, ...Object.fromEntries([...TRAI, ...PHAI].map((i) => ["v" + i, k["v" + i]])) }; };
const khuc = (i, c) => {
  const l = VAI.dai / 8, dau = i === 0 || i === 4, cuoi = i === 1 || i === 7, x = 12 - l / 2 + (i === 4 ? 0.6 : dau ? 0 : -0.02), n = 12 + l / 2 + (cuoi ? (i === 1 ? 1 / 6 : 0) : 0.02) - x;
  return mang("v" + i, `M${so(x)} 11h${so(n)}${cuoi ? "a1 1 0 0 1 0 2" : "v2"}h-${so(n)}${dau ? "a1 1 0 0 1 0-2" : ""}z${dau ? "" : `M${so(12 - l / 2 - 0.85)} 12a.85.85 0 0 1 1.7 0a.85.85 0 0 1-1.7 0z`}`, c, AN);
};
const vai = (c) => net("vd", "M3.6667 13H12", c) + net("vn", "M16 13H20.3333", c) + [...TRAI, ...PHAI].map((i) => khuc(i, c)).join("");
const ten = veManh(HINH, TEN), DUR = 950;
export default {
  y: "Mũi tên tụt xuống tì hai cánh làm vạch trũng như tấm vải, rồi vọt lên lôi hai nửa vạch phồng theo thành vòm, vải tuột khỏi thân rơi xuống, phập phồng rồi phẳng lại",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "180S -3, 215L -3, 310F 1.4, 360O 2.2, 510L 2.2, 710S -.4, 860S 0", duoi: "180S -1.1, 225L -1.1, 330F 1, 420O 3.6, 510L 3.6, 730S -.5, 870S 0", cup: "215L 0, 300F 9, 390O -4, 600S 0",
    }),
    ...vaiKeo(DUR, { vong: "75L 0, 182S -1.9, 228L -1.9, 330F 1.2, 420O 2.5, 435L 2.5, 590S -.8, 690S .3, 790S 0", num: "228L 0, 340F .5, 420O 1.1, 435L 1.1, 590S -.8, 690S .7, 780S -.4, 870S 0" }),
  }, { tron: true }),
  ve: { outline: vai(2) + ten.outline, "outline-duo": vai(1) + ten["outline-duo"], fill: vai(2) + ten.fill, "fill-duo": mo(0.4, vai(2)) + ten["fill-duo"].replace('<g data-lop="" opacity="0.4"></g>', "") },
};
