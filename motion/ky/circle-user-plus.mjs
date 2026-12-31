import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { veVong } from "./circle-user-check.mjs";
const CONG = "M19.6667 1.6673V8.334M23 5.0007H16.3333", VONG = "M13.2825 2.4291C12.862 2.3731 12.4361 2.334 12 2.334C6.6613 2.334 2.3333 6.6621 2.3333 12.0007C2.3333 17.3392 6.6613 21.6673 12 21.6673C17.3387 21.6673 21.6667 17.3392 21.6667 12.0007C21.6667 11.9311 21.6611 11.8627 21.6597 11.7933";
const DUR = 860, T = 300;
// Dấu cộng chạm mép phải khung nên lúc động giữ lùi vào 0,13, về đúng chỗ ở 2 ms cuối.
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay một phần tư vòng bật to vào phía vòng tròn, hích vòng tròn lùi chéo xuống và ngả đi, người bên trong nghiêng mình nhường chỗ rồi đứng thẳng lại",
  spec: spec(DUR, {
    cong: { o: "19.6667 5.0007", deu: 90, r: "145O -25, 165L -25, 445G 96, 590G 88.5, 720G 90", s: `145O .85, 180L .85, 430G 1.15, 465L 1.15, 610G .97, 740G 1`, tx: `150O .0667, 180L .0667, 300G -.1333, 420O -1, 465L -1, 620G -.1733, ${DUR - 2}L -.1733, ${DUR - 1}L 0`, ty: "150O -.3333, 180L -.3333, 305G -.5333, 420O .5333, 465L .5333, 620G 0" },
    vong: { o: "12 12", r: `${T}L 0, 440O -4, 480L -4, 650G .7, 780G 0`, tx: `${T}L 0, 440O -1, 480L -1, 650G .2, 780G 0`, ty: `${T}L 0, 440O 1, 480L 1, 650G -.2, 780G 0` },
    than: { o: "12 20", up: "vong", tx: `${T + 15}L 0, 460O -.8, 500L -.8, 670G .2667, 800G 0`, ty: `${T + 15}L 0, 460O .5333, 500L .5333, 670G -.2, 800G 0` },
    dau: { o: "12 10.3333", up: "vong", tx: `${T + 15}L 0, 460O -1.3333, 500L -1.3333, 685G .0533, 810G 0`, ty: `${T + 15}L 0, 460O .8667, 500L .8667, 685G -.0533, 810G 0` },
  }, { tron: true }),
  ve: veVong({ vong: VONG, dau: (c) => net("cong", CONG, c), ho: netDen("cong", CONG, 6), goc: netDen("vong", CONG, 5.9733) }),
};
