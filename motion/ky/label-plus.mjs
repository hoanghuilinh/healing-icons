import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { nhanTheo, veNhan } from "./label-3-check.mjs";
import { nhanTreo } from "./label-minus.mjs";
const H = nhanTreo(0), CONG = "M19 13.6667L19 20.3333M22.3333 17L15.6667 17";
const YEN = "M19 9.6667V9.3844C19 8.6312 18.6813 7.9124 18.1227 7.4072L12.8947 2.6777C12.3867 2.2177 11.6134 2.2177 11.1054 2.6777L5.8774 7.4072C5.3187 7.9124 5.0001 8.6312 5.0001 9.3844V19C5.0001 20.4733 6.1934 21.6667 7.6668 21.6667H15.2465";
/** Dấu cộng bám vào góc nhãn như một quả cân rồi cả hai cùng đu quanh lỗ, bản trong khung và bản tự do dùng chung. Dấu do nhãn mang ("tim" là tên bộ phận của tấm nhãn). */
export const treoCan = (dur, nhan, cong) => nhanTheo(dur, H, { quay: H.tam, nhan, bp: { cong: { o: "19 17", up: "tim", deu: 90, ...cong } }, dau: [["cong", CONG]], nghi: [[19, 9.6667], [15.2465, 21.6667]] });
const DUR = 900, T = 255;
export default {
  y: "Dấu cộng nhấc lên vặn ngược, rồi sà xuống xoay một phần tư vòng bám chặt vào góc tấm nhãn như treo thêm quả cân, góc nhãn trĩu xuống, nhãn và dấu cùng đu một nhịp quanh lỗ xỏ dây rồi đứng yên",
  spec: spec(DUR, treoCan(DUR,
    { r: `140O -3, ${T - 20}L -3, ${T + 175}O 18, ${T + 200}L 18, ${T + 355}G -3.4, ${T + 480}G 1.2, ${T + 580}G 0` },
    { r: `135O -25, 150L -25, ${T + 90}S 94, ${T + 210}G 90`, s: `140O .84, 165L .84, ${T}F 1, ${T + 60}O 1.1, ${T + 200}G 1`, ty: `140O -1.5, 165L -1.5, ${T}F 0`, tx: `140O -.3, 165L -.3, ${T}F 0` },
  ), { tron: true }),
  ve: veNhan(H, { yen: YEN, ho: () => netDen("cong", CONG, 6), lo: H.lo }, (c) => net("cong", CONG, c)),
};
