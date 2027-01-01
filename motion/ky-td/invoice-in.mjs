import goc, { nuotVao } from "../ky/invoice-in.mjs";
export default {
  y: "Mũi tên cuộn tròn đuôi lùi hẳn ra góc, mực trên hoá đơn rút về đầu dòng, rồi tên trườn vọt dọc theo đường cong thúc mạnh vào tờ giấy làm cả tờ bật ngả ra xa, các dòng chữ dồn lên né mũi rồi in ra lần lượt, hích dấu chấm cuối dòng, tờ giấy ngả về đẩy tên ra chỗ cũ",
  spec: nuotVao(1000, {
    mui: "195S -3, 230L -3, 350F 3.7, 435O 6, 600L 6, 790S -.3, 930G 0", duoi: "195S 0, 230L 0, 370F 3.2, 450O 6.4, 600L 6.4, 790S -.3, 930G 0", cup: "230L 0, 330S 20, 600L 20, 770S -4, 910G 0",
  }, { tx: "195S 1, 335L 1, 445O -4.4, 600L -4.4, 790S .5, 930G 0", ty: "195S .4, 335L .4, 445O -2, 600L -2, 790S .4, 930G 0", r: "195S 3, 335L 3, 445O -11, 600L -11, 790S 1.5, 930G 0" },
  { rut: [20, 195], in_: [365, 485], can: 0.55, dai: 160, hich: 1.1, day: "335L 0, 435O -.5, 610L -.5, 790S .1, 930G 0", dayT: "318L 0, 405O -1.8, 610L -1.8, 790S .2, 930G 0" }),
  ve: goc.ve,
};
