import { spec, net, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { SAO_NGUOC as hinh, saoTheo, veSao } from "./star-lock.mjs";
const CONG = "M17.6667 14.3333V21M21 17.6667H14.3333", YEN = "M19.9345 11.0455L21.6667 9.356L14.9867 8.3867L12 2.3333L9.0133 8.3867L2.3333 9.356L7.1667 14.068L6.0253 20.72L10.4057 18.4184";
// Góc dưới phải, phía ngoài dấu cộng: hình gốc không còn mẩu sao nào ở đó, nên lúc sao xoay cũng khoét bỏ.
// goc2 (chỉ bản tô): chân sao quét qua dưới dấu cộng được cắt cụt sớm, không vuốt thành gai mảnh sát khoảng hở.
const ho = (s) => netDen("cong", CONG, 6) + den("goc", "M26 9.4L9.4 26H26Z") + (/fill/.test(s) ? den("goc2", "M14.3 17L5.3 26H20V17Z") : "");
/** Dấu cộng và ngôi sao ăn khớp như hai bánh răng (bốn răng, năm răng), bản trong khung và bản tự do dùng chung. */
export const khopRang = (dur, sao, cong, goc2 = { s: "2L 1" }) => saoTheo(dur, { hinh, sao, bp: { cong: { o: "17.6667 17.6667", deu: 90, ...cong }, goc: { o: "18 18", s: "2L 1" }, goc2: { o: "18 18", ...goc2 } }, dau: [["cong", CONG]], nghi: [[19.9345, 11.0455], [10.4057, 18.4184]] });
const DUR = 900;
export default {
  y: "Dấu cộng vặn ngược lấy đà làm ngôi sao nhúc nhích theo, rồi quay tới một răng, ngôi sao ăn khớp như bánh răng bị đẩy quay ngược chiều đúng một cánh, vừa quay vừa phồng lên, quá đà một chút rồi vào khớp",
  spec: spec(DUR, khopRang(DUR,
    { r: "140O 9, 170L 9, 430S -78, 465L -78, 610G -70, 740G -72", s: "140O .94, 170L .94, 430S 1.035, 480L 1.035, 640G .985, 760G 1" },
    { r: "140O -18, 170L -18, 430S 97, 465L 97, 610G 87.5, 740G 90", s: "140O .86, 170L .86, 430S 1.1, 480L 1.1, 640G .97, 760G 1", tx: "170L 0, 430S .2, 480L .2, 640G 0", ty: "170L 0, 430S .3, 480L .3, 640G 0" },
  ), { tron: true }),
  ve: veSao({ yen: YEN, ho, hinh }, (c) => net("cong", CONG, c)),
};
