import { spec, den } from "./_dung.mjs";
import { haiNguoi, DAU5 } from "./users-bookmark.mjs";
import { baCham } from "./folder-dots.mjs";
// LO: khoảng hở của hình gốc. Một bản nằm yên theo vai, một bản nhô lên khi chấm đầu nhảy, nên trần khe luôn phẳng, không bị khoét thành từng múi quanh mỗi chấm.
const C = baCham(13, 14), DUR = 900, T = 132, LO = "M20 11.5H10A2.5 2.5 0 0 0 10 16.5H20z", LO2 = "M20 11.7H10.4A2.5 2.5 0 0 0 7.9 14.2V15L9 16.2H20z";
export default {
  y: "Ba chấm nhún xuống rồi nhảy lần lượt như làn sóng, chấm đầu hất vai người trước nhấc lên ngả ra, chấm giữa vọt lên thì đầu người sau nảy theo trễ hơn, sóng qua rồi cả hai bồng bềnh hạ xuống",
  spec: spec(DUR, {
    ...C.bp(DUR, { cao: [1.5, 2.8, 3.2], tx: [-0.48, 0, 0] }),
    truoc: { o: "7 16", ty: `${T}L 0, 290O -.9, 400L -.85, 565F .15, 700G 0`, r: `${T}L 0, 290O -6, 390L -6, 590S .9, 750S -.2, 850S 0`, tx: `${T}L 0, 290O -.4, 390L -.4, 590S .1, 750G 0` },
    vai: { o: "7 16", up: "truoc" },
    lo: { o: "13 14", up: "truoc", tx: "100L 0, 180O -.4, 320L -.4, 480G 0", ty: "100L 0, 180O -.9, 320L -.8, 480G 0" },
    dau1: { o: "7 4.75", up: "truoc", tx: `${T}L 0, 280O .3, 420S -.3, 610S .1, 760S 0` },
    dau2: { o: "12 4.75", ty: `${T + 138}L 0, 420O -1.4, 460L -1.4, 640F .25, 780G 0`, tx: `${T + 138}L 0, 420O -.6, 460L -.6, 650S .25, 820S 0` },
  }, { tron: true }),
  ve: haiNguoi({
    dau: DAU5,
    vai: "M10.5478 10.8225C9.59157 10.0034 8.35897 9.5005 7.00007 9.5005C4.85507 9.5005 3.00006 10.7295 2.09406 12.5205C1.69406 13.3115 2.12206 14.2773 2.96006 14.5684C3.99106 14.9266 5.36807 15.2515 7.00007 15.2515",
    nen2: "M12 7C13.2427 7 14.25 5.99264 14.25 4.75C14.25 3.50736 13.2427 2.5 12 2.5C11.8593 2.5 10.8991 2.45953 11.0836 2.85674C11.3508 3.43223 11.5 4.07369 11.5 4.75C11.5 5.43438 11.3472 6.08308 11.0739 6.66384C10.9614 6.90292 11.9058 7 12 7Z",
    khe: den("vai", LO) + den("lo", LO2) + den("c1", "M10 12.1a1.9 1.9 0 1 0 0 3.8a1.9 1.9 0 1 0 0-3.8") + den("c3", "M16 12.1a1.9 1.9 0 1 0 0 3.8a1.9 1.9 0 1 0 0-3.8"),
    phu: C.ve,
  }),
};
