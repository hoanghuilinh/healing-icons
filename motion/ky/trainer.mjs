import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const DAU = "M12 7C13.6573 7 15 5.6573 15 4C15 2.3427 13.6573 1 12 1C10.3427 1 9 2.3427 9 4C9 5.6573 10.3427 7 12 7Z", DAUT = "M12 7.3333C13.8415 7.3333 15.3333 5.8415 15.3333 4C15.3333 2.1585 13.8415 .6667 12 .6667C10.1585 .6667 8.6667 2.1585 8.6667 4C8.6667 5.8415 10.1585 7.3333 12 7.3333Z";
// Hai tay chống nạnh là một nét liền lúc nghỉ; lúc hít vào đổi sang hai nửa cùng dài quá giữa vai, dạt ra hai bên mà vai vẫn liền và nét không dày lên. dy: bản Fill Duo vẽ tay cao hơn.
const TAY = (dy = 0) => `M17 ${19.3333 + dy}l2.9069-2.9067c.4436-.4435.518-1.1361.1788-1.6637l-1.812-2.819c-.388-.6036-1.0006-1.0437-1.7056-1.1773c-3.0454-.5775-6.0909-.5775-9.1364 0c-.7049.1337-1.3178.5737-1.7056 1.1773l-1.8119 2.819c-.3392.5276-.2647 1.2202.1787 1.6637l2.907 2.9067`;
const TAYP = (dy = 0) => `M17 ${19.3333 + dy}l2.9069-2.9067c.4436-.4435.518-1.1361.1788-1.6637l-1.812-2.819c-.388-.6036-1.0006-1.0437-1.7056-1.1773c-1.5227-.2888-3.0454-.4331-4.5682-.4331c-1.133 0-2.266 .08-3.4 .24`, TAYT = (dy = 0) => `M7 ${19.3333 + dy}l-2.907-2.9067c-.4434-.4435-.5179-1.1361-.1787-1.6637l1.8119-2.819c.3878-.6036 1.0007-1.0436 1.7056-1.1773c1.5227-.2888 3.0455-.4331 4.5682-.4331c1.133 0 2.266 .08 3.4 .24`;
const tay = (dy, c = 1) => net("tay", TAY(dy), c) + net("tayt", TAYT(dy), c, AN) + net("tayp", TAYP(dy), c, AN);
// Thân bản tô: hai nửa chồng nhau ở giữa, mỗi nửa xô quanh cạnh đáy nên đáy luôn phẳng.
const NUAT = (y, x) => `M${x} ${y}L8.2 ${y - 0.5}H16L15 22.6H12V22.6667H9.3333C8.813 22.6667 8.3797 22.2677 8.3367 21.7492L7.67 ${y + 4.2}Z`, NUAP = (y, x) => `M${24 - x} ${y}L15.8 ${y - 0.5}H8L9 22.6H12V22.6667H14.6667C15.1868 22.6665 15.62 22.2679 15.6632 21.7496L16.33 ${y + 4.2}Z`;
const than = (c) => net("suont", "M8.6667 22.3333L8 14.3333", c) + net("suonp", "M15.3333 22.3333L16 14.3333", c) + net("the", "M13.3333 14.3333H16", c);
/** Mốc của thân: vai xẹp xuống (xep), rồi mỗi bên dạt ra (ra), nhấc lên (len). Dùng chung hai bản. */
export const hit = (dur, { xep, ra, len, dau0, dau1, goc, moc: [a, b, c, d, e, f] }) => {
  const m = (u, v, w) => `${a}O ${u}, ${b}L ${u}, ${c}S ${v}, ${d}L ${v}, ${e}G ${w}, ${f}G 0`, sy = `${a}O ${1 - xep * 0.072}, ${b}L ${1 - xep * 0.072}, ${c}S ${1 + len * 0.072}, ${d}L ${1 + len * 0.072}, ${e}G ${1 - 0.02 * len}, ${f}G 1`;
  const an = `0L 0, 8.5L 0, 9.5L 1, ${dur - 30.5}L 1, ${dur - 29.5}L 0`, ty = m(xep, -len, 0.25 * len);
  const K = (Math.atan(ra / 11) * 180) / Math.PI, ben = (h) => ({ tx: m(0, ra * h, -0.12 * ra * h), ty });
  return {
    tay: { o: "12 10.3333", ty, op: `0L 1, 8.5L 1, 9.5L 0, ${dur - 30.5}L 0, ${dur - 29.5}L 1` },
    tayt: { o: "7.4333 10.7667", ...ben(-1), r: m(0, -goc, 0.6), op: an }, tayp: { o: "16.5667 10.7667", ...ben(1), r: m(0, goc, -0.6), op: an },
    suont: { o: "8.6667 22.3333", r: m(1.5, -K, 1), sy }, suonp: { o: "15.3333 22.3333", r: m(-1.5, K, -1), sy },
    bot: { o: "12 22.6667", k: m(-1.5, K, -1), sy }, bop: { o: "12 22.6667", k: m(1.5, -K, 1), sy },
    the: { o: "16 14.3333", up: "suonp", r: `${b + 60}L 0, ${c + 20}S 16, ${d + 20}L 16, ${e}G -5, ${f}G 0` },
    thet: { o: "13.3333 14.3333", tx: m(-0.2, ra * 0.65, -0.08 * ra), ty: `${a}O ${xep * 0.6}, ${b}L ${xep * 0.6}, ${c + 20}S ${-len - 0.5}, ${d + 20}L ${-len - 0.5}, ${e}G .3, ${f}G 0`, r: `${b + 60}L 0, ${c + 20}S -12, ${d + 20}L -12, ${e}G 3, ${f}G 0` },
    dau: { o: "12 4", ty: `${a + 10}O ${dau0}, ${b + 10}L ${dau0}, ${c - 15}S ${dau1}, ${d + 15}L ${dau1}, ${e + 10}G .3, ${f + 10}G 0` },
  };
};
export default {
  y: "Huấn luyện viên chống nạnh thở ra xẹp vai cúi đầu, rồi hít một hơi sâu: ngực phồng rộng ra, hai khuỷu tay mở sang hai bên, đầu ngẩng cao, thẻ ngực nhấc nghiêng lên theo, giữ một nhịp rồi thở ra",
  spec: spec(940, hit(940, { xep: 1, ra: 1.8, len: 0.2, dau0: 1.4, dau1: 0, goc: 2, moc: [150, 185, 460, 555, 715, 840] }), { tron: true }),
  ve: {
    outline: tay(0) + than(1) + net("dau", DAU, 2),
    "outline-duo": mang("dau", DAU, 2, 'opacity=".3"') + tay(0) + than(1) + net("dau", DAU),
    fill: khoet(netDen("thet", "M12.6667 14.3333H14", 2), mang("bot", NUAT(10.2, 7.32)) + mang("bop", NUAP(10.2, 7.32)) + tay(0)) + mang("dau", DAUT, 2),
    "fill-duo": mo(0.4, mang("bot", NUAT(9.55, 7.33), 2), mang("bop", NUAP(9.55, 7.33), 2)) + tay(-0.6667) + net("thet", "M12.6667 13.6667H14") + mang("dau", DAUT),
  },
};
