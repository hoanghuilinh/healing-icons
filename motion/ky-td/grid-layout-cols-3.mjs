import { binhPhong } from "../ky/grid-layout-cols-3.mjs";
export default {
  y: "Bình phong gập: hai mép cùng khép vào, ba tấm xếp sát nhau thành một chồng hẹp ở giữa, giữ một nhịp rồi bung xoạc ra quá cả hai bên khung, tấm nào cũng giãn rộng, rồi co về",
  ...binhPhong(950, {
    e: "4S -.6, 15G 3.7, 20L 3.7, 29O -5.2, 32L -5.2, 43S .5, 52S 0", p: "4S -.2, 15G 1.2, 20L 1.2, 29O -1.75, 32L -1.75, 43S .2, 52S 0",
    q: "4S .2, 15G -1.2, 20L -1.2, 29O 1.75, 32L 1.75, 43S -.2, 52S 0", f: "4S .6, 15G -3.7, 20L -3.7, 29O 5.2, 32L 5.2, 43S -.5, 52S 0",
  }),
};
