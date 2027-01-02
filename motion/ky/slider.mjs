import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { gon } from "./layout-move-to-bottom.mjs";
const dia = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0 ${r} ${r} 0 1 0 ${-2 * r} 0Z`;
// Rơi và bay viết bằng bốn đoạn thẳng theo đường ném. Hai núm giống hệt nhau và hình xoay nửa vòng quanh tâm vẫn trùng, nên hết lượt hai núm nằm ở chỗ của nhau mà hình nghỉ không đổi.
// Thanh vẽ liền hết chiều dài; núm khoét chỗ mình đứng trên cả hai thanh, đi tới đâu khoét tới đó. Bản tô đặt tâm núm lệch ra 1/3 mỗi bên nên có bộ phận con bù dần khi trượt.
const A = [17, 7.6667], B = [7, 16.3333], thanh = (y) => `M3.6667 ${y}H20.3333`, lech = (k, [x, y]) => [+(x + k / 3).toFixed(4), y];
/** a, b: { tx, ty } núm trên và núm dưới; sang: [từ, tới] lúc hai núm trượt; khe: cỡ khoảng khoét quanh hai núm ở bản tô, hẹp lại lúc núm băng qua thanh để thanh không vỡ vụn; tren, duoi: kênh của hai thanh (xoay quanh giữa thanh); ca: cả icon. */
export const phongBi = (dur, { a, b, sang: [t1, t2], khe, tren, duoi, ca: { o = "12 12", ...ca } }) => {
  const bu = (up, v) => ({ o: "12 12", up, tx: `${t1}L 0, ${t2}S ${v}` }), num = (ve) => ve("a", A) + ve("b", B), numT = (ve) => ve("at", lech(1, A)) + ve("bt", lech(-1, B));
  const ray = (c, n, r) => khoet((n === numT ? (ve) => ve("ak", lech(1, A)) + ve("bk", lech(-1, B)) : num)((p, [x, y]) => den(p, dia(x, y, r))), net("rt", thanh(7.6667), c) + net("rd", thanh(16.3333), c));
  return {
    spec: spec(dur, {
      root: { o, ...ca }, a: { o: A.join(" "), ...a }, b: { o: B.join(" "), ...b }, at: bu("a", -0.6667), bt: bu("b", 0.6667), ak: { o: lech(1, A).join(" "), up: "a", tx: bu("a", -0.6667).tx, s: khe[0] }, bk: { o: lech(-1, B).join(" "), up: "b", tx: bu("b", 0.6667).tx, s: khe[1] },
      rt: { o: "12 7.6667", ...tren }, rd: { o: "12 16.3333", ...duoi },
    }, { tron: true }),
    ve: {
      outline: ray(2, num, 3) + num((p, [x, y]) => net(p, dia(x, y, 3.3333))),
      "outline-duo": num((p, [x, y]) => mang(p, dia(x, y, 3.3333), 2, 'opacity=".3"')) + ray(1, num, 3) + num((p, [x, y]) => net(p, dia(x, y, 3.3333))),
      fill: ray(2, numT, 6) + numT((p, [x, y]) => mang(p, dia(x, y, 4))),
      "fill-duo": mo(0.4, net("rt", thanh(7.6667), 2), net("rd", thanh(16.3333), 2)) + numT((p, [x, y]) => mang(p, dia(x, y, 4))),
    },
  };
};
export default {
  y: "Bập bênh phóng bi: hai núm lùi lấy đà rồi trượt qua mặt nhau sang đầu kia của thanh, núm trên rơi khỏi thanh xuống đầu trái thanh dưới, thanh dưới bập một cái hất núm bên phải bắn vọt lên thanh trên, hai núm đổi tầng cho nhau rồi yên",
  ...gon(phongBi(960, {
    sang: [135, 310], khe: ["312L 1, 350S .78, 410L .78, 445S 1", "450L 1, 490S .78, 670L .78, 785S 1"],
    a: { tx: "120S 1, 135L 1, 310S -10", ty: "125S -.45, 312L -.45, 345L .12, 378L 1.83, 412L 4.68, 445L 8.6667, 515O 10.1, 675S 8.3667, 795S 8.7667, 880S 8.6667" },
    b: { tx: "120S -1, 135L -1, 320S 10", ty: "125S .45, 445L .45, 477F -1.3, 524L -5.5, 571L -8.5, 618L -10.3, 665L -10.9, 785S -8.1667, 880S -8.6667" },
    tren: { ty: "125S -.45, 312L -.45, 420S 0, 515L 0, 585O -.7, 700S 0, 785S .5, 880S 0" }, duoi: { ty: "125S .45, 335L .45, 445S .2, 515O .3, 660S 0", r: "445L 0, 515O -16, 665S 4, 770S -1.5, 870S 0" },
    ca: { ty: "445L 0, 515O .5, 660S -.2, 800S 0" },
  })),
};
