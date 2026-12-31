import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, netDen } from "./file.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { chia } from "./link-2-slash.mjs";
// Cạnh trái trang hở một khúc cho mũi tên: hai đầu hở nằm cuối nét v1, v2 nên rút lại được khi đầu tên lùi ra sát mép.
// Hai nét chung một mối nối, giấu ngay dưới chân nếp gấp.
const V1 = chia("M13.7813 2.3333H7.6667C6.1947 2.3333 5 3.5273 5 5V9"), V2 = chia("M13.7813 2.3333C14.1347 2.3333 14.4733 2.4736 14.724 2.7236L19.9427 7.9427C20.1933 8.1927 20.3333 8.5319 20.3333 8.8857L20.2507 19.0371C20.2293 20.4955 19.0413 21.6667 17.584 21.6667H7.6667C6.1933 21.6667 5 20.4727 5 19V17"), D1 = 14.3, D2 = 39.9;
const TRANGN = "M7.6667 2.3333H13.7813C14.1347 2.3333 14.4733 2.4736 14.724 2.7236L19.9427 7.9427C20.1933 8.1927 20.3333 8.5319 20.3333 8.8857L20.25 19.0371C20.2297 20.4955 19.0419 21.6667 17.5836 21.6667H7.6667C6.1939 21.6667 5 20.4727 5 19V5C5 3.5273 6.1939 2.3333 7.6667 2.3333Z";
const TRANG = "M20.6493 7.236L15.4293 2.016C14.9923 1.5788 14.3995 1.3333 13.7813 1.3333H7.6667C5.6416 1.3333 4 2.9749 4 5V19C4 21.0251 5.6416 22.6667 7.6667 22.6667H17.6667C19.6917 22.6667 21.3333 21.0251 21.3333 19V8.8873C21.3333 8.2679 21.0873 7.6737 20.6493 7.236Z";
const GD = "M21.1588 8.0013H16C15.2667 8.0013 14.6667 7.4013 14.6667 6.668V1.508C14.9493 1.6241 15.2091 1.7957 15.4293 2.016L20.6493 7.236C20.8703 7.4569 21.0424 7.7176 21.1588 8.0013Z";
const LO = "M14 3.4387c.012-.0053.0053-.0013.0173-.0067l5.2293 5.228-.0027.0067h-3.9093c-.7333 0-1.3333-.6-1.3333-1.3333z", TAM = "M14.3333 2.4693V7a1.3333 1.3333 0 0 0 1.3333 1.3333H20.2133z";
const DAU = "M9 9.6667L12.3333 13L9 16.3333", CUONG = "M12.3333 13H1", ten = (c) => net("ten", DAU, c) + net("cuong", CUONG, c), tenDen = netDen("ten", DAU) + netDen("cuong", CUONG);
const vien = net("v1", V1) + net("v2", V2);
/** Trang giấy: k các kênh chung, ho: hai đầu hở rút lại bao nhiêu đơn vị. */
export const trangHo = (o, k, ho) => ({ than: { o, ...k }, v1: { o, ...k, d: ho.map(([t, e, v]) => `${t}${e} ${(v / D1).toFixed(4)}`).join() }, v2: { o, ...k, d: ho.map(([t, e, v]) => `${t}${e} ${(v / D2).toFixed(4)}`).join() } });
/** Mũi tên ngang: mỗi mốc [lúc, đường cong, đầu dời, đuôi dời]; thân đổi chiều dài thật, đuôi không bao giờ dài hơn lúc nghỉ. */
export const tenNgang = (moc) => ({ ten: { o: "12 13", tx: ghi(moc, (a) => a) }, cuong: { o: "12 13", tx: ghi(moc, (a) => a), d: ghi(moc, (a, b) => (b - a) / 11.3333) } });
const DUR = 920;
export default {
  y: "Mũi tên lùi đầu về sát mép trang lấy đà rồi lao vút vào lòng trang giấy, kéo cả trang giật ngả sang phải, góc giấy gập phất phơ hai nhịp rồi nằm yên",
  spec: spec(DUR, {
    ...tenNgang([[2, "L", -0.05, 0.15], [160, "O", -2.6, 0.15], [195, "L", -2.6, 0.15], [330, "F", 2.6, 2.6], [420, "O", 3.4, 3.4], [470, "L", 3.4, 3.4], [660, "G", -0.3, 0.12], [800, "G", 0, 0.12], [DUR - 3, "L", 0, 0.12], [DUR - 1, "L", 0, 0]]),
    ...trangHo("12.6667 22.6667", { r: "160O -2, 285L -2, 425O 5.5, 470L 5.5, 650G -1.4, 800G 0", tx: "160O -.3, 285L -.3, 425O .8, 470L .8, 650G -.2, 800G 0" }, [[130, "O", 2], [500, "L", 2], [690, "G", 0]]),
    ...gap(DUR, "300L 1, 400O .52, 500G 1.1, 600G .6, 730G 1.06, 850G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + ten(2) + vien,
    "outline-duo": khoet(den("gm", TAM), mang("than", TRANGN, 2, 'opacity=".3"'), "n") + netGoc(1) + ten(1) + vien,
    // Fill: phần mũi tên trong trang là lỗ khoét, phần ngoài trang là nét đặc, ranh giới đi theo mép trang.
    fill: khoet(den("lo", LO) + tenDen, mang("than", TRANG), "f") + khoet(den("than", TRANG), ten(2), "t"),
    "fill-duo": mang("than", TRANG, 2, 'opacity=".4"') + mang("gd", GD) + ten(1),
  },
};
