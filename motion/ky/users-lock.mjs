import { spec, net, mang } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { haiNguoi } from "./users-bookmark.mjs";
const CANG = "M12.75 12.75V11.25C12.75 10.422 13.422 9.75 14.25 9.75C15.078 9.75 15.75 10.422 15.75 11.25V12.75", KHOA = "M16.25 12.75H12.25C11.6977 12.75 11.25 13.1977 11.25 13.75V15.25C11.25 15.8023 11.6977 16.25 12.25 16.25H16.25C16.8023 16.25 17.25 15.8023 17.25 15.25V13.75C17.25 13.1977 16.8023 12.75 16.25 12.75Z";
const KHOAT = "M12.25 12H16.25A1.75 1.75 0 0 1 18 13.75V15.25A1.75 1.75 0 0 1 16.25 17H12.25A1.75 1.75 0 0 1 10.5 15.25V13.75A1.75 1.75 0 0 1 12.25 12Z";
// Khoảng hở 1,5 quanh ổ khoá: góc khuyết vốn có đi theo vai (nhỏ hơn 0,15 để hai mép không chồng khít), phần còn lại đi theo càng và thân khoá.
const vien = (p, d, w = 4.5) => netDen(p, d, w).replace('fill="none"', 'fill="#000"');
const DUR = 880, T = 380;
export default {
  y: "Càng khoá bật mở, khoá nhấc lên rồi sập mạnh xuống, người trước giật mình so vai rụt cổ, đầu người sau thụp xuống trễ hơn, rồi cả hai thở ra",
  spec: spec(DUR, {
    // Mép phải khoá chạm 18: lúc động giữ lùi vào 0,12 đến ms cuối. Dưới khoá còn trống một đơn vị nên cú sập đi quá xuống dưới.
    khoa: { o: "14.25 17", tx: "2L -.12, 878L -.12, 879L 0", ty: "120O .5, 150L .5, 270O -.7, 308L -.7, 380F .6, 440L .6, 610G -.1, 750G 0", sy: "120O .88, 150L .88, 270O 1, 380L 1, 435O .86, 610G 1.03, 750G 1" },
    cang: { o: "15.75 12.75", up: "khoa", r: "120L 0, 270P 30, 308G 30, 380F 0" },
    truoc: { o: "7 16", tx: `${T}L 0, 485O -.7, 525L -.7, 690G .1, 840G 0`, r: `${T}L 0, 485O -2, 525L -2, 690G .5, 840G 0` },
    vai: { o: "7 16", up: "truoc", sy: `${T}L 1, 485O 1.07, 525L 1.07, 690G .975, 840G 1` },
    dau1: { o: "7 4.75", up: "truoc", ty: `${T}L 0, 485O -.2, 525L -.2, 690G .1, 840G 0`, tx: `${T}L 0, 485O -.4, 525L -.4, 690G .1, 840G 0` },
    dau2: { o: "12 4.75", ty: `${T + 60}L 0, 530O .88, 560L .88, 740G -.15, 865G 0`, tx: `${T + 60}L 0, 530O -.5, 560L -.5, 740G .05, 865G 0` },
  }, { tron: true }),
  ve: haiNguoi({
    vai: "M9.8771 10.3438C9.0388 9.82089 8.0623 9.50049 7 9.50049C4.855 9.50049 3 10.7295 2.094 12.5205C1.694 13.3115 2.122 14.2773 2.96 14.5684C3.991 14.9266 5.368 15.2515 7 15.2515C7.4415 15.2515 7.8514 15.2173 8.25 15.1726",
    nen2: "M12 7C13.2427 7 14.25 5.99264 14.25 4.75C14.25 3.50736 13.2427 2.5 12 2.5C11.88 2.5 10.9361 2.54064 11.0805 2.85015C11.3496 3.42733 11.5 4.07111 11.5 4.75C11.5 5.43618 11.3464 6.0865 11.0718 6.66843C10.9481 6.9304 11.8858 7 12 7Z",
    khe: vien("vai", CANG, 4.2) + vien("vai", KHOA, 4.2) + vien("cang", CANG) + vien("khoa", KHOA),
    phu: (c) => (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c),
    phut: (c) => net("cang", CANG, c) + mang("khoa", KHOAT, c),
  }),
};
