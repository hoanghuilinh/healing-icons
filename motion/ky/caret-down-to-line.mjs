import { spec } from "./_dung.mjs";
import { bepMui, hamMoc, hinhTam, tamGiac, vach, veTam, veVach } from "./caret-down.mjs";
const D = 900;
/** Ba góc của caret có vạch chặn, vạch, và bốn style: hướng khác thì đổi H, path và hai đầu vạch. */
export const TOI = [[5.7573, 4.9987], [18.2427, 4.9987], [12, 14.8432]], VACH = [[4.3333, 20.3333], [19.6667, 20.3333]];
export const T = hinhTam(0, TOI);
export const veCoVach = (P, T, V, H = T.H) => { const k = veTam(P, "t", { T }), n = (c) => veVach("v", V, c, { H }); return { outline: n(2) + k.outline, "outline-duo": k["outline-duo"] + n(1), fill: n(2) + k.fill, "fill-duo": n(1) + k["fill-duo"] }; };
export default {
  y: "Tam giác nhấc cao rồi bổ mũi xuống như mũi đục, mũi khựng lại và bẹp trên vạch, vạch võng sâu theo rồi bật ngược hất tam giác lên",
  // Mũi dừng cách vạch 0,86 lúc 300 ms, thân còn dồn tới; vạch chịu lực sau 48 ms, từ đó hai vật xuống cùng nhau.
  spec: spec(D, {
    ...tamGiac(D, T, "t", { o: "12 14.843", r: "440L 0, 640S 5, 840G 0", ty: "185S -2.2, 300F 1.3, 348L 1.3, 450O 3.4, 475L 3.4, 660S -1, 850G 0" },
      bepMui({ sau: hamMoc("298L 0, 352O 1.7, 400L 1.7, 520S -.5, 660G 0", D), xoe: hamMoc("298L 0, 352O .6, 400L .6, 520S -.15, 660G 0", D) }), [297, 661]),
    ...vach(D, "v", VACH, 0, hamMoc("348L 0, 450O 2.2, 475L 2.2, 660S -.9, 850S 0", D)),
  }, { tron: true }),
  ve: veCoVach({
    net: "M13.1267 15.5573 19.3693 5.7133C19.932 4.8253 19.2947 3.6653 18.2427 3.6653H5.7573C4.7067 3.6653 4.068 4.8253 4.6307 5.7133L10.8733 15.5573C11.3973 16.3827 12.6013 16.3827 13.1253 15.5573H13.1267Z",
    to: "M10.028 16.0933c.4307.6787 1.168 1.0827 1.972 1.0827s1.54-.4053 1.972-1.0827l6.2427-9.844c.456-.7187.4827-1.6293.0733-2.3747s-1.1947-1.208-2.044-1.208H5.7573c-.8507 0-1.6347.4627-2.044 1.208s-.3827 1.656.0733 2.3747l6.2427 9.844Z",
  }, T, VACH),
};
