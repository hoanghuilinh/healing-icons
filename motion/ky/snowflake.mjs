import { spec, net, mo } from "./_dung.mjs";
// Ba nan qua tâm và sáu nhánh chữ V, mỗi nhánh trượt dọc nan của nó. Nan đứng mang màu 2 nên phải xoay đúng nửa vòng (180 độ) hình mới trùng lại cả màu; xoay một cánh (60 độ) thì màu nhảy chỗ.
const NAN = ["M9 1.75V16.25", "M2.721 5.375L15.279 12.625", "M2.721 12.625L15.279 5.375"];
const NHANH = [["M7 3L9 5L11 3", 0, -1], ["M15.196 7.732L12.464 7L13.196 4.268", 0.866, -0.5], ["M13.196 13.732L12.464 11L15.196 10.268", 0.866, 0.5], ["M7 15L9 13L11 15", 0, 1], ["M4.804 13.732L5.536 11L2.804 10.268", -0.866, 0.5], ["M2.804 7.732L5.536 7L4.804 4.268", -0.866, -0.5]];
const so = (n) => +n.toFixed(3), truot = (u) => `170O ${so(-0.4 * u)}, 210G ${so(-0.4 * u)}, 450G ${so(0.75 * u)}, 540G ${so(0.75 * u)}, 720G ${so(-0.15 * u)}, 860G 0`;
const nhanh = (c, chon) => chon.map((i) => net(`n${i}`, NHANH[i][0], c)).join(""), nan = (c2) => net("nan", NAN[0], c2) + net("nan", NAN[1]) + net("nan", NAN[2]);
const DOC = [0, 3], CHEO = [1, 2, 4, 5], bong = (c2) => nhanh(c2, DOC) + nan(c2) + nhanh(1, CHEO);
export default {
  y: "Bông tuyết xoay ngược lấy đà, các nhánh thu vào, rồi xoay lướt nửa vòng làm nhánh văng ra dọc sáu cánh, quá một chút rồi khớp lại",
  spec: spec(960, {
    root: { o: "9 9", deu: 180, r: "170O -16, 600S 187, 740G 178, 900G 180" },
    nan: { o: "9 9" },
    ...Object.fromEntries(NHANH.map(([, x, y], i) => [`n${i}`, { o: "9 9", ...(x ? { tx: truot(x) } : {}), ty: truot(y) }])),
  }),
  ve: {
    outline: bong(2),
    "outline-duo": bong(1),
    fill: bong(2),
    "fill-duo": mo(0.4, nhanh(2, [...DOC, ...CHEO])) + nan(1),
  },
};
