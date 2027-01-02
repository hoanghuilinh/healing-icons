import { napSoi } from "../ky/layout-header.mjs";
export default {
  y: "Nắp nồi sôi trào: nắp trĩu xuống nén hơi, phì một hơi hất vênh bên phải, rơi cạch lại, hơi thứ hai thổi nắp vồng cao bắn bổng khỏi miệng nồi và lắc trên không, rồi nắp rơi sập xuống làm nồi lún mạnh",
  ...napSoi(1020, {
    vong: "145S -.9, 265O 1.5, 365S 0, 520O 3, 600L 3, 710F -.9, 820S .3, 930S 0",
    nap: { ty: "145S 1.2, 265O -1, 365F 1.2, 520O -2.9, 595L -2.9, 710F 3, 745L 3, 920S 0", r: "155L 0, 265O -11, 365F 0, 385L 0, 500O 4, 600S -3, 710F 0" },
    noi: { ty: "145S .9, 365L .9, 400O 1.5, 520O 2.7, 710L 2.7, 750O 3.3, 920S 0" },
  }),
};
