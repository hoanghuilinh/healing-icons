import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { SET, veSet } from "./folder-bolt.mjs";
const THAN = "M5.696 7.56L10.439 12.304A1.135 1.135 0 0 1 10.439 13.908L10.121 14.226A4.489 4.489 0 0 1 3.774 7.879L4.092 7.561A1.135 1.135 0 0 1 5.696 7.561Z";
const THANT = "M10.9697 11.7739L6.2256 7.0307C5.5137 6.3178 4.2715 6.3188 3.5615 7.0307L3.2441 7.3481C2.2548 8.3374 1.7099 9.6528 1.7099 11.0522S2.2548 13.767 3.2441 14.7563 5.5488 16.2905 6.9472 16.2905C8.3466 16.2905 9.662 15.7456 10.6513 14.7568L10.9697 14.4384C11.7041 13.704 11.7041 12.5092 10.9697 11.7739Z";
const DAY = "M3.7733 14.2267L1.75 16.25", CHAU = ["M6.6494 8.5145L8.4139 6.75", "M9.4855 11.3506L11.25 9.5861"], D = SET(14.25, 5), DUR = 860;
const chau = (c) => CHAU.map((d) => net("chau", d, c)).join(""), day = (c) => net("day", DAY, c) + net("dayy", DAY, c, AN);
// Đi dọc trục phích cắm, số dương là cắm tới phía tia sét.
const TRUC = "140O -1, 170G -1, 270F 1.2, 335O 1, 462L 1, 545O -.95, 705G .2, 815G 0", doc = (k) => TRUC.replace(/(-?[\d.]+)(?=,|$)/g, (v) => +(v * k).toFixed(3));
const di = { o: "1.75 16.25", tx: doc(1), ty: doc(-1) };
export default {
  y: "Phích cắm kéo lùi về phía dây rồi lao tới cắm phập, tia sét trước mũi rút lên rồi đánh thẳng xuống hất phích bật ngược ra, dây quật theo, sét giật thêm một nhát nhỏ",
  spec: spec(DUR, {
    // Cả phích và dây lắc quanh đầu dây ở góc dưới trái.
    goc: { o: "1.75 16.25", r: "468L 0, 565O 5, 720G -1.2, 830G 0" },
    than: { ...di, up: "goc" },
    chau: { ...di, up: "goc", d: "261L 0, 270L .48, 335O .37, 462L .37, 471L 0" },
    // Đầu dây ngoài cùng đứng yên: lùi thì dây ngắn lại, tới thì dây nối thêm (dayy) kéo ra.
    day: { ...di, up: "goc", d: "140O .49, 170G .49, 254F 0, 475L 0, 545O .47, 664G 0" },
    dayy: { o: "1.75 16.25", up: "goc", op: "253L 0, 254L 1, 474L 1, 475L 0" },
    set: { o: "14 8.25", ty: "272L 0, 357O -1.9, 378L -1.9, 465F .3, 555O -.8, 645F .1, 745G 0", tx: "272L 0, 357O .35, 378L .35, 465F 0, 555O .15, 645F 0", r: "272L 0, 357O 4, 378L 4, 465F 0, 555O 2, 645F 0", sy: "272L 1, 357O .82, 378L .82, 465F 1, 555O .93, 645F 1" },
  }, { tron: true }),
  ve: {
    outline: day(1) + chau(1) + net("than", THAN) + veSet(D, 2),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + veSet(D, 1) + day(1) + net("than", THAN) + chau(1),
    fill: veSet(D, 2) + day(1) + mang("than", THANT) + chau(1),
    "fill-duo": veSet(D, 1) + mo(0.4, day(2) + mang("than", THANT, 2) + chau(2)),
  },
};
