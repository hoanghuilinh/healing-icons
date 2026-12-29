import { spec, net, mang, khoet } from "./_dung.mjs";
const MI = "M1.75 9C1.75 9 3.521 3.5 9 3.5C14.479 3.5 16.25 9 16.25 9", VACH = "M16 2L2 16";
const NGUOI = "M10.9446 7.05551C9.87045 5.98141 8.12955 5.98141 7.05545 7.05551C5.98135 8.12961 5.98135 9.87051 7.05545 10.9446C8.12955 12.0187 9.87045 12.0187 10.9446 10.9446";
// Vạch chỉ rút tới sát dưới con ngươi, luôn cắt trọn con ngươi nên lúc nào cũng còn là mắt bị gạch.
const MIT = "M1.75 9.75c-.076 0-.154-.012-.231-.037-.394-.127-.609-.548-.482-.942.02-.06 2.007-6.02 7.964-6.02s7.945 5.962 7.965 6.022c.125.394-.092.814-.486.941-.393.127-.815-.09-.942-.484-.066-.203-1.666-4.979-6.536-4.979S2.53 9.028 2.464 9.231c-.104.316-.398.518-.714.518Z";
const DEM = "M9 11.75a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5Z", TRON = "M9 12.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z";
// Khe hở rộng 1,5 nằm bên dưới phải vạch, dài ngắn cùng vạch.
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="2.25" stroke-linecap="round" d="M16.795 2.795L2.795 16.795"/>';
const nguoi = (c) => net("nguoi", NGUOI, c);
export default {
  y: "Vạch chéo rút ngược lên, mí mắt nhướn cao, rồi vạch chém thẳng xuống, mí sụp theo nhát chém đè con ngươi xuống rồi mở lại",
  spec: spec(860, {
    vach: { o: "9 9", d: "180S .3, 230L .3, 350F 0", tx: "180S .35, 230L .35, 350F -.4, 395O -.7, 610G .15, 750G 0", ty: "180S -.35, 230L -.35, 350F .4, 395O .7, 610G -.15, 750G 0" },
    mi: { o: "9 9", ty: "170O -.6, 325G -.6, 455O .95, 495G .95, 670G -.15, 790G 0", sy: "170O 1.06, 325G 1.06, 455O .8, 495G .8, 670G 1.02, 790G 1", tx: "325G 0, 455O -.8, 495G -.8, 670G 0" },
    nguoi: { o: "9 9", ty: "170O -.45, 330G -.45, 460O 1.4, 500G 1.4, 670G -.15, 790G 0", tx: "330G 0, 460O -1.3, 500G -1.3, 670G 0", s: "330G 1, 460O .93, 500G .93, 670G 1.02, 790G 1" },
  }, { tron: true }),
  ve: {
    outline: net("mi", MI) + net("vach", VACH, 2) + nguoi(2),
    "outline-duo": mang("nguoi", DEM, 2, 'opacity=".3"') + net("mi", MI) + net("vach", VACH) + nguoi(1),
    fill: mang("mi", MIT) + khoet(KHE, mang("nguoi", TRON, 2)) + net("vach", VACH, 2),
    "fill-duo": mang("mi", MIT, 2, 'opacity=".4"') + khoet(KHE, mang("nguoi", TRON)) + net("vach", VACH),
  },
};
