import goc, { doiXu } from "../ky/currency-exchange.mjs";
import { spec } from "./_td.mjs";
const DUR = 1000;
export default {
  y: "Hai mũi tên lùi lại lấy đà rồi vừa quét nửa vòng vừa văng dạt ra hai phía nhường trời cho chồng xu, xu bị hất vọt lên cao, lộn nhào trọn một vòng, rơi xuống nện mạnh đúng lúc hai mũi tên khép lại, lún rồi nằm yên",
  spec: spec(DUR, doiXu(DUR, {
    quay: "190S 24, 215L 24, 610S -190, 800G -178.5, 940G -180", mo: "200L 0, 370G 3.9, 450L 3.9, 620G -.35, 790G 0", thu: "190S 0, 1000L 0", cova: "0L 1, 1000L 1",
    lat: "190S -12, 245L -12, 615S 374, 790G 357, 930G 360", cao: 4.6,
    bay: "190S 1.3, 240L 1.3, 350O 0, 510L 0, 625F 1.3, 780G -.35, 920G 0", tung: "245L 0, 410O 1, 445L 1, 605F 0",
  }), { tron: true }),
  ve: goc.ve,
};
