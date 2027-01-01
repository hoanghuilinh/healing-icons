import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { tai, khung, netDen } from "./file.mjs";
const BIA = "M18.3333 7C19.8067 7 21 8.1933 21 9.6667V17C21 18.4733 19.8067 19.6667 18.3333 19.6667H5.6667C4.1933 19.6667 3 18.4733 3 17V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667H8.1C8.8827 3.6667 9.6253 4.0107 10.132 4.6067L12.164 7H18.332 18.3333Z";
const BIAT = "M2 6.3333C2 4.3077 3.6411 2.6667 5.6667 2.6667H8.1C9.1764 2.6667 10.1975 3.1398 10.8939 3.959L12.6268 6H18.3333C20.3589 6 22 7.6411 22 9.6667V17C22 19.0256 20.3589 20.6667 18.3333 20.6667H5.6667C3.6411 20.6667 2 19.0256 2 17V6.3333Z";
// Mặt trước (TRUOC, bản tô TRUOCT) lúc nghỉ nằm lẫn trong hình một khối. Mép trên của nó (MEP) chạy ra trong nhịp lấy đà và rút về sau cú sập; bản tô là một khe hẹp ngay trên mép (MEPK), HO là mặt trước nới ra đúng bằng khe ấy.
const TRUOC = "M5.6667 7H18.3333A2.6667 2.6667 0 0 1 21 9.6667V17A2.6667 2.6667 0 0 1 18.3333 19.6667H5.6667A2.6667 2.6667 0 0 1 3 17V9.6667A2.6667 2.6667 0 0 1 5.6667 7Z", TRUOCT = "M5.6667 6H18.3333A3.6667 3.6667 0 0 1 22 9.6667V17A3.6667 3.6667 0 0 1 18.3333 20.6667H5.6667A3.6667 3.6667 0 0 1 2 17V9.6667A3.6667 3.6667 0 0 1 5.6667 6Z";
const HO = "M5.6667 4.8H18.3333A4.8667 4.8667 0 0 1 23.2 9.6667V17A4.8667 4.8667 0 0 1 18.3333 21.8667H5.6667A4.8667 4.8667 0 0 1 .8 17V9.6667A4.8667 4.8667 0 0 1 5.6667 4.8Z";
const MEP = "M3 9.6667A2.6667 2.6667 0 0 1 5.6667 7H12.164", MEPK = "M1.4 9.6667A4.2667 4.2667 0 0 1 5.6667 5.4H12.6";
/** Há miệng: lưng bìa có tai bật lên quanh bản lề bên phải và nhích sang phải theo góc há (để cạnh trái không lòi ra ngoài mặt trước), mặt trước ở lại. ha: góc há; thap: mặt trước ngả ra (tỉ lệ cao quanh đáy); tu, toi: lúc miệng bắt đầu há và lúc ngậm khít; ca: cả tấm bìa, lăn trên hai góc đáy (r dương là ngả sang phải; ty dương là hạ xuống). */
export const haMieng = (dur, { ha, thap, tu, toi, ca: { r, tx = "0L 0", ty = "0L 0", sx = "0L 1", sy = "0L 1" } }) => {
  const R = track("r", r, dur), X = track("tx", tx, dur), Y = track("ty", ty, dur), A = track("sx", sx, dur), B = track("sy", sy, dur), o = "12 20.6667";
  const hien = `0L 0, ${tu}L 0, ${tu + 1}L 1, ${toi}L 1, ${toi + 1}L 0`;
  return {
    root: khung(dur, o, undefined, (t) => { const g = tai(R, t), a = Math.abs(g * Math.PI) / 180; return { r: g, tx: tai(X, t), ty: tai(Y, t) - 6.3333 * Math.sin(a) - 3.6667 * (1 - Math.cos(a)), sx: tai(A, t), sy: tai(B, t) }; }),
    lung: { o: "20.5 14", r: ha, tx: ha.replace(/ (-?[\d.]+)(?=,|$)/g, (_, g) => ` ${(g * 0.035).toFixed(3)}`) }, truoc: { o, sy: thap, op: hien },
    mep: { o, d: `0L 1, 20L 1, ${tu - 5}S 0, ${toi + 15}L 0, ${toi + 150}S 1`, op: `0L 0, 20L 0, 21L 1, ${tu}L 1, ${tu + 1}L 0, ${toi}L 0, ${toi + 1}L 1, ${toi + 150}L 1, ${toi + 151}L 0` },
  };
};
const DUC = den("truoc", HO, AN) + netDen("mep", MEPK, 1.2, AN), vien = khoet(den("truoc", TRUOC, AN) + den("truoc", "M-20 10.5H12V40H-20Z", AN), net("lung", BIA)) + net("mep", MEP, 1, AN) + net("truoc", TRUOC, 1, AN);
const DUR = 900;
export default {
  y: "Miệng bìa hằn lên, tấm bìa chúi nhẹ lấy đà rồi há toang như hàm cá sấu: lưng bìa có tai bật ngược lên quanh bản lề bên phải, mặt trước ngả xuống, khựng một nhịp rồi đớp phập lại làm cả bìa chồm sang phải và ngồi xuống",
  spec: spec(DUR, haMieng(DUR, {
    ha: "150L 0, 320O 15, 450G 13.5, 516.667F 0", thap: "150L 1, 320O .86, 450L .86, 516.667F 1", tu: 133.3, toi: 516.7,
    ca: { r: "140S 2.5, 160L 2.5, 325O -5, 450L -5, 516.667F 0, 545L 0, 640O 7, 660L 7, 765F 0", tx: "160L 0, 325O .9, 450L .9, 640G 0", ty: "140S 1, 160L 1, 325O 2.6, 450L 2.6, 640G 1, 800G 0", sy: "545L 1, 765L 1, 805O .94, 875G 1" },
  }), { tron: true }),
  ve: {
    outline: vien,
    "outline-duo": mo(0.3, mang("lung", BIA, 2), mang("truoc", TRUOC, 2, AN)) + vien,
    fill: khoet(DUC, mang("lung", BIAT)) + mang("truoc", TRUOCT, 1, AN),
    "fill-duo": mo(0.4, khoet(DUC, mang("lung", BIAT, 2)), mang("truoc", TRUOCT, 2, AN)),
  },
};
