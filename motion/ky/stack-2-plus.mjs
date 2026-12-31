import { spec, net, mang, khoet } from "./_dung.mjs";
// Dùng chung cho họ stack-*-plus: cùng một nhịp, chỉ khác hướng thẻ sau trồi ra.
export const DUR = 860;
/** Dấu cộng: thu lại vặn ngược, xoay bật một phần tư vòng. To nhất lúc đang chéo góc. */
export const dauCong = (o, them = {}) => ({ o, deu: 90, r: "150O -32, 420S 97, 610G 89, 760G 90", s: "150O .8, 190L .8, 345S 1.14, 425G 1.02, 620G .98, 760G 1", ...them });
/** Đường đi của một thẻ: ép vào "ep", bị hích ra "ra", lắng quá "qua" rồi yên. tre: trễ thêm (ms) so với nhịp chung. */
export const bi = (ep, ra, qua, tre = 0) => `150O ${ep}, ${205 + tre}L ${ep}, ${430 + tre}S ${ra}, ${460 + tre}L ${ra}, ${640 + tre}G ${qua}, ${780 + tre}G 0`;
/** Vạch thẻ sau nép vào thì ngắn thật đi 2 đơn vị (hai đầu nét vẫn tròn), bung ra thì đủ dài. dai: chiều dài gốc; truc: trục dọc theo vạch, dấu theo chiều vẽ. */
export const co = (truc, dai, tre = 0) => ({ [truc]: `150O 1.3333, ${205 + tre}L 1.3333, ${430 + tre}S 0`, d: `150O ${(2 / dai).toFixed(4)}, ${205 + tre}L ${(2 / dai).toFixed(4)}, ${430 + tre}S 0` });
export const ranh = (d) => `<path data-part="cong" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
/** Chồng hai thẻ, thẻ sau ở phía "h" (-1 trên, 1 dưới). chinh, khoi: thẻ chính dạng nét và dạng khối. */
export const haiThe = (h, chinh, khoi, vach, cong, tam) => {
  const k = (v) => +(v * h).toFixed(3);
  return {
    // Vạch chỉ cách mép khung 1: cả chồng lùi về phía trống trước, rồi vạch vọt ra còn thẻ chính bị đạp lùi thêm.
    spec: spec(DUR, {
      chinh: { o: tam, ty: bi(k(-0.9), k(-1.5), k(0.15)) },
      vach: { o: "12 12", ty: bi(k(-1.4), k(0.85), k(-0.2)), ...co("tx", 8.5) },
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
  ...haiThe(-1.3333, "M18.3333 6.3333H5.6667C4.1939 6.3333 3 7.5272 3 9V17.6667C3 19.1395 4.1939 20.3333 5.6667 20.3333H18.3333C19.8061 20.3333 21 19.1395 21 17.6667V9C21 7.5272 19.8061 6.3333 18.3333 6.3333Z",
    "M18.3333 5.3333H5.6667C3.644 5.3333 2 6.9773 2 9V17.6667C2 19.6893 3.644 21.3333 5.6667 21.3333H18.3333C20.356 21.3333 22 19.6893 22 17.6667V9C22 6.9773 20.356 5.3333 18.3333 5.3333Z",
    "M6.3333 2.3333H17.6667", "M12 16.3333V10.3333M15 13.3333H9", "12 13.3333"),
};
