import { spec, mang } from "./_dung.mjs";
import { veLai, hoLai, quayLai } from "./file-refresh.mjs";
import { thuMuc } from "./folder-bookmark.mjs";
const DUR = 880, T = 545, VAI = "C15.75 7.646 14.855 6.75 13.75 6.75";
// Fill Duo: mũi tên là một mảng liền của hình gốc, hai nét chồng nhau làm mép lúc nghỉ đậm hơn hình gốc.
const LAID = "M18 11.25C18 10.8358 17.6642 10.5 17.25 10.5C16.8358 10.5 16.5 10.8358 16.5 11.25V11.6276C15.9334 11.2322 15.2442 11 14.5 11C12.5668 11 11 12.5668 11 14.5C11 16.4332 12.5668 18 14.5 18C15.503 18 16.4088 17.5765 17.0455 16.9017C17.3298 16.6004 17.316 16.1257 17.0147 15.8415C16.7134 15.5572 16.2387 15.571 15.9545 15.8723C15.5892 16.2595 15.073 16.5 14.5 16.5C13.3952 16.5 12.5 15.6048 12.5 14.5C12.5 13.3952 13.3952 12.5 14.5 12.5C15.0065 12.5 15.4697 12.6885 15.8228 13H14.75C14.3358 13 14 13.3358 14 13.75C14 14.1642 14.3358 14.5 14.75 14.5H17.25C17.6642 14.5 18 14.1642 18 13.75V11.25Z";
const KHUYET = "M9.72886 16C9.58016 15.5265 9.5 15.0226 9.5 14.5C9.5 11.7384 11.7384 9.5 14.5 9.5C14.9055 9.5 15.3002 9.54851 15.6783 9.63999C15.9094 9.41428 16.189 9.23794 16.5 9.12803H20V20H9.72886Z";
// Mảng liền được trình duyệt vẽ lem rộng hơn nét một chút lúc động, nên nép ngang vào thêm 0,03 (0 ở hai đầu giữ nguyên).
const QUAY = quayLai(DUR, 14.5, 14.5, T), LAI = { ...QUAY, s: QUAY.s.replace(/L ([\d.]+)/g, (_, x) => `L ${x > 1 ? (1 + (x - 1) * 0.7).toFixed(4) : x}`) }, nep = (v) => v.replace(/L (-?[\d.]+)/g, (_, x) => `L ${+x ? (x - 0.03).toFixed(4) : 0}`);
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, gió cuốn thư mục nảy góc, nắp hé dần ra, mũi tên khớp lại thì nắp sập xuống",
  spec: spec(DUR, {
    // Mũi tên quét qua cạnh thư mục mới kéo góc lên, giữ suốt lúc quay, nhả đúng lúc mũi tên khớp (T).
    than: { o: "2.25 16", r: `235L 0, 400O -4.9, ${T + 20}L -5.4, 715G .5, 825G 0`, tx: `235L 0, 400O -.18, ${T + 20}L -.2, 715G 0` },
    lung: { o: "9 9", up: "than", sy: `245L 1, 415O 1.08, ${T + 20}L 1.11, 715G .98, 820G 1` },
    truoc: { o: "9 16", up: "than", sy: `245L 1, 415O .985, ${T + 20}L .98, 715G 1` },
    lai: LAI, laid: { ...LAI, tx: nep(LAI.tx) },
  }, { tron: true }),
  ve: thuMuc({
    lung: 8.75, vai: `M15.75 8.75${VAI}`, vaiD: `M15.75 8.88727V8.75${VAI}`, day: 8.80009, ho: hoLai(14.5, 14.5, "lai", 0.2), khuyet: KHUYET,
    nen: "M4.25 6.75H13.75C14.855 6.75 15.75 7.645 15.75 8.75V9.43576C15.75 9.50564 15.6934 9.64279 15.6253 9.62712C15.2638 9.54397 14.8872 9.5 14.5 9.5C11.7384 9.5 9.5 11.7384 9.5 14.5C9.5 14.7209 9.51433 14.9386 9.5421 15.1519C9.54637 15.1847 9.35547 15.25 9.35547 15.25H4.25C3.145 15.25 2.25 14.355 2.25 13.25V8.75C2.25 7.645 3.145 6.75 4.25 6.75Z",
  }, (c, s) => (s === "fill-duo" ? mang("laid", LAID, c) : veLai(14.5, 14.5, c))),
};
