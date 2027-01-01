import { spec } from "./_dung.mjs";
import { hinhVong, vongTen, veVongTen } from "./circle-open-arrow-down-left.mjs";
// Vòng hở là nam châm móng ngựa: hai đầu khe là hai cực.
export const H = hinhVong(180);
const DUR = 940;
export default {
  y: "Vòng là nam châm hình móng ngựa rung bần bật, mũi tên ghì đầu lùi lại, rồi cả tên bị hút tuột qua khe, dính cái tách vào thành trong, hai cực vòng kẹp lại sau đuôi, xong tên rứt ra về chỗ",
  spec: spec(DUR, vongTen(DUR, H, {
    tx: "35S .5, 75S -.6, 115S .65, 155S -.75, 195S .65, 235S -.9, 275S .75, 330F .7, 385O -1.15, 430S .5, 470S -.4, 510S .2, 600G 0",
    mui: "210S -3, 255L -3.1, 345F 3.25, 490L 3.25, 620S -.9, 800G 0", duoi: "210S -.35, 275L -.35, 276L -.35, 375F 4.2, 420O 4.8, 500L 4.8, 660S -.6, 810G 0",
    g1: "100S 18, 340L 18, 410G 9, 500L 9, 560S 18, 620L 18, 720G 0", g2: "100S 30, 340L 30, 410G 9, 500L 9, 590S 30, 780G 24.44",
    cup: "255L 0, 320F 9, 370O -7, 490L -7, 600S 3, 760G 0",
  }), { tron: true }),
  ve: veVongTen(H, "M21.667 12c0 5.339-4.328 9.667-9.667 9.667S2.333 17.339 2.333 12 6.661 2.333 12 2.333A9.67 9.67 0 0 1 20.803 8", "m10.0813 13 2.6267 2.6267c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933s-.512-.0973-.7067-.2933l-4.3333-4.3333c-.3907-.3907-.3907-1.024 0-1.4147l4.3333-4.3333c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-2.6267 2.6267h12.5347c-.5067-5.4147-5.072-9.6667-10.616-9.6667C6.1187 1.3333 1.3333 6.1187 1.3333 12S6.1186 22.6667 12 22.6667c5.544 0 10.1093-4.252 10.616-9.6667z"),
};
