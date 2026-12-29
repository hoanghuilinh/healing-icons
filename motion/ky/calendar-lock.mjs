import { spec, net, mang } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { lich } from "./calendar-alert.mjs";
import { nhac } from "./calendar-cloud.mjs";
const CANG = "M12.75 13.75V12.25C12.75 11.422 13.422 10.75 14.25 10.75C15.078 10.75 15.75 11.422 15.75 12.25V13.75", KHOA = "M16.25 13.75H12.25C11.698 13.75 11.25 14.198 11.25 14.75V16.25C11.25 16.802 11.698 17.25 12.25 17.25H16.25C16.802 17.25 17.25 16.802 17.25 16.25V14.75C17.25 14.198 16.802 13.75 16.25 13.75Z";
const KHOAT = "M12.25 13H16.25A1.75 1.75 0 0 1 18 14.75V16.25A1.75 1.75 0 0 1 16.25 18H12.25A1.75 1.75 0 0 1 10.5 16.25V14.75A1.75 1.75 0 0 1 12.25 13Z";
const TO = "m9,16.25v-1.5c0-1.1294.5972-2.1494,1.5073-2.7324.1201-1.96,1.7529-3.5176,3.7427-3.5176.8478,0,1.6212.2949,2.25.771v-3.771H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h4.7753c-.0065-.084-.0253-.1643-.0253-.25Z";
const ho = (p, d, w) => netDen(p, d, w).replace('fill="none"', 'fill="#000"');
const HO = ho("cang", CANG, 4.3) + ho("khoa", KHOA, 4.3);
const DUR = 900, T = 465;
export default {
  y: "Càng khoá bật mở, ổ khoá nhấc lên làm tờ lịch chùng lỏng trên hai khoen, rồi khoá sập mạnh xuống và siết tờ lịch giật căng lên",
  spec: spec(DUR, {
    // Đáy và mép phải khoá chạm 18: lúc động giữ lùi vào 0,12.
    khoa: { o: "14.25 18", tx: `2L -.12, 60G -.22, 740G -.22, 800G -.12, 898.6L -.12, 899.3L 0`, ty: `2L -.12, 120G -.2, 290O -.7, 375L -.7, ${T}F -.35, ${T + 70}O -.4, ${T + 225}G -.32, 830G -.12, 898.6L -.12, 899.3L 0`, sy: `120O .87, 270O 1, ${T}L 1, ${T + 70}O .85, ${T + 225}P 1` },
    cang: { o: "15.75 13.75", up: "khoa", r: `110G 0, 285P 32, 375L 32, ${T}F 0`, ty: `110G 0, 285O -.22, 375L -.22, ${T}F 0` },
    ...nhac(DUR, {
      xuong: `215L 0, 330G .45, 385L .45, ${T}G .5, ${T + 95}O -.9, ${T + 125}L -.9, ${T + 265}G .2, ${T + 375}G 0`,
      goc: `215L 0, 330G -1.4, ${T}L -1.4, ${T + 95}O 2.6, ${T + 125}L 2.6, ${T + 265}G -.7, ${T + 375}G 0`,
      ngang: `${T}L 0, ${T + 95}O -.3, ${T + 125}L -.3, ${T + 265}G 0`,
    }),
  }, { tron: true }),
  ve: lich({ day: 8.25, to: TO, ho: HO }, (c, s) => (s === "outline-duo" ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + (/fill/.test(s) ? mang("khoa", KHOAT, c) : net("khoa", KHOA, c))),
};
