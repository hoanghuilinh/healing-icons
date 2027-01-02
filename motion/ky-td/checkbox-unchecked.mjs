import { goi } from "../ky/checkbox-unchecked.mjs";
export default {
  y: "Gối bị ấn bẹp rồi buông: nó phồng tròn bật khỏi chỗ, nghiêng mình trên không, rơi xuống lún một cái rồi phẳng lại",
  ...goi(1000, {
    tren: "4S -.5, 15S 5.4, 18L 5.4, 25O -1.3, 34L -1.1, 41S 2.6, 50S -.5, 57S 0", vai: "4S 0, 15S 1.6, 18L 1.6, 24O 0, 37L 0, 41S .8, 48S 0",
    hong: "4S -.2, 15S 1.9, 18L 1.9, 25O -.7, 31S .9, 35L .9, 41S 1.5, 50S -.3, 57S 0", duoi: "18L 0, 25O -1.2, 31S 1, 34S .9, 37F 0",
  }, { o: "12 12", ty: "18L 0, 29O -4.4, 31L -4.4, 38F 0, 41L 0", r: "18L 0, 29O 13, 32L 13, 39S 0", tx: "18L 0, 29O .8, 32L .8, 39S 0" }, 0.4, 0.14),
};
