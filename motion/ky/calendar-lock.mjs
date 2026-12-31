import { spec, net, mang } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
const CANG = "M17 18.3333V16.3333C17 15.2293 17.896 14.3333 19 14.3333C20.104 14.3333 21 15.2293 21 16.3333V18.3333", KHOA = "M21.6667 18.3333H16.3333C15.5973 18.3333 15 18.9307 15 19.6667V21.6667C15 22.4027 15.5973 23 16.3333 23H21.6667C22.4027 23 23 22.4027 23 21.6667V19.6667C23 18.9307 22.4027 18.3333 21.6667 18.3333Z";
const KHOAT = "M16.3333 17.3333H21.6667A2.3333 2.3333 0 0 1 24 19.6667V21.6667A2.3333 2.3333 0 0 1 21.6667 24H16.3333A2.3333 2.3333 0 0 1 14 21.6667V19.6667A2.3333 2.3333 0 0 1 16.3333 17.3333Z";
const TO = "m12,21.6667v-2c0-1.5059.7963-2.8659,2.0097-3.6432.1601-2.6133,2.3372-4.6901,4.9903-4.6901 1.1304,0,2.1616.3932,3 1.028v-5.028H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h6.3671c-.0087-.112-.0337-.2191-.0337-.3333Z";
const ho = (p, d, w) => netDen(p, d, w).replace('fill="none"', 'fill="#000"');
const HO = ho("cang", CANG, 5.7333) + ho("khoa", KHOA, 5.7333);
const DUR = 900, T = 465;
export default {
  y: "Càng khoá bật mở, ổ khoá nhấc lên, rồi khoá sập mạnh xuống và siết tờ lịch giật căng lên trên hai khoen",
  spec: spec(DUR, {
    // Đáy và mép phải khoá chạm 24: lúc động giữ lùi vào 0,12.
    khoa: { o: "19 24", tx: `2L -.16, 60G -.2933, 740G -.2933, 800G -.16, 898.6L -.16, 899.3L 0`, ty: `2L -.16, 120G -.2667, 290O -.8, 375L -.8, ${T}F -.4667, ${T + 70}O -.5333, ${T + 225}G -.4267, 830G -.16, 898.6L -.16, 899.3L 0`, sy: `120O .87, 270O 1, ${T}L 1, ${T + 70}O .85, ${T + 225}P 1` },
    cang: { o: "21 18.3333", up: "khoa", r: `100G 0, 305P 40, 350L 40, ${T}F 0`, ty: `100G 0, 300O -.36, 350L -.36, ${T}F 0` },
    ...nhac(DUR, {
      xuong: `${T}L 0, ${T + 95}O -1.2, ${T + 125}L -1.2, ${T + 265}G .2667, ${T + 375}G 0`,
      goc: `${T}L 0, ${T + 95}O 2.6, ${T + 125}L 2.6, ${T + 265}G -.7, ${T + 375}G 0`,
      ngang: `${T}L 0, ${T + 95}O -.4, ${T + 125}L -.4, ${T + 265}G 0`,
    }),
  }, { tron: true }),
  ve: lich({ day: 11, to: TO, ho: HO }, (c, s) => (s === "outline-duo" ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + (/fill/.test(s) ? mang("khoa", KHOAT, c) : net("khoa", KHOA, c))),
};
