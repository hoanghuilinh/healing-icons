import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
// d: thanh dọc, chỉ trượt ngang; n: thanh ngang, chỉ trượt dọc; dt, dd, nt, np: bốn nửa thanh đi từ tâm ra, dài ngắn bằng kênh d (chỉ bản tự do dùng, thay hai thanh đúng lúc giao điểm ở giữa nên chỗ nối nằm khuất dưới thanh kia).
const DOC = "M12 21V3", NGANG = "M21 12H3", DAI = [["dt", "M12 12V-2.5"], ["dd", "M12 12V26.5"]], RONG = [["nt", "M12 12H-2.5"], ["np", "M12 12H26.5"]];
const FN = "M21 13H3c-.552 0-1-.448-1-1s.448-1 1-1H21c.552 0 1 .448 1 1s-.448 1-1 1Z", FD = "M12 22c-.552 0-1-.448-1-1V3c0-.552.448-1 1-1s1 .448 1 1V21c0 .552-.448 1-1 1Z", noi = (ds, c) => ds.map(([p, d]) => net(p, d, c, AN)).join("");
export const ve = (dai) => { const d = (c) => (dai ? noi(DAI, c) : ""), n = (c) => (dai ? noi(RONG, c) : ""); return {
  outline: net("n", NGANG, 2) + n(2) + net("d", DOC) + d(1), "outline-duo": net("n", NGANG) + n(1) + net("d", DOC) + d(1),
  fill: mang("n", FN, 2) + n(2) + mang("d", FD) + d(1), "fill-duo": mo(0.4, mang("n", FN, 2), n(2)) + mang("d", FD) + d(1),
}; };
/** x: dãy mốc thanh dọc, y: dãy mốc thanh ngang (khung 60 Hz); them: bộ phận nối dài; op: lúc nào hai thanh gốc nhường chỗ cho chúng. */
export const toaDo = (dur, x, y, them = {}, op) => spec(dur, { d: { o: "12 12", tx: k60(x), ...(op ? { op } : {}) }, n: { o: "12 12", ty: k60(y), ...(op ? { op } : {}) }, ...them }, { tron: true });
export default {
  y: "Máy vẽ toạ độ: thanh ngang trượt lên, thanh dọc trượt sang phải nối theo, hai thanh chạy lệch pha nhau một phần tư vòng nên giao điểm vẽ trọn một vòng tròn, cuộn dần vào giữa rồi khoá lại",
  spec: toaDo(900, "5S -2, 15S 5.8, 28S -5.8, 39S 1.5, 47S 0", "8S -5.8, 21S 5.8, 34S -3.6, 43S .6, 50S 0"),
  ve: ve(false),
};
