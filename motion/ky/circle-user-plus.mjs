import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { veVong } from "./circle-user-check.mjs";
const CONG = "M14.75 1.2505V6.2505M17.25 3.7505H12.25", VONG = "M9.9619 1.8218C9.6465 1.7798 9.3271 1.7505 9 1.7505C4.996 1.7505 1.75 4.9966 1.75 9.0005C1.75 13.0044 4.996 16.2505 9 16.2505C13.004 16.2505 16.25 13.0044 16.25 9.0005C16.25 8.9483 16.2458 8.897 16.2448 8.845";
const DUR = 860, T = 300;
// Dấu cộng chạm mép phải khung nên lúc động giữ lùi vào 0,13, về đúng chỗ ở 2 ms cuối.
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay một phần tư vòng bật to vào phía vòng tròn, hích vòng tròn lùi chéo xuống và ngả đi, người bên trong nghiêng mình nhường chỗ rồi đứng thẳng lại",
  spec: spec(DUR, {
    cong: { o: "14.75 3.7505", deu: 90, r: "145O -25, 165L -25, 445G 96, 590G 88.5, 720G 90", s: `145O .85, 180L .85, 430G 1.15, 465L 1.15, 610G .97, 740G 1`, tx: `150O .05, 180L .05, 300G -.1, 420O -.75, 465L -.75, 620G -.13, ${DUR - 2}L -.13, ${DUR - 1}L 0`, ty: "150O -.25, 180L -.25, 305G -.4, 420O .4, 465L .4, 620G 0" },
    vong: { o: "9 9", r: `${T}L 0, 440O -4, 480L -4, 650G .7, 780G 0`, tx: `${T}L 0, 440O -.75, 480L -.75, 650G .15, 780G 0`, ty: `${T}L 0, 440O .75, 480L .75, 650G -.15, 780G 0` },
    than: { o: "9 15", up: "vong", tx: `${T + 15}L 0, 460O -.6, 500L -.6, 670G .2, 800G 0`, ty: `${T + 15}L 0, 460O .4, 500L .4, 670G -.15, 800G 0` },
    dau: { o: "9 7.75", up: "vong", tx: `${T + 15}L 0, 460O -1, 500L -1, 685G .04, 810G 0`, ty: `${T + 15}L 0, 460O .65, 500L .65, 685G -.04, 810G 0` },
  }, { tron: true }),
  ve: veVong({ vong: VONG, dau: (c) => net("cong", CONG, c), ho: netDen("cong", CONG, 4.5), goc: netDen("vong", CONG, 4.48) }),
};
