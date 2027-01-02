import { spec, net, mo } from "./_dung.mjs";
// Ba nan qua tâm và sáu nhánh chữ V, mỗi nhánh trượt dọc nan của nó. Nan đứng mang màu 2 nên phải xoay đúng nửa vòng (180 độ) hình mới trùng lại cả màu; xoay một cánh (60 độ) thì màu nhảy chỗ.
const NAN = ["M12 2.3333V21.6667", "M3.628 7.1667L20.372 16.8333", "M3.628 16.8333L20.372 7.1667"];
const NHANH = [["M9.3333 4L12 6.6667L14.6667 4", 0, -1], ["M20.2613 10.3093L16.6187 9.3333L17.5947 5.6907", 0.866, -0.5], ["M17.5947 18.3093L16.6187 14.6667L20.2613 13.6907", 0.866, 0.5], ["M9.3333 20L12 17.3333L14.6667 20", 0, 1], ["M6.4053 18.3093L7.3813 14.6667L3.7387 13.6907", -0.866, 0.5], ["M3.7387 10.3093L7.3813 9.3333L6.4053 5.6907", -0.866, -0.5]];
const so = (n) => +n.toFixed(3), truot = (u) => `170O ${so(-0.5333 * u)}, 210G ${so(-0.5333 * u)}, 450G ${so(1 * u)}, 540G ${so(1 * u)}, 720G ${so(-0.2 * u)}, 860G 0`;
const nhanh = (c, chon) => chon.map((i) => net(`n${i}`, NHANH[i][0], c)).join(""), nan = (c2) => net("nan", NAN[0], c2) + net("nan", NAN[1]) + net("nan", NAN[2]);
const DOC = [0, 3], CHEO = [1, 2, 4, 5], bong = (c2) => nhanh(c2, DOC) + nan(c2) + nhanh(1, CHEO);
export default {
  y: "Bông tuyết xoay ngược lấy đà, các nhánh thu vào, rồi xoay lướt nửa vòng làm nhánh văng ra dọc sáu cánh, quá một chút rồi khớp lại",
  spec: spec(960, {
    root: { o: "12 12", deu: 180, r: "150S -16, 600S 187, 740G 178, 900G 180" },
    nan: { o: "12 12" },
    ...Object.fromEntries(NHANH.map(([, x, y], i) => [`n${i}`, { o: "12 12", ...(x ? { tx: truot(x) } : {}), ty: truot(y) }])),
  }),
  ve: {
    outline: bong(2),
    "outline-duo": bong(1),
    fill: bong(2),
    "fill-duo": mo(0.4, nhanh(2, [...DOC, ...CHEO])) + nan(1),
  },
};
