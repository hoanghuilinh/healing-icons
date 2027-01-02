import { banPhim, nhan, VE } from "../ky/square-grid-3.mjs";
const treo = "28S 1, 33S -1, 38S .8, 43S -.5, 49S 0", tho = (t) => `27S .62, ${37 + t}L .62, ${46 + t}S 1.18, ${54 + t}S 1`;
export default {
  y: "Nhập sai mã: ngón tay vuốt một mạch sang phải rồi xuống góc dưới, phím trên đường vẽ lún rồi bật to, tới phím cuối thì máy tắt phụt cả chín phím nhỏ xíu, lắc đầu nguầy nguậy sang trái sang phải văng khỏi chỗ, phím xóc theo trễ một nhịp, rồi sáng lại từng hàng",
  spec: banPhim(1050, {
    ...Object.fromEntries([..."abcfi"].map((n, i) => [n, { s: nhan(1 + i * 4, 25, tho(n === "f" ? 2 : n === "i" ? 4 : 0)).replace(/, 2[67]L 1.17/, ""), tx: treo }])),
    ...Object.fromEntries([..."degh"].map((n, i) => [n, { s: `${3 + i}L 1, ${9 + i}S .58, 25L .58, ${tho(i < 2 ? 2 : 4)}`, tx: treo }])),
  }, { o: "12 21.3333", r: "4S -3, 16S 5, 22S 7, 25L 7, 30S -8, 35S 8, 40S -6, 45S 3.5, 51S -1, 57S 0", tx: "4S -.5, 16S .8, 25L .8, 30S -3.4, 35S 3.4, 40S -2.4, 45S 1.4, 51S -.3, 57S 0" }),
  ve: VE,
};
