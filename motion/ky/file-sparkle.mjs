import { spec, mang } from "./_dung.mjs";
import { gap } from "./file.mjs";
import { ghep } from "./archive-bookmark.mjs";
import { trangCo } from "./file-refresh.mjs";
const DOM = "M17.4873 13.5381L15.5928 12.9072L14.9615 11.0127C14.8594 10.707 14.5728 10.5 14.2501 10.5C13.9274 10.5 13.6407 10.707 13.5387 11.0127L12.9074 12.9072L11.0129 13.5381C10.7067 13.6406 10.5002 13.9268 10.5002 14.25C10.5002 14.5732 10.7067 14.8594 11.0129 14.9619L12.9074 15.5928L13.5387 17.4873C13.6408 17.793 13.9274 18 14.2501 18C14.5728 18 14.8595 17.793 14.9615 17.4873L15.5928 15.5928L17.4873 14.9619C17.7935 14.8594 18 14.5732 18 14.25C18 13.9268 17.7935 13.6406 17.4873 13.5381Z";
const ho = (p, w = 3) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${w}" stroke-linejoin="round" d="${DOM}"/>`;
// Đốm loé như archive-sparkle: thu còn nửa, xoay ngược, bùng to xoay một phần tư vòng. Bùng về phía giữa trang để không vượt khung.
export default {
  y: "Đốm sáng thu nhỏ xoay ngược lấy đà, bùng to xoay một phần tư vòng ở góc trang, trang giấy né ngả ra, góc giấy gập bị hất hé lên rồi khép lại",
  spec: spec(880, {
    dom: { o: "14.25 14.25", deu: 90, r: "165O -20, 190G -20, 430S 97, 590G 88.5, 740G 90", s: "165O .5, 200G .5, 335F 1, 425O 1.15, 480G 1.15, 640G .94, 790G 1", tx: "2L -.1, 170G -.1, 335G -.3, 425O -.75, 480G -.75, 640G -.1, 877L -.1, 879L 0", ty: "2L -.1, 170G -.1, 335G -.3, 425O -.7, 480G -.7, 640G -.1, 877L -.1, 879L 0" },
    than: { o: "9 17", r: "315L 0, 440O -5.5, 480L -5.5, 650G 1.1, 790G 0", tx: "315L 0, 440O -.4, 480L -.4, 650G 0" },
    ...gap(880, "325L 1, 455O .43, 485L .43, 660G 1.08, 790G 1"),
    // Dòng chữ dưới rụt lại một chút để không dính khoảng hở quanh dấu.
    chu2: { o: "5.75 9.75", up: "than", d: "270L 0, 345O .2, 480L .2, 640G 0" },
  }, { tron: true }),
  ve: ghep(trangCo({ mep: [8.423, 9.0157], dai: [10.25, 10.25, 10.25], chu2: "chu2", ho: ho("dom") + ho("than", 2.76), goc: "M9 16.4L8.72 15.5H18V18H9z" }), (c) => mang("dom", DOM, c)),
};
