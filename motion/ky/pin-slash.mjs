import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { VACH, chemXich, dai } from "./link-2-slash.mjs";
// ---- Dùng chung cho pin-slash và pin-tack-slash: vật bị chém theo đường chéo; "tren" là nửa trên, "duoi" là nửa dưới còn cắm mũi xuống đất.
// Bản nét: đúng các nét của hình gốc, cộng các đoạn nối chỉ mọc ra lúc vạch đã rút, thu lại khi lưỡi chém tới. Bản tô: cả vật liền khối, cắt đôi bằng mặt nạ. ----
/** Hai nửa của một mảng: lấn qua đường chéo ,8 để không hở sọc lúc liền; khe hở 2 dưới vạch dài ngắn cùng vạch. */
export const nuaTren = (d, c, id = "a", lo = "") => khoet(den("tren", "M65.13 -40L-40 65.13H65.13Z") + lo, mang("tren", d, c), id);
export const nuaDuoi = (d, c, id = "b", lo = "") => khoet(den("duoi", "M62.87 -40L-40 62.87V-40Z") + dai("khe", -4, 3) + lo, mang("duoi", d, c), id);
/** Vạch rút về góc rồi chém (a tới b). tren, duoi: chuyển động hai nửa; ngaDuoi: dãy mốc nửa dưới ngả ra sau nhát chém; noi: { tên: [hoành độ mũi vạch lúc đoạn nối bắt đầu mọc, lúc bắt đầu thu lại, bộ phận mang nó, và nếu cần: lúc mọc xong, lúc thu xong] } theo khung 18 như chemXich. */
export const chemGhim = (dur, { a, b, tren, duoi, ngaDuoi, noi, hat = {}, xa = {} }) => {
  const V = chemXich(dur, 0.92, a, b), O = "12 22.6667";
  const moc = ([tu, toi, up, tu2, toi2]) => { const u = V.len(tu), v = V.xuong(toi) - 6, u2 = tu2 ? V.len(tu2) : u + 70, v2 = toi2 ? V.xuong(toi2) : v + 26; return { o: O, up, d: `0L 1, ${u}L 1, ${u2}${tu2 ? "L" : "O"} 0, ${v}L 0, ${v2}L 1`, op: `0L 0, ${u}L 0, ${u + 1}L 1, ${v2}L 1, ${v2 + 1}L 0` }; };
  return { tren: { o: O, ...tren }, duoi: { o: O, ...duoi, r: [duoi?.r, ngaDuoi].filter(Boolean).join(", ") }, hat: { o: "12 12", ...hat }, vach: { ...V.vach, up: "hat", ...xa }, 
    // Khe hở đi đúng theo vạch cho tới lúc chém xong, sau đó mới nghiêng theo nửa dưới.
    khe: { ...V.khe(O), r: ngaDuoi, ...xa }, ...Object.fromEntries(Object.entries(noi).map(([k, v]) => [k, moc(v)])) };
};
export { VACH };

// ---- pin-slash ----
const TREN = "M18.4285 5.5716C16.9708 3.6071 14.6341 2.3333 12 2.3333C7.5817 2.3333 4 5.9173 4 10.3333C4 13.0131 5.1747 15.4268 6.6628 17.3371", DUOI = "M9.4839 20.1724C10.4811 20.9568 11.3955 21.4757 12 21.6667C14.1111 21 20 16.3333 20 10.3333C20 10.1143 19.9912 9.8973 19.9739 9.6828";
const NOI = [["n1", "M19.9739 9.6828C19.8504 8.1502 19.2947 6.7392 18.4285 5.5716"], ["n2", "M9.4839 20.1724C8.5539 19.4409 7.5522 18.4788 6.6628 17.3371"]];
const VONG = "M14.5255 9.4753C14.1681 8.4239 13.1724 7.6667 12 7.6667C10.5272 7.6667 9.3333 8.8613 9.3333 10.3333C9.3333 11.5053 10.0901 12.5016 11.142 12.8589";
// Phần lỗ tròn nằm dưới vạch: hai cung mọc từ hai đầu vòng tới gặp nhau ở giữa.
const cung = (a, b) => "M" + Array.from({ length: 25 }, (_, i) => { const g = ((a + ((b - a) * i) / 24) * Math.PI) / 180; return `${(12 + 2.6667 * Math.cos(g)).toFixed(3)} ${(10.3333 + 2.6667 * Math.sin(g)).toFixed(3)}`; }).join("L");
const vong = (c) => net("tren", VONG, c) + net("n3", cung(-18.77, 46), c, AN) + net("n3", cung(108.77, 44), c, AN);
const GIOT = "M12 21.6667C14.1111 21 20 16.3333 20 10.3333C20 5.9173 16.4183 2.3333 12 2.3333C7.5817 2.3333 4 5.9173 4 10.3333C4 16.3333 9.8889 21 12 21.6667Z";
const KHOI = "M12 1.3333c-4.9707 0-9 4.0319-9 9c0 3.3287 1.6282 6.2199 3.4532 8.3221c.9186 1.0584 1.9076 1.9415 2.8133 2.6082c.8889 .6544 1.7547 1.1426 2.4324 1.3566c.196 .0619 .4062 .0619 .6022 0c.6777-.214 1.5436-.7022 2.4324-1.3566c.9057-.6667 1.8946-1.5498 2.8133-2.6082c1.8251-2.1022 3.4532-4.9934 3.4532-8.3221c0-4.9681-4.0292-9-9-9Z";
const LO = "M12 13a2.6667 2.6667 0 1 0 0-5.3334a2.6667 2.6667 0 0 0 0 5.3334Z", DIA = "M12 6.6667a3.6667 3.6667 0 1 0 0 7.3333a3.6667 3.6667 0 1 0 0-7.3333Z";
/** Bộ phận của pin-slash, dùng chung cho bản trong khung và bản tự do. nga: dãy mốc ghim ngả lúc vạch rút (cả hai nửa); truot: nửa trên trượt theo mặt cắt bao xa (mỗi trục); do_: nửa dưới ngả ra bao nhiêu độ. */
export const chemPin = (dur, { a, b, nga, truot, do_, dai: D = 130, giu = 25, ve = 170, ...them }) => {
  const C = b - 12, k = (v) => `${C}L 0, ${C + D}S ${v}, ${C + D + giu}L ${v}, ${C + D + giu + ve}G ${-v * 0.09}, ${C + D + giu + ve + 105}G 0`;
  return chemGhim(dur, { a, b, tren: { r: nga, tx: k(-truot), ty: k(truot) }, duoi: { r: nga }, ngaDuoi: `${C}L 0, ${C + D - 20}O ${do_}, ${C + D + giu}L ${do_}, ${C + D + giu + ve - 10}G ${-do_ * 0.2}, ${C + D + giu + ve + 100}G 0`, noi: { n1: [13.1, 13.2, "duoi", 14.5, 11.9], n2: [7, 7.4, "duoi"], n3: [10.8, 11, "tren"] }, ...them });
};
const net3 = net("tren", TREN) + net("duoi", DUOI) + NOI.map(([p, d]) => net(p, d, 1, AN)).join("");
export default {
  y: "Vạch rút về góc cho cây ghim liền lại và khẽ ngả ra, vừa đứng thẳng lại thì vạch chém phập xuống, nửa trên trượt xéo theo mặt cắt như khúc cây bị đốn, chân ghim còn cắm đất bật ngả ra, rồi nửa trên được kéo về khớp lại",
  spec: spec(860, chemPin(860, { a: 285, b: 375, nga: "80L 0, 200O -6, 235L -6, 340S 0", truot: 2.3, do_: 7 }), { tron: true }),
  ve: {
    outline: vong(2) + net3 + net("vach", VACH, 2),
    "outline-duo": mo(0.3, nuaTren(GIOT, 2, "a", den("tren", LO)), nuaDuoi(GIOT, 2, "b", den("duoi", LO))) + vong(1) + net3 + net("vach", VACH),
    fill: nuaTren(KHOI, 1, "a", den("tren", LO)) + nuaDuoi(KHOI, 1, "b", den("duoi", LO)) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, nuaTren(KHOI, 2), nuaDuoi(KHOI, 2)) + nuaTren(DIA, 1, "c") + nuaDuoi(DIA, 1, "d") + net("vach", VACH),
  },
};
