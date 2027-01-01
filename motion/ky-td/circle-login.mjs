import goc, { khoa } from "../ky/circle-login.mjs";
export default {
  y: "Như chạy vào phòng rồi khoá cửa: mũi tên lùi hẳn ra ngoài miệng vòng, miệng há to, tên lao tọt vào trong xô vòng trượt sang phải, vòng vặn miệng lên trên khoá lại sau lưng, rồi vặn về cho đuôi tên duỗi ra",
  spec: khoa(1180, {
    ten: {
      mui: "20L 0, 200S -10.6, 220L -10.6, 450S 4.2, 540S 4.9, 640S 4.4, 860L 4.4, 1080S 0",
      duoi: "200S -3.4, 220L -3.4, 480S 12, 860L 12, 1110S 0",
      xoe: "85S -20, 115L -20, 200S 0, 250L 0, 450S -7, 540S 0",
    },
    vong: { he: "115S 29, 330L 29, 460S 0", dat: "200S 1.5, 400L 1.5, 540S 3.9, 640S 3.5, 860L 3.5, 1080S 0", doc: "400L 0, 480S -.04, 600S 0" },
    xoay: "460L 0, 700S 118, 750L 118, 975S -6, 1080G 0",
    loe: "460L 0, 620S 5, 780L 5, 940S 0",
  }),
  ve: goc.ve,
};
