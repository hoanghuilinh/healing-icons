import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const so = (v) => +v.toFixed(3);
/** Hộp nhìn chéo và dấu ở bốn style (họ box-2-*). Mọi mặt và cạnh chung một bộ phận "hop" nên không bao giờ rời; băng dính là "bang".
 * x: hộp lệch phải bao nhiêu so với box-2-check (minus, plus 1; search .5); phai: y đầu nét cạnh phải; day: đoạn cuối nét đáy sau góc trước ("C...");
 * truoc: y chân cạnh trước; to: khung Fill, bangT: băng dính Fill; matP: mặt phải Fill Duo đã khuyết sẵn; ho: khoảng hở đi theo dấu (Fill Duo), hẹp hơn chỗ khuyết 0,2; dau(màu, style). */
export const hopCheo = ({ x = 0, phai, day, truoc = 16.156, to, bangT, matP, ho }, dau) => {
  const X = (v) => so(v + x);
  const NAP = `M${X(8.406)} 1.931L${X(14.75)} 4.75L${X(8.406)} 7.569C${X(8.147)} 7.684 ${X(7.852)} 7.684 ${X(7.594)} 7.569L${X(1.25)} 4.75L${X(7.594)} 1.931C${X(7.853)} 1.816 ${X(8.148)} 1.816 ${X(8.406)} 1.931Z`;
  const BANG = `M${X(4.25)} 9.25V6.083L${X(11)} 3.083`;
  const khung = net("hop", NAP) + net("hop", `M${X(14.75)} ${phai}V4.75`) + net("hop", `M${X(1.25)} 4.75V12.6C${X(1.25)} 12.995 ${X(1.483)} 13.353 ${X(1.844)} 13.514L${X(7.594)} 16.07${day}`) + net("hop", `M${X(8)} 7.656V${truoc}`);
  const nhat = (d, o) => mang("hop", d, 2, `opacity="${o}"`);
  return {
    outline: net("bang", BANG, 2) + khung + dau(2, "outline"),
    "outline-duo": nhat(NAP, ".3") + net("bang", BANG) + khung + dau(1, "outline-duo"),
    fill: mang("bang", bangT) + mang("hop", to, 1, 'fill-rule="evenodd"') + dau(2, "fill"),
    "fill-duo": nhat(`M${X(15.422)} 4.417C${X(15.346)} 4.263 ${X(15.218)} 4.137 ${X(15.055)} 4.065L${X(8.711)} 1.246C${X(8.258)} 1.044 ${X(7.742)} 1.045 ${X(7.29)} 1.246L${X(0.945)} 4.065C${X(0.782)} 4.137 ${X(0.654)} 4.263 ${X(0.578)} 4.417C${X(0.654)} 4.571 ${X(0.782)} 4.697 ${X(0.945)} 4.769L${X(7.289)} 7.588C${X(7.741)} 7.79 ${X(8.258)} 7.789 ${X(8.71)} 7.588L${X(15.055)} 4.769C${X(15.218)} 4.697 ${X(15.346)} 4.571 ${X(15.422)} 4.417Z`, ".2")
      + mo(".4", khoet(ho, mang("hop", matP, 2), "m"), mang("hop", `M${X(7.2)} 7.58L${X(8)} 7.75L${X(8.35)} 7.72V16.84L${X(8)} 16.89L${X(7.2)} 16.68Z`, 2), mang("hop", `M${X(0.578)} 4.417C${X(0.654)} 4.571 ${X(0.782)} 4.697 ${X(0.945)} 4.769L${X(7.289)} 7.588C${X(7.515)} 7.689 ${X(7.758)} 7.739 ${X(8)} 7.739V16.906C${X(7.758)} 16.906 ${X(7.516)} 16.856 ${X(7.29)} 16.756L${X(1.539)} 14.199C${X(0.909)} 13.918 ${X(0.5)} 13.292 ${X(0.5)} 12.6V4.75C${X(0.5)} 4.64 ${X(0.524)} 4.536 ${X(0.566)} 4.442L${X(0.578)} 4.417Z`, 2))
      + mang("bang", `M${X(12.846)} 3.083L${X(10.999)} 2.263L${X(3.945)} 5.398C${X(3.675)} 5.518 ${X(3.5)} 5.787 ${X(3.5)} 6.083V9.25C${X(3.5)} 9.664 ${X(3.836)} 10 ${X(4.25)} 10C${X(4.664)} 10 ${X(5)} 9.664 ${X(5)} 9.25V6.57L${X(12.846)} 3.083Z`)
      + dau(1, "fill-duo"),
  };
};
/** Hộp bị dấu hích lúc T: vật cứng, xô nghiêng quanh góc đáy trái `do_` độ (bên phải nhấc khỏi đất), rơi phịch xuống, nẩy khẽ một cái; băng dính trên nắp trượt trễ dọc mép nắp theo quán tính lúc hộp khựng lại (hai đầu luôn nằm trên mép).
 * x như hopCheo; tx: dời phải để góc trái không ra ngoài khung (x = 0 cần khoảng .24). */
export const xoHop = (T, { x = 0, do_ = 4.6, tx = 0.24, nhac = 0.52, dai = 130, giu = 45, roi = 130, cong = "O", truot = 0.7 } = {}) => {
  const a = T + dai, b = a + giu, c = b + roi, d = c + 75, e = d + 75, A = so(truot * 0.914), B = so(truot * 0.406);
  return {
    hop: { o: `${so(x + 1.7)} 13.4`, r: `${T}L 0, ${a}${cong} ${-do_}, ${b}L ${-do_}, ${c}F 0, ${d}O ${-do_ * 0.22}, ${e}F 0`, tx: `${T}L 0, ${a}${cong} ${tx}, ${b}L ${tx}, ${c}F 0`, ty: `${T}L 0, ${a}${cong} ${-nhac}, ${b}L ${-nhac}, ${c}F 0` },
    bang: { o: "8 5", up: "hop", tx: `${c}L 0, ${c + 60}O ${A}, ${c + 140}G ${-A * 0.2}, ${c + 185}G 0`, ty: `${c}L 0, ${c + 60}O ${B}, ${c + 140}G ${-B * 0.2}, ${c + 185}G 0` },
  };
};
/** Phần khuyết cho dấu tròn bán kính 4 ở (14, 14), x = 0: dùng cho check và clock. */
export const TRON = {
  phai: 7.795, day: "C7.723 16.127 7.862 16.156 8 16.156",
  to: "M7.29227 1.24554C7.7445 1.04474 8.26085 1.04418 8.71344 1.24574L15.0405 4.05722C15.3118 4.17009 15.5026 4.43776 15.5026 4.75V7.795C15.5026 8.20921 15.1668 8.545 14.7526 8.545C14.3384 8.545 14.0026 8.20921 14.0026 7.795V5.90397L8.75262 8.23686V16.156C8.75262 16.5702 8.41684 16.906 8.00262 16.906C7.76031 16.906 7.51806 16.8552 7.2935 16.756L1.54198 14.1993C0.911522 13.9182 0.502625 13.292 0.502625 12.6V4.75001C0.502625 4.51443 0.611236 4.30421 0.781117 4.16672C0.836174 4.12215 0.897668 4.08523 0.963985 4.05755L7.29227 1.24554ZM7.90098 2.61647C7.96658 2.58735 8.04 2.58783 8.10328 2.61604L12.9056 4.75001L8.10407 6.88363C8.03853 6.91266 7.96439 6.9118 7.90118 6.88363L3.09959 4.75001L7.90098 2.61647Z",
  bangT: "M11.6879 2.77841C11.8562 3.15692 11.6857 3.60014 11.3072 3.76837L4.55723 6.76837C4.17872 6.9366 3.7355 6.76613 3.56727 6.38762C3.39904 6.00911 3.56951 5.56588 3.94802 5.39765L10.698 2.39765C11.0765 2.22942 11.5197 2.39989 11.6879 2.77841Z",
  matP: "M15.422 4.41693C15.3458 4.57057 15.2176 4.69675 15.0545 4.76921L8.71034 7.5883C8.48429 7.68867 8.24217 7.73898 8 7.73903V16.9062C8.24243 16.9062 8.48492 16.8559 8.71135 16.755L9.13566 16.5664C8.72988 15.7999 8.5 14.9264 8.5 14C8.5 10.9661 10.9654 8.49999 14 8.49999C14.5199 8.49999 15.0231 8.57237 15.5 8.70758V4.74999C15.5 4.64958 15.4803 4.55377 15.4445 4.46624L15.422 4.41693Z",
  ho: den("dau", "M14 8.7a5.3 5.3 0 1 0 0 10.6a5.3 5.3 0 1 0 0-10.6"),
};
export const DIA = "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8";

const TICH = "M12.25 14L13.5 15.25L15.75 12.75";
const ranh = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
// Dấu chạm mép 18 cả phải lẫn dưới, bên trái là cạnh hộp: quá đà bằng xoay và nhấc, không phình to. Giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật lên vẽ vụt nét tích ra, hích hộp nghiêng nhấc một bên quanh góc đáy rồi rơi phịch xuống, băng dính trên nắp trượt trễ theo đà",
  spec: spec(900, {
    dau: { o: "14 14", s: "150O .86, 190G .86, 400O .955, 460G .955, 640G .98, 780G 1", r: "150O -18, 190G -18, 400O 9, 460G 9, 640G -1, 780G 0", tx: "2L -.12, 898.6L -.12, 899.3L 0", ty: "2L -.12, 150O .4, 190G .4, 400O -.8, 460G -.8, 640G -.12, 898.6L -.12, 899.3L 0" },
    tich: { o: "14 14", up: "dau", d: "150O .2, 190G .2, 400G 0" },
    ...xoHop(240),
  }, { tron: true }),
  ve: hopCheo(TRON, (c) => khoet(ranh, mang("dau", DIA, c), "t")),
};
