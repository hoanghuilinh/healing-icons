import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { dVong } from "./clone.mjs";
const V = dVong(12, 12, 9.6667), THAN = "M12 7.2413V12.6667", CHAM = "M12 17.8893C11.264 17.8893 10.6667 17.2907 10.6667 16.556 10.6667 15.8213 11.264 15.2227 12 15.2227 12.736 15.2227 13.3333 15.8213 13.3333 16.556 13.3333 17.2907 12.736 17.8893 12 17.8893Z";
const DIA = "M12 1.3333C6.1187 1.3333 1.3333 6.1185 1.3333 12 1.3333 17.8815 6.1187 22.6667 12 22.6667 17.8813 22.6667 22.6667 17.8815 22.6667 12 22.6667 6.1185 17.8813 1.3333 12 1.3333Z";
const LO = den("than", "M11 7.2416C11 6.6895 11.4479 6.2416 12 6.2416 12.5521 6.2416 13 6.6895 13 7.2416V12.6667C13 13.2188 12.5521 13.6667 12 13.6667 11.4479 13.6667 11 13.2188 11 12.6667V7.2416Z") + den("cham", CHAM);
export default {
  y: "Chuông điểm hai tiếng: dấu than treo ở đầu trên như quả lắc, chấm văng trễ quất vào vách trái rồi quất sang vách phải, mỗi cú vòng giật lệch theo và rung, dấu lắc tắt dần",
  spec: spec(960, {
    vong: { o: "12 12", tx: "270L 0, 330O -1.1, 450G 0, 525L 0, 585O 1.1, 720G -.3, 860G 0", sx: "270L 1, 310O 1.012, 390G 1, 525L 1, 565O 1.012, 650G 1", sy: "270L 1, 310O .96, 390G 1, 525L 1, 565O .96, 650G 1" },
    than: { o: "12 7.2413", tx: "270L 0, 330O -.8, 450G 0, 525L 0, 585O .8, 720G -.2, 860G 0", r: "100O -14, 260F 43, 320O 38, 515S -43, 575O -38, 710G 13, 820G -5, 920G 0" },
    cham: { o: "12 7.2413", tx: "270L 0, 330O -.8, 450G 0, 525L 0, 585O .8, 720G -.2, 860G 0", r: "115O -16, 275F 47, 335O 38, 530S -47, 590O -38, 725G 15, 835G -6, 940G 0" },
  }),
  ve: {
    outline: net("vong", V()) + net("than", THAN, 2) + mang("cham", CHAM, 2),
    "outline-duo": mang("vong", V(), 2, 'opacity=".3"') + net("vong", V()) + net("than", THAN) + mang("cham", CHAM),
    fill: khoet(LO, mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + net("than", THAN) + mang("cham", CHAM),
  },
};
