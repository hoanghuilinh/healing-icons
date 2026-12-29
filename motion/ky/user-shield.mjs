import { spec } from "./_dung.mjs";
import { veKhien, hoKhien, gioKhien } from "./file-shield.mjs";
import { nguoiRut, vaiRut } from "./user-pin.mjs";
const DUR = 880, T = 345;
const CO = { sy: `${T}L 1, 440O .91, 525L .91, 690G 1.02, 820G 1`, sx: `${T}L 1, 440O 1.03, 525L 1.03, 690G 1` };
export default {
  y: "Khiên thu lùi ngả ra sau rồi giơ phắt lên chắn và dừng gấp, người thụp xuống rụt cổ núp sau khiên, khiên hạ về thì người ngẩng lên",
  spec: spec(DUR, {
    khien: gioKhien(DUR, 14.5, 10.7505, T, { len: 1.1, ngang: -0.5 }),
    than: { o: "9 17", ty: `${T}L 0, 440O .6, 525L .6, 690G -.2, 820G 0`, tx: `${T}L 0, 440O -.75, 525L -.75, 690G .1, 820G 0` },
    // Đầu nét vai rụt lại lúc dấu tới gần, khe giữ trên 0,6.
    ...vaiRut(DUR, "190L 0, 330G .35, 560L .35, 690G 0", CO),
    // Chỗ khuyết sẵn của vai ở lại dưới khiên khi người né sang trái, để mép vai liền một đường.
    khe: { o: "9 17", up: "than", tx: `${T}L 0, 440O .9, 525L .9, 690G 0` },
    mat: { o: "9 4.5", up: "than", ty: `${T}L 0, 460O .9, 535L .9, 705G -.2, 835G 0`, tx: `${T}L 0, 460O .85, 535L .85, 705G 0` },
  }, { tron: true }),
  ve: nguoiRut({
    vai: "M9.71799 9.80029C9.48289 9.76909 9.24379 9.75049 8.99999 9.75049C6.44899 9.75049 4.26099 11.2805 3.29099 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5157C5.45279 15.8983 7.05878 16.2418 8.95398 16.2476",
    than: "M7.6986 9.8864C5.7205 10.3062 4.0912 11.6638 3.291 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5157C5.45279 15.8983 7.05878 16.2418 8.95398 16.2476",
    dau: "M7.6986 9.8864C8.1183 9.7973 8.5536 9.7505 9 9.7505C9.2438 9.7505 9.4829 9.7691 9.718 9.8003",
    ho: hoKhien(14.5, 10.7505) + hoKhien(14.5, 10.7505, "khe", 0.12) }, (c) => veKhien(14.5, 10.7505, c)),
};
