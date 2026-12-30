import { spec, mang, den } from "./_dung.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
const DOM = "M17.4873 13.5381L15.5928 12.9072L14.9615 11.0127C14.8594 10.707 14.5728 10.5 14.2501 10.5C13.9274 10.5 13.6407 10.707 13.5387 11.0127L12.9074 12.9072L11.0129 13.5381C10.7067 13.6406 10.5002 13.9268 10.5002 14.25C10.5002 14.5732 10.7067 14.8594 11.0129 14.9619L12.9074 15.5928L13.5387 17.4873C13.6408 17.793 13.9274 18 14.2501 18C14.5728 18 14.8595 17.793 14.9615 17.4873L15.5928 15.5928L17.4873 14.9619C17.7935 14.8594 18 14.5732 18 14.25C18 13.9268 17.7935 13.6406 17.4873 13.5381Z";
const TO = "m10.5391,16.3853c-.9219-.3091-1.5391-1.167-1.5391-2.1353s.6172-1.8257,1.5352-2.1338l1.1865-.395.3945-1.1831c.3057-.9194,1.1631-1.5381,2.1338-1.5381.9688,0,1.8262.6172,2.1338,1.5356l.1162.3491v-5.3848H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h6.6339l-.3448-.1147Z";
const DUR = 900, ho = (p, w = 3) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${w}" stroke-linejoin="round" d="${DOM}"/>`;
const GIU = (v) => `2L -.13, 165G -.13, 335G -.35, 425O ${v}, 485G ${v}, 650G -.13, 800L -.13, 897G -.1, 899L 0`;
// Đĩa trơn nở cùng nhịp với đốm lúc bùng, che các khía giữa bốn cánh đang xoay để mép tờ lịch không gồ ghề; lúc nghỉ nằm lọt trong chỗ khuyết.
const DIA = den("dia", "M14.25 11.75a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5");
export default {
  y: "Đốm sáng thu nhỏ xoay ngược hút tờ lịch trĩu xuống về phía nó, rồi bùng to xoay một phần tư vòng, luồng sáng thổi tung tờ lịch lên dọc hai khoen treo rồi tờ lịch rơi về",
  spec: spec(DUR, {
    dom: { o: "14.25 14.25", deu: 90, r: "165O -20, 195G -20, 430S 97, 595G 88.5, 750G 90", s: "165O .5, 205L .5, 335F 1, 425O 1.1, 485G 1.1, 650G .94, 800G 1", tx: GIU(-0.7), ty: GIU(-0.5) },
    dia: { o: "14.25 14.25", s: "205L 1, 335F 1.94, 425O 2.14, 485L 2.14, 740G 1", tx: GIU(-0.7), ty: GIU(-0.5) },
    ...nhac(DUR, { goc: "60L 0, 215S -2, 318L -2, 455O 2.4, 500L 2.4, 670S -.7, 810S 0", ngang: "318L 0, 455O -.35, 500L -.35, 670S .08, 810S 0", xuong: "60L 0, 215S .4, 318L .4, 455O -.75, 500L -.75, 670S .2, 810S 0" }),
  }, { tron: true }),
  ve: lich({ canh: 8.6519, day: 8.652, to: TO, ho: ho("dom") + DIA }, (c) => mang("dom", DOM, c)),
};
