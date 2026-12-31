import { spec, net, mang } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { haiNguoi } from "./users-bookmark.mjs";
const CANG = "M17 17V15C17 13.896 17.896 13 19 13C20.104 13 21 13.896 21 15V17", KHOA = "M21.6667 17H16.3333C15.5969 17 15 17.5969 15 18.3333V20.3333C15 21.0697 15.5969 21.6667 16.3333 21.6667H21.6667C22.4031 21.6667 23 21.0697 23 20.3333V18.3333C23 17.5969 22.4031 17 21.6667 17Z";
const KHOAT = "M16.3333 16H21.6667A2.3333 2.3333 0 0 1 24 18.3333V20.3333A2.3333 2.3333 0 0 1 21.6667 22.6667H16.3333A2.3333 2.3333 0 0 1 14 20.3333V18.3333A2.3333 2.3333 0 0 1 16.3333 16Z";
// Khoảng hở 1,5 quanh ổ khoá: góc khuyết vốn có đi theo vai (nhỏ hơn 0,15 để hai mép không chồng khít), phần còn lại đi theo càng và thân khoá.
const vien = (p, d, w = 6) => netDen(p, d, w).replace('fill="none"', 'fill="#000"');
const DUR = 880, T = 380;
export default {
  y: "Càng khoá bật mở, khoá nhấc lên rồi sập mạnh xuống, người trước giật mình so vai rụt cổ, đầu người sau thụp xuống trễ hơn, rồi cả hai thở ra",
  spec: spec(DUR, {
    // Mép phải khoá chạm 24: lúc động giữ lùi vào 0,12 đến ms cuối. Dưới khoá còn trống một đơn vị nên cú sập đi quá xuống dưới.
    khoa: { o: "19 22.6667", tx: "2L -.16, 878L -.16, 879L 0", ty: "120O .6667, 150L .6667, 270O -.9333, 308L -.9333, 380F .8, 440L .8, 610G -.1333, 750G 0", sy: "120O .88, 150L .88, 270O 1, 380L 1, 435O .86, 610G 1.03, 750G 1" },
    cang: { o: "21 17", up: "khoa", r: "120L 0, 270P 30, 308G 30, 380F 0" },
    truoc: { o: "9.3333 21.3333", tx: `${T}L 0, 485O -.9333, 525L -.9333, 690G .1333, 840G 0`, r: `${T}L 0, 485O -2, 525L -2, 690G .5, 840G 0` },
    vai: { o: "9.3333 21.3333", up: "truoc", sy: `${T}L 1, 485O 1.07, 525L 1.07, 690G .975, 840G 1` },
    dau1: { o: "9.3333 6.3333", up: "truoc", ty: `${T}L 0, 485O -.2667, 525L -.2667, 690G .1333, 840G 0`, tx: `${T}L 0, 485O -.5333, 525L -.5333, 690G .1333, 840G 0` },
    dau2: { o: "16 6.3333", ty: `${T + 60}L 0, 530O 1.1733, 560L 1.1733, 740G -.2, 865G 0`, tx: `${T + 60}L 0, 530O -.6667, 560L -.6667, 740G .0667, 865G 0` },
  }, { tron: true }),
  ve: haiNguoi({
    vai: "M13.1695 13.7917C12.0517 13.0945 10.7497 12.6673 9.3333 12.6673C6.4733 12.6673 4 14.306 2.792 16.694C2.2587 17.7487 2.8293 19.0364 3.9467 19.4245C5.3213 19.9021 7.1573 20.3353 9.3333 20.3353C9.922 20.3353 10.4685 20.2897 11 20.2301",
    nen2: "M16 9.3333C17.6569 9.3333 19 7.9902 19 6.3333C19 4.6765 17.6569 3.3333 16 3.3333C15.84 3.3333 14.5815 3.3875 14.774 3.8002C15.1328 4.5698 15.3333 5.4281 15.3333 6.3333C15.3333 7.2482 15.1285 8.1153 14.7624 8.8912C14.5975 9.2405 15.8477 9.3333 16 9.3333Z",
    khe: vien("vai", CANG, 5.6) + vien("vai", KHOA, 5.6) + vien("cang", CANG) + vien("khoa", KHOA),
    phu: (c) => (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c),
    phut: (c) => net("cang", CANG, c) + mang("khoa", KHOAT, c),
  }),
};
