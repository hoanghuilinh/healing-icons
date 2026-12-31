import goc, { phat } from "../ky/side-profile-connection.mjs";
export default {
  y: "Chấm giữa thu lại rồi phát mạnh, từng vòng sóng mọc ra từ chấm lan xa quá mép trên mới tan, đầu bên trái gật sâu nhận trước, đầu bên phải gật đáp lại sau",
  spec: phat({
    pha: "150O -.2, 190L -.2, 610S 2.12, 780G 2",
    cham: { s: "150O .65, 190L .65, 255O 1.4, 315G .45, 400G 1.25, 460G .45, 620G 1.1, 780G 1" },
    dau1: { r: "160O -5, 285L -5, 445G 14, 490L 14, 660G -2.5, 790G 0", tx: "160O -.4, 285L -.4, 445G -1.5, 490L -1.5, 660G 0" },
    dau2: { r: "280L 0, 400O 5, 435L 5, 595G -14, 640L -14, 810G 2.5, 920G 0", tx: "280L 0, 400O .4, 435L .4, 595G 1.5, 640L 1.5, 810G 0" },
  }, 11, 1.7),
  ve: goc.ve,
};
