import { khoaKeo } from "../ky/merge.mjs";
export default {
  y: "Khoá kéo: con khoá tuột sâu về phía mũi làm hai nhánh toác rộng quá khổ, mũi tên bị hút thụt vào, rồi con khoá kéo phắt tận gốc, hai nhánh khép sát rạt nhập thành một thân dài, ép mũi tên bắn vọt ra ngoài, rồi nới về",
  ...khoaKeo(1000, { mo: 1.9, toac: 2.9, kep: 5, khep: 4.3, lui: 2.6, vao: 1.2 }, "205S -1, 235L -1, 425S 1, 530L 1, 760S -.14, 910S 0", { mui: "205S -1.2, 280L -1.2, 425F 2.8, 475O 4.3, 570L 4.3, 770G -.8, 920G 0" }),
};
