import { spec, net, mang, khoet } from "./_dung.mjs";
const MI = "M2.3333 12C2.3333 12 4.6947 4.6667 12 4.6667C19.3053 4.6667 21.6667 12 21.6667 12", VACH = "M21.3333 2.6667L2.6667 21.3333";
const NGUOI = "M14.5928 9.4073C13.1606 7.9752 10.8394 7.9752 9.4073 9.4073C7.9751 10.8395 7.9751 13.1607 9.4073 14.5928C10.8394 16.0249 13.1606 16.0249 14.5928 14.5928";
// Vạch chỉ rút tới sát dưới con ngươi, luôn cắt trọn con ngươi nên lúc nào cũng còn là mắt bị gạch.
const MIT = "M2.3333 13c-.1013 0-.2053-.016-.308-.0493-.5253-.1693-.812-.7307-.6427-1.256.0267-.08 2.676-8.0267 10.6187-8.0267s10.5933 7.9493 10.62 8.0293c.1667.5253-.1227 1.0853-.648 1.2547-.524.1693-1.0867-.12-1.256-.6453-.088-.2707-2.2213-6.6387-8.7147-6.6387S3.3733 12.0373 3.2853 12.308c-.1387.4213-.5307.6907-.952.6907Z";
const DEM = "M12 15.6667a3.6666 3.6666 0 1 0 0-7.3333 3.6666 3.6666 0 0 0 0 7.3333Z", TRON = "M12 16.6667a4.6666 4.6666 0 1 0 0-9.3333 4.6666 4.6666 0 0 0 0 9.3333Z";
// Khe hở rộng 1,5 nằm bên dưới phải vạch, dài ngắn cùng vạch.
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" d="M22.3933 3.7267L3.7267 22.3933"/>';
const nguoi = (c) => net("nguoi", NGUOI, c);
export default {
  y: "Vạch chéo rút ngược lên, mí mắt nhướn cao, rồi vạch chém thẳng xuống, mí sụp theo nhát chém đè con ngươi xuống rồi mở lại",
  spec: spec(860, {
    vach: { o: "12 12", d: "180S .3, 230L .3, 350F 0", tx: "180S .4667, 230L .4667, 350F -.5333, 395O -.9333, 610G .2, 750G 0", ty: "180S -.4667, 230L -.4667, 350F .5333, 395O .9333, 610G -.2, 750G 0" },
    mi: { o: "12 12", ty: "170O -.8, 325G -.8, 455O 1.2667, 495G 1.2667, 670G -.2, 790G 0", sy: "170O 1.06, 325G 1.06, 455O .8, 495G .8, 670G 1.02, 790G 1", tx: "325G 0, 455O -1.0667, 495G -1.0667, 670G 0" },
    nguoi: { o: "12 12", ty: "170O -.6, 330G -.6, 460O 1.8667, 500G 1.8667, 670G -.2, 790G 0", tx: "330G 0, 460O -1.7333, 500G -1.7333, 670G 0", s: "330G 1, 460O .93, 500G .93, 670G 1.02, 790G 1" },
  }, { tron: true }),
  ve: {
    outline: net("mi", MI) + net("vach", VACH, 2) + nguoi(2),
    "outline-duo": mang("nguoi", DEM, 2, 'opacity=".3"') + net("mi", MI) + net("vach", VACH) + nguoi(1),
    fill: mang("mi", MIT) + khoet(KHE, mang("nguoi", TRON, 2)) + net("vach", VACH, 2),
    "fill-duo": mang("mi", MIT, 2, 'opacity=".4"') + khoet(KHE, mang("nguoi", TRON)) + net("vach", VACH),
  },
};
