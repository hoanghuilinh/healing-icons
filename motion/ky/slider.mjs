import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { gon } from "./layout-move-to-bottom.mjs";
const dia = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0 ${r} ${r} 0 1 0 ${-2 * r} 0Z`;
// Núm là bộ phận con của thanh nên lúc nào cũng nằm đúng trên thanh, thanh nghiêng bao nhiêu cũng vậy. Thanh vẽ liền hết chiều dài, núm khoét chỗ mình đứng.
// Bản tô đặt tâm núm lệch ra 1/3 mỗi bên nên có bộ phận riêng (at, bt) đi dài hơn một chút.
const Y = [7.6667, 16.3333], A = [17, Y[0]], B = [7, Y[1]], AT = [17.3333, Y[0]], BT = [6.6667, Y[1]], thanh = (y) => `M3.6667 ${y}H20.3333`, MAU = 1.3;
/** tren, duoi: kênh của hai thanh (r quanh giữa thanh; tx, ty); a, b: mốc núm trên, núm dưới lăn dọc thanh; ca: cả icon. */
export const mangNghieng = (dur, { tren, duoi, a, b, ca: { o = "12 12", ...ca } = {} }) => {
  const S = { a: doc("tx", a, dur), b: doc("tx", b, dur) }, lon = (k) => ghi((t) => S[k](t) * 16 / 15, dur), X = { a: (t) => AT[0] + S.a(t) * 16 / 15, b: (t) => BT[0] + S.b(t) * 16 / 15 };
  // Mẩu thanh thừa ở đầu ngắn dưới 1,3 thì che hẳn, đủ dài mới hiện. Miếng che lúc nghỉ nằm thấp hơn 20 đơn vị, ngoài hình.
  const che = (k, phai) => { const can = (t) => { const du = phai ? 21.3333 - X[k](t) - 6 : X[k](t) - 6 - 2.6667; return du > 0 && du < MAU; }; let c = can(0), ra = ["0L 0"]; for (let t = 1; t <= dur; t++) if (can(t) !== c) { ra.push(`${t}L ${c ? -20 : 0}`, `${t + 0.6}L ${c ? 0 : -20}`); c = !c; } return { o: "12 12", up: k === "a" ? "rt" : "rd", ty: ra.join(", ") }; };
  const num = (ve, kin) => (kin ? ve("at", AT) + ve("bt", BT) : ve("a", A) + ve("b", B)), dau = Y.map((y, i) => den(i ? "ct" : "at1", `M${21.3333 - MAU} ${y + 18}h6v4h-6Z`) + den(i ? "ct1" : "at2", `M${2.6667 + MAU} ${y + 18}h-6v4h6Z`)).join("");
  const ray = (c, kin, r) => khoet(num((p, [x, y]) => den(p, dia(x, y, r)), kin) + (kin ? dau : ""), net("rt", thanh(Y[0]), c) + net("rd", thanh(Y[1]), c));
  return {
    spec: spec(dur, {
      ...(Object.keys(ca).length ? { root: { o, ...ca } } : {}), rt: { o: `12 ${Y[0]}`, ...tren }, rd: { o: `12 ${Y[1]}`, ...duoi },
      a: { o: A.join(" "), up: "rt", tx: a }, b: { o: B.join(" "), up: "rd", tx: b }, ...nhe({ at: { o: AT.join(" "), up: "rt", tx: lon("a") }, bt: { o: BT.join(" "), up: "rd", tx: lon("b") } }),
      at1: che("a", true), at2: che("a", false), ct: che("b", true), ct1: che("b", false),
    }, { tron: true }),
    ve: {
      outline: ray(2, false, 3) + num((p, [x, y]) => net(p, dia(x, y, 3.3333))),
      "outline-duo": num((p, [x, y]) => mang(p, dia(x, y, 3.3333), 2, 'opacity=".3"')) + ray(1, false, 3) + num((p, [x, y]) => net(p, dia(x, y, 3.3333))),
      fill: ray(2, true, 6) + num((p, [x, y]) => mang(p, dia(x, y, 4)), true),
      "fill-duo": mo(0.4, net("rt", thanh(Y[0]), 2), net("rd", thanh(Y[1]), 2)) + num((p, [x, y]) => mang(p, dia(x, y, 4)), true),
    },
  };
};
export default {
  y: "Lăn theo dốc: hai thanh nghiêng trước, thanh trên chúc đầu trái, thanh dưới chúc đầu phải, hai núm theo dốc lăn nhanh dần qua mặt nhau sang đầu kia rồi khựng lại, thanh lật dốc ngược lại, hai núm lăn về chỗ cũ, thanh bập bênh nhẹ rồi nằm ngang",
  ...gon(mangNghieng(980, {
    tren: { r: "115S 3, 130L 3, 245S -8.5, 455L -8.5, 575S 7, 690L 7, 830S -1.5, 930S 0", ty: "150L 0, 260S -.45, 420L -.45, 490S 0, 560L 0, 620S -.45, 720L -.45, 830S 0" },
    duoi: { r: "125S -3, 145L -3, 260S 8.5, 475L 8.5, 595S -7, 710L -7, 850S 1.5, 945S 0", ty: "150L 0, 260S .45, 420L .45, 490S 0, 560L 0, 620S .45, 720L .45, 830S 0" },
    a: "115S 1, 185L 1, 238L .31, 290L -1.75, 343L -5.19, 395L -10, 440O -9.4, 490S -10, 525L -10, 570L -9.4, 615L -7.5, 660L -4.4, 705L -.9, 740O .35, 840S 0", b: "125S -1, 200L -1, 253L -.31, 305L 1.75, 358L 5.19, 410L 10, 455O 9.4, 505S 10, 545L 10, 590L 9.4, 635L 7.5, 680L 4.4, 725L .9, 760O -.35, 860S 0",
  })),
};
