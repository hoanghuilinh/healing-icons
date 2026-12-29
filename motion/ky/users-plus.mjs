import { spec, net, mang, mo, khoet } from "./_dung.mjs";
const DAU1 = "M7 7.00049C8.2426 7.00049 9.25 5.99309 9.25 4.75049C9.25 3.50789 8.2426 2.50049 7 2.50049C5.7574 2.50049 4.75 3.50789 4.75 4.75049C4.75 5.99309 5.7574 7.00049 7 7.00049Z", DAU2 = "M11.7371 6.97559C11.824 6.98659 11.9101 7.00049 12 7.00049C13.243 7.00049 14.25 5.99339 14.25 4.75049C14.25 3.50759 13.243 2.50049 12 2.50049C11.91 2.50049 11.8239 2.51419 11.7369 2.52519";
const tronT = (x) => `M${x} 7.50049a2.75 2.75 0 1 0 0-5.5a2.75 2.75 0 1 0 0 5.5Z`;
const VAIT = "M7 8.74951C4.56096 8.74951 2.45324 10.1468 1.42474 12.181C.805407 13.4059 1.47805 14.8468 2.71401 15.276C3.80715 15.6556 5.26802 16.0005 7 16.0005C8.73198 16.0005 10.19285 15.6556 11.28599 15.276C12.52195 14.8468 13.19459 13.4059 12.57526 12.181C11.54676 10.1468 9.43904 8.74951 7 8.74951Z";
// Khe giữa hai đầu đi theo đầu người trước: đầu người sau vẽ đủ vòng, lùi ra tới đâu lộ ra tới đó.
const KHED = '<path data-part="dau1" fill="#000" d="M7 9.00049a4.25 4.25 0 1 0 0-8.5a4.25 4.25 0 1 0 0 8.5Z"/>';
/** Hai người dùng chung cho users-<dấu>: vai (nét, hở chỗ dấu), nen2 (nền đầu sau của Outline Duo), khe (lỗ quanh dấu ở bản tô), phu(c) và phut(c) là dấu bản nét và bản tô. */
export const haiNguoi = ({ vai, nen2, khe, phu, phut = phu }) => ({
  outline: net("dau2", DAU2) + net("vai", vai) + net("dau1", DAU1) + phu(2),
  "outline-duo": mo(0.3, mang("dau2", nen2, 2), mang("dau1", DAU1, 2)) + net("dau2", DAU2) + net("vai", vai) + net("dau1", DAU1) + phu(1),
  fill: khoet(KHED, mang("dau2", tronT(12)), "d") + khoet(khe, mang("vai", VAIT)) + mang("dau1", tronT(7)) + phut(2),
  "fill-duo": khoet(KHED, mang("dau2", tronT(12), 2, 'opacity=".4"'), "d") + khoet(khe, mang("vai", VAIT, 2, 'opacity=".4"')) + mang("dau1", tronT(7), 2, 'opacity=".4"') + phut(1),
});
const CONG = "M12.25 12.7505H17.25M14.75 10.2505V15.2505";
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay một phần tư vòng bung to ra, người trước nghiêng nhường chỗ, người sau né theo trễ hơn rồi cả hai đứng thẳng lại",
  spec: spec(880, {
    cong: { o: "14.75 12.75", deu: 90, r: "140O -22, 170G -22, 440G 97, 620G 88.5, 740G 90", s: "140O .9, 170G .9, 330S .92, 450O 1.18, 620G .97, 760G 1", tx: "140O -.1, 170G -.1, 300S .05, 450O -.7, 620G -.2, 780G 0", ty: "170G 0, 440G .35, 620G .05, 760G 0" },
    truoc: { o: "7 16", tx: "185G 0, 390O -.8, 480G -.8, 660G .15, 800G 0", r: "185G 0, 390O -5, 480G -5, 660G .8, 800G 0" },
    vai: { o: "7 16", up: "truoc", sy: "200G 1, 410O .95, 480G .95, 660G 1.01, 800G 1" },
    dau1: { o: "7 4.75", up: "truoc", ty: "200G 0, 410O .3, 480G .3, 660G -.05, 800G 0" },
    dau2: { o: "12 4.75", tx: "270G 0, 480O -.9, 500G -.9, 680G .12, 850G 0", ty: "270G 0, 480O .4, 530G .4, 720G -.1, 860G 0" },
  }),
  ve: haiNguoi({
    vai: "M10.2125 10.572C9.3071 9.91039 8.208 9.50049 7 9.50049C4.855 9.50049 3 10.7295 2.094 12.5205C1.694 13.3115 2.122 14.2773 2.96 14.5684C3.991 14.9266 5.368 15.2515 7 15.2515C8.1964 15.2515 9.2347 15.0723 10.1174 14.8374",
    nen2: "M12 7C13.2427 7 14.25 5.99264 14.25 4.75C14.25 3.50736 13.2427 2.5 12 2.5C11.8943 2.5 10.9465 2.56499 11.0747 2.83779C11.3475 3.41813 11.5 4.06626 11.5 4.75C11.5 5.43625 11.3464 6.08663 11.0717 6.66861C10.9613 6.90244 11.9051 7 12 7Z",
    khe: `<path data-part="cong" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round" d="${CONG}"/>`,
    phu: (c) => net("cong", CONG, c),
  }),
};
