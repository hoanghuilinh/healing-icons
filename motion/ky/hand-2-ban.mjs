import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { HO_TRON } from "./envelope-ban.mjs";
import { veCam } from "./file-ban.mjs";
// Bốn ngón (n1 trỏ, n2 giữa, n3 áp út, n4 út) tách khỏi lòng bàn tay để xoè quanh gốc ngón; lúc nghỉ hai ngón kề nhau chung một vách nên các nét trùng khít.
const ngon = (x, y, day) => `M${x} ${day}V${y}a1.6667 1.6667 0 0 1 3.3333 0V10.3333`;
const N = [["n1", "M7.6667 10V5C7.6667 4.08 8.4187 3.3333 9.3333 3.3333C10.248 3.3333 11 4.08 11 5V10.3333"], ["n2", "M14.3333 10.3333V3.3333C14.3333 2.4133 13.5813 1.6667 12.6667 1.6667C11.752 1.6667 11 2.4133 11 3.3333V10.3333"], ["n3", "M17.6667 10.3333V5C17.6667 4.08 16.9147 3.3333 16 3.3333C15.0853 3.3333 14.3333 4.08 14.3333 5V10.3333"], ["n4", "M21.0013 10.6668V7C21.0013 6.08 20.2493 5.3333 19.3347 5.3333C18.42 5.3333 17.668 6.08 17.668 7V10.3333"]];
const LONG = "M7.6667 10V14.9533L5.3093 11.9507C4.7413 11.2267 3.6893 11.104 2.9693 11.6693C2.2493 12.2347 2.164 13.1773 2.688 14.0093L5.3013 18.028C6.5648 19.9707 8.5977 21.2424 10.8549 21.5687";
const LONGN = "M21.0013 9.4V10.9867C21.0013 11.2385 20.9688 11.6974 20.7272 11.6267C20.0735 11.4358 19.382 11.3333 18.6667 11.3333C14.6165 11.3333 11.3333 14.6165 11.3333 18.6667C11.3333 19.5569 11.492 20.4101 11.7825 21.1996C11.8968 21.51 11.3874 21.6555 11.0594 21.6124C8.7 21.3 6.5781 19.9921 5.3013 18.028L2.688 14.0093C2.164 13.1773 2.2493 12.2347 2.9693 11.6693C3.6893 11.104 4.7413 11.2267 5.3093 11.9507L7.6667 14.9533V9.4Z";
const nen = [["n1", 7.6667, 5], ["n2", 11, 3.3333], ["n3", 14.3333, 5], ["n4", 17.668, 7]].map(([p, x, y]) => mang(p, `${ngon(x, y, 10.9).replace("V10.3333", "V10.9")}Z`, 2)).join("");
// Bản tô: mỗi ngón một thỏi rộng 2,67 cắm sâu 2,7 vào lòng bàn tay (phần cắm thu hẹp dần), kẽ ngón đáy tròn thuộc lòng bàn tay. Gốc xoay ngang miệng kẽ (y 10) nên xoè tới đâu kẽ cũng không bị khấc.
const thoi = (c) => [["n1", 6.6667, 3.6667], ["n2", 10.6667, 2], ["n3", 14.6667, 3.6667], ["n4", 18.6667, 5.6667]].map(([p, x, y]) => mang(p, `M${x} 10V${y}a1.3333 1.3333 0 0 1 2.6667 0V10l-.6 2.7H${(x + 0.6).toFixed(4)}Z`, c)).join("");
const KE = "V10H9.3333C9.3333 10.368 9.6320 10.6667 10.0000 10.6667C10.3680 10.6667 10.6666 10.368 10.6666 10H13.3333C13.3333 10.368 13.6320 10.6667 14.0000 10.6667C14.3680 10.6667 14.6666 10.368 14.6666 10H17.3333C17.3333 10.368 17.6320 10.6667 18.0000 10.6667C18.3680 10.6667 18.6666 10.368 18.6666 10";
const LONGT = `M21.3333 10V22.6667H11.9987C6.832 22.6667 5.6293 19 3.932 16.6653L1.7947 13.476C1.2707 12.644 1.356 11.7013 2.076 11.136C2.796 10.5707 3.848 10.6933 4.416 11.4173L6.6667 14.112${KE}Z`;
const LONGD = `M21.332 10V22.6653H11.9986C7.7369 22.6653 6.1722 20.1707 4.8023 17.9865C4.5114 17.5227 4.2293 17.0729 3.932 16.664L1.7946 13.4747C1.2706 12.6427 1.356 11.7 2.076 11.1347C2.796 10.5693 3.848 10.692 4.416 11.416L6.6666 14.1107${KE}Z`;
// Lỗ quanh biển cấm ở bản Fill theo đúng hai đoạn cong của hình gốc.
const HOT = den("dau", "M18.6667 11.3333C14.624 11.3333 11.3333 14.6227 11.3333 18.6667C11.3333 20.1427 11.7747 21.5147 12.528 22.6667A7.3333 7.3333 0 1 0 21.3333 11.8426C20.5053 11.5186 19.608 11.3333 18.6667 11.3333Z");
const tay = N.map(([p, d]) => net(p, d)).join("") + net("tay", LONG);
/** Bốn ngón: co lại rồi bật xoè quạt, tới lúc T thì quật ngược theo cú giật và khép về. xoe: góc xoè ngón út; cup, dai: độ dài ngón lúc co và lúc duỗi; bat, giu: quãng bật ra. */
export const xoeNgon = ({ T, bat, dinh, xoe, cup, dai, quat, xong }) => Object.fromEntries([[9.3333, -1, 0], [12.6667, -0.25, 10], [16, 0.45, 20], [19.3333, 1.1, 30]].map(([x, k, tre], i) => [`n${i + 1}`, {
  o: `${x} 10`, up: "tay",
  sy: `${bat}S ${cup}, ${bat + 25}L ${cup}, ${dinh - 40 + tre}O ${dai}, ${T + 20}L ${dai}, ${xong - 90}G 1`,
  r: `${bat}S ${(-k * xoe * 0.12).toFixed(2)}, ${bat + 25}L ${(-k * xoe * 0.12).toFixed(2)}, ${dinh + tre}O ${(k * xoe).toFixed(2)}, ${T + 10}L ${(k * xoe).toFixed(2)}, ${T + 85 + tre / 2}O ${(k * xoe * 0.8 + quat).toFixed(2)}, ${xong - 70}G ${(-k * xoe * 0.12).toFixed(2)}, ${xong}G 0`,
}]));
/** Vạch cấm mở ngược một phần tư vòng rồi sập nhanh dần đều, chạm lúc T. */
export const sapVach = (T, mo_, dai) => `${mo_[0]}O 8, ${mo_[1]}G -90, ${T - dai}L -90, ${Array.from({ length: 10 }, (_, i) => `${(T - dai + ((i + 1) * dai) / 10).toFixed(1)}L ${(-90 + 90 * ((i + 1) / 10) ** 2).toFixed(2)}`).join(", ")}`;
const DUR = 940, T = 520;
export default {
  y: "Bàn tay co ngón lấy đà rồi đẩy tới, năm ngón bật xoè ra ra hiệu dừng lại, vạch cấm mở ngược một phần tư vòng rồi sập phập vào chỗ chặn làm vòng giật, bàn tay giật theo rồi khép ngón về",
  spec: spec(DUR, {
    tay: { o: "11 22", s: "150S .97, 175L .97, 320O 1, 940L 1", r: `150S 2, 175L 2, 320O -1, ${T}L -1, ${T + 85}O -5.5, ${T + 110}L -5.5, 790G .8, 900G 0`, tx: `${T}L 0, ${T + 85}O .5, ${T + 110}L .5, 790G 0` },
    ...xoeNgon({ T, bat: 150, dinh: 320, xoe: 9, cup: 0.72, dai: 1, quat: -3, xong: 900 }),
    dau: { o: "18.6667 18.6667", s: `150S .9, 370L .9, ${T}F 1, ${T + 85}O 1.03, 760G .985, 880G 1`, r: `${T}L 0, ${T + 100}O 13, 750G -4, 880G 0`, tx: `1L -.16, ${T}L -.16, ${T + 85}O -.4, 760G -.16, ${DUR - 1.7}L -.16, ${DUR - 0.9}L 0`, ty: `1L -.16, ${T}L -.16, ${T + 85}O -.8, 760G -.16, ${DUR - 1.7}L -.16, ${DUR - 0.9}L 0` },
    vach: { o: "18.6667 18.6667", up: "dau", r: sapVach(T, [110, 345], 160) },
  }, { tron: true }),
  ve: {
    outline: tay + veCam(18.6667, 18.6667, 2),
    "outline-duo": mo(0.3, mang("tay", LONGN, 2), nen) + tay + veCam(18.6667, 18.6667, 1),
    fill: khoet(HOT, mang("tay", LONGT) + thoi(1)) + veCam(18.6667, 18.6667, 2),
    "fill-duo": mo(0.4, khoet(HO_TRON, mang("tay", LONGD, 2) + thoi(2))) + veCam(18.6667, 18.6667, 1),
  },
};
