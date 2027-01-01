import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { tenManh } from "./arrow-down-to-line.mjs";
export const HINH = { mui: [23, 12], huong: [1, 0], dai: 22, toi: 25, canh: 4 * Math.SQRT2 };
/** Mũi tên (ten, từ tenManh) kèm bản nằm trong mặt nạ (tlm, ctm, cpm) và vòng; dia là đĩa bản Fill, chỉ hiện lúc động; lot: lúc lớp che bật, tắt. */
export const vongTheo = (dur, k, lot, ten) => ({ ...Object.fromEntries(Object.entries(ten).filter(([n]) => n !== "yen").flatMap(([n, { op, ...b }]) => [[n, { ...b, op }], [n + "m", b]])), yen: ten.yen, vong: { o: "10 12", ...k }, che: { o: "10 12", ...k, op: lot }, dia: { o: "10 12", ...k, op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` } });
// Mũi tên đâm qua mặt đĩa ở tâm: nửa trước nằm trên đĩa tới tâm (đầu tròn), phần sau khuất dưới nửa phải của đĩa rồi ló ra.
const nuaPhai = (r) => `M10 ${12 - r}A${r} ${r} 0 0 1 10 ${12 + r}V13A1 1 0 0 0 10 11Z`, tronDay = (r) => `M10 ${12 - r}A${r} ${r} 0 0 0 10 ${12 + r}A${r} ${r} 0 0 0 10 ${12 - r}Z`, KIN = "M10 5.3333A6.6667 6.6667 0 0 0 10 18.6667V18.2A6.2 6.2 0 0 0 10 5.8Z";
const TRON = "M10 17.6667C13.1296 17.6667 15.6667 15.1296 15.6667 12 15.6667 8.8704 13.1296 6.3333 10 6.3333 6.8704 6.3333 4.3333 8.8704 4.3333 12 4.3333 15.1296 6.8704 17.6667 10 17.6667Z", DIA = "M10 5.3333A6.6667 6.6667 0 0 1 10 18.6667A6.6667 6.6667 0 0 1 10 5.3333Z";
// Cánh vừa lọt qua tâm thì khuất hẳn trong đĩa (lớp che), không để vụn cánh ở chỗ cắt.
const thanT = (c) => net("tl", "M23 12H-2", c, AN), canhT = (c) => net("ct", "M23 12L19 8", c, AN) + net("cp", "M23 12L19 16", c, AN), muc = (s, m) => s.replaceAll("currentColor", m).replaceAll("#000", m);
const trongNa = (s) => muc(s, "#000").replaceAll(AN, "").replace(/data-part="(\w+)"/g, 'data-part="$1m"');
const ten = (c, r, k = r) => khoet(den("vong", nuaPhai(r)), thanT(c)) + khoet(den("vong", nuaPhai(r)) + den("che", tronDay(k)), canhT(c), "c");
const net4 = (c, nen) => nen + net("yen", "M23 12H15.6667M19 16 23 12 19 8", c) + net("vong", TRON) + net("yen", "M10 12H1", c) + ten(c, 6.2);
const DUR = 1000;
export default {
  y: "Vòng trượt ra khỏi đầu mũi tên, mũi tên thu mình lại phía sau, rồi hai bên lao vào nhau: mũi tên luồn vút qua giữa vòng, vòng giãn căng cho đầu chui lọt rồi tuột dọc thân về phía đuôi, nẩy lại và đứng yên",
  spec: spec(DUR, {
    ...vongTheo(DUR, { tx: "100L 0, 190O 6, 378L 6, 500O -1.5, 540L -1.5, 690S .6, 850S 0", sx: "345L 1, 400O 1.07, 540S .95, 690S 1", sy: "345L 1, 400O 1.19, 540S .94, 690S 1.02, 820S 1" }, "0L 1, 1L 1, 121L 1, 121.6L 0, 394L 0, 394.6L 1", tenManh(DUR, HINH, {
      mui: "250S -16, 290L -16, 425F -.15, 470L -.15, 600S -1.3, 780S -.15, 940S 0", duoi: "0L .13, 290L .13, 385F 1.2, 480S .13, 920L .13, 985S 0", cup: "60L 0, 250S 6, 290L 6, 380F 14, 450O -4, 620S 0",
    })),
  }, { tron: true }),
  ve: {
    outline: net4(2, ""),
    "outline-duo": net4(1, `<path data-color="color-2" data-part="vong" data-stroke="none" style="fill:var(--hi-c2,currentColor)" fill-opacity="0.3" d="${TRON}"/>`),
    fill: mang("yen", "m23.7067 11.2933-4-4c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.2933 2.2933h-4.9187c-.552 0-1 .448-1 1s.448 1 1 1h4.9187l-2.2933 2.2933c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4-4c.3907-.3907.3907-1.024 0-1.4147Z", 2) + mang("yen", "M3.3333 12c0-.3427.0507-.6707.1013-1H1c-.552 0-1 .448-1 1s.448 1 1 1h2.4347c-.0507-.3293-.1013-.6573-.1013-1Z", 2) + mang("yen", "M10 5.3333c-3.3333 0-6.0787 2.468-6.5653 5.6667H10c.552 0 1 .448 1 1s-.448 1-1 1H3.4347c.4867 3.1987 3.232 5.6667 6.5653 5.6667 3.676 0 6.6667-2.9907 6.6667-6.6667s-2.9907-6.6667-6.6667-6.6667Z")
      + khoet(den("vong", KIN), thanT(2) + canhT(2)) + khoet(trongNa(canhT(1)) + muc(den("che", tronDay(6.7)), "#fff") + trongNa(thanT(1)) + muc(den("vong", nuaPhai(6.7)), "#fff"), mang("dia", DIA, 1, AN), "b"),
    "fill-duo": mo(0.4, mang("vong", "M10 18.6667C13.6819 18.6667 16.6667 15.6819 16.6667 12 16.6667 8.3181 13.6819 5.3333 10 5.3333 6.3181 5.3333 3.3333 8.3181 3.3333 12 3.3333 15.6819 6.3181 18.6667 10 18.6667Z", 2)) + mang("yen", "M23.7053 11.2945 23.7067 11.2932 19.7067 7.2932C19.316 6.9025 18.6827 6.9025 18.292 7.2932 17.9013 7.6839 17.9013 8.3173 18.292 8.7079L20.5853 11.0012H16.566C16.6157 11.3293 16.6667 11.6577 16.6667 11.9999 16.6667 12.3429 16.6157 12.6721 16.5657 13.0012H20.5853L18.292 15.2945C17.9013 15.6852 17.9013 16.3187 18.292 16.7092 18.4867 16.9039 18.7427 17.0025 18.9987 17.0025 19.2547 17.0025 19.5107 16.9052 19.7053 16.7092L23.7053 12.7092C24.096 12.3185 24.096 11.6851 23.7053 11.2945Z") + mang("yen", "M10 13H1C.4479 13 0 12.5521 0 12 0 11.4479.4479 11 1 11H10C10.5521 11 11 11.4479 11 12 11 12.5521 10.5521 13 10 13Z") + ten(1, 6.6667, 6.7),
  },
};
