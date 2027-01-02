import { spec, net, mang, mo } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
// ===== Vê bột giữa hai lòng bàn tay: hai vạch trượt ngược chiều nhau, ô ở giữa lăn tròn =====
const O = "M16.3333 15V9C16.3333 8.2636 15.7364 7.6667 15 7.6667H9C8.2636 7.6667 7.6667 8.2636 7.6667 9V15C7.6667 15.7364 8.2636 16.3333 9 16.3333H15C15.7364 16.3333 16.3333 15.7364 16.3333 15Z";
const OT = "M15 6.6667H9C7.7113 6.6667 6.6667 7.7113 6.6667 9V15C6.6667 16.2887 7.7113 17.3333 9 17.3333H15C16.2887 17.3333 17.3333 16.2887 17.3333 15V9C17.3333 7.7113 16.2887 6.6667 15 6.6667Z", RAD = Math.PI / 180;
/** lan: mốc góc lăn của ô (dừng ở bội số 90); tay: mốc hai vạch trượt (vạch trên theo đúng số, vạch dưới ngược lại); ep: mốc tay áp (0 xa như lúc nghỉ, 1 áp sát cách ô `khe`, âm là dang ra). Độ cao tay tính theo góc ô nên lúc ô đi qua thế góc nhọn thì tay bị đội ra. */
export const veBot = (dur, { lan, tay, ep, ca, khe = 0.6 }) => {
  const r = doc("r", lan, dur), k = doc("tx", ep, dur), cao = (t) => { const a = r(t) * RAD; return 3 * (Math.abs(Math.cos(a)) + Math.abs(Math.sin(a))) + 2.3333 + khe + 1; }, lui = (t) => +(k(t) * (8.3333 - cao(t))).toFixed(2), doi = (m) => m.replace(/([OGFPSL]) (-?)([\d.]+)/g, (_, c, d, n) => `${c} ${d || !+n ? "" : "-"}${n}`), up = ca ? { up: "ca" } : {};
  const v = (y, n, c) => net(n, `M3.6667 ${y}H20.3333`, c), hai = (c) => v(3.6667, "tren", c) + v(20.3333, "duoi", c);
  return {
    spec: spec(dur, { ...(ca ? { ca: { o: "12 12", ...ca } } : {}), o: { o: "12 12", deu: 90, ...up, r: lan }, tren: { o: "12 3.6667", ...up, tx: tay, ty: ghi(lui, dur) }, duoi: { o: "12 20.3333", ...up, tx: doi(tay), ty: ghi((t) => -lui(t), dur) } }, { tron: true }),
    ve: { outline: hai(1) + net("o", O, 2), "outline-duo": mang("o", O, 2, 'opacity=".3"') + hai(1) + net("o", O), fill: hai(2) + mang("o", OT), "fill-duo": mo(0.4, hai(2)) + mang("o", OT) },
  };
};
export default {
  y: "Vê bột giữa hai lòng bàn tay: hai vạch áp sát vào ô, nhích ngược một chút, rồi vạch trên đẩy sang phải, vạch dưới kéo sang trái, ô bị vê lăn một phần tư vòng, góc ô đội hai tay hé ra rồi khép vào, tay buông ra và lùi về chỗ",
  ...veBot(900, { ep: "120S 1, 520L 1, 660S -.25, 800S 0", tay: "150S -.8, 175L -.8, 440G 2.45, 540L 2.45, 740S -.2, 860S 0", lan: "150S -14, 175L -14, 440G 96, 540S 89, 620S 90" }),
};
