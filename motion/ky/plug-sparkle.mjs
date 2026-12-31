import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { SET, veSet } from "./folder-bolt.mjs";
const THAN = "M7.5947 10.08L13.9187 16.4053A1.5133 1.5133 0 0 1 13.9187 18.544L13.4947 18.968A5.9853 5.9853 0 0 1 5.032 10.5053L5.456 10.0813A1.5133 1.5133 0 0 1 7.5947 10.0813Z";
const THANT = "M14.6263 15.6985L8.3008 9.3743C7.3516 8.4237 5.6953 8.4251 4.7487 9.3743L4.3255 9.7975C3.0064 11.1165 2.2799 12.8704 2.2799 14.7363S3.0064 18.356 4.3255 19.6751 7.3984 21.7207 9.2629 21.7207C11.1288 21.7207 12.8827 20.9941 14.2017 19.6757L14.6263 19.2512C15.6055 18.272 15.6055 16.6789 14.6263 15.6985Z";
const DAY = "M5.0311 18.9689L2.3333 21.6667", CHAU = ["M8.8659 11.3527L11.2185 9", "M12.6473 15.1341L15 12.7815"], D = SET(19, 6.6667), DUR = 860;
const chau = (c) => CHAU.map((d) => net("chau", d, c)).join(""), day = (c) => net("day", DAY, c) + net("dayy", DAY, c, AN);
// Đi dọc trục phích cắm, số dương là cắm tới phía tia sét.
const TRUC = "140O -1, 170G -1, 270F 1.2, 335O 1, 475L 1, 556O -.95, 705G .2, 815G 0", doc = (k) => TRUC.replace(/(-?[\d.]+)(?=,|$)/g, (v) => +(v * k).toFixed(3));
const di = { o: "2.3333 21.6667", tx: doc(1.3333), ty: doc(-1.3333) };
export default {
  y: "Phích cắm kéo lùi về phía dây rồi lao tới cắm phập, tia sét trước mũi rút lên rồi đánh thẳng xuống hất phích bật ngược ra, dây quật theo, sét giật thêm một nhát nhỏ",
  spec: spec(DUR, {
    // Cả phích và dây lắc quanh đầu dây ở góc dưới trái.
    goc: { o: "2.3333 21.6667", r: "481L 0, 575O 5, 720G -1.2, 830G 0" },
    than: { ...di, up: "goc" },
    chau: { ...di, up: "goc", d: "261L 0, 270L .48, 335O .37, 475L .37, 485L 0" },
    // Đầu dây ngoài cùng đứng yên: lùi thì dây ngắn lại, tới thì dây nối thêm (dayy) kéo ra.
    day: { ...di, up: "goc", d: "140O .49, 170G .49, 254F 0, 488L 0, 556O .47, 664G 0" },
    dayy: { o: "2.3333 21.6667", up: "goc", op: "253L 0, 254L 1, 487L 1, 488L 0" },
    set: { o: "18.6667 11", ty: "272L 0, 357O -2.5333, 378L -2.5333, 465F .4, 555O -1.0667, 645F .1333, 745G 0", tx: "272L 0, 357O .4667, 378L .4667, 465F 0, 555O .2, 645F 0", r: "272L 0, 357O 4, 378L 4, 465F 0, 555O 2, 645F 0", sy: "272L 1, 357O .82, 378L .82, 465F 1, 555O .93, 645F 1" },
  }, { tron: true }),
  ve: {
    outline: day(1) + chau(1) + net("than", THAN) + veSet(D, 2),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + veSet(D, 1) + day(1) + net("than", THAN) + chau(1),
    fill: veSet(D, 2) + day(1) + mang("than", THANT) + chau(1),
    "fill-duo": veSet(D, 1) + mo(0.4, day(2) + mang("than", THANT, 2) + chau(2)),
  },
};
