import { spec, net, mang, khoet } from "./_dung.mjs";
// Dùng chung cho họ stack-*-plus: cùng một nhịp, chỉ khác hướng thẻ sau trồi ra.
export const DUR = 860;
/** Dấu cộng: thu lại vặn ngược, xoay bật một phần tư vòng. To nhất lúc đang chéo góc. */
export const dauCong = (o, them = {}) => ({ o, deu: 90, r: "150O -32, 420S 97, 610G 89, 760G 90", s: "150O .8, 190L .8, 345S 1.14, 425G 1.02, 620G .98, 760G 1", ...them });
/** Đường đi của một thẻ: ép vào "ep", bị hích ra "ra", lắng quá "qua" rồi yên. tre: trễ thêm (ms) so với nhịp chung. */
export const bi = (ep, ra, qua, tre = 0) => `150O ${ep}, ${205 + tre}L ${ep}, ${430 + tre}S ${ra}, ${460 + tre}L ${ra}, ${640 + tre}G ${qua}, ${780 + tre}G 0`;
/** Vạch thẻ sau nép vào thì ngắn thật đi 2 đơn vị (hai đầu nét vẫn tròn), bung ra thì đủ dài. dai: chiều dài gốc; truc: trục dọc theo vạch, dấu theo chiều vẽ. */
export const co = (truc, dai, tre = 0) => ({ [truc]: `150O 1, ${205 + tre}L 1, ${430 + tre}S 0`, d: `150O ${(2 / dai).toFixed(4)}, ${205 + tre}L ${(2 / dai).toFixed(4)}, ${430 + tre}S 0` });
export const ranh = (d) => `<path data-part="cong" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
/** Chồng hai thẻ, thẻ sau ở phía "h" (-1 trên, 1 dưới). chinh, khoi: thẻ chính dạng nét và dạng khối. */
export const haiThe = (h, chinh, khoi, vach, cong, tam) => {
  const k = (v) => +(v * h).toFixed(3);
  return {
    // Vạch chỉ cách mép khung 1: cả chồng lùi về phía trống trước, rồi vạch vọt ra còn thẻ chính bị đạp lùi thêm.
    spec: spec(DUR, {
      chinh: { o: tam, ty: bi(k(-0.9), k(-1.5), k(0.15)) },
      vach: { o: "9 9", ty: bi(k(-1.4), k(0.85), k(-0.2)), ...co("tx", 8.5) },
      cong: dauCong(tam, { up: "chinh" }),
    }),
    ve: {
      outline: net("cong", cong, 2) + net("chinh", chinh) + net("vach", vach, 2),
      "outline-duo": mang("chinh", chinh, 2, 'opacity=".3"') + net("cong", cong) + net("chinh", chinh) + net("vach", vach),
      fill: khoet(ranh(cong), mang("chinh", khoi)) + net("vach", vach, 2),
      "fill-duo": mang("chinh", khoi, 2, 'opacity=".4"') + net("cong", cong) + net("vach", vach),
    },
  };
};
export default {
  y: "Dấu cộng thu lại vặn ngược, xoay bật một phần tư vòng, thẻ sau trồi hẳn lên khỏi thẻ chính, thẻ chính bị đạp lún xuống rồi cả chồng khớp lại",
  ...haiThe(-1, "M13.75 4.75H4.25C3.14543 4.75 2.25 5.64543 2.25 6.75V13.25C2.25 14.3546 3.14543 15.25 4.25 15.25H13.75C14.8546 15.25 15.75 14.3546 15.75 13.25V6.75C15.75 5.64543 14.8546 4.75 13.75 4.75Z",
    "M13.75 4H4.25C2.733 4 1.5 5.233 1.5 6.75V13.25C1.5 14.767 2.733 16 4.25 16H13.75C15.267 16 16.5 14.767 16.5 13.25V6.75C16.5 5.233 15.267 4 13.75 4Z",
    "M4.75 1.75H13.25", "M9 12.25V7.75M11.25 10H6.75", "9 10"),
};
