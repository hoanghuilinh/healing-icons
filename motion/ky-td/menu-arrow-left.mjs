import goc, { menu, dongHai, YT, YD } from "../ky/menu-arrow-left.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên rụt sâu vào, hai dòng kia dài ra cho bằng nhau thành hình menu ba gạch, rồi dòng giữa phóng vụt ra ngoài bên trái, giật hai dòng trên dưới tuột hẳn sang phải chỉ còn hai mẩu ngắn, rồi dây chùng, hai dòng văng trả ra quá đà và rút về",
  spec: menu(DUR, -1,
    { mui: "200S -6.4, 225L -6.4, 350F 3.4, 410O 4.9, 510L 4.9, 740G -1.1, 910G 0", duoi: "200S -1.2, 235L -1.2, 370F 3.6, 440O 6, 520L 6, 760G -.7, 920G 0" },
    dongHai(DUR, -1, "t", YT, { goc: "250L 0, 420O -4, 520L -4, 760G .7, 920G 0", ngon: "200S 5.6, 235L 5.6, 410O -8.4, 520L -8.4, 760G 1.5, 930G 0" }),
    dongHai(DUR, -1, "d", YD, { goc: "285L 0, 455O -4, 555L -4, 795G .7, 950G 0", ngon: "210S 5.6, 270L 5.6, 445O -8.4, 555L -8.4, 795G 1.5, 960G 0" })),
  ve: goc.ve,
};
