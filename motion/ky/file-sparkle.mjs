import { spec, mang } from "./_dung.mjs";
import { gap } from "./file.mjs";
import { ghep } from "./archive-bookmark.mjs";
import { trangCo } from "./file-refresh.mjs";
const DOM = "M23.3164 18.0508L20.7904 17.2096L19.9487 14.6836C19.8125 14.276 19.4304 14 19.0001 14C18.5699 14 18.1876 14.276 18.0516 14.6836L17.2099 17.2096L14.6839 18.0508C14.2756 18.1875 14.0003 18.5691 14.0003 19C14.0003 19.4309 14.2756 19.8125 14.6839 19.9492L17.2099 20.7904L18.0516 23.3164C18.1877 23.724 18.5699 24 19.0001 24C19.4304 24 19.8127 23.724 19.9487 23.3164L20.7904 20.7904L23.3164 19.9492C23.7247 19.8125 24 19.4309 24 19C24 18.5691 23.7247 18.1875 23.3164 18.0508Z";
const ho = (p, w = 4) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${w}" stroke-linejoin="round" d="${DOM}"/>`;
// Đốm loé như archive-sparkle: thu còn nửa, xoay ngược, bùng to xoay một phần tư vòng. Bùng về phía giữa trang để không vượt khung.
export default {
  y: "Đốm sáng thu nhỏ xoay ngược lấy đà, bùng to xoay một phần tư vòng ở góc trang, trang giấy né ngả ra, góc giấy gập bị hất hé lên rồi khép lại",
  spec: spec(880, {
    dom: { o: "19 19", deu: 90, r: "165O -20, 190G -20, 430S 97, 590G 88.5, 740G 90", s: "165O .5, 200G .5, 335F 1, 425O 1.15, 480G 1.15, 640G .94, 790G 1", tx: "2L -.1333, 170G -.1333, 335G -.4, 425O -1, 480G -1, 640G -.1333, 877L -.1333, 879L 0", ty: "2L -.1333, 170G -.1333, 335G -.4, 425O -.9333, 480G -.9333, 640G -.1333, 877L -.1333, 879L 0" },
    than: { o: "12 22.6667", r: "315L 0, 440O -5.5, 480L -5.5, 650G 1.1, 790G 0", tx: "315L 0, 440O -.5333, 480L -.5333, 650G 0" },
    ...gap(880, "325L 1, 455O .43, 485L .43, 660G 1.08, 790G 1"),
    // Dòng chữ dưới rụt lại một chút để không dính khoảng hở quanh dấu.
    chu2: { o: "7.6667 13", up: "than", d: "270L 0, 345O .2, 480L .2, 640G 0" },
  }, { tron: true }),
  ve: ghep(trangCo({ mep: [11.2307, 12.0209], dai: [13.6667, 13.6667, 13.6667], chu2: "chu2", ho: ho("dom") + ho("than", 3.68), goc: "M12 21.8667L11.6267 20.6667H24V24H12z" }), (c) => mang("dom", DOM, c)),
};
