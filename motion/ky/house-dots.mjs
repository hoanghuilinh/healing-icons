import { spec } from "./_dung.mjs";
import { baCham } from "./folder-dots.mjs";
import { nhaKhuyet, hichNha } from "./house-link.mjs";
const C = baCham(13, 15), DUR = 880, cham = C.bp(DUR, { cao: [2.2, 1.7, 1.6], lun: 0.85, tx: [-0.2, -0.2, 0.6] });
// Ba chấm chỉ cách nhau 1 nên lúc nhún bè ngang ít thôi, để không dính nhau.
for (const c of Object.values(cham)) c.sx = c.sx.replace("1.12", "1.04");
export default {
  y: "Ba chấm nhún xuống rồi nhảy lần lượt như làn sóng, chấm giữa hất một bên nhà nhấc lên cho chấm cuối nhảy qua, chấm cuối rơi thì nhà đập xuống lún một nhịp",
  spec: spec(DUR, {
    ...cham,
    // Nhà bật theo chấm giữa, rơi theo chấm cuối.
    ...hichNha(C.nhip(1).roi + 50, { do_: 5.8, dai: 130, giu: 90, roi: 120 }),
  }, { tron: true }),
  ve: nhaKhuyet({
    mep: [11.8486, 7.0015], ho: C.ho(1.35),
    nen: "L15.416 12.5714C15.0787 12.6523 14.7689 12.8016 14.5 13.004C14.0816 12.689 13.5631 12.5001 13 12.5001C12.4369 12.5001 11.9184 12.689 11.5 13.004C11.0816 12.689 10.5631 12.5001 10 12.5001C8.62155 12.5001 7.5 13.6187 7.5 15.0001C7.50001 15.3394 7.56891 15.6623 7.69141 15.9571L4.75 16.2501",
    to: "V12.5C15.4372 12.5 14.9178 12.686 14.5 12.9998C14.0822 12.686 13.5628 12.5 13 12.5C12.4372 12.5 11.9178 12.686 11.5 12.9998C11.0822 12.686 10.5628 12.5 10 12.5C8.61929 12.5 7.5 13.6193 7.5 15C7.5 15.8178 7.89266 16.5439 8.49973 17",
    toD: "V12.5H10C8.62155 12.5 7.5 13.6186 7.5 15C7.5 15.8181 7.89335 16.544 8.50045 17",
  }, C.ve),
};
